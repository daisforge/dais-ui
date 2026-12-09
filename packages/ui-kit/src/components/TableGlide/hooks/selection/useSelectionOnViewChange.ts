import type { GridSelection, Rectangle } from '@daisforge/glide-data-grid';
import { type MutableRefObject, useLayoutEffect, useMemo, useRef } from 'react';

import type { CellsSelectionMode } from '../../types';
import type { SelectionSnapshot, SelectionView } from './selectionViewTypes';
import { EMPTY_SELECTION, sameSelection } from './gridSelection';
import {
  displayHeight,
  queryChanged,
  resolveSelectionForView,
  sameRowAt,
} from './resolveSelectionForView';

/**
 * Возвращает рамку для новых данных в том же рендере, в котором они попадут в Glide.
 * Если прежняя рамка подходит, возвращает undefined. После применения рендера
 * сохраняет снимок и передаёт изменившееся выделение владельцу состояния.
 */
export function useSelectionOnViewChange<R>({
  view,
  history,
  selectedRows,
  columnsSelected,
  mode,
  activeRow,
  commitActiveRow,
  columns,
  selection,
  controlled,
  hasAxes,
  getBlock,
  apply,
}: {
  view?: SelectionView<R>;
  history?: MutableRefObject<SelectionSnapshot<R> | undefined>;
  mode?: CellsSelectionMode;
  activeRow?: number;
  commitActiveRow?: (row: number | undefined) => void;
  selectedRows?: readonly number[];
  columnsSelected?: boolean;
  columns: SelectionSnapshot<R>['view']['columns'];
  selection: GridSelection;
  controlled?: GridSelection;
  hasAxes: boolean;
  getBlock: (x: number, y: number) => Rectangle;
  apply: (next: GridSelection, preserveColumnSelection?: boolean) => void;
}) {
  const localHistory = useRef<SelectionSnapshot<R>>();
  const previous = history ?? localHistory;
  const prev = previous.current?.view;
  // При загрузке работаем с последними данными. Новый критерий уже снимает
  // диапазон, даже если новые строки ещё не пришли.
  const data = view?.loading && prev ? prev : view;
  const visibleColumns = view?.loading && prev ? prev.columns : columns;
  const { rows, rowKey, expandedRows, placeholderCount, summaryCount } =
    data ?? {};
  const { criteria, page, perPage, revision, loading } = view ?? {};
  const next = useMemo(
    () =>
      rows && criteria && loading !== undefined
        ? {
            rows,
            rowKey,
            expandedRows,
            placeholderCount,
            summaryCount,
            criteria,
            page,
            perPage,
            revision,
            loading,
            columns: visibleColumns,
          }
        : undefined,
    [
      rows,
      rowKey,
      expandedRows,
      placeholderCount,
      summaryCount,
      criteria,
      page,
      perPage,
      revision,
      loading,
      visibleColumns,
    ],
  );
  // При возврате грида могла смениться страница одновременно с закрытием
  // оверлея. Внешний выбор из последнего скрытого запроса тогда уже устарел.
  const hidden = view?.beforeOverlayClosed;
  const queryChangedAfterOverlay = !!(
    view &&
    hidden &&
    queryChanged(hidden.query, view)
  );
  // В новом неконтролируемом гриде прежнего выделения уже нет. Учитываем
  // его только для сброса, если запрос изменился на рендере закрытия оверлея.
  const selectionToProject =
    queryChangedAfterOverlay && controlled === undefined
      ? hidden?.uncontrolledSelection ?? selection
      : selection;
  const previousValue = hidden
    ? hidden.controlled
    : previous.current?.controlled;
  const externalOverride =
    controlled !== undefined &&
    ((hidden?.explicit && !queryChangedAfterOverlay) ||
      (previousValue !== undefined
        ? !sameSelection(controlled, previousValue)
        : hidden !== undefined));
  const projected =
    prev && next && prev !== next && !externalOverride
      ? resolveSelectionForView(
          queryChangedAfterOverlay && hidden
            ? { ...prev, ...hidden.query }
            : prev,
          next,
          selectionToProject,
          hasAxes,
          selectedRows,
          columnsSelected,
        )
      : undefined;
  let normalized = projected;
  if (prev && mode !== previous.current?.mode) {
    const { current } = projected ?? selection;
    if (mode === 'disabled' || (mode === 'cell' && hasAxes))
      normalized = EMPTY_SELECTION;
    else if (current && mode === 'cell') {
      const [x, y] = current.cell;
      normalized = {
        ...EMPTY_SELECTION,
        current: { cell: current.cell, range: getBlock(x, y), rangeStack: [] },
      };
    } else if (current?.rangeStack.length && mode === 'range-cell') {
      normalized = {
        ...(projected ?? selection),
        current: { ...current, rangeStack: [] },
      };
    }
  }
  const changed =
    normalized && (hasAxes || !sameSelection(selectionToProject, normalized))
      ? normalized
      : undefined;

  useLayoutEffect(() => {
    if (!next) return;
    // Читаем только последнее зафиксированное представление. Прерванный рендер
    // не меняет историю. Повторный layout-эффект для того же снимка ничего не отправляет.
    if (
      previous.current?.view === next &&
      previous.current.controlled === controlled &&
      previous.current.mode === mode &&
      previous.current.activeRow === activeRow
    )
      return;
    const last = previous.current;
    previous.current = { view: next, controlled, mode, activeRow };
    if (
      activeRow !== undefined &&
      last &&
      last.view !== next &&
      last.activeRow === activeRow &&
      commitActiveRow
    ) {
      const old = last.view;
      if (
        queryChanged(old, next) ||
        (old.rows !== next.rows && !sameRowAt(activeRow, old, next))
      ) {
        commitActiveRow(undefined);
      }
    }
    if (changed)
      apply(
        changed,
        columnsSelected &&
          changed.current?.range.y === 0 &&
          changed.current.range.height === displayHeight(next),
      );
  }, [
    previous,
    next,
    controlled,
    columnsSelected,
    changed,
    apply,
    activeRow,
    commitActiveRow,
    mode,
  ]);

  // Glide проверяет границы и растягивает рамку объединённой ячейки в эффектах.
  // Передаём ему новые строки и новые координаты уже в одном рендере.
  if (view?.loading) return EMPTY_SELECTION;
  return changed ?? (prev?.loading ? selection : undefined);
}
