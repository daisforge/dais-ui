import type { GridSelection } from '@daisforge/glide-data-grid';
import type { MutableRefObject } from 'react';

import type { CellsSelectionMode } from '../../types';

export interface RowAxisState {
  rows: GridSelection['rows'];
  phase: 'ctrl' | 'active' | 'extended';
  base?: GridSelection['rows'];
  anchor?: number;
  cellRangeCount: number;
}

export interface SelectionQuery {
  criteria: object;
  sortColumns?: readonly unknown[];
  revision?: string | number;
  page?: number;
  perPage?: number;
}

export interface OverlaySelectionSnapshot {
  query: SelectionQuery;
  headerSelection?: GridSelection;
  controlled?: GridSelection;
  uncontrolledSelection?: GridSelection;
  activeRow?: number;
  explicitActiveRow?: boolean;
  explicit: boolean;
}

export interface SelectionView<R> extends SelectionQuery {
  rows: readonly R[];
  rowKey?: (row: R) => string | number | null | undefined;
  expandedRows?: ReadonlySet<string | number>;
  summaryCount?: number;
  placeholderCount?: number;
  loading: boolean;
  resetOnViewChange: boolean;
  beforeOverlayClosed?: OverlaySelectionSnapshot;
}

/** Последнее показанное представление. TableCanvas хранит его и при замене грида оверлеем. */
export interface SelectionSnapshot<R> {
  view: Omit<SelectionView<R>, 'resetOnViewChange'> & {
    columns: readonly { id?: string; isServiceColumn?: boolean }[];
  };
  controlled?: GridSelection;
  shiftSelection?: RowAxisState;
  mode?: CellsSelectionMode;
  activeRow?: number;
  controlledPending?: boolean;
  activeRowPending?: boolean;
}

export type InternalSelectionViewProps<R> = {
  /** Данные и критерии TableCanvas, которым соответствуют координаты выделения. */
  selectionView?: SelectionView<R> & {
    history: MutableRefObject<SelectionSnapshot<R> | undefined>;
  };
};
