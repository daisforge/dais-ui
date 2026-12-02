import { chartCardElement } from '@df-storybook/utils/chartCardSource';
import type { CompositionCardData } from '@ui-kit/components/DonutCard';

import {
  type CompositionScenario,
  compositionScenarios,
} from './compositionData';
import type { CompositionExample } from './CompositionShowcase';

type CompositionCardName = 'DonutCard' | 'ShareBarsCard';

function dataSource({ items, ...data }: CompositionCardData, indent = '') {
  const fields = Object.entries(data).map(
    ([name, value]) => `  ${name}: ${JSON.stringify(value)},`,
  );
  const itemLines = items.map(({ id, name, value, color }) => {
    const colorProp =
      color === undefined ? '' : `, color: ${JSON.stringify(color)}`;
    return `    { id: ${JSON.stringify(id)}, name: ${JSON.stringify(
      name,
    )}, value: ${value}${colorProp} },`;
  });
  return ['{', ...fields, '  items: [', ...itemLines, '  ],', '}'].join(
    `\n${indent}`,
  );
}

export function compositionPlaygroundSource(
  component: CompositionCardName,
  scenario: CompositionScenario,
  periodSelect: boolean,
  props: object,
) {
  const versions = compositionScenarios[scenario];
  const importCard = `import { ${component}, type CompositionCardData } from '@daisforge/ui';`;
  const attributes: Record<string, string> = { data: 'data' };
  if (periodSelect) {
    attributes.headerSelect =
      '{ label: "Период", value: data.period, options, onChange: setPeriod }';
  }
  const card = chartCardElement(component, props, attributes).replace(
    /^/gm,
    '    ',
  );
  if (!periodSelect) {
    return `${importCard}

const data: CompositionCardData = ${dataSource(versions[0])};

export function Example() {
  return (
${card}
  );
}`;
  }

  return `${importCard}
import { useState } from 'react';

const periods = [
  ${versions.map((data) => dataSource(data, '  ')).join(',\n  ')},
] as const satisfies readonly CompositionCardData[];

const options = periods.map(({ period }) => ({ label: period, value: period }));

export function Example() {
  const [period, setPeriod] = useState<string>(periods[0].period);
  const data = periods.find((item) => item.period === period) ?? periods[0];
  return (
${card}
  );
}`;
}

export function compositionShowcaseSource(
  component: CompositionCardName,
  examples: ReadonlyArray<CompositionExample<object>>,
) {
  const datasets = [...new Set(examples.map(({ data }) => data))];
  const names = datasets.map((_, index) =>
    datasets.length === 1 ? 'data' : `data${index + 1}`,
  );
  const declarations = datasets.map(
    (data, index) =>
      `const ${names[index]}: CompositionCardData = ${dataSource(data)};`,
  );
  const cards = examples.map(({ label, data, props }) => {
    const dataName = names[datasets.indexOf(data)];
    const card = chartCardElement(component, props, {
      data: dataName ?? 'data',
    }).replace(/^/gm, '        ');
    return `      <figure style={{ margin: 0 }}>
        <figcaption style={{ marginBottom: 8 }}>{${JSON.stringify(
          label,
        )}}</figcaption>
${card}
      </figure>`;
  });

  return `import { ${component}, type CompositionCardData } from '@daisforge/ui';

${declarations.join('\n\n')}

export function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
${cards.join('\n')}
    </div>
  );
}`;
}
