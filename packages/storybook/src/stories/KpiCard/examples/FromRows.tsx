import {
  KpiCard,
  type KpiPoint,
} from '@ui-kit/components/Charts/ChartCards/KpiCard';

// Строки таблицы: выручка по месяцам, последняя строка — текущий месяц.
const rows = [
  { month: 'авг', revenue: 112 },
  { month: 'сен', revenue: 118 },
  { month: 'окт', revenue: 121 },
  { month: 'ноя', revenue: 133 },
];

const series: KpiPoint[] = rows.map((row) => ({
  label: row.month,
  value: row.revenue,
}));
const current = rows[rows.length - 1];
const previous = rows[rows.length - 2];

export default function Example() {
  if (!current || !previous) return null;

  return (
    <KpiCard
      size="s"
      title="Выручка"
      value={current.revenue}
      unit="млн ₽"
      compare={{ base: previous.revenue, label: 'к октябрю' }}
      series={series}
    />
  );
}
