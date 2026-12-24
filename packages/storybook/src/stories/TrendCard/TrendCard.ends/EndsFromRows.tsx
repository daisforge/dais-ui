import {
  TrendCard,
  type TrendEndLabelsData,
} from '@ui-kit/components/Charts/ChartCards/TrendCard';

// Строки таблицы: по одной на месяц, темы в столбцах.
const rows = [
  { month: 'Январь', payments: 80, access: 62, delivery: 26 },
  { month: 'Февраль', payments: 90, access: 54, delivery: 30 },
  { month: 'Март', payments: 86, access: 60, delivery: 43 },
  { month: 'Апрель', payments: 97, access: 58, delivery: 36 },
];

const data: TrendEndLabelsData = {
  title: 'Обращения по темам',
  year: 2026,
  unit: 'шт.',
  periods: rows.map((row) => row.month),
  series: [
    { id: 'payments', label: 'Платежи', values: rows.map((r) => r.payments) },
    { id: 'access', label: 'Доступ', values: rows.map((r) => r.access) },
    { id: 'delivery', label: 'Доставка', values: rows.map((r) => r.delivery) },
  ],
  totalLabel: 'Все обращения',
};

export default function Example() {
  return <TrendCard variant="ends" size="m" data={data} />;
}
