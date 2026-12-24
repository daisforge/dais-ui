import type { GridSelection } from '@daisforge/glide-data-grid';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import type { GlideProps, CellsSelectionMode } from '../../types';
import {
  EMPTY_SELECTION,
  getShiftRowSource,
  sameSelection,
  shiftSelectionColumns,
} from './gridSelection';
import { findFirstDataColumnIndex } from './rectGeometry';
import type { RowAxisState } from './selectionViewTypes';

interface SentSelection {
  native: GridSelection;
  echo: 'value' | 'first' | 'identity';
}

interface UseGridSelectionStateParams {
  restoringView?: boolean;
  previousShift?: RowAxisState;
  restoredHeader?: GridSelection;
  previousLeadingColumns?: number;
  previousControlled?: GridSelection;
  cellsSelectionMode: CellsSelectionMode;
  /**
   * Колонки грида в текущем порядке. Нужны, чтобы при появлении и исчезновении
   * ведущих служебных колонок сдвигать индексы выделения.
   */
  columns: readonly { isServiceColumn?: boolean }[];
  /** Controlled-значение нативного выделения (current/rows/columns). */
  gridSelection?: GridSelection;
  /** Controlled-сеттер нативного выделения (вызывается только в controlled-режиме). */
  onGridSelectionChange?: (newSelection: GridSelection) => void;
  /** Передаёт итог пользовательского выбора или автоматического сброса. */
  onSelectionEmit?: (selection: GridSelection) => void;
  resetSelectionAxes?: () => void;
  /** Синхронизирует выбор, явно заданный продуктом через controlled state. */
  onExternalSelectionChange?: (
    selection: GridSelection,
    /** Первое значение при монтировании, а не смена */
    initial: boolean,
  ) => void;
}

