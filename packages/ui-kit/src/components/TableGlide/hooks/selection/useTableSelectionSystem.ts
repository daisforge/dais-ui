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

/** Выделение с активной ячейкой в первой колонке данных строки `row` */
const toFirstDataCell = (
  selection: GridSelection,
  firstDataCol: number,
  row: number
): GridSelection => ({
  ...selection,
  current: {
    cell: [firstDataCol, row],
    range: { x: firstDataCol, y: row, width: 1, height: 1 },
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
    setSelectedRows,
    applyClippedRows,
    headerSelectedRowIndexes,
    ctrlGestureRef,
    ctrlBaseRowsRef,
    shiftGestureRef,
    shiftBaseRowsRef,
    clearedRangeStackRef,
    pendingRowClickRef,
    pointerGestureRef,
    rightClickGestureRef,
    selectedRowsRef,
  } = useRowAxisSelection();

  const { activeRow, commitActiveRow } = useActiveRowHighlight({
    highlightActiveRow,
    onHighlightActiveRowChange,
    isHighlightActiveRowControlled,
  });

  // Индекс колонки нумерации (id === её key; держим в синхроне с
  // ROW_MARKER_COLUMN_KEY; импорт нельзя — обратная зависимость/цикл чанков).
  const numberingColumnIndex = useMemo(
    () =>
      columns.findIndex(
        (column) => column.isServiceColumn && column.id === 'row-markers'
      ),
    [columns]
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

  const handleGridSelectionWithColumnReset = useCallback(
    (raw: GridSelection) => {
      const current = raw.current;
      pendingRowClickRef.current = false;
      emptyEmittedRef.current = false;
      if (isEmptySelection(raw)) {
        // Пустое поверх пустого: нечего отдавать, Ctrl-выбор сбросит onSelectionCleared.
        if (isEmptySelection(selection)) return;
        emptyEmittedRef.current = true;
      }
      // Жест мышью: между pointerdown и pointerup, а для правой кнопки и после
      // pointerup, пока не пришёл следующий клик или клавиша (contextmenu на
      // Windows приходит после отпускания).
      const isMouseGesture =
        pointerGestureRef.current || rightClickGestureRef.current;
      // Клавиатура при выбранной строке: glide держит якорь в колонке нумерации
      // и двигает или растит диапазон, это по-прежнему выбор строк.
      const isRowSelectionAnchored =
        selection.current?.cell[0] === numberingColumnIndex;
      // Выделение СТРОК по колонке нумерации. Из range glide берём строки в свой
      // selectedRows и рисуем их СВОИМ оверлеем (заливка + рамка, как у колонок).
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
        const endRow = startRow + Math.max(current.range.height, 1);

        // Правый клик по уже выбранной строке открывает меню над всем
        // выделением — выделение не трогаем.
        if (rightClickGestureRef.current) {
          const prev = selection.current;
          const isInRowRange =
            prev?.cell[0] === numberingColumnIndex &&
            startRow >= prev.range.y &&
            startRow < prev.range.y + prev.range.height;

          if (isInRowRange || selectedRowsRef.current.hasIndex(startRow)) {
            return;
          }
        }

        // Ctrl/Meta накапливает строки, Shift меняет диапазон поверх этого набора.
        // Один range не описывает разрозненные строки, поэтому рисуем их
        // оверлеем без маркера заполнения и обнуляем ширину range у Glide.
        const shiftBase = shiftGestureRef.current
          ? shiftBaseRowsRef.current
          : undefined;
        if (ctrlGestureRef.current || shiftBase) {
          const isSingleRow = endRow - startRow <= 1;
          // Перенос одиночной НАТИВНОЙ строки в overlay-набор при входе в Ctrl-
          // мультивыбор: если строка была выбрана обычным кликом, она живёт в
          // current.range, а не в selectedRows, и без переноса потеряется. Сеем
          // ОДИН раз и фиксируем в ctrlBaseRowsRef, чтобы драг не пере-сеивал.
          let base = shiftBase ?? ctrlBaseRowsRef.current;
          if (
            base.length === 0 &&
            selection.current &&
            selection.current.cell[0] === numberingColumnIndex
          ) {
            const prevRange = selection.current.range;
            base = CompactSelection.empty().add([
              prevRange.y,
              prevRange.y + Math.max(prevRange.height, 1),
            ]);
            ctrlBaseRowsRef.current = base;
          }
          let rows: CompactSelection;
          if (isSingleRow && !shiftBase) {
            rows = base.hasIndex(startRow)
              ? base.remove(startRow)
              : base.add(startRow);
          } else {
            rows = base.add([startRow, endRow]);
          }
          setSelectedColumns(CompactSelection.empty());
          setSelectedRows(rows);
          if (shiftBase && current.rangeStack.length > 0) {
            clearedRangeStackRef.current = true;
          }
          commitActiveRow(undefined);
          setIsNativeColumnSelection(false);
          handleGridSelectionChange(
            {
              ...raw,
              current: {
                ...current,
                // Shift уже учёл строки в rows. После обрезки Ctrl-набора
                // Glide иначе вернёт снятые строки из прежнего rangeStack.
                rangeStack: shiftBase ? [] : current.rangeStack,
                range: {
                  x: firstDataCol,
                  y: current.range.y,
                  width: 0,
                  height: current.range.height,
                },
              },
            },
            axisSelection({ rows })
          );
          return;
        }

        // Смежный диапазон занимает всю ширину данных без служебных колонок.
        // Для протяжки оставляем якорь current.cell в колонке нумерации.
        const dataWidth = Math.max(columns.length - firstDataCol, 0);
        setSelectedColumns(CompactSelection.empty());
        setSelectedRows(CompactSelection.empty());
        commitActiveRow(undefined);
        setIsNativeColumnSelection(false);
        handleGridSelectionChange({
          ...raw,
          current: {
            ...current,
            range: {
              x: firstDataCol,
              y: current.range.y,
              width: dataWidth,
              height: current.range.height,
            },
          },
        });
        return;
      }

      // Правый клик внутри Ctrl-выбранных строк или колонок набор не сбрасывает.
      // Подробнее: в выделении glide этих строк и колонок нет, и он ставит одиночную
      // ячейку. Набор оставляем: меню относится к нему, как при обычном
      // диапазоне.
      if (
        rightClickGestureRef.current &&
        current &&
        current.range.width === 1 &&
        current.range.height === 1 &&
        (selectedRowsRef.current.hasIndex(current.cell[1]) ||
          selectedColumnSet.has(current.cell[0]))
      ) {
        return;
      }

      // Иначе: исключаем сервисные колонки + сбрасываем выделение колонок/строк.
      // Без мыши (фокус грида, стрелки) активная ячейка в сервисной колонке
      // переносится на первую ячейку данных строки, а не сбрасывается.
      const next =
        !isMouseGesture &&
        current &&
        current.cell[0] < leadingServiceColumnsCount
          ? toFirstDataCell(raw, leadingServiceColumnsCount, current.cell[1])
          : clampSelectionToData(raw);
      // Клик целиком по служебной зоне (см. clampSelectionToData): якорь с
      // нулевой шириной. Выделение колонок/строк и подсветку активной строки
      // не трогаем, как и раньше, когда такой клик обнулял current.
      const isServiceOnlyClick =
        next.current !== undefined &&
        next.current.range.width === 0 &&
        next.current.cell[0] < leadingServiceColumnsCount;
      if (isServiceOnlyClick) {
        setIsNativeColumnSelection(false);
        handleGridSelectionChange(next, axisSelection());
        return;
      }
      if (next.current !== undefined || next.rows.length > 0) {
        setSelectedColumns(CompactSelection.empty());
        setSelectedRows(CompactSelection.empty());
      }
      // Обычное выделение ячеек/диапазона — это не column-select.
      if (isEmptySelection(next) && selectedColumnSet.size === 0) {
        lastSelectedColumnRef.current = undefined;
      }
      setIsNativeColumnSelection(false);
      // Sticky-подсветка строки (highlightActiveType='row'): обновляем строку
      // ТОЛЬКО на клик мышью (pointerGestureRef), чтобы навигация стрелками её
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
      ctrlGestureRef,
      ctrlBaseRowsRef,
      shiftGestureRef,
      shiftBaseRowsRef,
      clearedRangeStackRef,
      pendingRowClickRef,
      pointerGestureRef,
      rightClickGestureRef,
      selectedRowsRef,
      lastSelectedColumnRef,
      selectedColumnSet,
      setSelectedColumns,
      setSelectedRows,
      setIsNativeColumnSelection,
    ]
  );

  // После Shift у оверлея пустой rangeStack. При диапазоне 0 × 1 Glide
  // считает повторный клик по якорю пустым действием. Если изменения ещё
  // не было, проводим этот клик через обычный обработчик выбора строки.
  const handleRowAnchorClick = useCallback(
    ([col, row]: readonly [number, number]) => {
      const { current } = selection;
      if (
        pendingRowClickRef.current &&
        cellsSelectionMode === 'multi-range-cell' &&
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
      pendingRowClickRef,
      cellsSelectionMode,
      enableRowSelection,
      numberingColumnIndex,
      handleGridSelectionWithColumnReset,
    ],
  );

  const handleSelectionClearedWithColumns = useCallback(() => {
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
      selectedRowsRef.current.length === 0;
    setSelectedColumns(CompactSelection.empty());
    setSelectedRows(CompactSelection.empty());
    commitActiveRow(undefined);
    setIsNativeColumnSelection(false);
    if (!alreadyEmitted && !nothingSelected) handleSelectionCleared();
  }, [
    selection,
    selectedColumns,
    selectedRowsRef,
    lastSelectedColumnRef,
    handleSelectionCleared,
    commitActiveRow,
    setSelectedColumns,
    setSelectedRows,
    setIsNativeColumnSelection,
  ]);

  // Снять свой Ctrl-выбор колонок и строк без onChange. Нужно, когда выделение
  // сменили из кода (controlled state): Ctrl-выбор к новому выделению не
  // относится.
  const resetAxes = useCallback(() => {
    lastSelectedColumnRef.current = undefined;
    setSelectedColumns(CompactSelection.empty());
    setSelectedRows(CompactSelection.empty());
    setIsNativeColumnSelection(false);
  }, [lastSelectedColumnRef, setSelectedColumns, setSelectedRows, setIsNativeColumnSelection]);

  const applyClippedAxes = useCallback(
    (native: GridSelection, { rows, columns }: GridSelection, columnDelta: number) => {
      applyClippedRows(rows);
      setSelectedColumns(columns);
      const anchor = lastSelectedColumnRef.current;
      lastSelectedColumnRef.current =
        anchor !== undefined && columns.hasIndex(anchor + columnDelta)
          ? anchor + columnDelta
          : columns.last();
      handleGridSelectionChange(native, axisSelection({ rows, columns }));
    },
    [
      applyClippedRows,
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
        setSelectedRows(CompactSelection.empty());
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
        setSelectedRows(CompactSelection.empty());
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
      setSelectedRows(CompactSelection.empty());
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
      setSelectedRows,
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

      setSelectedRows(CompactSelection.empty());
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
      setSelectedRows,
      setIsNativeColumnSelection,
      commitActiveRow,
      lastSelectedColumnRef,
    ]
  );

  return {
    isNativeColumnSelection,
    hasAxisSelection: selectedColumns.length > 0 || headerSelectedRowIndexes.length > 0,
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
    resetAxes,
  };
}
