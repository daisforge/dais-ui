import { AreaPlanCard, type GapAreaData } from '@daisforge/ui';

const data: GapAreaData = {
  title: 'Обработано обращений',
  unit: 'шт.',
  year: 2027,
  currentMonth: 4,
  periods: [
    { month: 1, actual: 110, plan: 100 },
    { month: 2, actual: 0, plan: 100 },
    { month: 3, actual: 97, plan: 0 },
    { month: 4, actual: null, plan: 110 },
    { month: 5, actual: null, plan: 110 },
  ],
};

export function SupportReport() {
  return (
    <AreaPlanCard
      variant="gap"
      data={data}
      periodLabel={String(data.year)}
      size="s"
      action={{
        label: 'Действие шаблона «Обработано обращений»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}
    />
  );
}
