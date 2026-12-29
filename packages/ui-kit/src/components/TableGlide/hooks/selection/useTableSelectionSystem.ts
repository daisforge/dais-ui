import {
  CompactSelection,
  type GridSelection,
} from '@daisforge/glide-data-grid';
import { useCallback, useMemo, useRef } from 'react';

import type {
  ColumnGlideLast,
  GlideProps,
  HighlightActiveType,
  ObjectForExtending,
  CellsSelectionMode,
} from '../../types';
import {
  buildRetainedRowStack,
  findRowMarkerIndex,
  projectRowSelection,
  sameSelection,
  selectedCells,
} from './gridSelection';
import type { RowAxisState } from './selectionViewTypes';
import { useActiveRowHighlight } from './useActiveRowHighlight';
import { useColumnAxisSelection } from './useColumnAxisSelection';
import { useRowAxisSelection } from './useRowAxisSelection';

/** Событие клика по шапке (второй аргумент glide onHeaderClicked). */
type HeaderClickEvent = Parameters<
  NonNullable<GlideProps['onHeaderClicked']>
>[1];

interface UseTableSelectionSystemParams<
  R extends ObjectForExtending,
  SR = unknown
> {
  columns: readonly ColumnGlideLast<R, SR>[];
  selection: GridSelection;
  restoredHeader?: GridSelection;
  restoredShift?: RowAxisState;
  cellsSelectionMode: CellsSelectionMode;
  /** Визуальная подсветка строки: 'row' включает sticky-подсветку по клику. */
  highlightActiveType: HighlightActiveType;
  enableColumnSelection: boolean;
  /** Выделение строк по клику/драгу на колонке нумерации. */
  enableRowSelection: boolean;
  /** Выделение всей таблицы кликом по шапке колонки нумерации (левый верхний угол). */
  enableSelectAll: boolean;
  /** Кол-во ведущих сервисных колонок (= индекс первой колонки данных). */
  leadingServiceColumnsCount: number;
  /** Всего строк (данные + summary) — высота нативного range при column-select. */
  dataRowCount: number;
  /**
   * Базовый обработчик glide-выделения (из useGridSelectionState). `emitted` — что отдать
   * потребителю, если итог не совпадает с нативным (несмежные колонки/строки — оверлей).
   */
  handleGridSelectionChange: (
    next: GridSelection,
    emitted?: GridSelection
  ) => void;
  /** Базовый обработчик сброса выделения (из useGridSelectionState). */
  handleSelectionCleared: () => void;
  /** Controlled-значение подсвеченной строки (highlightActiveType='row'). */
  highlightActiveRow?: number;
  /** Сеттер/эмиттер подсвеченной строки. Вызывается на каждый коммит подсветки. */
  onHighlightActiveRowChange?: (row: number | undefined) => void;
  /**
   * Подсветка строки controlled (значением владеют снаружи). Если не задан —
   * fallback на старое правило (controlled = задан сеттер).
   */
  isHighlightActiveRowControlled?: boolean;
}

/** Выделение одной ячейки без дополнительных диапазонов */
const withCurrentCell = (
  selection: GridSelection,
  col: number,
  row: number
): GridSelection => ({
  ...selection,
  current: {
    cell: [col, row],
    range: { x: col, y: row, width: 1, height: 1 },
    rangeStack: [],
  },
});

/** Ни активной ячейки, ни выбранных glide строк и колонок */
const isEmptySelection = (selection: GridSelection): boolean =>
  selection.current === undefined &&
  selection.rows.length === 0 &&
  selection.columns.length === 0;

/** Без нативного диапазона: несмежные колонки/строки (их рисует оверлей) или пусто */
const axisSelection = ({
  columns = CompactSelection.empty(),
  rows = CompactSelection.empty(),
}: {
  columns?: CompactSelection;
  rows?: CompactSelection;
} = {}): GridSelection => ({ current: undefined, columns, rows });

