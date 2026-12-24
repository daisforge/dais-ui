import { TrendCard } from '@daisforge/ui';

export default function Example() {
  return (
    <TrendCard
      variant="scale"
      size="m"
      currentMonth={5}
      data={{
        title: 'Сумма продаж',
        label: 'Продажи',
        year: 2026,
        unit: 'млн ₽',
        months: [
          { month: 1, value: 42 },
          { month: 2, value: 38 },
          { month: 3, value: 47 },
          { month: 4, value: 50 },
          { month: 5, value: 45 },
        ],
      }}
    />
  );
}
