import { TrendCard } from '@daisforge/ui';

export default function Example() {
  return (
    <TrendCard
      variant="change"
      size="m"
      data={{
        title: 'Решённые обращения',
        label: 'Решено',
        year: 2026,
        unit: 'шт.',
        months: [
          { month: 1, value: 240 },
          { month: 2, value: 210 },
          { month: 3, value: 265 },
          { month: 4, value: 290 },
        ],
      }}
    />
  );
}
