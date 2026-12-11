import {
  GridDND,
  GridDNDClassNames,
  type GridDNDItems,
  type GridDNDRef,
} from '@ui-kit/components/GridDND';
import React, { useCallback, useRef } from 'react';
import styled from 'styled-components';

const minColumn = 250;
const gap = 10;
const rowHeight = 280;
type Columns = 2 | 3 | 4 | 5 | 6;
// Ширина, с которой помещается столько колонок по 250 px: 510, 770, 1030, 1290, 1550
const minWidthFor = (columns: Columns) => columns * (minColumn + gap) - gap;
// Шесть колонок по 300 px: на экране 1920 сетка 1850 px и поля по 35 px. Шире сетка стоит по центру
const maxGridWidth = 6 * 300 + 5 * gap;
// Сетка включает брейкпоинт, когда её ширина строго больше порога
const breakpoints = {
  lg: minWidthFor(6) - 1,
  md: minWidthFor(5) - 1,
  sm: minWidthFor(4) - 1,
  xs: minWidthFor(3) - 1,
  xxs: 0,
};
const cols = { lg: 6, md: 5, sm: 4, xs: 3, xxs: 2 } as const;
const rowHeights = {
  lg: rowHeight,
  md: rowHeight,
  sm: rowHeight,
  xs: rowHeight,
  xxs: rowHeight,
};

function getColumnCount(width: number): Columns {
  if (width > breakpoints.lg) return cols.lg;
  if (width > breakpoints.md) return cols.md;
  if (width > breakpoints.sm) return cols.sm;
  if (width > breakpoints.xs) return cols.xs;
  return cols.xxs;
}

export const dashboardGridConfig = {
  breakpoints,
  cols,
  gap,
  getColumnCount,
  maxGridWidth,
  minWidthFor,
  rowHeights,
};

// Порядки раскладки «Главный график». id виджетов задаёт экран
const orders: Record<Columns, string[]> = {
  6: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
  5: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
  4: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
  3: ['l1', 's1', 's2', 's3', 'm1', 's4', 'm2'],
  2: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
};
const sizes: Partial<Record<string, GridDNDItems['type']>> = {
  l1: 'l',
  m1: 'm',
  m2: 'm',
}; // остальные s
// Начальный порядок для 6 колонок
const items: GridDNDItems[] = orders[6].map((id) => ({
  id,
  type: sizes[id] ?? 's',
}));

// Прокрутка вбок, когда места меньше 510 px. Стили ячейки сброшены: фон и скругление у карточки
const GridScroll = styled.div`
  overflow-x: auto;

  .${GridDNDClassNames.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }
`;

/**
 * Сетка тянется по ширине области: колонки шире 250 px, ряд 280 px.
 * Карточки в renderWidget передают stretch, чтобы они заполняли ячейку.
 */
export function DashboardGrid({
  renderWidget,
}: {
  renderWidget: (id: string) => React.ReactNode;
}) {
  const gridRef = useRef<GridDNDRef>(null);
  const activeColumns = useRef<Columns>(6);

  // Сетка сообщает новую ширину, экран передаёт порядок для нового числа колонок
  const updateOrder = useCallback((width: number) => {
    const next = getColumnCount(width);
    if (activeColumns.current === next || !gridRef.current) return;
    activeColumns.current = next;
    gridRef.current.api.setOrder(orders[next]);
  }, []);

  return (
    <GridScroll>
      <GridDND
        ref={gridRef}
        items={items}
        containerStyle={{
          minWidth: minWidthFor(2),
          maxWidth: maxGridWidth,
          marginInline: 'auto',
        }}
        containerPadding={[0, 0]}
        breakpoints={breakpoints}
        cols={cols}
        rowHeights={rowHeights}
        margin={[gap, gap]}
        compactType={null}
        smartCompact={false}
        isDraggable={false}
        isResizable={false}
        onWidthChange={updateOrder}
      >
        {({ id }) => <div style={{ height: '100%' }}>{renderWidget(id)}</div>}
      </GridDND>
    </GridScroll>
  );
}
