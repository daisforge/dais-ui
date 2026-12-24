import type { GridSelection, Rectangle } from '@daisforge/glide-data-grid';
import { type MutableRefObject, useLayoutEffect, useMemo, useRef } from 'react';

import type { CellsSelectionMode } from '../../types';
import {
  activeRowRangeIndex,
  EMPTY_SELECTION,
  sameSelection,
  shiftSelectionColumns,
} from './gridSelection';
import { findFirstDataColumnIndex } from './rectGeometry';
import {
  displayHeight,
  fitSelectionToGrid,
  queryChanged,
  resolveSelectionForView,
  resolveActiveRow,
  sameRecords,
  selectionFitsView,
} from './resolveSelectionForView';
import type { SelectionSnapshot, SelectionView } from './selectionViewTypes';

/**
 * Возвращает рамку для новых данных в том же рендере, в котором они попадут в Glide.
 * Если прежняя рамка подходит, возвращает undefined. После применения рендера
 * сохраняет снимок и передаёт изменившееся выделение владельцу состояния.
 */
export function useSelectionOnViewChange<R>({
  view,
  history,
  selectedRows,
  shiftSelection,
  selectedColumns,
  columnsSelected,
  mode,
  activeRow,
  activeRowControlled,
  commitActiveRow,
  columns,
  selection,
  controlled: external,
  hasAxes,
  getBlock,
  apply,
  applyAxes,
  acceptExternalCoordinates,
}: {
  view?: SelectionView<R>;
  history?: MutableRefObject<SelectionSnapshot<R> | undefined>;
  mode?: CellsSelectionMode;
  activeRow?: number;
  activeRowControlled?: boolean;
  commitActiveRow?: (row: number | undefined) => void;
  selectedRows?: readonly number[];
  shiftSelection?: SelectionSnapshot<R>['shiftSelection'];
  selectedColumns?: readonly number[];
  columnsSelected?: boolean;
  columns: SelectionSnapshot<R>['view']['columns'];
  selection: GridSelection;
  controlled?: GridSelection;
  hasAxes: boolean;
  getBlock: (x: number, y: number) => Rectangle;
  apply: (next: GridSelection, preserveColumnSelection?: boolean) => void;
  applyAxes?: (
    native: GridSelection,
    axes: GridSelection,
    columnDelta: number,
  ) => void;
  acceptExternalCoordinates?: () => void;
}) {
  const shiftRows = shiftSelection?.rows;
  const controlled = external === undefined ? undefined : selection;
  const localHistory = useRef<SelectionSnapshot<R>>();
  const previous = history ?? localHistory;
  const last = previous.current;
  const prev = last?.view;
  const resetOnViewChange = view?.resetOnViewChange === true;
  // При загрузке работаем с последними данными. Со включённым сбросом новый
  // критерий снимает диапазон, даже если новые строки ещё не пришли.
  const data = view?.loading && prev ? prev : view;
  const visibleColumns = view?.loading && prev ? prev.columns : columns;
  const { rows, rowKey, expandedRows, placeholderCount, summaryCount } =
    data ?? {};
  const { criteria, page, perPage, revision, loading } = view ?? {};
  // Для выбора по шапке результат сортировки проверяем по пришедшим
  // записям. На скелетонах старые строки ещё не с чем сравнить.
  const sortColumns =
    loading &&
    prev &&
    page === undefined &&
    perPage === undefined &&
    (columnsSelected || selectedColumns?.length)
      ? prev.sortColumns
      : view?.sortColumns;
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
            sortColumns,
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
      sortColumns,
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
    resetOnViewChange &&
    view &&
    hidden &&
    queryChanged(hidden.query, view)
  );
  // В новом неконтролируемом гриде прежнего выделения уже нет. Учитываем
  // его только для сброса, если запрос изменился на рендере закрытия оверлея.
  const selectionToProject =
    queryChangedAfterOverlay && controlled === undefined
      ? (hidden?.uncontrolledSelection ?? selection)
      : selection;
  const previousValue = hidden ? hidden.controlled : last?.controlled;
  const externalOverride =
    controlled !== undefined &&
    ((hidden?.explicit && !queryChangedAfterOverlay) ||
      (previousValue !== undefined
        ? !sameSelection(controlled, previousValue)
        : last !== undefined || hidden !== undefined));
  // Выбор, который приложение задало, пока нужных строк ещё не было,
  // проверяем по ответу этого запроса, а не по предыдущим записям.
  const controlledPending =
    controlled !== undefined &&
    !!next &&
    ((!prev && next.loading) ||
      ((next.loading || prev?.loading) && externalOverride) ||
      (last?.controlledPending &&
        !queryChangedAfterOverlay &&
        !!prev &&
        (!resetOnViewChange || !queryChanged(prev, next))));
  let projected: GridSelection | undefined;
  if (controlledPending) {
    if (!next.loading) {
      if (!resetOnViewChange) projected = fitSelectionToGrid(controlled, next);
      else if (!selectionFitsView(controlled, next))
        projected = EMPTY_SELECTION;
    }
  } else if (prev && next && prev !== next && !externalOverride) {
    // Если запрос успел попасть в снимок до открытия оверлея,
    // сверяем состав строк и при совпадающих критериях.
    projected =
      hidden?.headerSelection &&
      !queryChanged(prev, next) &&
      !sameRecords(prev, next)
        ? EMPTY_SELECTION
        : resolveSelectionForView(
            queryChangedAfterOverlay && hidden && !hidden.headerSelection
              ? { ...prev, ...hidden.query }
              : prev,
            { ...next, resetOnViewChange },
            selectionToProject,
            hasAxes,
            selectedRows,
            columnsSelected,
            selectedColumns,
            shiftRows,
          );
  }
  let normalized = projected;
  if (
    prev &&
    next &&
    mode !== last?.mode &&
    !(controlledPending && next.loading)
  ) {
    const delta =
      externalOverride || controlledPending
        ? 0
        : findFirstDataColumnIndex(next.columns) -
          findFirstDataColumnIndex(prev.columns);
    const remapped = projected ?? shiftSelectionColumns(selection, delta);
    if (remapped !== selection) normalized = remapped;
    const { current } = remapped;
    if (mode === 'disabled' || (mode === 'cell' && hasAxes))
      normalized = EMPTY_SELECTION;
    else if (current && mode === 'cell') {
      const [x, y] = current.cell;
      normalized = {
        ...EMPTY_SELECTION,
        current: { cell: current.cell, range: getBlock(x, y), rangeStack: [] },
      };
    } else if (current?.rangeStack.length && mode === 'range-cell') {
      const rows = remapped.rows.length ? remapped.rows : shiftRows;
      const interval =
        shiftRows && rows?.items[activeRowRangeIndex(rows, current.cell[1])];
      if (
        interval &&
        current.range.width === 0 &&
        current.rangeStack.some((rect) => rect.width > 0)
      ) {
        const [start, end] = interval;
        const x = current.range.x;
        normalized = {
          ...EMPTY_SELECTION,
          current: {
            cell: [current.cell[0], start],
            range: {
              x,
              y: start,
              width: next.columns.length - x,
              height: end - start,
            },
            rangeStack: [],
          },
        };
      } else {
        normalized = {
          ...remapped,
          current: { ...current, rangeStack: [] },
        };
      }
    }
  }
  const changed =
    normalized && (hasAxes || !sameSelection(selectionToProject, normalized))
      ? normalized
      : undefined;

  // Ctrl-выбор рисует TableCanvas. В Glide и внешний state передаём только
  // допустимый якорь, а полный набор индексов уходит в onChange.
  const clippedAxes =
    hasAxes && changed && (changed.rows.length || changed.columns.length)
      ? changed
      : undefined;
  const nativeChange = clippedAxes
    ? { ...EMPTY_SELECTION, current: clippedAxes.current }
    : changed;

  useLayoutEffect(() => {
    if (!next) return;
    // Читаем только последнее зафиксированное представление. Прерванный рендер
    // не меняет историю. Повторный layout-эффект для того же снимка ничего не отправляет.
    if (
      previous.current?.view === next &&
      previous.current.controlled === controlled &&
      (!controlled || previous.current.shiftSelection?.rows === shiftRows) &&
      previous.current.mode === mode &&
      previous.current.activeRow === activeRow
    )
      return;
    const last = previous.current;
    const previousActiveRow = hidden ? hidden.activeRow : last?.activeRow;
    const activeRowToCheck =
      hidden && !activeRowControlled ? hidden.activeRow : activeRow;
    const activeRowPending =
      next.loading &&
      (!last ||
        last.activeRowPending ||
        previousActiveRow !== activeRowToCheck);
    previous.current = {
      view: next,
      controlled,
      shiftSelection: controlled ? shiftSelection : undefined,
      mode: controlledPending && next.loading ? (last?.mode ?? mode) : mode,
      activeRow: activeRowToCheck,
      activeRowPending,
      controlledPending: next.loading && controlledPending,
    };
    if (controlledPending && !next.loading) acceptExternalCoordinates?.();
    const old =
      last && (hidden ? { ...last.view, ...hidden.query } : last.view);
    if (
      resetOnViewChange &&
      old &&
      (!next.loading || !old.rowKey || old.revision !== next.revision) &&
      last &&
      last.view !== next &&
      activeRowToCheck !== undefined &&
      previousActiveRow === activeRowToCheck
    ) {
      const index =
        last.activeRowPending ||
        (hidden?.explicitActiveRow && !queryChangedAfterOverlay)
          ? activeRowToCheck < next.rows.length
            ? activeRowToCheck
            : undefined
          : resolveActiveRow(activeRowToCheck, old, next);
      if (index !== activeRowToCheck || (hidden && !activeRowControlled))
        commitActiveRow?.(index);
    }
    if (clippedAxes && nativeChange && applyAxes) {
      const delta = last
        ? findFirstDataColumnIndex(next.columns) -
          findFirstDataColumnIndex(last.view.columns)
        : 0;
      if (delta && shiftRows) acceptExternalCoordinates?.();
      applyAxes(nativeChange, clippedAxes, delta);
    } else if (changed)
      apply(
        changed,
        columnsSelected &&
          changed.current?.range.y === 0 &&
          changed.current.range.height === displayHeight(next),
      );
  }, [
    previous,
    next,
    shiftRows,
    shiftSelection,
    controlled,
    columnsSelected,
    changed,
    clippedAxes,
    nativeChange,
    applyAxes,
    apply,
    acceptExternalCoordinates,
    activeRow,
    activeRowControlled,
    commitActiveRow,
    hidden,
    queryChangedAfterOverlay,
    mode,
    controlledPending,
    resetOnViewChange,
  ]);

  // Glide проверяет границы и растягивает рамку объединённой ячейки в эффектах.
  // Передаём ему новые строки и новые координаты уже в одном рендере.
  if (view?.loading) return EMPTY_SELECTION;
  return nativeChange ?? (prev?.loading ? selection : undefined);
}
