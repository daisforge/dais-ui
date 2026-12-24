import {
  CompactSelection,
  type GridSelection,
  type Rectangle,
} from '@daisforge/glide-data-grid';
import isEqual from 'lodash.isequal';

import {
  EMPTY_SELECTION,
  findRowMarkerIndex,
  remapSelectionRect,
  sameSelection,
  shiftCurrentColumns,
  shiftSelectionColumns,
} from './gridSelection';
import { findFirstDataColumnIndex } from './rectGeometry';
import type { SelectionQuery, SelectionSnapshot } from './selectionViewTypes';

type View<R> = SelectionSnapshot<R>['view'];

export function queryChanged(prev: SelectionQuery, next: SelectionQuery) {
  return (
    resultChanged(prev, next) || !isEqual(prev.sortColumns, next.sortColumns)
  );
}

function resultChanged(prev: SelectionQuery, next: SelectionQuery) {
  return (
    prev.page !== next.page ||
    prev.perPage !== next.perPage ||
    prev.revision !== next.revision ||
    !isEqual(prev.criteria, next.criteria)
  );
}

/** До ответа сервера можно отличить смену сортировки от смены выборки.
 * Фактический состав строк проверяем позже в sameRecords. */
export function isUnpagedSort(prev: SelectionQuery, next: SelectionQuery) {
  return (
    next.page === undefined &&
    next.perPage === undefined &&
    !resultChanged(prev, next) &&
    !isEqual(prev.sortColumns, next.sortColumns)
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

/** У подсветки своя ось. Переносим только её, без фокуса и прокрутки грида. */
export function resolveActiveRow<R>(
  index: number,
  prev: View<R>,
  next: View<R>,
) {
  if (prev.revision !== next.revision) return undefined;
  const record = prev.rows[index];
  const key = record !== undefined ? prev.rowKey?.(record) : undefined;
  if (key == null || !next.rowKey)
    return !queryChanged(prev, next) && sameRowAt(index, prev, next)
      ? index
      : undefined;
  const getKey = next.rowKey;
  const atIndex = next.rows[index];
  if (atIndex !== undefined && getKey(atIndex) === key) return index;
  const moved = next.rows.findIndex((row) => getKey(row) === key);
  return moved < 0 ? undefined : moved;
}

/** Сортировка на странице может заменить сами записи. Для полного списка
 * без ключей опираемся на длину и версию набора данных. */
export function sameRecords<R>(prev: View<R>, next: View<R>) {
  if (prev.rows.length !== next.rows.length) return false;
  if (prev.rows === next.rows || !prev.rowKey || !next.rowKey) return true;
  const keys = new Set<string | number>();
  for (const row of prev.rows) {
    const key = prev.rowKey(row);
    if (key == null || keys.has(key)) return false;
    keys.add(key);
  }
  const getKey = next.rowKey;
  return next.rows.every((row) => {
    const key = getKey(row);
    return key != null && keys.delete(key);
  });
}

/** Рамка остаётся прямоугольной, только если все её колонки по-прежнему рядом. */
function moveColumns<R>(
  current: NonNullable<GridSelection['current']>,
  prev: View<R>,
  next: View<R>,
): GridSelection['current'] {
  const positions = new Map<string, number>();
  next.columns.forEach(({ id, isServiceColumn }, i) => {
    if (id !== undefined && !isServiceColumn) positions.set(id, i);
  });
  const position = (i: number) => {
    const id = prev.columns[i]?.id;
    return id !== undefined ? positions.get(id) : undefined;
  };
  const move = (rect: Rectangle) => {
    let left = Infinity;
    let right = -1;
    for (let i = rect.x; i < rect.x + rect.width; i++) {
      const x = position(i);
      if (x === undefined) return undefined;
      left = Math.min(left, x);
      right = Math.max(right, x);
    }
    return right - left + 1 === rect.width
      ? remapSelectionRect(rect, { x: left })
      : undefined;
  };
  const x = position(current.cell[0]);
  const range = move(current.range);
  if (x === undefined || !range) return undefined;
  const rangeStack: Rectangle[] = [];
  for (const rect of current.rangeStack) {
    const moved = move(rect);
    if (!moved) return undefined;
    rangeStack.push(moved);
  }
  return { cell: [x, current.cell[1]], range, rangeStack };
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

function clipAxis(indexes: readonly number[], limit: number) {
  return CompactSelection.fromArray(
    indexes.filter((index) => index >= 0 && index < limit),
  );
}

/** Без сброса границы определяет видимая сетка, включая хвост дозагрузки.
 * Если якорь остался в сетке, сокращаем только вышедшие за неё диапазоны. */
export function fitSelectionToGrid<R>(
  selection: GridSelection,
  view: View<R>,
  selectedRows?: readonly number[],
  selectedColumns?: readonly number[],
): GridSelection | undefined {
  const bounds = { allowPlaceholderRows: true, selectedRows, selectedColumns };
  if (selectionFitsView(selection, view, bounds)) return undefined;
  const width = view.columns.length;
  const height = displayHeight(view);
  if (selectedRows?.length || selectedColumns?.length) {
    const rows = clipAxis(selectedRows ?? [], height);
    const columns = clipAxis(selectedColumns ?? [], width);
    if (!rows.length && !columns.length) return EMPTY_SELECTION;
    // Якорь Glide может исчезнуть раньше последней выбранной строки.
    const native = fitSelectionToGrid(selection, view) ?? selection;
    return { current: native.current, rows, columns };
  }
  const { current } = selection;
  if (!current) return EMPTY_SELECTION;
  const clip = (rect: Rectangle) =>
    remapSelectionRect(rect, {
      width: Math.min(rect.width, width - rect.x),
      height: Math.min(rect.height, height - rect.y),
    });
  const range = clip(current.range);
  // Нулевая ширина бывает у выбора по нумерации строк.
  if (range.width === 0 && current.range.width > 0) return EMPTY_SELECTION;
  const clipped = {
    ...selection,
    current: {
      ...current,
      range,
      rangeStack: current.rangeStack
        .map(clip)
        .filter((r) => r.width > 0 && r.height > 0),
    },
  };
  return selectionFitsView(clipped, view, bounds) ? clipped : EMPTY_SELECTION;
}

/** При включённом сбросе проверяем записи на всех выбранных позициях. */
export function resolveSelectionForView<R>(
  prev: View<R>,
  next: View<R> & { resetOnViewChange: boolean },
  selection: GridSelection,
  hasAxes: boolean,
  selectedRows: readonly number[] = [],
  columnsSelected = false,
  selectedColumns: readonly number[] = [],
  shiftRows?: CompactSelection,
): GridSelection | undefined {
  if (
    !selection.current &&
    !hasAxes &&
    !selection.rows.length &&
    !selection.columns.length
  )
    return undefined;
  const { resetOnViewChange } = next;
  const { current } = selection;
  const wholeColumn =
    columnsSelected &&
    current !== undefined &&
    current.range.y === 0 &&
    current.range.height === displayHeight(prev);
  if (resetOnViewChange && queryChanged(prev, next)) {
    const columnOnly =
      wholeColumn ||
      (hasAxes && selectedColumns.length > 0 && !selectedRows.length);
    if (!columnOnly || !isUnpagedSort(prev, next) || !sameRecords(prev, next))
      return EMPTY_SELECTION;
  }
  const delta =
    findFirstDataColumnIndex(next.columns) -
    findFirstDataColumnIndex(prev.columns);
  // Индексы Ctrl-выбора хранятся отдельно от нативной рамки Glide.
  // Сначала переводим их в новую сетку, затем убираем исчезнувшие колонки.
  const shiftCtrlColumns =
    delta !== 0 &&
    hasAxes &&
    selectedColumns.length > 0 &&
    !selectedRows.length;
  const marker = shiftRows && delta ? findRowMarkerIndex(next.columns) : -1;
  let mapped = selection;
  if (resetOnViewChange && !sameColumns(prev.columns, next.columns)) {
    // У выделенных осей допускаем только сдвиг служебной части таблицы.
    if (hasAxes && !shiftCtrlColumns && marker < 0) return EMPTY_SELECTION;
    if (
      !sameColumns(
        prev.columns.filter((c) => !c.isServiceColumn),
        next.columns.filter((c) => !c.isServiceColumn),
      )
    ) {
      if (hasAxes) return EMPTY_SELECTION;
      const moved = current && moveColumns(current, prev, next);
      if (!moved) return EMPTY_SELECTION;
      mapped = { ...selection, current: moved };
    }
  }
  if (
    shiftRows &&
    resetOnViewChange &&
    current?.rangeStack.some(
      (rect) => rect.width > 0 && !sameRowsInRange(rect, prev, next),
    )
  )
    return EMPTY_SELECTION;
  const moveMarker = marker >= 0 && !!current && !!shiftRows;
  if (shiftCtrlColumns && !moveMarker) {
    const shifted = clipAxis(
      selectedColumns.map((index) => index + delta),
      next.columns.length,
    );
    return shifted.length
      ? { ...EMPTY_SELECTION, columns: shifted }
      : EMPTY_SELECTION;
  }
  const checkAxes =
    moveMarker || hasAxes || selection.rows.length || selection.columns.length;
  if (resetOnViewChange && checkAxes) {
    const indexes =
      moveMarker || selectedRows.length
        ? selectedRows
        : selection.rows.toArray();
    if (!indexes.every((y) => sameRowAt(y, prev, next))) return EMPTY_SELECTION;
    if (!moveMarker) return undefined;
  }
  // При появлении чекбоксов сдвигаются данные, но не обязательно
  // нумерация. Сохраняем якорь на ней и отдаём весь набор через rows.
  if (moveMarker) {
    const native: GridSelection = {
      ...selection,
      current: shiftCurrentColumns(current, delta, marker),
    };
    return (
      fitSelectionToGrid(native, next, selectedRows) ?? {
        ...native,
        rows: shiftRows,
      }
    );
  }
  const height = displayHeight(next);
  if (wholeColumn && !height) return EMPTY_SELECTION;
  const visible = mapped.current;
  const resized =
    wholeColumn && visible && height !== visible.range.height
      ? {
          ...mapped,
          current: { ...visible, range: { ...visible.range, height } },
        }
      : mapped;
  if (!resetOnViewChange || wholeColumn) {
    // Проверяем координаты после сдвига ведущих служебных колонок.
    const shifted =
      mapped === selection ? shiftSelectionColumns(resized, delta) : resized;
    if (!resetOnViewChange) {
      const fitted = fitSelectionToGrid(
        shifted,
        next,
        selectedRows,
        selectedColumns,
      );
      if (fitted) return fitted;
      // Якорь нулевой ширины остался в сетке, но диапазоны полных
      // строк в смешанном выборе должны заново занять всю ширину данных.
      if (
        shiftRows &&
        prev.columns.length !== next.columns.length &&
        current?.range.width === 0 &&
        current.rangeStack.some((rect) => rect.width > 0)
      ) {
        return { ...shifted, rows: shiftRows };
      }
    }
    // Glide проверяет якорь при изменении числа колонок. Передаём ему
    // новый индекс сразу. Состояние кастомных осей ведётся отдельно.
    if (!hasAxes && !sameSelection(shifted, selection)) {
      return shifted;
    }
  }
  if (!resetOnViewChange || wholeColumn || !current || !visible)
    return undefined;
  const offset = summaryStart(next) - summaryStart(prev);
  if (
    offset &&
    current.cell[1] >= summaryStart(prev) &&
    [current.range, ...current.rangeStack].every(
      (r) => r.y >= summaryStart(prev),
    )
  ) {
    const move = (r: Rectangle) => remapSelectionRect(r, { y: r.y + offset });
    const shifted: GridSelection = {
      ...mapped,
      current: {
        cell: [visible.cell[0], visible.cell[1] + offset],
        range: move(visible.range),
        rangeStack: visible.rangeStack.map(move),
      },
    };
    const delta =
      mapped === selection
        ? findFirstDataColumnIndex(next.columns) -
          findFirstDataColumnIndex(prev.columns)
        : 0;
    const result = shiftSelectionColumns(shifted, delta);
    return selectionFitsView(selection, prev) && selectionFitsView(result, next)
      ? result
      : EMPTY_SELECTION;
  }
  if (
    !sameRowAt(current.cell[1], prev, next) ||
    ![current.range, ...current.rangeStack].every((r) =>
      sameRowsInRange(r, prev, next),
    )
  )
    return EMPTY_SELECTION;
  return sameSelection(selection, mapped) ? undefined : mapped;
}
