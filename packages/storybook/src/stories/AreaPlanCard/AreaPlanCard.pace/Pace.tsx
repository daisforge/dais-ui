import { AreaPlanCard } from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';

export default function Example() {
  return (
    <AreaPlanCard
      variant="pace"
      size="m"
      data={{
        title: 'Выручка',
        unit: 'млн ₽',
        year: 2026,
        currentMonth: 4,
        annualPlan: 600,
        periods: [
          { month: 1, actual: 46 },
          { month: 2, actual: 52 },
          { month: 3, actual: 55 },
          { month: 4, actual: 49 },
        ],
      }}
    />
  );
}
