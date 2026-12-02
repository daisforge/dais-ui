import { chartCardElement } from '@df-storybook/utils/chartCardSource';
import type { CompositionCardData } from '@ui-kit/components/DonutCard';

import { templateActionSource } from '../ChartCards/showTemplateAction';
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
  const attributes: Record<string, string> = {
    data: 'data',
    ...templateActionSource,
  };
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
  const datasets = Array.from(
    new Set(examples.map(({ versions }) => versions)),
  );
  const declarations = datasets.map(
    (versions, index) =>
      `const periods${index + 1}: CompositionPeriods = [\n  ${versions
        .map((data) => dataSource(data, '  '))
        .join(',\n  ')},\n];`,
  );
  const cards = examples.map(({ label, versions, props }) => {
    const card = chartCardElement('ExampleCard', props, {
      versions: `periods${datasets.indexOf(versions) + 1}`,
    }).replace(/^/gm, '        ');
    return `      <figure style={{ margin: 0 }}>
        <figcaption style={{ marginBottom: 8 }}>{${JSON.stringify(
          label,
        )}}</figcaption>
${card}
      </figure>`;
  });

  return `import { ${component}, type ${component}Props, type CompositionCardData } from '@daisforge/ui';
import { useState } from 'react';

type PeriodData = CompositionCardData & { period: string };
type CompositionPeriods = readonly [PeriodData, ...PeriodData[]];

${declarations.join('\n\n')}

function ExampleCard({
  versions,
  ...props
}: Omit<${component}Props, 'data' | 'headerSelect' | 'action'> & {
  versions: CompositionPeriods;
}) {
  const [period, setPeriod] = useState(versions[0].period);
  const data = versions.find((version) => version.period === period) ?? versions[0];
  const options = versions.map(({ period }) => ({ label: period, value: period }));
  return (
    <${component}
      {...props}
      data={data}
      headerSelect={versions.length > 1 ? { label: 'Период', value: period, options, onChange: setPeriod } : undefined}
      action={${templateActionSource.action}}
    />
  );
}

export function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
${cards.join('\n')}
    </div>
  );
}`;
}
