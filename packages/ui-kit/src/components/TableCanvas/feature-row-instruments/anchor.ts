import type { DataEditorRef } from '@daisforge/glide-data-grid';

import type { RowOverlayContext } from '../../TableGlide/types';
import type { Key, ObjectForExtending } from '../types';
import {
  getRowInstrumentsPlacement,
  type RowInstrumentsPlacement,
} from './geometry';
import {
  getActionableRow,
  getRowInstrumentsIdentity,
  isSameRow,
  type RowInstrumentsIdentity,
} from './rows';

export type Cell = readonly [number, number];
type MouseArgs = ReturnType<DataEditorRef['getMouseArgsForPosition']>;

export const getPhysicalRow = (event: MouseArgs) =>
  event?.kind === 'cell' ? (event.rawLocation ?? event.location)[1] : undefined;

export type InteractionProps<RowType> = RowOverlayContext & {
  container: HTMLDivElement;
  hasStickyRows: boolean;
  treeGrouping: boolean;
  rows: readonly RowType[];
  summaryRowCount: number;
  rowKeyGetter?: (row: RowType) => Key;
};

export type Anchor<RowType> = RowInstrumentsIdentity<RowType> & {
  activation: number;
  col: number;
  rowIdx: number;
  placement: RowInstrumentsPlacement;
};

export function getIdentity<RowType extends ObjectForExtending>(
  { rows, rowKeyGetter, treeGrouping }: InteractionProps<RowType>,
  rowIdx: number,
) {
  const row = getActionableRow(rows, rowIdx, treeGrouping);
  return row && getRowInstrumentsIdentity(row, rowIdx, rowKeyGetter);
}

export function resolveAnchor<RowType extends ObjectForExtending>(
  inputs: InteractionProps<RowType>,
  current: Anchor<RowType> | undefined,
  [col, rowIdx]: Cell,
  forcePlacement: boolean,
  nextActivation: number,
): Anchor<RowType> | undefined {
  // При движении внутри строки геометрия и ключ уже известны.
  if (
    !forcePlacement &&
    current?.rowIdx === rowIdx &&
    current.row === getActionableRow(inputs.rows, rowIdx, inputs.treeGrouping)
  ) {
    return current;
  }
  const identity = getIdentity(inputs, rowIdx);
  if (!identity) return undefined;
  const previous =
    current?.rowIdx === rowIdx && isSameRow(current, identity)
      ? current
      : undefined;

  const { gridRef, scroller } = inputs;
  const grid = gridRef.current;
  const bounds = grid?.getBounds(col, rowIdx);
  if (!grid || !bounds || inputs.lastColumnIndex < 0) return undefined;

  const placement = getRowInstrumentsPlacement(
    scroller,
    bounds,
    grid.getBounds(col, -1),
    inputs.summaryRowCount > 0
      ? grid.getBounds(col, inputs.rows.length)
      : undefined,
    scroller.scrollWidth - scroller.clientWidth - scroller.scrollLeft < 1
      ? grid.getBounds(inputs.lastColumnIndex, rowIdx)
      : undefined,
    inputs.hasStickyRows
      ? (x, y) => getPhysicalRow(grid.getMouseArgsForPosition(x, y)) === rowIdx
      : undefined,
  );
  if (!placement) return undefined;

  const previousPlacement = previous?.placement;
  if (
    previous?.row !== identity.row ||
    previousPlacement?.x !== placement.x ||
    previousPlacement.y !== placement.y ||
    previousPlacement.height !== placement.height ||
    previousPlacement.rowTop !== placement.rowTop ||
    previousPlacement.rowHeight !== placement.rowHeight ||
    previousPlacement.rightInset !== placement.rightInset ||
    previousPlacement.maxWidth !== placement.maxWidth
  ) {
    return {
      ...identity,
      col,
      rowIdx,
      placement,
      activation: previous?.activation ?? nextActivation,
    };
  }
  return previous;
}
