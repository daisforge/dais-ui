/**
 * Скриншотные тесты открытых редакторов ячейки разных типов.
 *
 * Glide держит открытым один редактор, поэтому на каждый тип — своя story:
 * число (NumberFormat), список (Combobox со списком), текст в дереве
 * (шеврон и отступ уровня рядом с полем) и просмотр числа (readOnly-поле).
 * Размеры строк разные, чтобы снимки видели геометрию поля, шрифт и шеврон
 * для small, medium и big. Текстовый редактор в обычной ячейке medium снят в
 * TableCanvas.editing.visual.stories.
 *
 * Редактор открывается так же, как там: фокус в таблицу, клик по ячейке и
 * Enter. Состояние после play сохраняет `screenshot.keepState`, список
 * Combobox рисуется в портал в body, поэтому у него `capture: 'page'`.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import type { DataEditorRef } from '@ui-kit/components/TableCanvas/TableGlideInstance/type';
import { createRef, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import {
  click,
  getGridTarget,
  gridReady,
  makePoints,
  type Point,
  settle,
} from '../visual-helpers';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Editing/Визуальные тесты редакторов',
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

const tableRef = createRef<DataEditorRef>();

const screenshot = { parameters: { screenshot: { keepState: true } } };

type PlayCtx = { canvasElement: HTMLElement };

type RowSize = 'small' | 'medium' | 'big';

/** Раскладка на случай, если getBounds ещё не готов: нумерации и чекбоксов нет. */
const layoutBySize: Record<
  RowSize,
  { headerH: number; rowH: number; numW: number; colW: number }
> = {
  small: { headerH: 33, rowH: 20, numW: 0, colW: 160 },
  medium: { headerH: 33, rowH: 32, numW: 0, colW: 160 },
  big: { headerH: 33, rowH: 48, numW: 0, colW: 160 },
};

/** Фокус в таблицу до клика: синтетический pointerdown фокус не переносит. */
const openEditor = async (
  canvasElement: HTMLElement,
  rowSize: RowSize,
  getPoint: (p: ReturnType<typeof makePoints>) => Point,
) => {
  const el = await getGridTarget(canvasElement);
  await gridReady(tableRef);
  tableRef.current?.focus();
  await settle();
  click(el, getPoint(makePoints(el, tableRef, layoutBySize[rowSize])));
  await settle();
  await userEvent.keyboard('{Enter}');
};

const getEditorField = () =>
  document.querySelector<HTMLTextAreaElement | HTMLInputElement>(
    "[id^='gdg-overlay-'] textarea, [id^='gdg-overlay-'] input:not([type='hidden'])",
  );

/** Ждём открытый редактор Glide с ожидаемым значением. */
const waitForEditor = (value: string) =>
  waitFor(
    () => {
      const field = getEditorField();
      expect(field).not.toBeNull();
      expect(field?.value).toBe(value);
    },
    { timeout: 5000 },
  );

// --- Обычная таблица: число и список -----------------------------------------

/** `preview` — та же сумма в колонке, которая открывается только на просмотр. */
type PlainRow = {
  id: number;
  name: string;
  status: string;
  amount: number;
  preview: number;
};

const PLAIN_ROWS: PlainRow[] = [
  { id: 1, name: 'Альфа', status: 'new', amount: 120, preview: 120 },
  { id: 2, name: 'Бета', status: 'work', amount: 340, preview: 340 },
  { id: 3, name: 'Гамма', status: 'done', amount: 560, preview: 560 },
  { id: 4, name: 'Дельта', status: 'hold', amount: 780, preview: 780 },
  { id: 5, name: 'Эпсилон', status: 'new', amount: 910, preview: 910 },
];

const STATUS_OPTIONS = [
  { value: 'new', text: 'Новая' },
  { value: 'work', text: 'В работе' },
  { value: 'done', text: 'Готово' },
  { value: 'hold', text: 'Отложена' },
];

const PLAIN_COLS: readonly ColumnConfig<PlainRow>[] = [
  { key: 'name', name: 'Название', width: 160 },
  {
    key: 'status',
    name: 'Статус',
    width: 160,
    editingCell: {
      component: 'select',
      options: { type: 'constant', options: STATUS_OPTIONS },
    },
  },
  {
    key: 'amount',
    name: 'Сумма',
    width: 160,
    contentFormat: 'number',
    editingCell: { component: 'inputNumber' },
  },
  {
    key: 'preview',
    name: 'Сумма (просмотр)',
    width: 160,
    contentFormat: 'number',
    editingCell: { component: 'inputNumber', editable: false },
    renderCellPreview: 'cellEditorAsPreview',
  },
];

const renderPlain = (rowSize: RowSize, height: number) =>
  function EditorsPlainRender() {
    const [rows, setRows] = useState(PLAIN_ROWS);
    return (
      <div style={{ padding: 8 }}>
        <TableCanvas
          refTable={tableRef}
          tableConfig={{
            containerStyle: { height: `${height}px`, width: '700px' },
            rowSize: { default: rowSize, showInControl: false },
            highlightActiveType: 'disabled',
            editing: {
              defaultEnabled: true,
              showButtons: false,
              rowKeyGetter: (row) => row.id,
              onRowsChange: setRows,
            },
          }}
          columnConfig={PLAIN_COLS}
          rows={rows}
        />
      </div>
    );
  };

