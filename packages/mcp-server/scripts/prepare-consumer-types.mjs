import assert from 'node:assert/strict';
import fs from 'node:fs';

import { toToolResult } from '../dist/toolResponse.js';
import { getChartGuide } from '../dist/tools/getChartGuide.js';
import { getComponent } from '../dist/tools/getComponent.js';
import { getComponentExamples } from '../dist/tools/getComponentExamples.js';
import { getComponentProps } from '../dist/tools/getComponentProps.js';
import { getFeatureExamples } from '../dist/tools/getFeatureExamples.js';
import { getType } from '../dist/tools/getType.js';

const index = JSON.parse(
  fs.readFileSync(
    new URL('../data/component-index.json', import.meta.url),
    'utf8',
  ),
);
const metaDir = new URL('../../../generators/meta-info/', import.meta.url);
const { components: componentConfig } = JSON.parse(
  fs.readFileSync(new URL('config/meta-config.json', metaDir), 'utf8'),
);
const cases = [
  ['McpSpinnerWidth', 'Spinner', undefined, 'width'],
  ['McpDrawerFixedWidth', 'DrawerDF', 'Content', 'fixedWidth'],
  ['McpChipsOpened', 'AnalyticalWidget', 'Chips', 'opened'],
  ['McpTableFilterChange', 'TableFilterSelect', undefined, 'onChange'],
];
const declarations = cases.map(([alias, name, part, field]) => {
  const response = getComponentProps(index, { name, part });
  assert.equal(response.error, undefined);
  const prop = [...response.props, ...(response.inheritedProps || [])].find(
    (p) => p.name === field,
  );
  assert.ok(prop, `${name}.${field} missing`);
  assert.ok(!prop.type.endsWith('…'), `${name}.${field} truncated`);
  return `export type ${alias} = ${prop.type};`;
});
fs.mkdirSync(new URL('../.probe/', import.meta.url), { recursive: true });
fs.writeFileSync(
  new URL('../.probe/consumer-response-types.ts', import.meta.url),
  `${declarations.join('\n')}\n`,
);

// Компилируем тот же JSX и импорт, которые получит клиент MCP.
const forms = Object.values(index.components).filter(
  (component) => component.group === 'formComponents',
);
assert.ok(forms.length > 0);
const examplesToCheck = [
  ...forms.map(({ name }) => name),
  'TableFilterSelect',
  'TableContract',
];
const usageExamples = examplesToCheck.map((name) => {
  const response = getComponent(index, { name });
  assert.equal(response.error, undefined);
  assert.ok(response.importStatement, `${name}: нет импорта`);
  assert.ok(response.minimalUsage, `${name}: нет минимального примера`);
  return response;
});
fs.writeFileSync(
  new URL('../.probe/consumer-minimal-usage.tsx', import.meta.url),
  [
    ...usageExamples.map((response) => response.importStatement),
    ...usageExamples.map((response) => `void (${response.minimalUsage});`),
    '',
  ].join('\n'),
);

// Каждый пример компилируется целиком и в отдельном модуле, как в приложении.
const chartExamplesDir = new URL('../.probe/chart-examples/', import.meta.url);
fs.mkdirSync(chartExamplesDir, { recursive: true });

