import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

import { editorialViolations, scoreChart } from '../ab/lib/chartScore.mjs';
import { parseTranscript } from '../ab/lib/transcript.mjs';

test('A/B находит нарушения в строковых литералах, тексте JSX и заголовках', () => {
  const code = [
    'const unit = "тыс руб";',
    'const props = { "title": "Месячный план.", caption: "Остаток." };',
    'const label = `янв.`;',
    'const view = <KpiCard title={"Выручка."} label="15&nbsp;%">15 % за фев.; 2 млн. и 4 млрд.</KpiCard>;',
  ].join('\n');
  const violations = editorialViolations(code);

  assert.deepEqual(violations, [
    { rule: 'missing-abbreviation-period', text: 'тыс', line: 1 },
    { rule: 'missing-abbreviation-period', text: 'руб', line: 1 },
    { rule: 'title-period', text: 'Месячный план.', line: 2 },
    { rule: 'month-period', text: 'янв.', line: 3 },
    { rule: 'title-period', text: 'Выручка.', line: 4 },
    { rule: 'space-before-percent', text: '15\u00a0%', line: 4 },
    { rule: 'space-before-percent', text: '15 %', line: 4 },
    { rule: 'extra-abbreviation-period', text: 'млн.', line: 4 },
    { rule: 'extra-abbreviation-period', text: 'млрд.', line: 4 },
    { rule: 'month-period', text: 'фев.', line: 4 },
  ]);
  assert.deepEqual(
    scoreChart(code, { cards: ['KpiCard'], values: [] }).editorialViolations,
    violations,
  );
});

test('A/B пропускает корректные подписи, числа, комментарии и регулярные выражения', () => {
  const code = [
    'const labels = ["15%", "тыс. ₽", "янв", "руб.", "в январе", "рубль", "тысяча", "октября"];',
    'const amounts = [15, 1_000, 10.5, 15 % 2];',
    'const pattern = /15 % и тыс руб/;',
    '// 15 % в янв., `title: "План."`',
    'const view = <KpiCard title="Выручка" action={{ label: "Подробнее." }}>За ноя</KpiCard>;',
  ].join('\n');

  assert.deepEqual(editorialViolations(code), []);
});

test('A/B различает вызов common, аргументы карточки и неполную трассу', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dais-ab-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'run.jsonl');
  const call = (input, name = 'mcp__daisforge-ui__get_chart_guide') => ({
    type: 'tool_use',
    id: 'toolu_guide',
    name,
    input,
  });
  const toolResult = (tool_use_id, is_error) => ({
    type: 'tool_result',
    tool_use_id,
    is_error,
  });
  const common = call({ section: 'common' });
  const cases = [
    {
      calls: [common, { ...common, id: 'toolu_retry' }],
      results: [toolResult(common.id, true), toolResult('toolu_retry', false)],
      count: 2,
      used: true,
    },
    { calls: [call({}), call({ card: 'KpiCard' })], count: 2, used: false },
    {
      calls: [call({ section: 'common' }, 'mcp__daisforge-ui__get_feature')],
      count: 0,
      used: false,
    },
    {
      calls: [call({ section: 'common', card: 'KpiCard' })],
      count: 1,
      used: false,
    },
    {
      calls: [common],
      results: [toolResult(common.id, true)],
      count: 1,
      used: false,
    },
    { calls: [common], count: 1, used: null },
    { calls: [call(undefined)], count: 1, used: null },
    { calls: [call({})], count: 1, used: null, truncated: true },
  ];

  for (const { calls, count, used, truncated, results } of cases) {
    const events = [{ type: 'assistant', message: { content: calls } }];
    if (results) events.push({ type: 'user', message: { content: results } });
    if (!truncated) events.push({ type: 'result', is_error: false });
    fs.writeFileSync(file, events.map((e) => JSON.stringify(e)).join('\n'));
    const run = parseTranscript(file);

    assert.equal(run.chartGuideCalls, count);
    assert.equal(run.commonGuideUsed, used);
  }
});
