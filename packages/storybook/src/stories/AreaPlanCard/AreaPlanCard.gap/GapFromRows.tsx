import {
  AreaPlanCard,
  type GapAreaData,
} from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';

// Строки таблицы: факт и план каждого месяца, у будущих месяцев факта нет.
const rows: { month: string; done: number | null; target: number }[] = [
  { month: '2026-01', done: 110, target: 100 },
  { month: '2026-02', done: 92, target: 100 },
  { month: '2026-03', done: 104, target: 105 },
  { month: '2026-04', done: null, target: 110 },
];

const data: GapAreaData = {
  title: 'Обработано обращений',
  unit: 'шт.',
  year: 2026,
  currentMonth: 3,
  periods: rows.map((row) => ({
    month: Number(row.month.slice(5)),
    actual: row.done,
    plan: row.target,
  })),
};

export default function Example() {
  return <AreaPlanCard variant="gap" size="m" data={data} />;
}
