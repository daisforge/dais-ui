/**
 * Скриншотные тесты Popover на canvas. Каждая история приводит таблицу к
 * одному состоянию (Popover открыт) и делает один снимок. `play` кликает или
 * наводит курсор по координатам canvas, поэтому ширины колонок заданы явно.
 * `screenshot.keepState` не сбрасывает мышь перед снимком. Эталонные PNG
 * создаёт `npm run screenshot:update`.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Canvas,
  ColumnConfig,
  TableCanvas,
  tableCanvasTheme,
} from '@ui-kit/components/TableCanvas';
import { IconInfoCircleOutline } from '@ui-kit/icons';
import React, { useMemo } from 'react';
import { fireEvent, waitFor } from 'storybook/test';

const meta: Meta = {
  title: 'Локальные компоненты/TableCanvas/Popover/Визуальные тесты',
  tags: ['!autodocs'],
};

export default meta;

type Story = StoryObj;

const screenshot = { parameters: { screenshot: { keepState: true } } };

/** Высоты по умолчанию: шапка и строка таблицы (px). */
const HEADER_HEIGHT = 34;
const ROW_HEIGHT = 48;

type DemoRow = { id: number; task: string; priority: string };

const rows: DemoRow[] = [
  { id: 1, task: 'Отчёт', priority: 'Высокий' },
  { id: 2, task: 'Сверка', priority: 'Средний' },
  { id: 3, task: 'Бюджет', priority: 'Низкий' },
  { id: 4, task: 'Найм', priority: 'Высокий' },
  { id: 5, task: 'Отпуск', priority: 'Средний' },
];

const rowCenter = (rowInd: number, headerRows = 1) =>
  HEADER_HEIGHT * headerRows + rowInd * ROW_HEIGHT + ROW_HEIGHT / 2;

const getScroller = (canvasElement: HTMLElement) =>
  waitFor(() => {
    const el = canvasElement.querySelector('.dvn-scroller');
    if (!(el instanceof HTMLElement)) throw new Error('Grid is not rendered');
    return el;
  });

const pointIn = (el: HTMLElement, x: number, y: number) => {
  const rect = el.getBoundingClientRect();
  return { clientX: rect.left + x, clientY: rect.top + y };
};

const wait = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const clickAt = async (canvasElement: HTMLElement, x: number, y: number) => {
  const target = await getScroller(canvasElement);
  await wait(300);
  const point = pointIn(target, x, y);
  const mouse = { ...point, button: 0, pointerType: 'mouse' };
  fireEvent.pointerMove(target, mouse);
  fireEvent.pointerDown(target, { ...mouse, buttons: 1 });
  fireEvent.mouseDown(target, { ...point, button: 0, buttons: 1 });
  fireEvent.pointerUp(target, { ...mouse, buttons: 0 });
  fireEvent.mouseUp(target, { ...point, button: 0 });
  fireEvent.click(target, { ...point, button: 0 });
};

const hoverAt = async (canvasElement: HTMLElement, x: number, y: number) => {
  const target = await getScroller(canvasElement);
  await wait(300);
  const point = pointIn(target, x, y);
  fireEvent.pointerMove(target, { ...point, pointerType: 'mouse' });
  fireEvent.mouseMove(target, point);
  // Слежение за курсором включается обработкой первого наведения и записывает
  // позицию со следующего движения, как у мыши, которая ещё движется над
  // иконкой. Без него Popover сверял бы позицию, оставшуюся в модуле от прошлых
  // stories на той же странице (pointerPosition.ts). Повтор — до срабатывания
  // mouseEnterDelay (300 мс по умолчанию).
  await wait(100);
  fireEvent.pointerMove(target, { ...point, pointerType: 'mouse' });
};

const waitForText = (canvasElement: HTMLElement, text: string) =>
  waitFor(
    () => {
      if (!canvasElement.ownerDocument.body.textContent?.includes(text)) {
        throw new Error(`Popover "${text}" is not open`);
      }
    },
    { timeout: 3000 },
  );

