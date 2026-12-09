import assert from 'node:assert/strict';
import {
  mkdtempSync,
  readFileSync,
  rmdirSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

// eslint-disable-next-line import/extensions
import { readTextRules } from './readTextRules.js';

function readFixture(t, lines, source) {
  const root = mkdtempSync(join(tmpdir(), 'meta-text-rules-'));
  const file = 'rules.mdx';
  const path = join(root, file);
  writeFileSync(path, lines.join('\r\n'), 'utf8');
  t.after(() => {
    unlinkSync(path);
    rmdirSync(root);
  });

  return readTextRules(
    {
      notice: 'Черновик.',
      variables: { Название: 'FinAI' },
      sources: [{ file, ...source }],
    },
    root,
  );
}

test('извлекает выбранные разделы по порядку из конфига и очищает MDX', (t) => {
  const result = readFixture(
    t,
    [
      '---',
      'related: {{Удалить}}',
      '---',
      'import Guide from "./guide.mdx"',
      '# Редполитика',
      '## Числа',
      'Числа: 1 000.',
      '### Сокращения',
      '[Тире]({{Anchor Короткое тире (–)}}) у {{Название}}.',
      '',
      '',
      'export const section = "example";',
      '> **🔗 См. также:** [Гайд](./guide.mdx)',
      '---',
      '## Даты',
      'Даты описаны в [гайде](./dates.mdx#форматы).',
      '## Даты и время',
      'Этот раздел не выбран.',
    ],
    { sections: ['Даты', 'Числа'] },
  );

  assert.deepEqual(result, {
    notice: 'Черновик.',
    text: [
      '## Даты',
      'Даты описаны в гайде.',
      '',
      '## Числа',
      'Числа: 1 000.',
      '### Сокращения',
      'Тире у FinAI.',
    ].join('\n'),
  });
});

test('исключает заголовок первого уровня и целый раздел с подразделами', (t) => {
  const result = readFixture(
    t,
    [
      '# Виджеты',
      'Вступление.',
      '',
      '## Статусы',
      'Подпись статуса.',
      '### Примеры',
      '<Status />',
      '',
      '## Проценты',
      'Например, 15%.',
    ],
    { exclude: ['Примеры', 'Статусы'] },
  );

  assert.equal(result.text, 'Вступление.\n\n## Проценты\nНапример, 15%.');
});

test('сообщает об отсутствующем и повторяющемся заголовках', (t) => {
  const lines = [
    '# Правила',
    '## Числа',
    'Первый раздел.',
    '## Еще',
    '### Числа',
    'Второй раздел с таким же названием.',
  ];

  assert.throws(
    () => readFixture(t, lines, { sections: ['Числа1'] }),
    /rules\.mdx: раздел «Числа1» не найден/,
  );
  assert.throws(
    () => readFixture(t, lines, { exclude: ['Числа'] }),
    /rules\.mdx: заголовок «Числа» повторяется/,
  );
});

test('сообщает о неразрешённых подстановках и JSX со строками из источника', (t) => {
  assert.throws(
    () =>
      readFixture(t, ['## Правила', 'Текст {{Лишнее}}.', 'Ещё {{Другое}}.'], {
        sections: ['Правила'],
      }),
    /rules\.mdx: неизвестные подстановки:\nТекст \{\{Лишнее\}\}\.\nЕщё \{\{Другое\}\}\./,
  );
  assert.throws(
    () =>
      readFixture(t, ['## Правила', '<Component />'], {
        sections: ['Правила'],
      }),
    /rules\.mdx: найден JSX:\n<Component \/>/,
  );
});

test('обрабатывает конфиг без правил и сообщает об отсутствующем файле', () => {
  assert.equal(readTextRules(undefined), undefined);

  const root = fileURLToPath(new URL('../', import.meta.url));
  assert.throws(
    () =>
      readTextRules(
        { sources: [{ file: 'missing-editorial-policy.mdx' }] },
        root,
      ),
    /файл не найден: .*missing-editorial-policy\.mdx/,
  );
});

test('извлекает правила текста из источников метаконфига', () => {
  const config = JSON.parse(
    readFileSync(
      new URL('../config/meta-config.json', import.meta.url),
      'utf8',
    ),
  );
  const root = fileURLToPath(new URL('../../../', import.meta.url));
  const { notice, text } = readTextRules(config.charts.textRules, root);

  assert.equal(notice, config.charts.textRules.notice);
  assert.match(text, /15%/);
  assert.match(text, /\| 1 000, 5 000 \| 1000, 5000 \|/);
  assert.match(text, /₽/);
  assert.match(text, /п\.п\./);
  assert.doesNotMatch(text, /\{\{|<|^import |^## Статусы$|^## FAQ$/m);
});