export function useGridSelectionState({
  restoringView,
  previousShift,
  restoredHeader,
  cellsSelectionMode,
  columns,
  previousLeadingColumns,
  previousControlled,
  gridSelection: controlled,
  onGridSelectionChange: onGridSelectionChangeExternal,
  onSelectionEmit,
  onExternalSelectionChange,
  resetSelectionAxes,
}: UseGridSelectionStateParams) {
  const [gridSelectionInternal, setGridSelectionInternal] =
    useState<GridSelection>(restoredHeader?.current ? restoredHeader : EMPTY_SELECTION);

  const restoredShift =
    previousShift &&
    previousControlled &&
    controlled &&
    (previousControlled.current
      ? sameSelection(previousControlled, controlled)
      : previousControlled === controlled)
      ? previousShift
      : undefined;

  // Узнаём, что выделение сменили из кода, а не через onGridSelectionChange.
  // Подробнее: запоминаем последнее выделение, отданное наружу через
  // onGridSelectionChange. Если снаружи вернулось оно же (наш же ответ), это
  // наша смена. Если пришло другое, выделение сменили из кода. Сравниваем по
  // содержимому: потребитель мог положить в state копию объекта (redux, immer,
  // setSel({ ...s })).
  //
  // Исключение: Ctrl-выбор колонок или строк. Он хранится у нас, а наружу
  // уходит пустое нативное выделение, и «снять всё» из кода по содержимому от
  // него не отличить. Поэтому после такой отправки нашим же ответом считаем
  // только первое совпавшее по содержимому значение (это значение, которое
  // вернул потребитель, копия или тот же объект), а дальше сравниваем по
  // тождеству с ним.
  const lastViewSelectionRef = useRef<GridSelection | undefined>(restoredHeader);
  // При восстановлении шапки буфер уже знает выбор. Повторная синхронизация
  // пустого нативного значения затёрла бы Ctrl-выбор колонок.
  const lastSentRef = useRef<SentSelection | null>(
    restoredHeader || restoredShift
      ? {
          native: controlled ?? EMPTY_SELECTION,
          echo:
            restoredHeader?.columns.length ||
            (restoredShift && !controlled?.current)
              ? 'identity'
              : 'value',
        }
      : null,
  );
  const lastSent = lastSentRef.current;
  const previous = lastSent?.native ?? previousControlled;
  const gridSelectionExternal =
    controlled &&
    previous &&
    previous !== controlled &&
    (!lastSent || lastSent.echo === 'value') &&
    getShiftRowSource(previous) &&
    sameSelection(previous, controlled)
      ? previous
      : controlled;
  const isControlled = gridSelectionExternal !== undefined;
  const selection = gridSelectionExternal ?? gridSelectionInternal;
  const leadingServiceColumnsCount = findFirstDataColumnIndex(columns);
  const prevLeadingCountRef = useRef(
    previousLeadingColumns ?? leadingServiceColumnsCount,
  );
  const leadingCountRef = useRef(leadingServiceColumnsCount);
  leadingCountRef.current = leadingServiceColumnsCount;
  const mountedControlled = useRef(previousControlled);
  // После замены грида оверлеем в TableCanvas мог остаться адрес вставки
  // от прежнего грида. При первом монтировании синхронизировать нечего.
  const remounted = useRef(restoringView);
  const onExternalSelectionChangeRef = useRef(onExternalSelectionChange);
  onExternalSelectionChangeRef.current = onExternalSelectionChange;
  useLayoutEffect(() => {
    if (gridSelectionExternal === undefined) {
      if (remounted.current && lastSentRef.current === null)
        onExternalSelectionChangeRef.current?.(EMPTY_SELECTION, true);
      return;
    }
    const sent = lastSentRef.current;
    const initial = sent === null;
    const before = sent?.native ?? mountedControlled.current;
    const equal = before && sameSelection(before, gridSelectionExternal);
    if (
      sent &&
      equal &&
      (sent.echo !== 'identity' || before === gridSelectionExternal)
    ) {
      lastSentRef.current = {
        native: gridSelectionExternal,
        echo: sent.echo === 'first' ? 'identity' : sent.echo,
      };
      return;
    }
    lastViewSelectionRef.current = undefined;
    // Внешнее выделение уже задано в координатах нового набора колонок.
    if (before && !equal) prevLeadingCountRef.current = leadingCountRef.current;
    lastSentRef.current = { native: gridSelectionExternal, echo: 'value' };
    onExternalSelectionChangeRef.current?.(gridSelectionExternal, initial);
  }, [gridSelectionExternal]);

  const setNativeSelection = useCallback(
    (native: GridSelection, echo: SentSelection['echo'] = 'value') => {
      if (isControlled) {
        lastSentRef.current = { native, echo };
        onGridSelectionChangeExternal?.(native);
      } else {
        setGridSelectionInternal(native);
      }
    },
    [isControlled, onGridSelectionChangeExternal],
  );

  // Храним glide selection как источник истины нативного выделения. В controlled-
  // режиме значение владеется снаружи (onGridSelectionChange — сеттер), иначе —
  // внутренний state. Наружу (onSelectionEmit) — ровно один раз за изменение;
  // `emitted` — итог, если он не совпадает с нативным (несмежные колонки/строки
  // рисует оверлей, нативное при этом пустое).
  const handleGridSelectionChange = useCallback(
    (next: GridSelection, emitted: GridSelection = next) => {
      lastViewSelectionRef.current = undefined;
      const axesOnly =
        emitted !== next && !(next.current && getShiftRowSource(emitted));
      setNativeSelection(next, axesOnly ? 'first' : 'value');
      onSelectionEmit?.(emitted);
    },
    [setNativeSelection, onSelectionEmit],
  );

  const acceptExternalCoordinates = useCallback(() => {
    prevLeadingCountRef.current = leadingServiceColumnsCount;
  }, [leadingServiceColumnsCount]);

  // Координаты уже приведены к отображаемым колонкам, включая служебные.
  const applyViewSelection = useCallback(
    (next: GridSelection, preserveColumnSelection = false) => {
      acceptExternalCoordinates();
      lastViewSelectionRef.current = next;
      setNativeSelection(next);
      if (!preserveColumnSelection) resetSelectionAxes?.();
      onSelectionEmit?.(next);
    },
    [
      setNativeSelection,
      resetSelectionAxes,
      acceptExternalCoordinates,
      onSelectionEmit,
    ],
  );

  // Выделение в glide хранится по индексам колонок. Когда ведущих служебных
  // колонок становится больше или меньше (столбец ошибок появляется вместе с
  // режимом правки и при первых ошибках), колонки данных сдвигаются, а индексы
  // выделения нет: активной оказалась бы соседняя ячейка. Сдвигаем выделение
  // на ту же разницу, чтобы оно осталось на той же ячейке данных.
  const selectionRef = useRef(selection);
  selectionRef.current = selection;
  useEffect(() => {
    const delta = leadingServiceColumnsCount - prevLeadingCountRef.current;
    prevLeadingCountRef.current = leadingServiceColumnsCount;
    if (delta === 0) {
      return;
    }
    const shifted = shiftSelectionColumns(selectionRef.current, delta);
    if (shifted === selectionRef.current) {
      return;
    }
    setNativeSelection(shifted);
    onSelectionEmit?.(shifted);
  }, [leadingServiceColumnsCount, setNativeSelection, onSelectionEmit]);

  const handleSelectionCleared = useCallback(
    () => handleGridSelectionChange(EMPTY_SELECTION),
    [handleGridSelectionChange],
  );

  const rangeSelect = useMemo<GlideProps['rangeSelect']>(() => {
    // range-cell → нативный rect-selection; multi-range-cell → несколько
    // диапазонов через Ctrl (rangeStack); cell → одиночная ячейка;
    // disabled → выделение ячеек отключено.
    if (cellsSelectionMode === 'range-cell') return 'rect';
    if (cellsSelectionMode === 'multi-range-cell') return 'multi-rect';
    if (cellsSelectionMode === 'disabled') return 'none';
    return 'cell';
  }, [cellsSelectionMode]);

  // Glide растягивает выбор ячейки до объединённого блока, и без рамки фокуса
  // такой диапазон заливает блок. Когда выделение ячеек выключено, одиночная
  // ячейка не заливается, поэтому и блок не растягиваем.
  const spanRangeBehavior: GlideProps['spanRangeBehavior'] =
    cellsSelectionMode === 'disabled' ? 'allowPartial' : 'default';

  return {
    selection,
    restoredShift,
    handleGridSelectionChange,
    handleSelectionCleared,
    applyViewSelection,
    acceptExternalCoordinates,
    isViewSelection:
      lastViewSelectionRef.current !== undefined &&
      sameSelection(selection, lastViewSelectionRef.current),
    rangeSelect,
    spanRangeBehavior,
  };
}