function ExampleClick() {
  const columnConfig = useMemo<readonly ColumnConfig<DemoRow>[]>(
    () => [
      { key: 'id', name: 'ID', width: 60 },
      { key: 'task', name: 'Задача', width: 160 },
      {
        key: 'action',
        name: 'Действие',
        width: 160,
        renderCell: ({ row, theme }) => (
          <Canvas.Container
            direction="row"
            alignItems="center"
            padding={{
              left: theme.cellHorizontalPadding,
              right: theme.cellHorizontalPadding,
            }}
          >
            <Canvas.Button
              view="secondary"
              popover={{
                content: <div style={{ width: 200 }}>Задача «{row.task}»</div>,
              }}
            >
              Подробнее
            </Canvas.Button>
          </Canvas.Container>
        ),
      },
    ],
    [],
  );
  return (
    <TableCanvas
      tableConfig={{ containerStyle: { height: 320 } }}
      columnConfig={columnConfig}
      rows={rows}
    />
  );
}

function ExampleHoverIcon() {
  const columnConfig = useMemo<readonly ColumnConfig<DemoRow>[]>(
    () => [
      { key: 'id', name: 'ID', width: 60 },
      { key: 'task', name: 'Задача', width: 160 },
      {
        key: 'info',
        name: 'Инфо',
        width: 80,
        renderCell: ({ row, theme }) => (
          <Canvas.Container
            direction="row"
            alignItems="center"
            padding={{
              left: theme.cellHorizontalPadding,
              right: theme.cellHorizontalPadding,
            }}
          >
            <Canvas.Icon
              icon={<IconInfoCircleOutline />}
              size={16}
              popover={{
                trigger: 'hover',
                placement: 'bottom-start',
                hasTail: true,
                content: (
                  <div style={{ width: 200 }}>Приоритет: {row.priority}</div>
                ),
              }}
            />
          </Canvas.Container>
        ),
      },
    ],
    [],
  );
  return (
    <TableCanvas
      tableConfig={{ containerStyle: { height: 320 } }}
      columnConfig={columnConfig}
      rows={rows}
    />
  );
}

function ExampleGroupHeader() {
  const columnConfig = useMemo<readonly ColumnConfig<DemoRow>[]>(
    () => [
      { key: 'id', name: 'ID', width: 60 },
      {
        key: 'work',
        name: (
          <Canvas.Container
            direction="row"
            alignItems="center"
            padding={{
              left: tableCanvasTheme.cellHorizontalPadding,
              right: tableCanvasTheme.cellHorizontalPadding,
            }}
          >
            <Canvas.Icon
              icon={<IconInfoCircleOutline />}
              size={16}
              popover={{
                content: <div style={{ width: 200 }}>Группа «Работа»</div>,
              }}
            />
          </Canvas.Container>
        ),
        children: [
          { key: 'task', name: 'Задача', width: 160 },
          { key: 'priority', name: 'Приоритет', width: 140 },
        ],
      },
    ],
    [],
  );
  return (
    <TableCanvas
      tableConfig={{ containerStyle: { height: 320 } }}
      columnConfig={columnConfig}
      rows={rows}
    />
  );
}

export const ClickPopover: Story = {
  name: 'Поповер по клику на кнопке',
  ...screenshot,
  render: () => <ExampleClick />,
  play: async ({ canvasElement }) => {
    await clickAt(canvasElement, 60 + 160 + 40, rowCenter(1));
    await waitForText(canvasElement, 'Задача «Сверка»');
  },
};

export const HoverIconPopover: Story = {
  name: 'Поповер по наведению на иконку',
  ...screenshot,
  render: () => <ExampleHoverIcon />,
  play: async ({ canvasElement }) => {
    await hoverAt(canvasElement, 60 + 160 + 24, rowCenter(1));
    await waitForText(canvasElement, 'Приоритет: Средний');
  },
};

export const GroupHeaderPopover: Story = {
  name: 'Поповер по клику в шапке группы колонок',
  ...screenshot,
  render: () => <ExampleGroupHeader />,
  play: async ({ canvasElement }) => {
    await clickAt(canvasElement, 60 + 24, HEADER_HEIGHT / 2);
    await waitForText(canvasElement, 'Группа «Работа»');
  },
};