/** Нативный вертикальный диапазон колонок `fromCol..toCol` на все строки */
const columnsRangeSelection = (
  fromCol: number,
  toCol: number,
  rowCount: number
): GridSelection => ({
  current: {
    cell: [fromCol, 0],
    range: { x: fromCol, y: 0, width: toCol - fromCol + 1, height: rowCount },
    rangeStack: [],
  },
  rows: CompactSelection.empty(),
  columns: CompactSelection.empty(),
});

/**
 * Оркестратор трёх независимых от glide осей выделения TableCanvas:
 *  - выделение КОЛОНОК по клику на шапку (`useColumnAxisSelection`);
 *  - выделение СТРОК по клику/драгу на колонке нумерации (`useRowAxisSelection`);
 *  - визуальная подсветка активной строки (`useActiveRowHighlight`).
 *
 * Состояние каждой оси владеется своим хуком; здесь — общая логика клика/драга и
 * ЕДИНОЕ место инварианта взаимоисключения: выбор одной оси (или обычное
 * выделение ячеек) сбрасывает остальные. Рендер осей — собственным оверлеем
 * (см. `useColumnRowHighlightRegions`); наружу для copy/paste итог уходит вторым
 * аргументом `handleGridSelectionChange` — один вызов на изменение.
 */
export function useTableSelectionSystem<
  R extends ObjectForExtending,
  SR = unknown
