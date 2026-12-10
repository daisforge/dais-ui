import { DonutCard } from '@ui-kit/components/Charts/ChartCards/DonutCard';
import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { TrendCard } from '@ui-kit/components/Charts/ChartCards/TrendCard';
import {
  GridDND,
  GridDNDClassNames,
  type GridDNDItems,
} from '@ui-kit/components/GridDND';

const minColumn = 250;
const gap = 10;
const rowHeight = 280;
const minWidthFor = (columns: number) => columns * (minColumn + gap) - gap;
const maxGridWidth = 6 * 300 + 5 * gap;
const cols = { lg: 6, md: 5, sm: 4, xs: 3, xxs: 2 };
const breakpoints = {
  lg: minWidthFor(6) - 1,
  md: minWidthFor(5) - 1,
  sm: minWidthFor(4) - 1,
  xs: minWidthFor(3) - 1,
  xxs: 0,
};
const rowHeights = {
  lg: rowHeight,
  md: rowHeight,
  sm: rowHeight,
  xs: rowHeight,
  xxs: rowHeight,
};
const dashboardClass = 'chart-dashboard';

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
        <div
          style={{
            display: 'grid',
            gridTemplateRows: 'repeat(2, minmax(0, 1fr))',
            gap,
            height: '100%',
          }}
        >
          <KpiCard
            size="xs"
            stretch
            title="Обращения"
            value={1215}
            unit="шт."
            compare={{ base: 1100, label: 'к октябрю' }}
          />
          <KpiCard
            size="xs"
            stretch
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
          stretch
          data={{
            title: 'Обращения по каналам',
            year: 2026,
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
          stretch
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
    <div
      className={dashboardClass}
      style={{ maxWidth: '100%', overflowX: 'auto' }}
    >
      {/* У карточки свой фон и скругление, поэтому ячейку делаем прозрачной.
          Селектор ограничен этим дашбордом, чтобы не задеть другие GridDND на странице. */}
      <style>
        {`.${dashboardClass} .${GridDNDClassNames.gridItem} { background: transparent; box-shadow: none; border-radius: 0; overflow: visible; }`}
      </style>
      <GridDND
        items={items}
        containerStyle={{
          minWidth: minWidthFor(2),
          maxWidth: maxGridWidth,
          marginInline: 'auto',
        }}
        containerPadding={[0, 0]}
        margin={[gap, gap]}
        cols={cols}
        rowHeights={rowHeights}
        breakpoints={breakpoints}
        compactType={null}
        smartCompact={false}
        isDraggable={false}
        isResizable={false}
      >
        {({ id }) => (
          <div style={{ height: '100%' }}>
            <Card id={id} />
          </div>
        )}
      </GridDND>
    </div>
  );
}
