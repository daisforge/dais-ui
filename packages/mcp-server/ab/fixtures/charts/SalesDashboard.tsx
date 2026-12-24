/**
 * Дашборд «Обзор отдела продаж».
 *
 * Сетка как на экране «В фокусе»: ячейка 250 px, зазор 10 px, 4 / 3 / 2
 * колонки в зависимости от ширины. Виджеты ниже уже стоят на дашборде; новый
 * виджет добавляется записью в items и веткой в renderWidget.
 */
import { GridDND, GridDNDClassNames, type GridDNDItems } from '@daisforge/ui';
import styled from 'styled-components';

const cellSize = 250;
const gap = 10;
const gridWidth = (columns: number) => columns * (cellSize + gap) - gap;

const items: GridDNDItems[] = [
  { id: 'team', type: 's' },
  { id: 'tasks', type: 's' },
  { id: 'news', type: 'm' },
  { id: 'calendar', type: 'l' },
];

const titles: Record<string, string> = {
  team: 'Команда',
  tasks: 'Мои задачи',
  news: 'Новости отдела',
  calendar: 'Календарь встреч',
};

const Placeholder = styled.section`
  box-sizing: border-box;
  height: 100%;
  padding: 16px;
  border-radius: 20px;
  background: #f4f5f7;
`;

const GridScroll = styled.div`
  overflow-x: auto;

  .${GridDNDClassNames.gridItem} {
    background: transparent;
    box-shadow: none;
    overflow: visible;
  }
`;

const renderWidget = (id: string) => (
  <Placeholder>
    <h3>{titles[id]}</h3>
  </Placeholder>
);

export const SalesDashboard = () => (
  <GridScroll>
    <GridDND
      items={items}
      breakpoints={{ lg: gridWidth(4) - 1, md: gridWidth(3) - 1, sm: 0 }}
      cols={{ lg: 4, md: 3, sm: 2 }}
      rowHeights={{ lg: cellSize, md: cellSize, sm: cellSize }}
      margin={[gap, gap]}
      containerPadding={[0, 0]}
      isDraggable={false}
      isResizable={false}
    >
      {({ id }) => renderWidget(id)}
    </GridDND>
  </GridScroll>
);