>({
  columns,
  selection,
  restoredHeader,
  restoredShift,
  cellsSelectionMode,
  highlightActiveType,
  enableColumnSelection,
  enableRowSelection,
  enableSelectAll,
  leadingServiceColumnsCount,
  dataRowCount,
  handleGridSelectionChange,
  handleSelectionCleared,
  highlightActiveRow,
  onHighlightActiveRowChange,
  isHighlightActiveRowControlled,
}: UseTableSelectionSystemParams<R, SR>) {
  const {
    selectedColumns,
    setSelectedColumns,
    storedColumnIndexes,
    selectedColumnIndexes,
    selectedColumnSet,
    lastSelectedColumnRef,
    isNativeColumnSelection,
    setIsNativeColumnSelection,
  } = useColumnAxisSelection<R, SR>({ columns, restoredHeader });

  const {
    state: rowState,
    gestureRef,
    selectRows,
    applyClippedRows,
    headerSelectedRowIndexes,
    clearRowSelection,
  } = useRowAxisSelection(restoredShift);

  const { activeRow, commitActiveRow } = useActiveRowHighlight({
    highlightActiveRow,
    onHighlightActiveRowChange,
    isHighlightActiveRowControlled,
  });

  // Индекс колонки нумерации (id === её key; держим в синхроне с
  // ROW_MARKER_COLUMN_KEY; импорт нельзя — обратная зависимость/цикл чанков).
  const numberingColumnIndex = useMemo(
    () => findRowMarkerIndex(columns),
    [columns],
  );

  // Сервисные колонки не должны попадать в выделение ячеек/диапазона: заехавшее
  // слева выделение обрезаем к данным (числа не обводятся синей рамкой).
  const clampSelectionToData = useCallback(
    (next: GridSelection): GridSelection => {
      const { current } = next;
      if (!current) return next;
      const firstDataCol = leadingServiceColumnsCount;
      const { range } = current;
      if (range.x >= firstDataCol) return next;
      const nextWidth = range.x + range.width - firstDataCol;
      if (nextWidth <= 0) {
        // Клик целиком по служебной зоне (чекбокс, индикатор ошибок). Выделение
        // не обнуляем, а оставляем якорь в кликнутой ячейке с диапазоном
        // нулевой ширины: glide ничего не рисует (как при Ctrl-выборе строк),
        // а current остаётся задан. Пустой current нельзя: на фокусе glide сам
        // ставит курсор в ячейку [0, 0], то есть в нумерацию первой строки, и
        // клик по чекбоксу превращался в выделение первой строки.
        return {
          ...next,
          current: {
            ...current,
            range: { ...range, x: firstDataCol, width: 0 },
          },
        };
      }
      return {
        ...next,
        current: {
          ...current,
          cell: [Math.max(current.cell[0], firstDataCol), current.cell[1]],
          range: { ...range, x: firstDataCol, width: nextWidth },
        },
      };
    },
    [leadingServiceColumnsCount]
  );

  // Сброс выделения (Escape, клик по пустой области) даёт наружу один onChange.
  // Подробнее: glide сбрасывает выделение двумя вызовами подряд: сначала пустое выделение
  // в onGridSelectionChange, потом onSelectionCleared. Если первый вызов уже
  // отдал пустое выделение, второй только сбрасывает Ctrl-выбор.
  const emptyEmittedRef = useRef(false);
  const shiftSelection = rowState.phase === 'ctrl' ? undefined : rowState;

  const handleGridSelectionWithColumnReset = useCallback(
    (raw: GridSelection) => {
      const current = raw.current;
      const gesture = gestureRef.current;
      gesture.pendingClick = false;
      emptyEmittedRef.current = false;
      if (isEmptySelection(raw)) {
        // Пустое поверх пустого: нечего отдавать, Ctrl-выбор сбросит onSelectionCleared.
        if (isEmptySelection(selection)) return;
        emptyEmittedRef.current = true;
      }
      // Жест мышью: между pointerdown и pointerup, а для правой кнопки и после
      // pointerup, пока не пришёл следующий клик или клавиша (contextmenu на
      // Windows приходит после отпускания).
      const isMouseGesture = gesture.pointer || gesture.rightClick;
      // Alt+стрелка и Ctrl+клик по ячейке сохраняют прежние диапазоны.
      // У Glide вместо полных строк остался только якорь нулевой ширины.
      const multiRange = cellsSelectionMode === 'multi-range-cell';
      const ctrlCell =
        multiRange &&
        isMouseGesture &&
        gesture.ctrl &&
        !gesture.rightClick &&
        current &&
        current.cell[0] >= leadingServiceColumnsCount;
      const retainRows =
        gesture.retain && (multiRange || cellsSelectionMode === 'range-cell');
      const retainedStack =
        shiftSelection && (ctrlCell || retainRows)
          ? buildRetainedRowStack(
              shiftSelection,
              selection.current,
              leadingServiceColumnsCount,
              columns.length,
              retainRows,
            )
          : undefined;
      // Клавиатура при выбранной строке: glide держит якорь в колонке нумерации
      // и двигает или растит диапазон, это по-прежнему выбор строк.
      const isRowSelectionAnchored =
        selection.current?.cell[0] === numberingColumnIndex;
      // Выделение СТРОК по колонке нумерации. Из range glide берём строки в свой
      // набор и рисуем их СВОИМ оверлеем (заливка + рамка, как у колонок).
      // Сам диапазон glide схлопываем в НУЛЕВУЮ ширину в области данных: тогда
      // glide ничего не рисует для current (ни рамки на нумерации при драге, ни
      // двойной заливки), а cell-якорь НЕ трогаем — нативный drag glide (он
      // ведётся от позиции мыши) продолжает работать.
      //
      // Жест мышью или клавиатура при уже выбранной строке: при фокусе грида
      // без выделения glide сам ставит активную ячейку в первую колонку (у нас
      // это нумерация): это не выбор строки, такое выделение ниже обрезается
      // до первой ячейки данных.
      if (
        enableRowSelection &&
        numberingColumnIndex >= 0 &&
        current &&
        current.cell[0] === numberingColumnIndex &&
        (isMouseGesture || isRowSelectionAnchored)
      ) {
        const firstDataCol = leadingServiceColumnsCount;
        const startRow = current.range.y;

        // Правый клик по уже выбранной строке открывает меню над всем
        // выделением — выделение не трогаем.
        if (gesture.rightClick) {
          const prev = selection.current;
          const isInRowRange =
            prev?.cell[0] === numberingColumnIndex &&
            startRow >= prev.range.y &&
            startRow < prev.range.y + prev.range.height;

          if (isInRowRange || rowState.rows.hasIndex(startRow)) {
            return;
          }
        }

        // Shift+←/→ поверх набора строк: строки те же, выделение не трогаем.
        // Якорь есть и при пустом наборе, когда строку сняли через Ctrl.
        if (
          gesture.keepRows &&
          (rowState.rows.length > 0 || rowState.anchor !== undefined)
        ) {
          return;
        }

        const nextRows = selectRows(current, selection.current, multiRange);
        const preservedCells =
          (gesture.shift && rowState.rows.length > 0) ||
          nextRows?.rows.length === 0
            ? selectedCells(nextRows ?? rowState, current)
            : undefined;
        // Смежный диапазон рисует Glide. Для набора строк оставляем
        // нулевую ширину и якорь в нумерации, сами строки рисует оверлей.
        const width = nextRows ? 0 : Math.max(columns.length - firstDataCol, 0);
        const nativeCurrent = {
          ...current,
          rangeStack: preservedCells ?? retainedStack ?? current.rangeStack,
          range: { ...current.range, x: firstDataCol, width },
        };
        setSelectedColumns(CompactSelection.empty());
        commitActiveRow(undefined);
        setIsNativeColumnSelection(false);
        const native = { ...raw, current: nativeCurrent };
        if (!nextRows) {
          handleGridSelectionChange(native);
          return;
        }
        const emitted = projectRowSelection(
          nextRows,
          nativeCurrent,
          columns.length,
          preservedCells,
        );
        handleGridSelectionChange(native, emitted);
        return;
      }

      // Правый клик внутри Ctrl-выбранных строк или колонок набор не сбрасывает.
      // Подробнее: в выделении glide этих строк и колонок нет, и он ставит одиночную
      // ячейку. Набор оставляем: меню относится к нему, как при обычном
      // диапазоне.
      if (
        gesture.rightClick &&
        current &&
        current.range.width === 1 &&
        current.range.height === 1 &&
        (rowState.rows.hasIndex(current.cell[1]) ||
          selectedColumnSet.has(current.cell[0]))
      ) {
        return;
      }

      // Иначе: исключаем сервисные колонки + сбрасываем выделение колонок/строк.
      // Без мыши (фокус грида, стрелки) активная ячейка в сервисной колонке
      // переносится на первую ячейку данных строки, а не сбрасывается.
      let next =
        !isMouseGesture &&
        current &&
        current.cell[0] < leadingServiceColumnsCount
          ? withCurrentCell(raw, leadingServiceColumnsCount, current.cell[1])
          : clampSelectionToData(raw);
      // Клик целиком по служебной зоне (см. clampSelectionToData): якорь с
      // нулевой шириной. Выделение колонок/строк и подсветку активной строки
      // не трогаем, как и раньше, когда такой клик обнулял current.
      const isServiceOnlyClick =
        next.current !== undefined &&
        next.current.range.width === 0 &&
        next.current.cell[0] < leadingServiceColumnsCount;
      if (isServiceOnlyClick) {
        // Чекбокс обрабатывается отдельно. Оставляем якорь на нумерации
        // и не отправляем в буфер пустое выделение поверх выбранных строк.
        if (shiftSelection) return;
        setIsNativeColumnSelection(false);
        handleGridSelectionChange(next, axisSelection());
        return;
      }
      if (retainedStack && next.current) {
        next = {
          ...next,
          current: { ...next.current, rangeStack: retainedStack },
        };
      }
      if (next.current !== undefined || next.rows.length > 0) {
        setSelectedColumns(CompactSelection.empty());
        clearRowSelection();
      }
      // Обычное выделение ячеек/диапазона — это не column-select.
      if (isEmptySelection(next) && selectedColumnSet.size === 0) {
        lastSelectedColumnRef.current = undefined;
      }
      setIsNativeColumnSelection(false);
      // Sticky-подсветка строки (highlightActiveType='row'): обновляем строку
      // ТОЛЬКО на клик мышью, чтобы навигация стрелками её
      // не двигала. Источник — строка активной (кликнутой) ячейки.
      if (highlightActiveType === 'row') {
        if (isMouseGesture && next.current) {
          commitActiveRow(next.current.cell[1]);
        }
      } else {
        commitActiveRow(undefined);
      }
      handleGridSelectionChange(next);
    },
    [
      columns,
      selection,
      handleGridSelectionChange,
      clampSelectionToData,
      numberingColumnIndex,
      enableRowSelection,
      leadingServiceColumnsCount,
      highlightActiveType,
      commitActiveRow,
      gestureRef,
      rowState,
      shiftSelection,
      cellsSelectionMode,
      selectRows,
      lastSelectedColumnRef,
      selectedColumnSet,
      setSelectedColumns,
      clearRowSelection,
      setIsNativeColumnSelection,
    ],
  );

  // После Shift у оверлея пустой rangeStack. При диапазоне 0 × 1 Glide
  // считает повторный клик по якорю пустым действием. Если изменения ещё
  // не было, проводим этот клик через обычный обработчик выбора строки.
  const handleRowAnchorClick = useCallback(
    ([col, row]: readonly [number, number]) => {
      const { current } = selection;
      if (
        gestureRef.current.pendingClick &&
        cellsSelectionMode !== 'disabled' &&
        enableRowSelection &&
        col === numberingColumnIndex &&
        current?.cell[0] === col &&
        current.cell[1] === row &&
        current.range.width === 0 &&
        current.range.height === 1 &&
        current.rangeStack.length === 0
      ) {
        handleGridSelectionWithColumnReset(selection);
      }
    },
    [
      selection,
      gestureRef,
      cellsSelectionMode,
      enableRowSelection,
      numberingColumnIndex,
      handleGridSelectionWithColumnReset,
    ],
  );

  const clearGridSelection = useCallback((keepActiveRow: boolean) => {
    // Пустое выделение отдаём наружу, только если его ещё не отдали и было что
    // снимать.
    // Подробнее: иначе Escape давал два onChange (первый уже ушёл из onGridSelectionChange)
    // или onChange без выделения.
    const alreadyEmitted = emptyEmittedRef.current;
    emptyEmittedRef.current = false;
    lastSelectedColumnRef.current = undefined;
    const nothingSelected =
      isEmptySelection(selection) &&
      selectedColumns.length === 0 &&
      rowState.rows.length === 0;
    setSelectedColumns(CompactSelection.empty());
    clearRowSelection();
    if (!keepActiveRow) commitActiveRow(undefined);
    setIsNativeColumnSelection(false);
    if ((!alreadyEmitted || keepActiveRow) && !nothingSelected) handleSelectionCleared();
  }, [
    selection,
    selectedColumns,
    rowState.rows,
    lastSelectedColumnRef,
    handleSelectionCleared,
    commitActiveRow,
    setSelectedColumns,
    clearRowSelection,
    setIsNativeColumnSelection,
  ]);

  const handleSelectionClearedWithColumns = useCallback(() => clearGridSelection(false), [clearGridSelection]);

  // Снять свой Ctrl-выбор колонок и строк без onChange. Нужно, когда выделение
  // сменили из кода (controlled state): Ctrl-выбор к новому выделению не
  // относится.
  const resetAxes = useCallback(() => {
    lastSelectedColumnRef.current = undefined;
    setSelectedColumns(CompactSelection.empty());
    clearRowSelection();
    setIsNativeColumnSelection(false);
  }, [
    lastSelectedColumnRef,
    setSelectedColumns,
    clearRowSelection,
    setIsNativeColumnSelection,
  ]);

  const clearForRowAction = useCallback(
    (keyboardCell?: readonly [number, number]) => {
      if (!keyboardCell || cellsSelectionMode === 'disabled') {
        clearGridSelection(true);
        return;
      }

      // Без текущей ячейки Glide после возврата фокуса игнорирует стрелки.
      const [col, row] = keyboardCell;
      const next = withCurrentCell(axisSelection(), Math.max(col, leadingServiceColumnsCount), row);
      if (sameSelection(selection, next) && !selectedColumns.length && !rowState.rows.length) return;
      emptyEmittedRef.current = false;
      resetAxes();
      handleGridSelectionChange(next);
    },
    [
      cellsSelectionMode,
      clearGridSelection,
      leadingServiceColumnsCount,
      selection,
      selectedColumns,
      rowState.rows,
      resetAxes,
      handleGridSelectionChange,
    ],
  );

  const applyClippedAxes = useCallback(
    (native: GridSelection, axes: GridSelection, columnDelta: number) => {
      const clipped = applyClippedRows(axes.rows);
      setSelectedColumns(axes.columns);
      const anchor = lastSelectedColumnRef.current;
      lastSelectedColumnRef.current =
        anchor !== undefined && axes.columns.hasIndex(anchor + columnDelta)
          ? anchor + columnDelta
          : axes.columns.last();
      handleGridSelectionChange(
        native,
        axes.rows.length
          ? projectRowSelection(clipped, native.current, columns.length)
          : axisSelection({ columns: axes.columns }),
      );
    },
    [
      applyClippedRows,
      columns.length,
      setSelectedColumns,
      lastSelectedColumnRef,
      handleGridSelectionChange,
    ],
  );

  // Объединённое множество выделенных КОЛОНОК (ключи) для внешних потребителей
  // (например «Закрепить столбцы» в контрл-блоке). Два канала выделения колонок:
  //  - Ctrl/Meta-мультивыбор → кастомный selectedColumns (→ selectedColumnIndexes);
  //  - одиночный клик / Shift-диапазон / select-all → нативный current.range
  //    (флаг isNativeColumnSelection). Обычное выделение ячеек сюда не попадает:
  //    при нём isNativeColumnSelection === false.
  // Отдаём КЛЮЧИ (column.id === исходный key), а не индексы: индексы здесь — в
  // пространстве glide-колонок (frozen вынесены вперёд), наружу оно бессмысленно.
  // Идентичность массива стабильна, пока не изменился состав ключей: selection
  // меняется на каждый шаг протяжки рамки, и без этого каждый шаг рождал бы
  // новый (обычно пустой) массив, дёргал onColumnSelectionChange и
  // перерендеривал потребителей (контрл-блок, сайдбар).
  const selectedColumnKeysRef = useRef<string[]>([]);
  const selectedColumnKeysAll = useMemo(() => {
    const indexSet = new Set<number>(selectedColumnIndexes);
    if (isNativeColumnSelection && selection.current) {
      const { x, width } = selection.current.range;
      for (let columnIndex = x; columnIndex < x + width; columnIndex += 1) {
        if (!columns[columnIndex]?.isServiceColumn) {
          indexSet.add(columnIndex);
        }
      }
    }
    const next = Array.from(indexSet)
      .sort((a, b) => a - b)
      .map((columnIndex) => columns[columnIndex]?.id)
      .filter((key): key is string => Boolean(key));
    const prev = selectedColumnKeysRef.current;
    if (
      prev.length === next.length &&
      prev.every((key, index) => key === next[index])
    ) {
      return prev;
    }
    selectedColumnKeysRef.current = next;
    return next;
  }, [selectedColumnIndexes, isNativeColumnSelection, selection, columns]);

  // focus-ring рисуем в range-cell / multi-range-cell, КРОМЕ случая, когда
  // активный якорь — в сервисной колонке (выделение строк по нумерации): иначе
  // glide рисует яркую рамку на ячейке-якоре нумерации.
  // В режиме cell диапазон больше одной ячейки бывает только у объединённого
  // блока: glide расширяет выделение до его границ. Блок обводим как в range-cell,
  // иначе редактор в блоке рисует рамку одной строки поверх заливки выделения.
  const isCellModeBlock =
    cellsSelectionMode === 'cell' &&
    selection.current !== undefined &&
    selection.current.range.width * selection.current.range.height > 1;
  const drawFocusRing =
    (cellsSelectionMode === 'range-cell' ||
      cellsSelectionMode === 'multi-range-cell' ||
      isCellModeBlock) &&
    !isNativeColumnSelection &&
    !(
      selection.current !== undefined &&
      selection.current.cell[0] < leadingServiceColumnsCount
    );

  // Выделение столбца по клику на голую шапку (вызывается из onHeaderClicked
  // после того, как клик по canvas-кнопкам шапки уже обработан). Работает при
  // любом highlightActiveType — это независимая ось.
  const selectColumnFromHeader = useCallback(
    (columnIndex: number, event: HeaderClickEvent) => {
      // Клик по «нулевой» ячейке — шапке колонки нумерации (левый верхний угол) →
      // выделить ВСЮ таблицу одним реальным current.range (все строки × все
      // колонки данных). glide рисует нативно, copy/paste идут по current.range.
      // Доступно только при включённой нумерации и активном cellsSelectionMode.
      if (
        enableSelectAll &&
        numberingColumnIndex >= 0 &&
        columnIndex === numberingColumnIndex &&
        cellsSelectionMode !== 'disabled'
      ) {
        const firstDataCol = leadingServiceColumnsCount;
        const dataWidth = Math.max(columns.length - firstDataCol, 0);
        if (dataWidth === 0 || dataRowCount === 0) return;
        setSelectedColumns(CompactSelection.empty());
        clearRowSelection();
        commitActiveRow(undefined);
        setIsNativeColumnSelection(true); // гасим focus-ring на якоре
        handleGridSelectionChange(
          columnsRangeSelection(firstDataCol, columns.length - 1, dataRowCount)
        );
        return;
      }

      if (!enableColumnSelection) return;
      const column = columns[columnIndex];
      if (!column || column.isServiceColumn) return;

      const isRange = event.shiftKey;
      const isMulti = event.ctrlKey || event.metaKey;

      // Ctrl/Meta → НЕсмежный выбор колонок: одного нативного range нет → держим
      // в своём selectedColumns и рисуем оверлеем (без fill-handle). Внутреннее
      // glide-выделение чистим, наружу отдаём columns для copy/paste.
      if (isMulti) {
        // Перенос одиночной/Shift НАТИВНОЙ колонки в overlay-набор при входе в
        // Ctrl-мультивыбор: иначе Ctrl+клик сбросит первый выбор (он живёт в
        // current.range, а не в selectedColumns).
        let baseColumns = selectedColumns;
        if (
          baseColumns.length === 0 &&
          isNativeColumnSelection &&
          selection.current
        ) {
          const prevRange = selection.current.range;
          baseColumns = baseColumns.add([
            prevRange.x,
            prevRange.x + prevRange.width,
          ]);
        }
        const nextColumns = baseColumns.hasIndex(columnIndex)
          ? baseColumns.remove(columnIndex)
          : baseColumns.add(columnIndex);
        lastSelectedColumnRef.current = nextColumns.length ? columnIndex : undefined;
        setSelectedColumns(nextColumns);
        clearRowSelection();
        commitActiveRow(undefined);
        setIsNativeColumnSelection(false);
        handleGridSelectionChange(
          axisSelection(),
          axisSelection({ columns: nextColumns })
        );
        return;
      }

      // Одиночный клик / Shift (смежный блок) → РЕАЛЬНЫЙ вертикальный
      // current.range по всем строкам. glide рисует нативно (заливка + рамка +
      // fill-handle снизу), copy идёт по current.range. Шапка темнеет через
      // isActiveHeaderColumn (не ярким accentColor — selection.columns пуст).
      // focus-ring на якоре гасим через isNativeColumnSelection.
      let fromCol: number;
      let toCol: number;
      if (isRange && lastSelectedColumnRef.current !== undefined) {
        fromCol = Math.min(lastSelectedColumnRef.current, columnIndex);
        toCol = Math.max(lastSelectedColumnRef.current, columnIndex);
      } else {
        fromCol = columnIndex;
        toCol = columnIndex;
        lastSelectedColumnRef.current = columnIndex;
      }
      setSelectedColumns(CompactSelection.empty());
      clearRowSelection();
      commitActiveRow(undefined);
      setIsNativeColumnSelection(true);
      handleGridSelectionChange(
        columnsRangeSelection(fromCol, toCol, dataRowCount)
      );
    },
    [
      enableColumnSelection,
      enableSelectAll,
      numberingColumnIndex,
      cellsSelectionMode,
      leadingServiceColumnsCount,
      columns,
      selection,
      isNativeColumnSelection,
      selectedColumns,
      dataRowCount,
      handleGridSelectionChange,
      commitActiveRow,
      lastSelectedColumnRef,
      setSelectedColumns,
      clearRowSelection,
      setIsNativeColumnSelection,
    ]
  );

  // Программно выделить колонки по ключам (после реордера от закрепления):
  // непрерывный блок → нативный range (как одиночный/Shift), разрозненно →
  // selectedColumns-оверлей (как Ctrl). Пустой набор → снять выделение колонок.
  const selectColumnsByKeys = useCallback(
    (keys: string[]) => {
      const keySet = new Set(keys);
      const indexes = columns
        .map((column, index) =>
          !column.isServiceColumn && keySet.has(column.id) ? index : -1
        )
        .filter((index) => index >= 0);

      clearRowSelection();
      commitActiveRow(undefined);

      if (indexes.length === 0) {
        setSelectedColumns(CompactSelection.empty());
        setIsNativeColumnSelection(false);
        handleGridSelectionChange(axisSelection());
        return;
      }

      const fromCol = indexes[0];
      const toCol = indexes[indexes.length - 1];
      if (fromCol === undefined || toCol === undefined) {
        return;
      }
      const isContiguous = toCol - fromCol === indexes.length - 1;
      lastSelectedColumnRef.current = toCol;

      if (isContiguous) {
        setSelectedColumns(CompactSelection.empty());
        setIsNativeColumnSelection(true);
        handleGridSelectionChange(
          columnsRangeSelection(fromCol, toCol, dataRowCount)
        );
        return;
      }

      const nextColumns = indexes.reduce(
        (acc, index) => acc.add(index),
        CompactSelection.empty()
      );
      setSelectedColumns(nextColumns);
      setIsNativeColumnSelection(false);
      handleGridSelectionChange(
        axisSelection(),
        axisSelection({ columns: nextColumns })
      );
    },
    [
      columns,
      dataRowCount,
      handleGridSelectionChange,
      setSelectedColumns,
      clearRowSelection,
      setIsNativeColumnSelection,
      commitActiveRow,
      lastSelectedColumnRef,
    ]
  );

  return {
    isNativeColumnSelection,
    hasAxisSelection:
      selectedColumns.length > 0 || headerSelectedRowIndexes.length > 0,
    shiftSelection,
    applyClippedAxes,
    storedColumnIndexes,
    selectedColumnIndexes,
    selectedColumnKeysAll,
    selectColumnsByKeys,
    selectedColumnSet,
    headerSelectedRowIndexes,
    activeRow,
    commitActiveRow,
    numberingColumnIndex,
    drawFocusRing,
    selectColumnFromHeader,
    handleGridSelectionWithColumnReset,
    handleRowAnchorClick,
    handleSelectionClearedWithColumns,
    clearForRowAction,
    resetAxes,
  };
}
