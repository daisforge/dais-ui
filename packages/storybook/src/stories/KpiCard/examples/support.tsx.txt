import { KpiCard, type KpiPoint } from '@daisforge/ui';
import { useState } from 'react';

const supportRequests: readonly KpiPoint[] = [
  { label: 'авг', value: 91 },
  { label: 'сен', value: 94 },
  { label: 'окт', value: 89 },
  { label: 'ноя', value: 96 },
];

export function SupportIndicator() {
  const [period, setPeriod] = useState('2026-11');
  const november = period === '2026-11';

  return (
    <KpiCard
      title="Заявки в поддержку"
      subtitle="2026 год"
      value={november ? 96 : 89}
      unit="шт."
      headerSelect={{
        label: 'Период показателя',
        value: period,
        options: [
          { value: '2026-11', label: 'Ноябрь' },
          { value: '2026-10', label: 'Октябрь' },
        ],
        onChange: setPeriod,
      }}
      compare={
        november
          ? { base: 89, label: 'к октябрю' }
          : { base: 94, label: 'к сентябрю' }
      }
      better="down"
      series={november ? supportRequests : supportRequests.slice(0, 3)}
      toneColor
      onOpen={() => window.alert('Нажата стрелка шаблона')}
    />
  );
}
