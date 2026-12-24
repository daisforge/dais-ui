import {
  type CompositionCardData,
  TreemapCard,
} from '@ui-kit/components/Charts/ChartCards/TreemapCard';

// Строки таблицы: сумма расходов по статье.
const rows = [
  { code: 'payroll', article: 'Оплата труда', amount: 179 },
  { code: 'it', article: 'ИТ', amount: 90 },
  { code: 'rent', article: 'Аренда', amount: 50 },
  { code: 'marketing', article: 'Маркетинг', amount: 48 },
  { code: 'training', article: 'Обучение', amount: 12 },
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
  return <TreemapCard size="m" data={data} periodLabel="2026" />;
}
