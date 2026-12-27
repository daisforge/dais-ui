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

type OrderOptions<RowType extends ObjectForExtending, SummaryRowType> = {
  /** Все столбцы, включая скрытые. От них зависит порядок. */
  allColumns: readonly { key: string }[];
  externalOrder?: boolean;
  preservePairPosition?: boolean;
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
};

// Порядок нужен до построения ручек. Саму перестановку применяем к готовым
// столбцам уже после их оформления и исключения скрытых.
export const useColumnOrder = <
  RowType extends ObjectForExtending,
  SummaryRowType,
>({
  allColumns,
  externalOrder = false,
  preservePairPosition = false,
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
}: OrderOptions<RowType, SummaryRowType>) => {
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
    // Сначала заменяем прежнее представление пары на новое в её текущей
    // позиции. Иначе при text → key старый ключ исчезнет до замены.
    const normalized =
      preservePairPosition && colsWithKeyTextMap.size ? [...prev] : prev;
    if (normalized !== prev) {
      updateOrderWithKeyText({
        keyText,
        orderArrayForChanging: normalized,
        colsWithKeyTextMap,
      });
    }
    const actualPrev = normalized.filter((key) => actualKeys.has(key));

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
    // Изменение видимости не должно менять полный порядок. Пересчитываем его
    // при смене набора колонок, режима keyText и служебных ключей.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allColumns, externalOrder, preservePairPosition, getDefaultColumnsOrder]);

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
    colsWithKeyTextMap,
    columnsOrder,
    setColumnsOrder,
    onColumnsReorder,
    getDefaultColumnsOrder,
    getResetColumnsOrder,
  };
};

export function useOrderedColumns<T extends { key: string }>(
  columns: readonly T[],
  columnsOrder: string[],
  reorderIsActive: boolean,
) {
  return useMemo(() => {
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
}

export function useReorderDragable<
  RowType extends ObjectForExtending,
  SummaryRowType,
>(
  options: OrderOptions<RowType, SummaryRowType> & {
    columns: readonly ColumnConfigInternal<RowType, SummaryRowType>[];
  },
) {
  const result = useColumnOrder(options);
  const reorderedColumns = useOrderedColumns(
    options.columns,
    result.columnsOrder,
    options.reorderIsActive,
  );
  return { ...result, reorderedColumns };
}
