import type { TrendCardProps } from '@ui-kit/components/Charts/ChartCards/TrendCard';

import { templateActionSource } from '../ChartCards/showTemplateAction';

export type TrendReport = {
  label: string;
  value: string;
  props: TrendCardProps;
};

export type TrendReports = readonly [TrendReport, TrendReport];

export function trendSource(
  cards: ReadonlyArray<{ reports: TrendReports; label?: string }>,
) {
  const declarations = cards.map(
    ({ reports }, index) =>
      `const reports${index + 1} = ${JSON.stringify(
        reports,
        null,
        2,
      )} satisfies Reports;`,
  );
  const galleryCards = cards.map(
    ({ label }, index) => `      <div style={{ maxWidth: '100%' }}>
        <p>{${JSON.stringify(label)}}</p>
        <ExampleCard reports={reports${index + 1}} />
      </div>`,
  );

  return `import { TrendCard, type TrendCardProps } from '@daisforge/ui';
import { useState } from 'react';

type Report = { label: string; value: string; props: TrendCardProps };
type Reports = readonly [Report, Report];

${declarations.join('\n\n')}

function ExampleCard({ reports }: { reports: Reports }) {
  const [period, setPeriod] = useState(reports[0].value);
  const report = reports.find(({ value }) => value === period) ?? reports[0];
  const options = reports.map(({ label, value }) => ({ label, value }));

  return (
    <TrendCard
      {...report.props}
      periodLabel={report.label}
      action={${templateActionSource.action}}
      headerSelect={{ label: 'Период', value: report.value, options, onChange: setPeriod }}
    />
  );
}

export default function Example() {
  return (
${
  cards.length === 1
    ? '    <ExampleCard reports={reports1} />'
    : `    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 10 }}>
${galleryCards.join('\n')}
    </div>`
}
  );
}`;
}
