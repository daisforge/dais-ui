import {
  type TrendCalendarData,
  TrendCard,
} from '@ui-kit/components/Charts/ChartCards/TrendCard';

// Строки таблицы: месяц приходит датой, значение может отсутствовать.
const rows: { date: string; sales: number | null }[] = [
  { date: '2026-01-31', sales: 42 },
  { date: '2026-02-28', sales: 38 },
  { date: '2026-03-31', sales: 47 },
  { date: '2026-04-30', sales: 50 },
  { date: '2026-05-31', sales: 45 },
];

const data: TrendCalendarData = {
  title: 'Сумма продаж',
  label: 'Продажи',
  year: 2026,
  unit: 'млн ₽',
  months: rows.map((row) => ({
    month: Number(row.date.slice(5, 7)),
    value: row.sales,
  })),
};

export default function Example() {
  return <TrendCard variant="scale" size="m" data={data} />;
}
