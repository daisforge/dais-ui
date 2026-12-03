import assert from 'node:assert/strict';
import fs from 'node:fs';

import { getComponent } from '../dist/tools/getComponent.js';
import { getComponentExamples } from '../dist/tools/getComponentExamples.js';
import { getComponentProps } from '../dist/tools/getComponentProps.js';
import { getDocumentation } from '../dist/tools/getDocumentation.js';
import { getFeatureExamples } from '../dist/tools/getFeatureExamples.js';

const index = JSON.parse(
  fs.readFileSync(
    new URL('../data/component-index.json', import.meta.url),
    'utf8',
  ),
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
const chartCards = [
  'AreaPlanCard',
  'DonutCard',
  'KpiCard',
  'PeriodPlanCard',
  'ShareBarsCard',
  'TreemapCard',
  'TrendCard',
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

function writeExamples(name, getExamples) {
  const { titles } = getExamples();
  assert.ok(titles?.length, `${name}: нет примеров`);
  assert.equal(
    new Set(titles.map((title) => title.toLowerCase())).size,
    titles.length,
    `${name}: повторяющиеся названия примеров`,
  );
  return titles.map((title, ordinal) => {
    const { example } = getExamples(title);
    const label = `${name} / ${title}`;
    assert.equal(example?.type, 'full-code', label);
    assert.ok(example.code?.trim(), label);
    assert.doesNotMatch(
      example.code,
      /(?:@ui-kit|@df-storybook|@storybook)\//,
      label,
    );
    const filename = `${name}-${ordinal + 1}.tsx`;
    fs.writeFileSync(new URL(filename, chartExamplesDir), example.code);
    return `import './chart-examples/${filename.slice(0, -4)}';`;
  });
}

const chartImports = chartCards.flatMap((name) => {
  const component = getComponent(index, { name });
  assert.equal(component.error, undefined);
  return [
    ...writeExamples(name, (title) =>
      getComponentExamples(index, { name, title }),
    ),
    ...component.features.flatMap(({ feature }) =>
      writeExamples(`${name}-${feature}`, (title) =>
        getFeatureExamples(index, { component: name, feature, title }),
      ),
    ),
  ];
});
const layout = getDocumentation(index, {
  name: 'Графики/Аналитические шаблоны/Компоновка',
});
const layoutCode = layout.text?.match(/^```tsx\n([\s\S]*?)^```$/m)?.[1];
assert.ok(
  layoutCode,
  'Компоновка: нет полного примера GridDND в документации MCP',
);
fs.writeFileSync(new URL('AnalyticsGrid.tsx', chartExamplesDir), layoutCode);
chartImports.push("import './chart-examples/AnalyticsGrid';");

fs.writeFileSync(
  new URL('../.probe/consumer-chart-examples.ts', import.meta.url),
  `${chartImports.join('\n')}\n`,
);
