/**
 * Визуальный тест панели «Настройки столбцов» в правом сайдбаре.
 *
 * Один снимок, две таблицы:
 * 1. Режим подтверждения: поиск (от 10 столбцов), кнопки «Открепить все» и
 *    «Сбросить порядок», общий свитч, закреплённый, скрытый и заблокированные
 *    столбцы, длинное название, прокрутка списка и кнопки «Отменить» и
 *    «Применить». В `play` наводим указатель на ручку одного столбца и
 *    начинаем перетаскивание другого: на снимке видны ручка при наведении,
 *    ручка перетаскиваемого столбца и линия-цель под столбцом назначения.
 * 2. Мгновенное применение (без кнопок) и поиск без результатов: заглушка
 *    по центру списка.
 *
 * Перетаскивание — HTML5 drag and drop: dragstart и dragover синтетическими
 * событиями, между ними ждём кадр. drop не отправляем, состояние остаётся до
 * снимка (`keepState`).
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';

const meta: Meta = {
  title: 'Organisms/TableCanvas/ColumnsControl/Визуальные тесты панели',
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

type PanelRow = {
  id: number;
  task: string;
  priority: string;
  issueType: string;
  complete: number;
  developer: string;
  status: string;
  region: string;
  amount: number;
  comment: string;
  description: string;
};

const ROWS: PanelRow[] = [1, 2, 3, 4].map((id) => ({
  id,
  task: `Задача ${id}`,
  priority: id % 2 ? 'Высокий' : 'Низкий',
  issueType: 'История',
  complete: id * 20,
  developer: `Разработчик ${id}`,
  status: 'В работе',
  region: 'Москва',
  amount: id * 1000,
  comment: '',
  description: '',
}));

const COLUMNS: readonly ColumnConfig<PanelRow>[] = [
  { key: 'id', name: 'ID', width: 80 },
  { key: 'task', name: 'Задача', width: 140 },
  { key: 'priority', name: 'Приоритет', width: 120 },
  { key: 'issueType', name: 'Тип', width: 120 },
  { key: 'complete', name: 'Готовность', width: 120 },
  { key: 'developer', name: 'Исполнитель', width: 140 },
  { key: 'status', name: 'Статус', width: 120 },
  { key: 'region', name: 'Регион', width: 120 },
  { key: 'amount', name: 'Сумма', width: 120 },
  { key: 'comment', name: 'Комментарий', width: 140 },
  {
    key: 'description',
    name: 'Очень длинное название столбца, которое не помещается в строку панели',
    width: 160,
  },
];

// Общие настройки скрыты: во вкладке остаётся только панель столбцов
const SIDEBAR_OPEN_ON_COLUMNS = {
  defaultOpen: true,
  defaultActiveTabId: 'tableSettings',
  defaultTabs: [{ id: 'tableSettings' as const, showInSidebar: false }],
};

const nextFrame = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve());
  });

const getPanel = (canvasElement: HTMLElement, name: string) => {
  const panel = canvasElement.querySelector<HTMLElement>(
    `[data-panel="${name}"]`,
  );
  if (!panel) throw new Error(`Нет таблицы ${name}`);
  return panel;
};

const getDragItem = (panel: HTMLElement, key: string) => {
  const item = panel.querySelector<HTMLElement>(`.drag-item[id="${key}"]`);
  if (!item) throw new Error(`Нет строки столбца ${key}`);
  return item;
};

const getDragHandle = (panel: HTMLElement, key: string) => {
  const handle = getDragItem(panel, key).querySelector<HTMLElement>(
    '.drag-button',
  );
  if (!handle) throw new Error(`Нет ручки столбца ${key}`);
  return handle;
};

export const PanelStates: Story = {
  name: 'Панель столбцов: перетаскивание, состояния и пустой поиск',
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        padding: 16,
        width: 1200,
      }}
    >
      <div data-panel="confirm">
        <TableCanvas
          rows={ROWS}
          columnConfig={COLUMNS}
          tableConfig={{
            containerStyle: { height: 520 },
            columnsControl: {
              enable: true,
              hiding: true,
              pinning: true,
              reorderingAside: true,
              pinnedDefault: ['id'],
              hiddenDefault: ['comment'],
              disablePinning: ['status'],
              disableHiding: ['id'],
            },
            sidebarConfig: SIDEBAR_OPEN_ON_COLUMNS,
          }}
        />
      </div>
      <div data-panel="instant">
        <TableCanvas
          rows={ROWS}
          columnConfig={COLUMNS}
          tableConfig={{
            containerStyle: { height: 360 },
            columnsControl: {
              enable: true,
              applyMode: 'instant',
              hiding: true,
              pinning: true,
              reorderingAside: true,
            },
            sidebarConfig: SIDEBAR_OPEN_ON_COLUMNS,
          }}
        />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const confirmPanel = getPanel(canvasElement, 'confirm');
    await waitFor(() =>
      expect(getDragItem(confirmPanel, 'task')).toBeVisible(),
    );
    await waitFor(() =>
      expect(
        within(confirmPanel).getByRole('button', { name: 'Применить' }),
      ).toBeVisible(),
    );

    // Ручка столбца «Статус» под указателем. React выводит onMouseEnter из
    // mouseover, поэтому отправляем его, а не mouseenter
    const statusHandle = getDragHandle(confirmPanel, 'status');
    fireEvent.mouseOver(statusHandle);
    await nextFrame();

    // Тянем «Задачу» на «Тип»: столбец ниже исходного, линия — под ним
    const source = getDragItem(confirmPanel, 'task');
    const target = getDragItem(confirmPanel, 'issueType');
    fireEvent.dragStart(source, { dataTransfer: new DataTransfer() });
    await nextFrame();
    fireEvent.dragOver(target, { dataTransfer: new DataTransfer() });
    await nextFrame();
    fireEvent.dragOver(target, { dataTransfer: new DataTransfer() });
    await waitFor(() =>
      expect(getComputedStyle(target).marginBottom).toBe('6px'),
    );
    await waitFor(() =>
      expect(getComputedStyle(target, '::after').content).not.toBe('none'),
    );
    // Ручки под указателем и у перетаскиваемого столбца одного цвета,
    // у остальных — бледнее
    const activeColor = getComputedStyle(statusHandle).color;
    expect(getComputedStyle(getDragHandle(confirmPanel, 'task')).color).toBe(
      activeColor,
    );
    expect(
      getComputedStyle(getDragHandle(confirmPanel, 'region')).color,
    ).not.toBe(activeColor);

    const instantPanel = getPanel(canvasElement, 'instant');
    const search = await waitFor(() =>
      within(instantPanel).getByPlaceholderText('Поиск'),
    );
    await userEvent.type(search, 'нет такого столбца');
    await waitFor(() =>
      expect(within(instantPanel).getByText('Ничего не нашлось')).toBeVisible(),
    );
    expect(
      within(instantPanel).queryByRole('button', { name: 'Применить' }),
    ).toBeNull();
  },
  parameters: { screenshot: { keepState: true } },
};
