import type { GridSelection, Rectangle } from '@daisforge/glide-data-grid';
import isEqual from 'lodash.isequal';

import { EMPTY_SELECTION, shiftSelectionColumns } from './gridSelection';
import { findFirstDataColumnIndex } from './rectGeometry';
import type { SelectionQuery, SelectionSnapshot } from './selectionViewTypes';

type View<R> = SelectionSnapshot<R>['view'];

export function queryChanged(prev: SelectionQuery, next: SelectionQuery) {
  return (
    prev.page !== next.page ||
    prev.perPage !== next.perPage ||
    prev.revision !== next.revision ||
    !isEqual(prev.criteria, next.criteria)
  );
}

function sameColumns(
  before: View<unknown>['columns'],
  after: View<unknown>['columns'],
) {
  return (
    before === after ||
    (before.length === after.length &&
      before.every((col, i) => col.id === after[i]?.id))
  );
}

function summaryStart<R>(view: View<R>) {
  return view.rows.length + (view.placeholderCount ?? 0);
}

/** Черновики без ключа распознаются по позиции, пока там остаётся черновик. */
export function sameRowKey(
  before: string | number | null | undefined,
  after: string | number | null | undefined,
) {
  return before === after || (before == null && after == null);
}

export function sameRowAt<R>(y: number, prev: View<R>, next: View<R>) {
  const before = prev.rows[y];
  const after = next.rows[y];
  if (before === undefined || after === undefined) {
    return (
      y >= summaryStart(prev) &&
      summaryStart(prev) === summaryStart(next) &&
      y <
        summaryStart(prev) +
          Math.min(prev.summaryCount ?? 0, next.summaryCount ?? 0)
    );
  }
  if (before === after) return true;
  if (!prev.rowKey || !next.rowKey) return true;
  return sameRowKey(prev.rowKey(before), next.rowKey(after));
}

/** Итоговые строки имеют постоянный номер внутри блока итогов. */
function sameRowsInRange<R>(range: Rectangle, prev: View<R>, next: View<R>) {
  const end = range.y + range.height;
  if (range.y < 0 || end > displayHeight(prev) || end > displayHeight(next))
    return false;
  if (end > Math.min(prev.rows.length, next.rows.length)) {
    // Диапазон, заходящий в итоги, остаётся на месте лишь при том же
    // начале блока итогов. Заглушки между данными и итогами не являются записями.
    if (summaryStart(prev) !== summaryStart(next)) return false;
    if (
      range.y < summaryStart(prev) &&
      ((prev.placeholderCount ?? 0) > 0 || (next.placeholderCount ?? 0) > 0)
    )
      return false;
  }
  if (prev.rows === next.rows || !prev.rowKey || !next.rowKey) return true;
  for (let { y } = range; y < Math.min(end, prev.rows.length); y += 1) {
    if (!sameRowAt(y, prev, next)) return false;
  }
  return true;
}

export function displayHeight<R>(view: View<R>) {
  return (
    view.rows.length + (view.placeholderCount ?? 0) + (view.summaryCount ?? 0)
  );
}

type SelectionBoundsOptions = {
  allowPlaceholderRows?: boolean;
  selectedRows?: readonly number[];
  selectedColumns?: readonly number[];
};

