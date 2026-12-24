import { TrendCard } from '@daisforge/ui';

export default function Example() {
  return (
    <TrendCard
      variant="ends"
      size="m"
      data={{
        title: 'Обращения по теме',
        year: 2026,
        unit: 'шт.',
        periods: ['Январь', 'Февраль', 'Март', 'Апрель'],
        series: [
          { id: 'payments', label: 'Платежи', values: [80, 90, 86, 97] },
          { id: 'access', label: 'Доступ', values: [62, 54, 60, 58] },
          { id: 'delivery', label: 'Доставка', values: [26, 30, 43, 36] },
        ],
        totalLabel: 'Все обращения',
      }}
    />
  );
}
