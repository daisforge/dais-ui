import { DonutCard } from '@ui-kit/components/Charts/ChartCards/DonutCard';
import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { TrendCard } from '@ui-kit/components/Charts/ChartCards/TrendCard';
import {
  GridDND,
  GridDNDClassNames,
  type GridDNDItems,
} from '@ui-kit/components/GridDND';

const cell = 250;
const gap = 10;
const widthFor = (columns: number) => columns * (cell + gap) - gap;

// Порядок чтения слева направо и сверху вниз. type элемента равен size карточки.
const items: GridDNDItems[] = [
  { id: 'kpi-pair', type: 's' },
  { id: 'requests-trend', type: 'm' },
  { id: 'requests-by-topic', type: 's' },
];

function Card({ id }: { id: string }) {
  switch (id) {
    case 'kpi-pair':
      // Две KpiCard размера xs занимают один слот s.
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap }}>
          <KpiCard
            size="xs"
            title="Обращения"
            value={1215}
            unit="шт."
            compare={{ base: 1100, label: 'к октябрю' }}
          />
          <KpiCard
            size="xs"
            title="Решено в срок"
            value={91}
            unit="%"
            plan={95}
          />
        </div>
      );
    case 'requests-trend':
      return (
        <TrendCard
          variant="pair"
          size="m"
          data={{
            title: 'Обращения по каналам',
            unit: 'шт.',
            series: [{ name: 'Чат' }, { name: 'Телефон' }],
            points: [
              { id: '2026-08', label: 'авг', values: [412, 305] },
              { id: '2026-09', label: 'сен', values: [455, 298] },
              { id: '2026-10', label: 'окт', values: [498, 287] },
              { id: '2026-11', label: 'ноя', values: [552, 263] },
            ],
          }}
        />
      );
    case 'requests-by-topic':
      return (
        <DonutCard
          size="s"
          periodLabel="Ноябрь 2026"
          data={{
            title: 'Обращения по темам',
            shortTitle: 'Темы',
            unit: 'шт.',
            items: [
              { id: 'payments', name: 'Платежи', value: 420 },
              { id: 'access', name: 'Доступ', value: 310 },
              { id: 'delivery', name: 'Доставка', value: 285 },
            ],
          }}
        />
      );
    default:
      return null;
  }
}

export default function Example() {
  return (
    <div style={{ width: widthFor(4), maxWidth: '100%' }}>
      {/* У карточки свой фон и скругление, поэтому ячейку делаем прозрачной. */}
      <style>
        {`.${GridDNDClassNames.gridItem} { background: transparent; box-shadow: none; border-radius: 0; overflow: visible; }`}
      </style>
      <GridDND
        items={items}
        containerStyle={{ width: widthFor(4) }}
        containerPadding={[0, 0]}
        margin={[gap, gap]}
        cols={{ lg: 4, md: 3, sm: 2 }}
        rowHeights={{ lg: cell, md: cell, sm: cell }}
        breakpoints={{ lg: widthFor(4) - 1, md: widthFor(3) - 1, sm: 0 }}
        isDraggable={false}
        isResizable={false}
      >
        {({ id }) => <Card id={id} />}
      </GridDND>
    </div>
  );
}
