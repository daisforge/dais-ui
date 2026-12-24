import {
  CompactSelection,
  type GridSelection,
  type Rectangle,
} from '@daisforge/glide-data-grid';

import type { RowAxisState } from './selectionViewTypes';

export const EMPTY_SELECTION: GridSelection = {
  columns: CompactSelection.empty(),
  rows: CompactSelection.empty(),
  current: undefined,
};

// Для буфера важен способ выбора. В публичный GridSelection поля не добавляем.
const shiftRowRanges = new WeakMap<GridSelection, 'active' | 'extended'>();
const shiftRowRects = new WeakMap<Rectangle, 'shift' | 'alt'>();

export function getShiftRowSource(selection: GridSelection) {
  const phase = shiftRowRanges.get(selection);
  const { current } = selection;
  if (phase || !current) return phase;

  let retained = shiftRowRects.has(current.range);
  for (const rect of current.rangeStack) {
    const source = shiftRowRects.get(rect);
    if (source === 'alt') return 'active';
    if (source) retained = true;
  }
  return retained ? 'retained' : undefined;
}

// После Alt и обрезки сетки у Glide новый объект выделения.
// Берём фактические границы полных строк из сохранённых диапазонов.
export function coveredShiftRows(
  current: NonNullable<GridSelection['current']>,
  firstDataCol: number,
  columnCount: number,
) {
  const intervals: [number, number][] = [];
  const cells: Rectangle[] = [];
  for (const rect of [current.range, ...current.rangeStack]) {
    if (rect.width <= 0 || rect.height <= 0) continue;
    if (rect.x === firstDataCol && rect.x + rect.width === columnCount) {
      intervals.push([rect.y, rect.y + rect.height]);
    } else {
      cells.push(rect);
    }
  }
  if (!intervals.length) return undefined;
  const rows = CompactSelection.create(intervals);
  const covered = cells.every((rect) =>
    rows.items.some(
      ([start, end]) => rect.y >= start && rect.y + rect.height <= end,
    ),
  );
  return covered ? rows : undefined;
}

export function selectedCells(
  state: RowAxisState,
  current: GridSelection['current'],
) {
  if (!state.cellRangeCount || !current) return [];
  return current.rangeStack
    .filter((rect) => rect.width > 0)
    .slice(0, state.cellRangeCount);
}

export function buildRetainedRowStack(
  state: RowAxisState,
  current: GridSelection['current'],
  x: number,
  columnCount: number,
  retainOnAlt: boolean,
) {
  const source = retainOnAlt && state.phase === 'active' ? 'alt' : 'shift';
  return [
    ...selectedCells(state, current),
    ...buildShiftRowRanges(state.rows, x, columnCount - x, source),
  ];
}

export function projectRowSelection(
  state: RowAxisState,
  current: GridSelection['current'],
  columnCount: number,
  preservedCells?: readonly Rectangle[],
): GridSelection {
  const { rows, phase } = state;
  let selection: GridSelection = { ...EMPTY_SELECTION, rows };
  if (phase === 'ctrl') return selection;

  const cells = preservedCells ?? selectedCells(state, current);
  if (current && cells.length) {
    const { x } = current.range;
    const ranges = buildShiftRowRanges(rows, x, columnCount - x);
    const range = ranges[activeRowRangeIndex(rows, current.cell[1])];
    if (range) {
      selection = {
        ...EMPTY_SELECTION,
        current: {
          cell: [x, range.y],
          range,
          rangeStack: [...cells, ...ranges.filter((r) => r !== range)],
        },
      };
    }
  }
  shiftRowRanges.set(selection, phase);
  return selection;
}

export function activeRowRangeIndex(rows: CompactSelection, anchor: number) {
  const index = rows.items.findIndex(
    ([start, end]) => start <= anchor && anchor < end,
  );
  return Math.max(0, index);
}

function buildShiftRowRanges(
  rows: CompactSelection,
  x: number,
  width: number,
  source: 'shift' | 'alt' = 'shift',
) {
  return rows.items.map(([start, end]) => {
    const rect = { x, y: start, width, height: end - start };
    shiftRowRects.set(rect, source);
    return rect;
  });
}

export function remapSelectionRect(
  rect: Rectangle,
  changes: Partial<Rectangle>,
) {
  const mapped = { ...rect, ...changes };
  const source = shiftRowRects.get(rect);
  if (source) shiftRowRects.set(mapped, source);
  return mapped;
}

/** Одно и то же выделение по содержимому: потребитель мог положить в state копию объекта */
export const sameSelection = (a: GridSelection, b: GridSelection): boolean => {
  if (a === b) return true;
  if (!a.rows.equals(b.rows) || !a.columns.equals(b.columns)) return false;
  const ca = a.current;
  const cb = b.current;
  if (ca === undefined || cb === undefined) return ca === cb;
  return (
    ca.cell[0] === cb.cell[0] &&
    ca.cell[1] === cb.cell[1] &&
    ca.range.x === cb.range.x &&
    ca.range.y === cb.range.y &&
    ca.range.width === cb.range.width &&
    ca.range.height === cb.range.height &&
    ca.rangeStack.length === cb.rangeStack.length &&
    ca.rangeStack.every((r, i) => {
      const o = cb.rangeStack[i];
      return (
        o !== undefined &&
        r.x === o.x &&
        r.y === o.y &&
        r.width === o.width &&
        r.height === o.height
      );
    })
  );
};

export function findRowMarkerIndex(
  columns: readonly { id?: string; isServiceColumn?: boolean }[],
) {
  return columns.findIndex((c) => c.isServiceColumn && c.id === 'row-markers');
}

export function shiftCurrentColumns(
  current: NonNullable<GridSelection['current']>,
  delta: number,
  anchor = current.cell[0] + delta,
): NonNullable<GridSelection['current']> {
  const shift = (rect: Rectangle) =>
    remapSelectionRect(rect, { x: rect.x + delta });
  return {
    ...current,
    cell: [anchor, current.cell[1]],
    range: shift(current.range),
    rangeStack: current.rangeStack.map(shift),
  };
}

/**
 * Сдвигает индексы колонок в выделении на `delta`. Возвращает исходный объект,
 * если сдвигать нечего или после сдвига выделение ушло бы в отрицательные
 * индексы.
 */
export const shiftSelectionColumns = (
  selection: GridSelection,
  delta: number,
): GridSelection => {
  const { current } = selection;
  const hasColumns = selection.columns.length > 0;
  if (delta === 0 || (current === undefined && !hasColumns)) {
    return selection;
  }
  const minColumn = Math.min(
    current?.cell[0] ?? Infinity,
    current?.range.x ?? Infinity,
    ...(current?.rangeStack.map((r) => r.x) ?? []),
    ...(hasColumns ? [selection.columns.first() ?? Infinity] : []),
  );
  if (minColumn + delta < 0) {
    return selection;
  }
  return {
    ...selection,
    columns: hasColumns ? selection.columns.offset(delta) : selection.columns,
    current: current && shiftCurrentColumns(current, delta),
  };
};