function writeExample(filename, { code }, label) {
  assert.ok(code?.trim(), label);
  assert.doesNotMatch(code, /(?:@ui-kit|@df-storybook|@storybook)\//u, label);
  fs.writeFileSync(new URL(`${filename}.tsx`, chartExamplesDir), code);
  return `import './chart-examples/${filename}';`;
}

// exact: false — у компонента есть и другие примеры, проверяем только заявленные.
function writeExamples(name, entries, getExamples, { exact = true } = {}) {
  const { titles: allTitles } = getExamples();
  const declared = entries.map(({ title }) => title);
  if (exact) {
    assert.deepEqual(allTitles, declared, name);
  } else {
    for (const title of declared) {
      assert.ok(allTitles.includes(title), `${name}: нет примера "${title}"`);
    }
  }
  const titles = exact ? allTitles : declared;
  assert.equal(
    new Set(titles.map((title) => title.toLowerCase())).size,
    titles.length,
    `${name}: повторяющиеся названия примеров`,
  );
  return titles.map((title, ordinal) => {
    const { example } = getExamples(title);
    const label = `${name} / ${title}`;
    assert.equal(example?.type, 'full-code', label);
    return writeExample(`${name}-${ordinal + 1}`, example, label);
  });
}

const segmentTitles = getComponentExamples(index, { name: 'Segment' }).titles;
const exampleImports = componentConfig.flatMap(
  ({ name, examples, extraExamples, features }) => [
    ...(examples
      ? writeExamples(name, examples, (title) =>
          getComponentExamples(index, { name, title }),
        )
      : []),
    ...(extraExamples
      ? writeExamples(
          `${name}-extra`,
          extraExamples,
          (title) => getComponentExamples(index, { name, title }),
          { exact: false },
        )
      : []),
    ...(features ?? []).flatMap(({ dir, examples: featureExamples }) => {
      if (!featureExamples) return [];
      const feature = dir.replace(`${name}.`, '');
      return writeExamples(`${name}-${feature}`, featureExamples, (title) =>
        getFeatureExamples(index, { component: name, feature, title }),
      );
    }),
  ],
);
exampleImports.push(
  ...writeExamples(
    'SegmentGroup',
    segmentTitles.slice(0, 2).map((title) => ({ title })),
    (title) => getComponentExamples(index, { name: 'Segment', title }),
    { exact: false },
  ),
);

for (const title of [
  'FilterActionsStory',
  'SimpleFiltersActionsStory',
  'WithUsefulKnowledge',
  'WithUnavailableKnowledge',
]) {
  const { example } = getComponentExamples(index, {
    name: 'FiltersActions',
    title,
  });
  exampleImports.push(writeExample(title, example, title));
}

// Show code добавляет preCode к render. Короткий mcpCode не содержит
// всех зависимостей демо и не выявит пропущенный импорт в полном примере.
const filtersDir = new URL(
  '../../storybook/src/stories/FiltersActions/',
  import.meta.url,
);
const { extractStoryExports, extractRenderBody } = await import(
  new URL('parsers/extractRender.js', metaDir).href
);
const { getFilterDemoPreCode } = await import(
  new URL('filterDemoSource.ts', filtersDir).href
);
const filterStories = extractStoryExports(
  fs.readFileSync(new URL('FiltersActions.stories.tsx', filtersDir), 'utf8'),
);
const preCodes = getFilterDemoPreCode(
  fs.readFileSync(new URL('filterDemo.tsx', filtersDir), 'utf8'),
);
for (const name of ['FilterActionsStory', 'SimpleFiltersActionsStory']) {
  const story = filterStories.find(({ exportName }) => exportName === name);
  assert.ok(story, name);
  const preCode = preCodes[story.objectText.match(/\bpreCode:\s*(\w+)/u)?.[1]];
  const render = extractRenderBody(story.objectText);
  assert.ok(preCode && render, `${name}: не удалось собрать Show code`);
  const code = `${preCode}const ExampleStory = ${render};\n`;
  exampleImports.push(writeExample(`${name}-full`, { code }, name));
}

// Каждая короткая карточка должна компилироваться со своим импортом.
for (const name of [
  'FiltersActions',
  'Segment',
  'SegmentGroup',
  'SegmentItem',
  'SegmentProvider',
]) {
  const card = getComponent(index, { name });
  assert.equal(card.error, undefined);
  assert.ok(card.importStatement && card.minimalUsage, name);
  exampleImports.push(
    writeExample(
      `${name}-minimal`,
      { code: `${card.importStatement}\nvoid (${card.minimalUsage});\n` },
      name,
    ),
  );
}

// Проверяем ровно тот ответ, который получает потребитель. Бюджетирование не должно
// скрывать пример и превращать ответ в raw.
const { cards } = JSON.parse(
  toToolResult(getChartGuide(index)).content[0].text,
);
assert.ok(cards?.length, 'get_chart_guide: нет списка карточек');
const guideImports = cards.flatMap(({ name: card, modes = [undefined] }) =>
  modes.map((mode) => {
    const label = [card, mode].filter(Boolean).join('/');
    const result = toToolResult(getChartGuide(index, { card, mode }));
    assert.equal(result.isError, undefined, label);
    const { example } = JSON.parse(result.content[0].text);
    assert.ok(example?.title, label);
    assert.match(example.code, /\brows\b/u, label);
    return writeExample(`Guide-${label.replace('/', '-')}`, example, label);
  }),
);

const grid = getComponentExamples(index, {
  name: 'GridDND',
  title: 'Дашборд карточек графиков в сетке',
});
assert.equal(grid.example?.type, 'full-code');
assert.match(grid.example.code, /<GridDND\b/u);
const gridImport = writeExample('Guide-GridDND', grid.example, 'GridDND');

// Используем тип, который подсказал get_component_props, и его публичный импорт.
const pendingExamples = componentConfig
  .filter(({ category }) => category === 'Charts')
  .flatMap(({ name }) => {
    const { propsTypeName } = getComponentProps(index, { name });
    const type = getType(index, { name: propsTypeName });
    assert.equal(type.error, undefined);
    assert.ok(type.importStatement, propsTypeName);
    return [
      type.importStatement,
      `void ({ loadState: 'loading' } satisfies ${propsTypeName});`,
    ];
  });
fs.writeFileSync(
  new URL('../.probe/consumer-chart-examples.ts', import.meta.url),
  `${[...exampleImports, ...guideImports, gridImport, ...pendingExamples].join(
    '\n',
  )}\n`,
);
