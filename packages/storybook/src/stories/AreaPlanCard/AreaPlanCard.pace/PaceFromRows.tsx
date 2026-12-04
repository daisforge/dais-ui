import {
  AreaPlanCard,
  type PaceAreaData,
} from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';

// Строки таблицы: факт по месяцам с января, пустая ячейка приходит как null.
const rows: { month: string; revenue: number | null }[] = [
  { month: '2026-01', revenue: 46 },
  { month: '2026-02', revenue: 52 },
  { month: '2026-03', revenue: 55 },
  { month: '2026-04', revenue: 49 },
];

const data: PaceAreaData = {
  title: 'Выручка',
  unit: 'млн ₽',
  year: 2026,
  currentMonth: 4,
  annualPlan: 600,
  periods: rows.map((row) => ({
    month: Number(row.month.slice(5)),
    actual: row.revenue,
  })),
};

export default function Example() {
  return <AreaPlanCard variant="pace" size="m" data={data} />;
}
