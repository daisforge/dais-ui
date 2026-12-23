import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { ColumnsControlConfig } from '../feature-column-control/types';
import { KeyText, KeyTextMap } from '../feature-key-text/types';
import { ColumnConfig, ObjectForExtending } from '../types';
import { ColumnConfigInternal } from '../types/column-config-internal.type';
import {
  insertNewKeysByDefaultOrder,
  orderWithUpdatedDefaultColsDeleteDuplicates,
  sameOrder,
  sortedInOrder,
  updateOrderWithKeyText,
} from './handlers';
import { reorderHandler } from './reorderHandler';

/**
 * Если фича активирована, то данные измененные(reorderedColumns!==columns) и работающая функция(onColumnsReorder).
 *
 * Если фича выключена, то данные без изменений(reorderedColumns===columns) и функция-пустышка(onColumnsReorder).
 */
export const useReorderDragable = <
  RowType extends ObjectForExtending,
  SummaryRowType,
>({
  allColumns,
  externalOrder = false,
  columns,
  reorderIsActive,
  tableConfigColumnsControl,
  columnConfig,
  selectingRowsIsActive,
  rowMarkersIsActive,
  rowErrorsIsActive,
  rowsGroupingIsActive,
  showRowInstruments,
  tableConfigKeyTextBoolean,
  keyText,
  colsWithKeyTextMap,
  pinnedCols,
}: {
  /** Все столбцы, включая скрытые. От них зависит порядок. */
  allColumns: readonly ColumnConfigInternal<RowType, SummaryRowType>[];
  externalOrder?: boolean;
  /** Видимые столбцы, из них собирается reorderedColumns. */
  columns: readonly ColumnConfigInternal<RowType, SummaryRowType>[];
  reorderIsActive: boolean;
  tableConfigColumnsControl: ColumnsControlConfig | undefined;
  columnConfig: readonly ColumnConfig<RowType, SummaryRowType>[];
  rowMarkersIsActive: boolean;
  selectingRowsIsActive: boolean;
  rowErrorsIsActive: boolean;
  rowsGroupingIsActive: boolean;
  showRowInstruments: boolean;
  tableConfigKeyTextBoolean: boolean;
  keyText: KeyText;
  colsWithKeyTextMap: KeyTextMap;
  pinnedCols: string[];
}) => {
  const orderDefault = tableConfigColumnsControl?.orderDefault;
  const orderForReset = tableConfigColumnsControl?.orderForReset;

  const getDefaultColumnsOrder = useCallback(
    (order = orderDefault ?? orderForReset) =>
      sortedInOrder({
        columnConfig,
        tableConfigDefaultOrder: order,
        rowMarkersIsActive,
        selectingRowsIsActive,
        rowErrorsIsActive,
        rowsGroupingIsActive,
        colsWithKeyTextMap,
        keyText,
        showRowInstruments,
      }),
    [
      columnConfig,
      orderDefault,
      orderForReset,
      rowMarkersIsActive,
      selectingRowsIsActive,
      rowErrorsIsActive,
      rowsGroupingIsActive,
      colsWithKeyTextMap,
      keyText,
      showRowInstruments,
    ],
  );
  const getResetColumnsOrder = useCallback(
    () => getDefaultColumnsOrder(orderForReset),
    [getDefaultColumnsOrder, orderForReset],
  );

  const getActualOrder = (prev: string[]) => {
    if (externalOrder) return getDefaultColumnsOrder([]);
    const defaultOrder = getDefaultColumnsOrder();

    // Колонки, исчезнувшие из конфига, выбрасываем из порядка: иначе при
    // динамическом уменьшении columnConfig список колонок (сайдбар)
    // продолжает показывать удалённые ключи.
    const actualKeys = new Set(defaultOrder);
    const actualPrev = prev.filter((key) => actualKeys.has(key));

    // Новые колонки встают на своё место относительно соседей из columnConfig, а не в конец.
    const copyOfPrev = insertNewKeysByDefaultOrder({
      prevOrder: actualPrev,
      defaultOrder,
    });

    // keyText mutation -  после всех других обработок
    updateOrderWithKeyText({
      keyText,
      orderArrayForChanging: copyOfPrev,
      colsWithKeyTextMap,
    });

    return orderWithUpdatedDefaultColsDeleteDuplicates({
      orderArrayForChanging: copyOfPrev,
    });
  };

  const [columnsOrder, setColumnsOrder] = useState(() =>
    reorderIsActive ? getDefaultColumnsOrder() : [],
  );

  const columnsOrderRef = useRef(columnsOrder);
  columnsOrderRef.current = columnsOrder;

  // Порядок сверяем с набором столбцов. Сеттер зовём только когда порядок
  // действительно изменился, иначе каждая пересборка столбцов давала бы
  // лишний проход рендера всей таблицы. Внутри сеттера считаем от настоящего
  // prev: в том же коммите порядок мог поменять потребитель через onConfirm.
  useEffect(() => {
    if (
      sameOrder(
        getActualOrder(columnsOrderRef.current),
        columnsOrderRef.current,
      )
    ) {
      return;
    }
    setColumnsOrder((prev) => {
      const next = getActualOrder(prev);
      return sameOrder(next, prev) ? prev : next;
    });
    // Зависим от allColumns, а не от видимых columns: скрытие на порядок не
    // влияет. allColumns меняется при обновлении columnConfig, служебных
    // столбцов и keyText. getDefaultColumnsOrder берёт актуальные значения сам,
    // colsWithKeyTextMap отдельно рендер вызывать не должен.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allColumns, externalOrder]);

  const reorderedColumns = useMemo(() => {
    if (!reorderIsActive) {
      return columns;
    }

    const columnsMap = new Map(columns.map((col) => [col.key, col]));

    return columnsOrder.reduce(
      (acc, currKey) => {
        const currInNewColumns = columnsMap.get(currKey);

        if (currInNewColumns) {
          acc.push(currInNewColumns);
        }

        return acc;
      },
      [] as (typeof columns)[number][],
    );
  }, [columns, columnsOrder, reorderIsActive]);

  const onColumnsReorder = useCallback(
    (sourceKey: string, targetKey: string) => {
      reorderHandler({
        sourceKey,
        targetKey,
        reorderIsActive,
        setColumnsOrder,
        onReorderingHeader: tableConfigColumnsControl?.onReorderingHeader,
        tableConfigKeyTextBoolean,
        keyText,
        colsWithKeyTextMap,
        pinnedCols,
      });
    },
    [
      colsWithKeyTextMap,
      keyText,
      reorderIsActive,
      tableConfigColumnsControl?.onReorderingHeader,
      tableConfigKeyTextBoolean,
      pinnedCols,
    ],
  );

  return {
    reorderedColumns,
    colsWithKeyTextMap,
    columnsOrder,
    setColumnsOrder,
    onColumnsReorder,
    getDefaultColumnsOrder,
    getResetColumnsOrder,
  };
};
