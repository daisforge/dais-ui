import {
  GridDND,
  GridDNDClassNames,
  type GridDNDItems,
  type GridDNDRef,
} from '@ui-kit/components/GridDND';
import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const cellSize = 250;
const gap = 10;
const gridColumns = { lg: 4, md: 3, sm: 2 } as const;
const gridWidthFor = (columns: number) => columns * (cellSize + gap) - gap;
const gridWidths = {
  2: gridWidthFor(2),
  3: gridWidthFor(3),
  4: gridWidthFor(4),
}; // 510, 770, 1030
// Сетка включает брейкпоинт, когда её ширина строго больше порога
const breakpoints = { lg: gridWidths[4] - 1, md: gridWidths[3] - 1, sm: 0 };
const rowHeights = { lg: cellSize, md: cellSize, sm: cellSize };

function getColumnCount(width: number): 2 | 3 | 4 {
  if (width >= gridWidths[4]) return 4;
  if (width >= gridWidths[3]) return 3;
  return 2;
}

// Порядки раскладки «Главный график». id виджетов задаёт экран
const orders: Record<2 | 3 | 4, string[]> = {
  4: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
  3: ['l1', 's1', 's2', 's3', 'm1', 's4', 'm2'],
  2: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
};
const sizes: Partial<Record<string, GridDNDItems['type']>> = {
  l1: 'l',
  m1: 'm',
  m2: 'm',
}; // остальные s
// Начальный порядок для 4 колонок
const items: GridDNDItems[] = orders[4].map((id) => ({
  id,
  type: sizes[id] ?? 's',
}));

const Frame = styled.div`
  max-width: 100%;
  margin-inline: auto;
`;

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

export function DashboardGrid({
  renderWidget,
}: {
  renderWidget: (id: string) => React.ReactNode;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<GridDNDRef>(null);
  const activeColumns = useRef<2 | 3 | 4>(4);
  const [columns, setColumns] = useState<2 | 3 | 4>(4);

  // Колонки считаются по ширине внешнего контейнера, а не самой сетки
  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content) return undefined;
    const measure = () => setColumns(getColumnCount(content.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  // Сетка сообщает новую ширину, экран передаёт порядок для нового числа колонок
  const updateOrder = useCallback((width: number) => {
    const next = getColumnCount(width);
    if (activeColumns.current === next || !gridRef.current) return;
    activeColumns.current = next;
    gridRef.current.api.setOrder(orders[next]);
  }, []);

  const gridWidth = gridWidths[columns];

  return (
    <div ref={contentRef}>
      <Frame style={{ width: gridWidth }}>
        <GridScroll>
          <GridDND
            ref={gridRef}
            items={items}
            containerStyle={{ width: gridWidth }}
            containerPadding={[0, 0]}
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
            {({ id }) => (
              <div style={{ height: '100%' }}>{renderWidget(id)}</div>
            )}
          </GridDND>
        </GridScroll>
      </Frame>
    </div>
  );
}
