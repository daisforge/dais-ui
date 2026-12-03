import { type TrendCalendarData, TrendCard } from '@daisforge/ui';

const resolutionRate: TrendCalendarData = {
  title: 'Доля решённых обращений',
  year: 2026,
  unit: '%',
  label: 'Решено обращений',
  months: [
    { month: 1, value: 75 },
    { month: 2, value: 78 },
    { month: 3, value: 81 },
    { month: 4, value: null },
    { month: 5, value: 85 },
    { month: 6, value: 87 },
  ],
};

export function SupportTrends() {
  const action = {
    label: 'Подробнее',
    onClick: () => window.alert('Нажата стрелка шаблона'),
  };
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <TrendCard
        variant="ends"
        periodLabel="2026"
        action={action}
        data={{
          title: 'Обращения по неделям',
          year: 2026,
          unit: 'шт.',
          periods: ['Нед. 1', 'Нед. 2', 'Нед. 3', 'Нед. 4'],
          series: [
            { id: 'chat', label: 'Чат', values: [71, 74, 83, 91] },
            { id: 'phone', label: 'Телефон', values: [84, 79, null, 86] },
          ],
          comparisonLabel: 'к первой неделе',
        }}
      />
      <TrendCard
        variant="change"
        data={resolutionRate}
        periodLabel={String(resolutionRate.year)}
        currentMonth={5}
        action={action}
      />
      <TrendCard
        variant="scale"
        data={resolutionRate}
        periodLabel={String(resolutionRate.year)}
        currentMonth={6}
        action={action}
      />
    </div>
  );
}
