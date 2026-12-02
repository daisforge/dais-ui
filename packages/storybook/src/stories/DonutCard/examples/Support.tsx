import { type CompositionCardData, DonutCard } from '@daisforge/ui';
import { useState } from 'react';

const reports = [
  {
    id: '2026-11',
    title: 'Обращения по каналам',
    shortTitle: 'Обращения',
    periodLabel: 'Ноябрь',
    unit: 'шт.',
    items: [
      { id: 'chat', name: 'Чат', value: 540 },
      { id: 'phone', name: 'Телефон', value: 300 },
      { id: 'email', name: 'Почта', value: 180 },
      { id: 'portal', name: 'Портал', value: 120 },
      { id: 'office', name: 'Офис', value: 60 },
    ],
  },
  {
    id: '2026-10',
    title: 'Обращения по каналам',
    shortTitle: 'Обращения',
    periodLabel: 'Октябрь',
    unit: 'шт.',
    items: [
      { id: 'chat', name: 'Чат', value: 490 },
      { id: 'phone', name: 'Телефон', value: 280 },
      { id: 'email', name: 'Почта', value: 170 },
      { id: 'portal', name: 'Портал', value: 110 },
      { id: 'office', name: 'Офис', value: 50 },
    ],
  },
] as const satisfies readonly (CompositionCardData & {
  id: string;
  periodLabel: string;
})[];

const options = reports.map(({ id, periodLabel }) => ({
  label: periodLabel,
  value: id,
}));

export function Support() {
  const [periodId, setPeriodId] = useState<string>(reports[0].id);
  const { id, periodLabel, ...data } =
    reports.find((report) => report.id === periodId) ?? reports[0];

  return (
    <DonutCard
      data={data}
      periodLabel={periodLabel}
      size="m"
      layout="list"
      digits={1}
      action={{
        label: 'Подробнее',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}
      headerSelect={{
        label: 'Период',
        value: id,
        options,
        onChange: setPeriodId,
      }}
    />
  );
}
