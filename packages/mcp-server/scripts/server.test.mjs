/* eslint-disable import/no-unresolved -- Node ESM resolves SDK subpath exports; checked by the stdio tests. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

import { toToolResult } from '../dist/toolResponse.js';
import { ToolError } from '../dist/types.js';

const client = new Client({ name: 'mcp-regression', version: '1.0.0' });

const transport = new StdioClientTransport({
  command: process.execPath,
  args: [fileURLToPath(new URL('../dist/server.js', import.meta.url))],
  stderr: 'pipe',
});
const pkg = JSON.parse(
  fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
);
before(async () => {
  await client.connect(transport);
});
after(async () => {
  await client.close();
});

test('stdio handshake возвращает версию установленного пакета', () => {
  assert.deepEqual(client.getServerVersion(), {
    name: pkg.name,
    version: pkg.version,
  });
});

test('все объявленные инструменты возвращают корректный JSON', async () => {
  const args = {
    list_components: { limit: 3 },
    search_components: { query: 'таблица' },
    get_component: { name: 'TableCanvas' },
    get_component_props: { name: 'Canvas', part: 'Text' },
    get_component_examples: { name: 'Button' },
    get_type: { name: 'DropdownItemOption' },
    list_features: { component: 'TableCanvas' },
    get_feature: { component: 'TableCanvas', feature: 'Editing' },
    get_feature_examples: { component: 'TableCanvas', feature: 'Editing' },
    list_categories: {},
    get_installation_guide: {},
    get_chart_guide: {},
  };
  const { tools } = await client.listTools();
  assert.deepEqual(
    tools.map((tool) => tool.name).sort(),
    Object.keys(args).sort(),
  );
  for (const { name } of tools) {
    const response = await client.callTool({ name, arguments: args[name] });
    assert.ok(!response.isError, name);
    const data = JSON.parse(response.content[0].text);
    assert.equal(data.error, undefined, name);
  }
});

test('ошибки аргументов и неизвестные сущности отмечены isError', async () => {
  for (const [name, args] of [
    ['get_component', {}],
    ['get_component', { name: 'MissingMcpComponent' }],
    ['get_component_props', { name: 'Canvas', part: 'MissingPart' }],
    ['get_type', { name: 'MissingMcpType' }],
  ]) {
    const result = await client.callTool({ name, arguments: args });
    assert.equal(result.isError, true, `${name}: ${JSON.stringify(args)}`);
  }
});

test('поле error в данных не превращает успешный ответ в ошибку инструмента', () => {
  const data = { error: 'Сохранённая диагностика' };
  const success = toToolResult(data);
  const failure = toToolResult(new ToolError(data.error));
  assert.equal(success.isError, undefined);
  assert.equal(failure.isError, true);
  assert.deepEqual(JSON.parse(success.content[0].text), data);
  assert.deepEqual(JSON.parse(failure.content[0].text), data);
});

function chartGuide(args = {}) {
  return { tool: 'get_chart_guide', arguments: args };
}

async function callJson(name, args = {}, connection = client) {
  const result = await connection.callTool({ name, arguments: args });
  assert.equal(result.isError, undefined, result.content[0]?.text);
  const payload = JSON.parse(result.content[0].text);
  assert.equal(payload.truncated, undefined, name);
  return payload;
}

test('сервер регистрирует руководство с перечислением карточек из индекса', async () => {
  const { tools } = await client.listTools();
  const guide = tools.find(({ name }) => name === 'get_chart_guide');
  assert.ok(guide);
  const schema = guide.inputSchema;
  const { cards } = await callJson('get_chart_guide');
  assert.deepEqual(
    [...schema.properties.card.enum].sort(),
    cards.map(({ name }) => name).sort(),
  );
  assert.equal(schema.properties.mode.type, 'string');
  const withModes = cards.filter(({ modes }) => modes?.length);
  assert.ok(withModes.length > 0);
  for (const { name, modes } of withModes) {
    assert.ok(schema.properties.mode.description.includes(name), name);
    for (const mode of modes) {
      assert.ok(schema.properties.mode.description.includes(mode), mode);
    }
  }
  for (const { name } of cards.filter(({ modes }) => !modes?.length)) {
    assert.doesNotMatch(
      schema.properties.mode.description,
      new RegExp(`\\b${name}\\b`, 'u'),
    );
  }
  assert.deepEqual(schema.properties.section.enum, ['common']);
  assert.ok(!schema.required?.includes('section'));
  assert.ok(!schema.required?.includes('card'));
  assert.ok(!schema.required?.includes('mode'));
  for (const name of ['list_components', 'search_components']) {
    assert.match(
      tools.find((tool) => tool.name === name).description,
      /get_chart_guide/,
    );
  }
});

test('инструкции сервера ведут к руководству по графикам и к поиску', () => {
  const instructions = client.getInstructions();
  assert.ok(instructions?.includes('get_chart_guide({})'));
  assert.ok(instructions.includes('search_components'));
});

test('сервер с индексом без графиков сохраняет прежний набор инструментов', async () => {
  const probe = new URL('../.probe/', import.meta.url);
  fs.mkdirSync(probe, { recursive: true });
  const dir = fs.mkdtempSync(fileURLToPath(new URL('legacy-index-', probe)));
  const legacyClient = new Client({
    name: 'mcp-legacy-regression',
    version: '1.0.0',
  });

  try {
    const mcp = path.join(dir, 'mcp');
    fs.mkdirSync(path.join(mcp, 'data'), { recursive: true });
    fs.cpSync(new URL('../dist/', import.meta.url), path.join(mcp, 'dist'), {
      recursive: true,
    });
    fs.copyFileSync(
      new URL('../package.json', import.meta.url),
      path.join(mcp, 'package.json'),
    );

    // Воспроизводим структуру workspace, чтобы выбор fixture не зависел от установленных пакетов.
    const uiKit = path.join(dir, 'ui-kit');
    fs.mkdirSync(uiKit);
    fs.writeFileSync(path.join(uiKit, 'package.json'), '{}');
    const { libVersion, components, guides } = JSON.parse(
      fs.readFileSync(
        new URL('../data/component-index.json', import.meta.url),
        'utf8',
      ),
    );
    fs.writeFileSync(
      path.join(mcp, 'data', 'component-index.json'),
      JSON.stringify({
        libVersion,
        components: { Button: components.Button },
        features: [],
        types: {},
        guides,
      }),
    );

    await legacyClient.connect(
      new StdioClientTransport({
        command: process.execPath,
        args: [path.join(mcp, 'dist', 'server.js')],
        stderr: 'pipe',
      }),
    );
    const currentTools = (await client.listTools()).tools;
    const legacyTools = (await legacyClient.listTools()).tools;
    assert.deepEqual(
      legacyTools.map(({ name }) => name).sort(),
      currentTools
        .map(({ name }) => name)
        .filter((name) => name !== 'get_chart_guide')
        .sort(),
    );
    for (const { description } of legacyTools) {
      assert.doesNotMatch(description, /get_chart_guide/);
    }
    assert.doesNotMatch(legacyClient.getInstructions(), /get_chart_guide/);
    assert.match(legacyClient.getInstructions(), /search_components/);
    const button = await callJson(
      'get_component',
      { name: 'Button' },
      legacyClient,
    );
    assert.equal(button.name, 'Button');
    assert.equal(button.chartGuide, undefined);
  } finally {
    await legacyClient.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('руководство даёт выбор по данным и размещение в сетке', async () => {
  const overview = await callJson('get_chart_guide');
  const { selection, grid, cards, nextSteps } = overview;
  assert.ok(!Object.hasOwn(overview, 'commonProps'));
  assert.ok(!Object.hasOwn(overview, 'textRules'));
  assert.match(selection, /^# Как выбрать график/mu);
  assert.match(grid, /GridDND/u);
  assert.match(nextSteps, /get_chart_guide\(\{ section: "common" \}\)/u);
  assert.ok(cards.every(({ chooseWhen, sizes }) => chooseWhen && sizes.length));
  const title = 'Дашборд карточек графиков в сетке';
  assert.ok(nextSteps.includes(title));
  const { example } = await callJson('get_component_examples', {
    name: 'GridDND',
    title,
  });
  assert.match(example.code, /<GridDND\b/u);
});

test('общий раздел отдаёт настройки карточек и правила текста из выбранного индекса', async () => {
  const index = JSON.parse(
    fs.readFileSync(
      new URL('../data/component-index.json', import.meta.url),
      'utf8',
    ),
  );
  const common = await callJson('get_chart_guide', { section: 'common' });
  assert.match(common.commonProps, /^# Общие настройки карточек/mu);
  assert.deepEqual(common.textRules, index.charts.textRules);
  if (index.charts.textRules) {
    assert.ok(common.textRules.text.trim());
    assert.ok(common.textRules.notice.trim());
  }
});

test('руководство объясняет выбор режима и отдаёт контракт выбранного режима', async () => {
  const choice = await callJson('get_chart_guide', { card: 'TrendCard' });
  assert.equal(choice.card, 'TrendCard');
  assert.equal(choice.modeProp, 'variant');
  assert.ok(choice.chooseWhen?.trim());
  assert.deepEqual(choice.modes.map(({ mode }) => mode).sort(), [
    'change',
    'ends',
    'forecast',
    'pair',
    'scale',
  ]);
  assert.ok(choice.modes.every(({ summary }) => summary?.trim()));
  assert.equal(choice.props, undefined);

  const pair = await callJson('get_chart_guide', {
    card: 'TrendCard',
    mode: 'PAIR',
  });
  assert.equal(pair.mode, 'pair');
  assert.ok(!Object.hasOwn(pair, 'commonProps'));
  assert.ok(!Object.hasOwn(pair, 'textRules'));
  assert.match(pair.commonBrief, /better=/u);
  assert.match(pair.commonBrief, /loadState=/u);
  assert.doesNotMatch(pair.commonBrief, /^#/mu);
  assert.match(pair.nextSteps, /^get_chart_guide\(\{ section: "common" \}\)/u);
  assert.match(pair.importStatement, /TrendCard.+@daisforge\/ui/u);
  assert.equal(pair.props[0]?.name, 'variant');
  for (const [name, type] of [
    ['variant', '"pair"'],
    ['data', 'TrendPairData'],
  ]) {
    const prop = pair.props.find((entry) => entry.name === name);
    assert.equal(prop?.type, type);
    assert.equal(prop?.required, true);
  }
  assert.equal(
    pair.props.find(({ name }) => name === 'loadState')?.required,
    false,
  );
  assert.match(pair.types.TrendPairData, /TrendPairData/u);
  assert.match(pair.example.code, /<TrendCard\b[\s\S]*variant="pair"/u);
  assert.ok(pair.notes.length > 0);
  assert.match(pair.grid, /GridDND/u);
  assert.match(pair.nextSteps, /get_type.*GridDND/u);
});

test('карточка без вариантов отдаёт пропсы и поясняет лишний параметр mode', async () => {
  const kpi = await callJson('get_chart_guide', { card: 'KpiCard' });
  const withMode = await callJson('get_chart_guide', {
    card: 'KpiCard',
    mode: 'pair',
  });
  for (const name of ['title', 'value']) {
    assert.equal(kpi.props.find((prop) => prop.name === name)?.required, true);
  }
  assert.match(kpi.grid, /size="xs"[\s\S]*type: "s"/u);
  assert.match(withMode.warning, /KpiCard.+pair/u);
  assert.deepEqual(withMode.props, kpi.props);
  assert.deepEqual(withMode.example, kpi.example);
  assert.equal(withMode.mode, undefined);
});

test('руководство отклоняет неизвестную карточку, неизвестный режим и режим без карточки', async () => {
  for (const [args, expected] of [
    [{ card: 'MissingChartCard' }, /TrendCard/u],
    [{ card: 'TrendCard', mode: 'missing' }, /pair/u],
    [{ mode: 'pair' }, /card/u],
    [
      { section: 'common', card: 'KpiCard' },
      /section используется без card и mode/u,
    ],
    [
      { section: 'common', mode: 'pair' },
      /section используется без card и mode/u,
    ],
  ]) {
    const result = await client.callTool({
      name: 'get_chart_guide',
      arguments: args,
    });
    assert.equal(result.isError, true, JSON.stringify(args));
    assert.match(result.content[0].text, expected);
  }
});

test('общие инструменты ведут от карточек и режимов к руководству', async () => {
  const name = 'TrendCard';
  const component = await callJson('get_component', { name });
  assert.deepEqual(component.chartGuide, chartGuide({ card: name }));
  assert.deepEqual(
    component.ownProps.slice(0, 2).map((prop) => prop.split(/[?:]/u)[0]),
    ['variant', 'data'],
  );
  assert.match(component.nextSteps, /^get_chart_guide/u);

  const props = await callJson('get_component_props', { name });
  assert.deepEqual(props.chartGuide, component.chartGuide);
  assert.deepEqual(props.modes, component.modes);
  assert.equal(props.modes.prop, 'variant');
  assert.ok(props.modes.values.includes('pair'));
  assert.match(props.warning, /data.+variant/u);

  const examples = await callJson('get_component_examples', { name });
  assert.deepEqual(examples.chartGuide, component.chartGuide);
  const { categories } = await callJson('list_categories');
  assert.deepEqual(
    categories.find(({ category }) => category === 'Графики')?.chartGuide,
    chartGuide(),
  );

  const overview = await callJson('get_chart_guide');
  const catalog = await callJson('list_components', { category: 'Графики' });
  assert.deepEqual(
    catalog.items.map((card) => card.name).sort(),
    overview.cards.map((card) => card.name).sort(),
  );

  for (const query of ['график', 'доли категорий']) {
    const search = await callJson('search_components', { query });
    assert.deepEqual(search.chartGuide, chartGuide(), query);
  }
  const byMode = await callJson('search_components', {
    query: 'TrendCard pair',
  });
  const hit = byMode.results.find(
    (result) =>
      result.kind === 'feature' &&
      result.component === name &&
      result.feature === 'pair',
  );
  assert.deepEqual(hit?.chartGuide, chartGuide({ card: name, mode: 'pair' }));
  const byName = await callJson('search_components', { query: name });
  const chart = byName.results.find(
    (result) => result.kind === 'component' && result.name === name,
  );
  assert.equal(chart?.category, 'Графики');
  assert.ok(chart.chooseWhen);
  assert.equal(chart.chartGuide, undefined);
});

test('в общих инструментах обычные компоненты сохраняют прежний контракт', async () => {
  const name = 'Button';
  const component = await callJson('get_component', { name });
  const props = await callJson('get_component_props', { name });
  const examples = await callJson('get_component_examples', { name });
  for (const response of [component, props, examples]) {
    assert.equal(response.chartGuide, undefined);
    assert.equal(response.modes, undefined);
  }
  assert.equal(props.propVariants, undefined);
  assert.equal(props.propVariantsOmitted, undefined);
  assert.doesNotMatch(
    component.nextSteps,
    /get_documentation|get_chart_guide/u,
  );

  const result = await client.callTool({
    name: 'get_component',
    arguments: { name: 'LineChart' },
  });
  assert.equal(result.isError, true);
  assert.match(result.content[0].text, /get_chart_guide/u);
});
