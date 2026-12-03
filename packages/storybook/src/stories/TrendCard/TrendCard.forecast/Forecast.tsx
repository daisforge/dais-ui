import { TrendCard } from '@daisforge/ui';

export default function Example() {
  return (
    <TrendCard
      variant="forecast"
      size="m"
      data={{
        title: 'Доля обращений, решённых в срок',
        unit: '%',
        year: 2026,
        currentMonth: 9,
        forecastMode: 'provided',
        periods: [
          { month: 7, actual: 87, plan: 89 },
          { month: 8, actual: 88, plan: 90 },
          { month: 9, actual: 91, plan: 91 },
          { month: 10, forecast: 92, plan: 92 },
          { month: 11, forecast: 94, plan: 93 },
          { month: 12, forecast: 95, plan: 94 },
        ],
      }}
    />
  );
}
