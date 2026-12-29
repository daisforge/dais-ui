import { SKELETON_ROW_KEY } from '../feature-infinity-scroll';
import { isDetailPanelRow } from '../feature-row-detail/typeGuards';
import { isGroupRow } from '../feature-rows-grouping/typeGuards';
import { SUBROW_SOURCE } from '../feature-tree/constants';
import type { Key, ObjectForExtending } from '../types';

export function getActionableRow<RowType extends ObjectForExtending>(
  rows: readonly RowType[],
  rowIdx: number,
  treeGrouping = false,
): RowType | undefined {
  const row: (RowType & { [SUBROW_SOURCE]?: RowType }) | undefined =
    rows[rowIdx];
  if (
    !row ||
    row[SKELETON_ROW_KEY] ||
    isDetailPanelRow(row) ||
    (treeGrouping && isGroupRow(row))
  ) {
    return undefined;
  }
  return row[SUBROW_SOURCE] ?? row;
}

const isKey = (key: unknown): key is Key =>
  typeof key === 'string' || typeof key === 'number' || typeof key === 'bigint';

export type RowInstrumentsIdentity<RowType> = {
  row: RowType;
  rowKey: Key;
  stableKey: boolean;
};

export function getRowInstrumentsIdentity<RowType extends ObjectForExtending>(
  row: RowType,
  rowIdx: number,
  rowKeyGetter?: (row: RowType) => Key,
): RowInstrumentsIdentity<RowType> {
  const rowKey = rowKeyGetter?.(row) ?? row['id'];
  if (isKey(rowKey)) return { row, rowKey, stableKey: true };
  const fallbackKey = row['key'];
  if (isKey(fallbackKey)) return { row, rowKey: fallbackKey, stableKey: true };
  return { row, rowKey: rowIdx, stableKey: false };
}

export function isSameRow<RowType>(
  previous: RowInstrumentsIdentity<RowType>,
  next: RowInstrumentsIdentity<RowType>,
) {
  return (
    previous.stableKey === next.stableKey &&
    Object.is(previous.rowKey, next.rowKey) &&
    (next.stableKey || previous.row === next.row)
  );
}
