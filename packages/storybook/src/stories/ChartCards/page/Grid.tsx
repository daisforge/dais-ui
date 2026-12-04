// Сетка дашборда. Повторяет историю «В фокусе»
// (packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx):
// ячейка 250 px, зазор 10 px, 4, 3 или 2 колонки, свой порядок на каждую ширину,
// на узком окне прокрутка вбок. Ширину колонки страницы задаёт число колонок сетки.
import {
  GridDND,
  GridDNDClassNames,
  type GridDNDItems,
  type GridDNDRef,
} from '@ui-kit/components/GridDND';
import { outlineAccent } from '@ui-kit/tokens';
import { createSafeResizeObserver } from '@ui-kit/utils';
import React, {
  type ReactNode,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import styled from 'styled-components';

export type Columns = 2 | 3 | 4;
export type WidgetSize = 's' | 'm' | 'l';

const cellSize = 250;
const gap = 10;
const gridColumns = { lg: 4, md: 3, sm: 2 } as const;
const gridWidthFor = (columns: number) => columns * (cellSize + gap) - gap;
const gridWidths = {
  2: gridWidthFor(2),
  3: gridWidthFor(3),
  4: gridWidthFor(4),
};
// react-grid-layout включает брейкпоинт при ширине строго больше порога.
const breakpoints = { lg: gridWidths[4] - 1, md: gridWidths[3] - 1, sm: 0 };
const rowHeights = { lg: cellSize, md: cellSize, sm: cellSize };

function getColumnCount(width: number): Columns {
  if (width >= gridWidths[4]) return 4;
  if (width >= gridWidths[3]) return 3;
  return 2;
}

const GridScroll = styled.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  &:focus-visible {
    outline: 2px solid ${outlineAccent};
    outline-offset: -2px;
  }

  .${GridDNDClassNames.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }

  [data-widget] {
    height: 100%;
  }
`;

export const gridWidthOf = (columns: Columns) => gridWidths[columns];

/** Число колонок по ширине области контента. Им же задаётся ширина колонки страницы. */
export function useGridColumns() {
  const ref = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState<Columns>(4);
  const [isNarrow, setIsNarrow] = useState(false);
  useLayoutEffect(() => {
    const content = ref.current;
    if (!content) return undefined;
    const measure = () => {
      const { clientWidth } = content;
      setColumns(getColumnCount(clientWidth));
      setIsNarrow(clientWidth < gridWidths[2]);
    };
    measure();
    const observer = createSafeResizeObserver(measure);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);
  return { ref, columns, isNarrow };
}

export interface DashboardGridProps {
  /** Порядок виджетов для 4, 3 и 2 колонок. */
  order: Record<Columns, string[]>;
  /** Размер каждого виджета. Пара XS занимает ячейку S. */
  sizes: Record<string, WidgetSize>;
  /** Рисует карточку по id. */
  render: (id: string) => ReactNode;
}

export function DashboardGrid({
  order,
  sizes,
  render,
  columns,
  isNarrow,
}: DashboardGridProps & { columns: Columns; isNarrow: boolean }) {
  const gridRef = useRef<GridDNDRef>(null);
  const activeColumns = useRef<Columns>(4);

  const items: GridDNDItems[] = useMemo(
    () => order[4].map((id) => ({ id, type: sizes[id] ?? 's' })),
    [order, sizes],
  );

  const updateOrder = useCallback(
    (width: number) => {
      const next = getColumnCount(width);
      if (activeColumns.current === next || !gridRef.current) return;
      activeColumns.current = next;
      gridRef.current.api.setOrder(order[next]);
    },
    [order],
  );

  const gridWidth = gridWidths[columns];

  return (
    <GridScroll
      aria-label={isNarrow ? 'Сетка виджетов' : undefined}
      role={isNarrow ? 'region' : undefined}
      tabIndex={isNarrow ? 0 : undefined}
    >
      <GridDND
        ref={gridRef}
        containerStyle={{ width: gridWidth }}
        containerPadding={[0, 0]}
        items={items}
        breakpoints={breakpoints}
        cols={gridColumns}
        rowHeights={rowHeights}
        margin={[gap, gap]}
        compactType={null}
        smartCompact={false}
        isDraggable={false}
        isResizable={false}
        onWidthChange={updateOrder}
      >
        {({ id }) => <div data-widget={id}>{render(String(id))}</div>}
      </GridDND>
    </GridScroll>
  );
}
