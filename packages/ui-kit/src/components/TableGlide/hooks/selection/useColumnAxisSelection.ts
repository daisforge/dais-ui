import { CompactSelection, type GridSelection } from '@daisforge/glide-data-grid';
import { useCallback, useMemo, useRef, useState } from 'react';

import type { ColumnGlideLast, ObjectForExtending } from '../../types';

interface UseColumnAxisSelectionParams<
  R extends ObjectForExtending,
  SR = unknown
> {
  columns: readonly ColumnGlideLast<R, SR>[];
  restoredHeader?: GridSelection;
}

/**
 * Ось выделения КОЛОНОК по клику на шапку (независимая от glide selection).
 *
 * Выделенные колонки храним ОТДЕЛЬНО от glide `selection.columns`: иначе glide
 * красит шапку accentColor поверх нашего мягкого цвета. Здесь — только состояние
 * и производные индексы; сама логика клика по шапке (одиночный/Shift/Ctrl,
 * select-all) живёт в оркестраторе `useTableSelectionSystem`, который владеет
 * взаимоисключением осей.
 */
export function useColumnAxisSelection<
  R extends ObjectForExtending,
  SR = unknown
>({ columns, restoredHeader }: UseColumnAxisSelectionParams<R, SR>) {
  const [selectedColumns, setSelectedColumns] = useState<CompactSelection>(() =>
    restoredHeader?.columns ?? CompactSelection.empty()
  );

  // При смене колонок исходные индексы ещё относятся к прежней сетке.
  // Фильтрация по новой сетке до пересчёта потеряла бы первую колонку данных.
  const storedColumnIndexes = useMemo(
    () => selectedColumns.toArray(),
    [selectedColumns]
  );
  const selectedColumnIndexes = useMemo(
    () =>
      storedColumnIndexes.filter((index) => !columns[index]?.isServiceColumn),
    [storedColumnIndexes, columns]
  );

  const selectedColumnSet = useMemo(
    () => new Set(selectedColumnIndexes),
    [selectedColumnIndexes]
  );

  // Последняя кликнутая по шапке колонка — якорь для shift-диапазона.
  const lastSelectedColumnRef = useRef(
    restoredHeader?.current?.cell[0] ?? restoredHeader?.columns.last()
  );

  // true, когда текущее нативное выделение — синтетический range колонки
  // (клик по шапке). Нужен, чтобы погасить focus-ring на якоре колонки (иначе
  // glide рисует яркую верхнюю ячейку).
  const [isNativeColumnSelection, setIsNativeColumnSelection] = useState(!!restoredHeader?.current);

  const clearColumnSelection = useCallback(() => {
    setSelectedColumns(CompactSelection.empty());
  }, []);

  return {
    selectedColumns,
    setSelectedColumns,
    storedColumnIndexes,
    selectedColumnIndexes,
    selectedColumnSet,
    lastSelectedColumnRef,
    isNativeColumnSelection,
    setIsNativeColumnSelection,
    clearColumnSelection,
  };
}
