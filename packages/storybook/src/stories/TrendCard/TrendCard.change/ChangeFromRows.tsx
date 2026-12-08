import {
  type TrendCalendarData,
  TrendCard,
} from '@ui-kit/components/Charts/ChartCards/TrendCard';

// Строки таблицы: месяц приходит датой, значение может отсутствовать.
const rows: { date: string; resolved: number | null }[] = [
  { date: '2026-01-31', resolved: 240 },
  { date: '2026-02-28', resolved: 210 },
  { date: '2026-03-31', resolved: 265 },
  { date: '2026-04-30', resolved: 290 },
  { date: '2026-05-31', resolved: null },
];

const data: TrendCalendarData = {
  title: 'Решённые обращения',
  label: 'Решено',
  year: 2026,
  unit: 'шт.',
  months: rows.map((row) => ({
    month: Number(row.date.slice(5, 7)),
    value: row.resolved,
  })),
};

export default function Example() {
  return <TrendCard variant="change" size="m" data={data} />;
}
