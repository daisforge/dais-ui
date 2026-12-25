/**
 * Визуальные (скриншотные) тесты открытого редактора ячейки.
 *
 * Оверлей редактора Glide рендерится в портал и стилизуется отдельно от canvas:
 * рамка, фон и обводка зависят от режима выделения и от объединённого блока.
 * Каждая стори открывает редактор в `play` (клик и Enter) и оставляет его
 * открытым — один скриншот на состояние. `screenshot.keepState` не сбрасывает
 * состояние перед снимком, каретку прячет сам захват (`caret: 'hide'`).
 * Эталонные PNG обновляются явно через npm run screenshot:update в Docker.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  type CellsSelectionMode,
  type ColumnConfig,
  TableCanvas,
} from '@ui-kit/components/TableCanvas';
import type { DataEditorRef } from '@ui-kit/components/TableCanvas/TableGlideInstance/type';
import { createRef, useState } from 'react';
import { expect, userEvent, waitFor } from 'storybook/test';

import {
  click,
  getGridTarget,
  gridReady,
  makePoints,
  type Point,
  settle,
} from '../visual-helpers';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Editing/Визуальные тесты',
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

// Ref таблицы — общий на модуль, читаем из play. Пробрасываем в TableCanvas.refTable.
const tableRef = createRef<DataEditorRef>();

// Детерминированная раскладка (fallback, когда ref-getBounds недоступен):
// rowSize 'medium', нумерация, без чекбокса. Нумерация в индексе getBounds
// идёт перед data-колонками.
const LAYOUT = {
  headerH: 33,
  rowH: 32,
  numW: 32,
  colW: 160,
  extraServiceCols: 1,
};

const screenshot = { parameters: { screenshot: { keepState: true } } };

type PlayCtx = { canvasElement: HTMLElement };

/**
 * Фокус в таблицу: Glide принимает клавиши на своём canvas, а синтетический
 * pointerdown фокус не переносит. При первом фокусе Glide выбирает ячейку,
 * поэтому фокусируем до прокрутки и клика.
 */
const focusGrid = async () => {
  tableRef.current?.focus();
  await settle();
};

/**
 * Открыть редактор: клик выделяет ячейку, Enter открывает редактор.
 * Не двойным кликом: Glide открывает редактор, только если при втором нажатии
 * ячейка уже выделена в его состоянии. Синтетические клики подряд опережают
 * обновление выделения, и в собранном стенде двойной клик не срабатывал.
 */
const openEditor = async (el: HTMLElement, p: Point) => {
  click(el, p);
  await settle();
  await userEvent.keyboard('{Enter}');
};

/** Ждём открытый редактор Glide (оверлей в портале) с ожидаемым значением. */
const waitForEditor = (value: string) =>
  waitFor(
    () => {
      const field = document.querySelector<
        HTMLTextAreaElement | HTMLInputElement
      >(
        "[id^='gdg-overlay-'] textarea, [id^='gdg-overlay-'] input:not([type='hidden'])",
      );
      expect(field).not.toBeNull();
      expect(field?.value).toBe(value);
    },
    { timeout: 5000 },
  );

// --- Обычная таблица ----------------------------------------------------------

type SimpleRow = { id: number; name: string; dept: string; amount: number };

const SIMPLE_ROWS: SimpleRow[] = [
  { id: 1, name: 'Альфа', dept: 'Продажи', amount: 1200 },
  { id: 2, name: 'Бета', dept: 'Риски', amount: 3400 },
  { id: 3, name: 'Гамма', dept: 'Финансы', amount: 560 },
  { id: 4, name: 'Дельта', dept: 'Данные', amount: 7800 },
  { id: 5, name: 'Эпсилон', dept: 'Продажи', amount: 910 },
  { id: 6, name: 'Дзета', dept: 'Риски', amount: 2300 },
];

const SIMPLE_COLS: readonly ColumnConfig<SimpleRow>[] = [
  { key: 'id', name: 'ID', width: LAYOUT.colW },
  {
    key: 'name',
    name: 'Название',
    width: LAYOUT.colW,
    editingCell: { component: 'inputString' },
  },
  { key: 'dept', name: 'Отдел', width: LAYOUT.colW },
  {
    key: 'amount',
    name: 'Сумма',
    width: LAYOUT.colW,
    contentFormat: 'number',
    editingCell: { component: 'inputNumber' },
  },
];