export const NumberEditorSmall: Story = {
  name: 'Число — small, выравнивание вправо',
  ...screenshot,
  render: renderPlain('small', 200),
  play: async ({ canvasElement }: PlayCtx) => {
    // «Сумма» третьей строки.
    await openEditor(canvasElement, 'small', (p) => p.cell(2, 2));
    await waitForEditor('560');
    await settle();
  },
};

export const SelectEditorMedium: Story = {
  name: 'Список — medium, открытый список',
  parameters: { screenshot: { keepState: true, capture: 'page' } },
  render: renderPlain('medium', 260),
  play: async ({ canvasElement }: PlayCtx) => {
    // «Статус» второй строки: «В работе».
    await openEditor(canvasElement, 'medium', (p) => p.cell(1, 1));
    await waitFor(
      () => {
        expect(getEditorField()).not.toBeNull();
        const body = within(document.body);
        for (const { text } of STATUS_OPTIONS) {
          expect(body.getAllByText(text).length).toBeGreaterThan(0);
        }
      },
      { timeout: 5000 },
    );
    await settle();
  },
};

export const NumberPreviewBig: Story = {
  name: 'Просмотр числа — big, поле только для чтения',
  ...screenshot,
  render: renderPlain('big', 300),
  play: async ({ canvasElement }: PlayCtx) => {
    // «Сумма (просмотр)» третьей строки: ячейка не редактируется, Enter
    // открывает просмотр.
    await openEditor(canvasElement, 'big', (p) => p.cell(3, 2));
    await waitFor(
      () => {
        const field = getEditorField();
        expect(field?.value).toBe('560');
        expect(field?.readOnly).toBe(true);
      },
      { timeout: 5000 },
    );
    await settle();
  },
};

// --- Дерево: шеврон и отступ уровня рядом с полем ---------------------------

type TreeRow = {
  id: string;
  name: string;
  amount: number;
  subRows?: TreeRow[];
};

const TREE_ROWS: TreeRow[] = [
  {
    id: '1',
    name: 'Блок Север',
    amount: 300,
    subRows: [
      {
        id: '1.1',
        name: 'Трайб А',
        amount: 120,
        subRows: [
          { id: '1.1.1', name: 'Продукт 1', amount: 70 },
          { id: '1.1.2', name: 'Продукт 2', amount: 50 },
        ],
      },
      { id: '1.2', name: 'Трайб Б', amount: 180 },
    ],
  },
  {
    id: '2',
    name: 'Блок Юг',
    amount: 200,
    subRows: [{ id: '2.1', name: 'Трайб В', amount: 200 }],
  },
];

const TREE_COLS: readonly ColumnConfig<TreeRow>[] = [
  {
    key: 'name',
    name: 'Название',
    width: 220,
    editingCell: { component: 'inputString' },
    subRow: {
      isColumnWithArrow: true,
      keyOfColumnInSubRow: 'name',
      editingCell: { component: 'inputString' },
    },
  },
  {
    key: 'amount',
    name: 'Сумма',
    width: 160,
    contentFormat: 'number',
    editingCell: { component: 'inputNumber' },
    subRow: {
      keyOfColumnInSubRow: 'amount',
      editingCell: { component: 'inputNumber' },
    },
  },
];

const renderTree = (rowSize: RowSize, height: number) =>
  function EditorsTreeRender() {
    const [rows, setRows] = useState(TREE_ROWS);
    // «Блок Север» и «Трайб А» раскрыты, «Блок Юг» свёрнут.
    const expandedIdsState = useState<Set<string | number>>(
      () => new Set(['1', '1.1']),
    );
    return (
      <div style={{ padding: 8 }}>
        <TableCanvas
          refTable={tableRef}
          tableConfig={{
            containerStyle: { height: `${height}px`, width: '560px' },
            rowSize: { default: rowSize, showInControl: false },
            highlightActiveType: 'disabled',
            subRows: {
              getSubRows: (row) => row.subRows,
              rowKeyGetter: (row) => row.id,
              expandedIdsState,
            },
            editing: {
              defaultEnabled: true,
              showButtons: false,
              rowKeyGetter: (row) => row.id,
              onRowsChange: setRows,
            },
          }}
          columnConfig={TREE_COLS}
          rows={rows}
        />
      </div>
    );
  };

export const TreeEditorRootBig: Story = {
  name: 'Дерево — big, корневая строка с шевроном',
  ...screenshot,
  render: renderTree('big', 340),
  play: async ({ canvasElement }: PlayCtx) => {
    // «Название» строки «Блок Север» (уровень 0, есть дети).
    await openEditor(canvasElement, 'big', (p) => p.cell(0, 0));
    await waitForEditor('Блок Север');
    await settle();
  },
};

export const TreeEditorChildSmall: Story = {
  name: 'Дерево — small, дочерняя строка с шевроном и отступом',
  ...screenshot,
  render: renderTree('small', 200),
  play: async ({ canvasElement }: PlayCtx) => {
    // «Название» строки «Трайб А» (уровень 1, есть дети).
    await openEditor(canvasElement, 'small', (p) => p.cell(0, 1));
    await waitForEditor('Трайб А');
    await settle();
  },
};
