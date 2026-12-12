import {
  type CompositionCardData,
  DonutCard,
} from '@ui-kit/components/Charts/ChartCards/DonutCard';

// Строки таблицы: сумма расходов по статье.
const rows = [
  { code: 'payroll', article: 'Оплата труда', amount: 179 },
  { code: 'it', article: 'ИТ', amount: 90 },
  { code: 'rent', article: 'Аренда', amount: 50 },
  { code: 'marketing', article: 'Маркетинг', amount: 48 },
];

const data: CompositionCardData = {
  title: 'Расходы по статьям',
  unit: 'млн ₽',
  items: rows.map((row) => ({
    id: row.code,
    name: row.article,
    value: row.amount,
  })),
};

export default function Example() {
  return <DonutCard size="s" data={data} periodLabel="2026" />;
}