/** Обычная таблица в режиме правки; режим выделения задаётся на сценарий. */
const renderSimple = (mode: CellsSelectionMode) =>
  function EditingSimpleRender() {
    const [rows, setRows] = useState(SIMPLE_ROWS);
    return (
      <div style={{ padding: 8 }}>
        <TableCanvas
          refTable={tableRef}
          tableConfig={{
            containerStyle: { height: '260px', width: '700px' },
            rowSize: { default: 'medium', showInControl: false },
            rowMarkers: { startIndex: 1 },
            highlightActiveType: 'disabled',
            cellsSelection: { mode },
            editing: {
              defaultEnabled: true,
              showButtons: false,
              rowKeyGetter: (row) => row.id,
              onRowsChange: setRows,
            },
          }}
          columnConfig={SIMPLE_COLS}
          rows={rows}
        />
      </div>
    );
  };

const openSimpleEditor = async ({ canvasElement }: PlayCtx) => {
  const el = await getGridTarget(canvasElement);
  await gridReady(tableRef);
  await focusGrid();
  const p = makePoints(el, tableRef, LAYOUT);
  // «Название» третьей строки.
  await openEditor(el, p.cell(1, 2));
  await waitForEditor('Гамма');
  await settle();
};

export const RangeCellEditor: Story = {
  name: 'Редактор — range-cell (рамка рисует редактор)',
  ...screenshot,
  render: renderSimple('range-cell'),
  play: openSimpleEditor,
};

export const CellModeEditor: Story = {
  name: 'Редактор — cell (обводка оверлея)',
  ...screenshot,
  render: renderSimple('cell'),
  play: openSimpleEditor,
};

// --- Объединённый блок --------------------------------------------------------

type MergedRow = { id: number; region: string; team: string; person: string };

// 4 региона × 4 строки: регион слит блоками по 4 строки, команда — по 2.
// Строк больше, чем помещается, чтобы было куда прокрутить.
const MERGED_ROWS: MergedRow[] = ['Север', 'Юг', 'Запад', 'Восток'].flatMap(
  (region, r) =>
    [0, 1, 2, 3].map((t) => {
      const id = r * 4 + t + 1;
      return {
        id,
        region,
        team: `Команда ${Math.floor(t / 2) + 1}`,
        person: `Сотрудник ${id}`,
      };
    }),
);

const MERGED_COLS: readonly ColumnConfig<MergedRow>[] = [
  {
    key: 'region',
    name: 'Регион',
    width: LAYOUT.colW,
    editingCell: { component: 'inputString' },
  },
  {
    key: 'team',
    name: 'Команда',
    width: LAYOUT.colW,
    editingCell: { component: 'inputString' },
  },
  {
    key: 'person',
    name: 'Сотрудник',
    width: LAYOUT.colW,
    editingCell: { component: 'inputString' },
  },
];

// Прокрутка на 5,5 строки: у блока «Юг» (строки 4–7) строка 4 и половина
// строки 5 уходят под шапку, блок обрезан сверху.
const MERGED_SCROLL_TOP = LAYOUT.rowH * 5 + LAYOUT.rowH / 2;

export const MergedBlockScrolledEditor: Story = {
  name: 'Редактор — объединённый блок, обрезанный прокруткой сверху',
  ...screenshot,
  render: function EditingMergedRender() {
    const [rows, setRows] = useState(MERGED_ROWS);
    return (
      <div style={{ padding: 8 }}>
        <TableCanvas
          refTable={tableRef}
          tableConfig={{
            containerStyle: { height: '260px', width: '560px' },
            rowSize: { default: 'medium', showInControl: false },
            rowMarkers: { startIndex: 1 },
            highlightActiveType: 'disabled',
            mergeCells: { mergeByCellValues: ['region', 'team'] },
            cellsSelection: { mode: 'range-cell' },
            editing: {
              defaultEnabled: true,
              showButtons: false,
              rowKeyGetter: (row) => row.id,
              onRowsChange: setRows,
            },
          }}
          columnConfig={MERGED_COLS}
          rows={rows}
        />
      </div>
    );
  },
  play: async ({ canvasElement }: PlayCtx) => {
    const el = await getGridTarget(canvasElement);
    await gridReady(tableRef);
    await focusGrid();
    // Блок «Юг» — строки 4–7. Прокручиваем так, чтобы строка 4 и половина
    // строки 5 ушли под шапку, а строки 6–7 остались видны целиком.
    el.scrollTop = MERGED_SCROLL_TOP;
    await waitFor(() => {
      const b = tableRef.current?.getBounds(LAYOUT.extraServiceCols, 6);
      const header = tableRef.current?.getBounds(LAYOUT.extraServiceCols, -1);
      expect(b && header && b.y >= header.y + header.height).toBe(true);
    });
    await settle();
    const p = makePoints(el, tableRef, LAYOUT);
    // «Регион» в строке 6 — внутри блока «Юг», видна целиком.
    await openEditor(el, p.cell(0, 6));
    await waitForEditor('Юг');
    await settle();
  },
};
