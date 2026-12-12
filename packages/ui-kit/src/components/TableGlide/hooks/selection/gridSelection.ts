import {
  CompactSelection,
  type GridSelection,
} from '@daisforge/glide-data-grid';

export const EMPTY_SELECTION: GridSelection = {
  columns: CompactSelection.empty(),
  rows: CompactSelection.empty(),
  current: undefined,
};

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
    current:
      current === undefined
        ? undefined
        : {
            ...current,
            cell: [current.cell[0] + delta, current.cell[1]],
            range: { ...current.range, x: current.range.x + delta },
            rangeStack: current.rangeStack.map((r) => ({
              ...r,
              x: r.x + delta,
            })),
          },
  };
};