/** Проверяет координаты выделения в отображаемых строках и колонках. */
export function selectionFitsView<R>(
  selection: GridSelection,
  view: View<R>,
  {
    allowPlaceholderRows = false,
    selectedRows = [],
    selectedColumns = [],
  }: SelectionBoundsOptions = {},
) {
  const width = view.columns.length;
  const height = displayHeight(view);
  const placeholderEnd = summaryStart(view);
  const rowsFit = (start: number, end: number) =>
    start >= 0 &&
    start < end &&
    end <= height &&
    (allowPlaceholderRows ||
      placeholderEnd === view.rows.length ||
      end <= view.rows.length ||
      start >= placeholderEnd);
  if (
    !selection.rows.items.every(([start, end]) => rowsFit(start, end)) ||
    selectedRows.some((row) => !rowsFit(row, row + 1)) ||
    selectedColumns.some((col) => col < 0 || col >= width) ||
    (selection.columns.first() ?? 0) < 0 ||
    (selection.columns.last() ?? -1) >= width
  ) {
    return false;
  }
  const { current } = selection;
  if (!current) return true;
  const [col, row] = current.cell;
  // Выбор строк допускает схлопнутую по ширине рамку с якорем в нумерации.
  return (
    col >= 0 &&
    col < width &&
    rowsFit(row, row + 1) &&
    [current.range, ...current.rangeStack].every(
      (r) =>
        r.x >= 0 &&
        r.width >= 0 &&
        r.x + r.width <= width &&
        rowsFit(r.y, r.y + r.height),
    )
  );
}

/** Проверяем только прежние позиции. Устаревшее выделение сбрасывается целиком. */
export function resolveSelectionForView<R>(
  prev: View<R>,
  next: View<R> & { resetOnViewChange: boolean },
  selection: GridSelection,
  hasAxes: boolean,
  selectedRows: readonly number[] = [],
  columnsSelected = false,
  selectedColumns: readonly number[] = [],
): GridSelection | undefined {
  if (
    !selection.current &&
    !hasAxes &&
    !selection.rows.length &&
    !selection.columns.length
  )
    return undefined;
  const { resetOnViewChange } = next;
  if (resetOnViewChange && queryChanged(prev, next)) return EMPTY_SELECTION;
  if (resetOnViewChange && !sameColumns(prev.columns, next.columns)) {
    // Сдвиг ведущих служебных колонок обрабатывает useGridSelectionState.
    if (
      hasAxes ||
      !sameColumns(
        prev.columns.filter((c) => !c.isServiceColumn),
        next.columns.filter((c) => !c.isServiceColumn),
      )
    )
      return EMPTY_SELECTION;
  }
  if (
    resetOnViewChange &&
    (hasAxes || selection.rows.length || selection.columns.length)
  ) {
    const indexes = selectedRows.length
      ? selectedRows
      : selection.rows.toArray();
    return indexes.every((y) => sameRowAt(y, prev, next))
      ? undefined
      : EMPTY_SELECTION;
  }
  const { current } = selection;
  const wholeColumn =
    columnsSelected &&
    current !== undefined &&
    current.range.y === 0 &&
    current.range.height === displayHeight(prev);
  const height = displayHeight(next);
  if (wholeColumn && !height) return EMPTY_SELECTION;
  const resized =
    wholeColumn && height !== current.range.height
      ? {
          ...selection,
          current: { ...current, range: { ...current.range, height } },
        }
      : selection;
  if (!resetOnViewChange || resized !== selection) {
    // Проверяем координаты после сдвига ведущих служебных колонок.
    const delta =
      findFirstDataColumnIndex(next.columns) -
      findFirstDataColumnIndex(prev.columns);
    const shifted = shiftSelectionColumns(resized, delta);
    if (
      !resetOnViewChange &&
      !selectionFitsView(shifted, next, {
        allowPlaceholderRows: wholeColumn,
        selectedRows,
        selectedColumns,
      })
    ) {
      return EMPTY_SELECTION;
    }
    // Glide проверяет якорь при изменении числа колонок. Передаём ему
    // новый индекс сразу. Состояние кастомных осей ведётся отдельно.
    if (resized !== selection || (!hasAxes && shifted !== selection)) {
      return shifted;
    }
  }
  if (!resetOnViewChange || wholeColumn || !current) return undefined;
  if (!sameRowAt(current.cell[1], prev, next)) return EMPTY_SELECTION;
  return [current.range, ...current.rangeStack].every((r) =>
    sameRowsInRange(r, prev, next),
  )
    ? undefined
    : EMPTY_SELECTION;
}
