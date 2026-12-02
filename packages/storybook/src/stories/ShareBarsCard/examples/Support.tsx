import { type CompositionCardData, ShareBarsCard } from '@daisforge/ui';
import { useState } from 'react';

const reports = [
  {
    title: 'Обращения по каналам',
    shortTitle: 'Обращения',
    period: 'Ноябрь',
    unit: 'шт.',
    previousTotal: 1100,
    comparisonLabel: 'к октябрю',
    items: [
      { id: 'chat', name: 'Чат', value: 540 },
      { id: 'phone', name: 'Телефон', value: 300 },
      { id: 'email', name: 'Почта', value: 180 },
      { id: 'portal', name: 'Портал', value: 120 },
      { id: 'office', name: 'Офис', value: 60 },
    ],
  },
  {
    title: 'Обращения по каналам',
    shortTitle: 'Обращения',
    period: 'Октябрь',
    unit: 'шт.',
    items: [
      { id: 'chat', name: 'Чат', value: 490 },
      { id: 'phone', name: 'Телефон', value: 280 },
      { id: 'email', name: 'Почта', value: 170 },
      { id: 'portal', name: 'Портал', value: 110 },
      { id: 'office', name: 'Офис', value: 50 },
    ],
  },
] as const satisfies readonly CompositionCardData[];

const options = reports.map(({ period }) => ({ label: period, value: period }));

export function Support() {
  const [period, setPeriod] = useState<string>(reports[0].period);
  const data = reports.find((report) => report.period === period) ?? reports[0];

  return (
    <ShareBarsCard
      data={data}
      size="m"
      digits={1}
      action={{
        label: 'Подробнее',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}
      headerSelect={{
        label: 'Период',
        value: data.period,
        options,
        onChange: setPeriod,
      }}
    />
  );
}
