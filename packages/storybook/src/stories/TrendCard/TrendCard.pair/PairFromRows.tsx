import {
  TrendCard,
  type TrendPairData,
} from '@ui-kit/components/Charts/ChartCards/TrendCard';

// Строки таблицы, как после чтения CSV или ответа API.
const rows = [
  { month: '2026-01', name: 'янв', online: 1240, office: 1873 },
  { month: '2026-02', name: 'фев', online: 1315, office: 1790 },
  { month: '2026-03', name: 'мар', online: 1498, office: 1742 },
  { month: '2026-04', name: 'апр', online: 1604, office: 1688 },
];

const data: TrendPairData = {
  title: 'Заявки по каналам',
  year: 2026,
  unit: 'шт.',
  series: [{ name: 'Онлайн' }, { name: 'Офис' }],
  points: rows.map((row) => ({
    id: row.month,
    label: row.name,
    values: [row.online, row.office],
  })),
};

export default function Example() {
  return <TrendCard variant="pair" size="m" data={data} />;
}
