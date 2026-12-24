import { AreaPlanCard } from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';

export default function Example() {
  return (
    <AreaPlanCard
      variant="gap"
      size="m"
      data={{
        title: 'Обработано обращений',
        unit: 'шт.',
        year: 2026,
        currentMonth: 3,
        periods: [
          { month: 1, actual: 110, plan: 100 },
          { month: 2, actual: 92, plan: 100 },
          { month: 3, actual: 104, plan: 105 },
          { month: 4, actual: null, plan: 110 },
        ],
      }}
    />
  );
}
