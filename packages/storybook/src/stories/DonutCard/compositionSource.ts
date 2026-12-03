import type { CompositionCardData } from '@ui-kit/components/Charts/ChartCards/DonutCard';

import { templateActionSource } from '../ChartCards/showTemplateAction';
import {
  type CompositionReport,
  type CompositionScenario,
  compositionScenarios,
} from './compositionData';
import type { CompositionExample } from './CompositionShowcase';

type CompositionCardName = 'DonutCard' | 'ShareBarsCard' | 'TreemapCard';

function chartCardElement(
  component: CompositionCardName | 'ExampleCard',
  props: object,
  expressions: Record<string, string>,
) {
  const values = Object.fromEntries(
    Object.entries(props).map(([name, value]) => [
      name,
      JSON.stringify(value, null, 2),
    ]),
  );
  const attributes = Object.entries({ ...values, ...expressions })
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => `  ${name}={${value}}`);
  return [`<${component}`, ...attributes, '/>'].join('\n');
}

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

function reportSource({ id, label, data }: CompositionReport) {
  return [
    '{',
    `  id: ${JSON.stringify(id)},`,
    `  label: ${JSON.stringify(label)},`,
    `  data: ${dataSource(data, '    ')},`,
    '}',
  ].join('\n  ');
}

export function compositionPlaygroundSource(
  component: CompositionCardName,
  scenario: CompositionScenario,
  periodSelect: boolean,
  props: object,
) {
  const versions = compositionScenarios[scenario];
  const [first] = versions;
  const totalPeriod = component === 'ShareBarsCard';
  const importCard = `import { ${component}, type CompositionCardData } from '@daisforge/ui';`;
  const attributes: Record<string, string> = {
    data:
      periodSelect && totalPeriod ? '{ ...data, period: periodLabel }' : 'data',
    periodLabel: periodSelect ? 'periodLabel' : JSON.stringify(first.label),
    ...templateActionSource,
  };
  if (periodSelect) {
    attributes.headerSelect =
      '{ label: "Период", value: report.id, options, onChange: setPeriodId }';
  }
  const card = chartCardElement(component, props, attributes).replace(
    /^/gm,
    '    ',
  );
  if (!periodSelect) {
    return `${importCard}

const data: CompositionCardData = ${dataSource(
      totalPeriod ? { ...first.data, period: first.label } : first.data,
    )};

export function Example() {
  return (
${card}
  );
}`;
  }

  return `${importCard}
import { useState } from 'react';

const periods = [
  ${versions.map(reportSource).join(',\n  ')},
] as const satisfies readonly { id: string; label: string; data: CompositionCardData }[];

const options = periods.map(({ id, label }) => ({ label, value: id }));

export function Example() {
  const [periodId, setPeriodId] = useState<string>(periods[0].id);
  const report = periods.find(({ id }) => id === periodId) ?? periods[0];
  const { data, label: periodLabel } = report;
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
        .map(reportSource)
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

type Report = { id: string; label: string; data: CompositionCardData };
type CompositionPeriods = readonly [Report, ...Report[]];

${declarations.join('\n\n')}

function ExampleCard({
  versions,
  ...props
}: Omit<${component}Props, 'data' | 'periodLabel' | 'headerSelect' | 'action'> & {
  versions: CompositionPeriods;
}) {
  const [periodId, setPeriodId] = useState(versions[0].id);
  const report = versions.find(({ id }) => id === periodId) ?? versions[0];
  const { data, label: periodLabel } = report;
  const options = versions.map(({ id, label }) => ({ label, value: id }));
  return (
    <${component}
      {...props}
      data={${
        component === 'ShareBarsCard'
          ? '{ ...data, period: periodLabel }'
          : 'data'
      }}
      periodLabel={periodLabel}
      headerSelect={versions.length > 1 ? { label: 'Период', value: report.id, options, onChange: setPeriodId } : undefined}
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
