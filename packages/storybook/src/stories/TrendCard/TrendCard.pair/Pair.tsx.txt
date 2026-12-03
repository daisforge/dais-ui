import { TrendCard } from '@daisforge/ui';

export default function Example() {
  return (
    <TrendCard
      variant="pair"
      periodLabel="12–15 октября"
      data={{
        title: 'Обращения по каналам',
        unit: 'шт.',
        series: [{ name: 'Чат' }, { name: 'Телефон' }],
        points: [
          { id: '2026-10-12', label: '12 окт', values: [120, 94] },
          { id: '2026-10-13', label: '13 окт', values: [138, 82] },
          { id: '2026-10-14', label: '14 окт', values: [131, 105] },
          { id: '2026-10-15', label: '15 окт', values: [152, 108] },
        ],
      }}
    />
  );
}
