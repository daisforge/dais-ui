import { DonutCard } from '@ui-kit/components/Charts/ChartCards/DonutCard';
import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { TrendCard } from '@ui-kit/components/Charts/ChartCards/TrendCard';
import {
  GridDND,
  GridDNDClassNames,
  type GridDNDItems,
} from '@ui-kit/components/GridDND';
import { useLayoutEffect, useRef, useState } from 'react';

const cell = 250;
const gap = 10;
const widthFor = (columns: number) => columns * (cell + gap) - gap;
const gridWidths = { lg: widthFor(4), md: widthFor(3), sm: widthFor(2) };
const availableWidths = [gridWidths.lg, gridWidths.md, gridWidths.sm];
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
  const areaRef = useRef<HTMLDivElement>(null);
  const [gridWidth, setGridWidth] = useState(gridWidths.lg);

  useLayoutEffect(() => {
    const area = areaRef.current;
    if (!area) return undefined;

    // Выбираем число колонок по внешней области и сохраняем ширину ячейки.
    const updateWidth = () => {
      const { clientWidth } = area;
      const fittingWidth = availableWidths.find(
        (width) => width <= clientWidth,
      );
      setGridWidth(fittingWidth ?? gridWidths.sm);
    };
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={areaRef}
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
        containerStyle={{ width: gridWidth, marginInline: 'auto' }}
        containerPadding={[0, 0]}
        margin={[gap, gap]}
        cols={{ lg: 4, md: 3, sm: 2 }}
        rowHeights={{ lg: cell, md: cell, sm: cell }}
        breakpoints={{ lg: gridWidths.lg - 1, md: gridWidths.md - 1, sm: 0 }}
        compactType={null}
        smartCompact={false}
        isDraggable={false}
        isResizable={false}
      >
        {({ id }) => <Card id={id} />}
      </GridDND>
    </div>
  );
}
