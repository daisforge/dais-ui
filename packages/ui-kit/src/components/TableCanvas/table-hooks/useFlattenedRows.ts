import { useCallback, useEffect, useMemo, useState } from 'react';

import { AllRowsMapEntry } from '../feature-row-markers/types';
import {
  SUBROW_SOURCE,
  SUBROWS_KEY,
  TREE_ID_KEY,
  TREE_LVL_KEY,
} from '../feature-tree/constants';
import { getTreeIdAndLvlOfRow } from '../feature-tree/handlers';
import {
  flattenSubRowsToMergedLeaves,
  isMergedSubRowsView,
} from '../feature-tree/mergedSubRows';
import { ObjectForExtending, TableConfig } from '../types';

/**
 * Служебный ключ: rowKey родительской строки.
 * Записывается в объект строки при рекурсивном обходе дерева
 * в getRecursivelyRowAndOpenedSubRows для вычисления parentKey в allRowsMap.
 */
const PARENT_ROW_KEY = '__parentRowKey';

/**
 * Кеш копий дочерних строк: при раскрытии или сворачивании строки объекты
 * строк остаются прежними, и замеры высот, отрисованные ячейки и блоки не
 * теряются.
 *
 * Подробнее: раскрытие или сворачивание любой строки пересобирает плоский
 * список, и без кеша каждая дочерняя строка стала бы новым объектом. По объекту
 * строки привязаны кеши высот (rowHeight 'auto'), отрисованных ячеек и блоков:
 * новый объект для них это новая строка, замеры терялись, таблица прыгала.
 * Ключ кеша: исходный объект строки и её место в дереве. Корневые строки не
 * копируются вовсе, служебных ключей у них нет. Копия отдаётся, пока поля
 * исходной строки те же (поверхностная сверка), иначе собирается заново.
 */
type RowCopyCache<RowType> = WeakMap<object, Map<string, RowType>>;

const getRecursivelyRowAndOpenedSubRows = <
  RowType,
  RowIdType extends string | number,
>({
  r,
  parentId,
  parentRowKey,
  lvl = 0,
  getRowIsExpanded,
  rowKeyGetter,
  getSubRows,
  copyCache,
}: {
  r: RowType;
  getRowIsExpanded: (key: string | number) => boolean;
  copyCache: RowCopyCache<RowType>;
  rowKeyGetter: ((row: RowType) => RowIdType) | undefined;
  getSubRows: ((row: RowType) => RowType[] | undefined) | undefined;
  parentId?: string;
  /** rowKey родительской строки. Передаётся рекурсивно для вычисления parentKey в allRowsMap. */
  parentRowKey?: string | number;
  /** Уровень вложенности. Для root === 0, для subRows растёт на 1 на каждый уровень. */
  lvl?: number;
}) => {
  const subRows = getSubRows?.(r);
  const hasChildren = !!subRows?.length;

  const rowAndAllOpenedSubRows = [
    lvl === 0 ? r : copyOfSubRow(r, copyCache, parentId, parentRowKey, lvl),
  ];

  if (!hasChildren) {
    return rowAndAllOpenedSubRows;
  }
  if (!rowKeyGetter) {
    return rowAndAllOpenedSubRows;
  }

  const keyOfRow = rowKeyGetter(r);

  if (keyOfRow === null || keyOfRow === undefined) {
    return rowAndAllOpenedSubRows;
  }

  const rowIsExpanded = getRowIsExpanded(keyOfRow);

  if (!rowIsExpanded) {
    return rowAndAllOpenedSubRows;
  }

  subRows.forEach((subRow, i) => {
    const arr2 = getRecursivelyRowAndOpenedSubRows({
      r: subRow,
      getRowIsExpanded,
      rowKeyGetter,
      getSubRows,
      copyCache,
      // keyOfRow текущей строки = parentRowKey для дочерних (любая глубина)
      parentRowKey: keyOfRow,
      lvl: lvl + 1,
      parentId: `${
        parentId ? `${parentId}` : `${keyOfRow.toString()}`
      }.${SUBROWS_KEY}.${i}`,
    });
    rowAndAllOpenedSubRows.push(...arr2);
  });

  return rowAndAllOpenedSubRows;
};

/** Служебные ключи дерева, которые копия добавляет к полям исходной строки */
const TREE_SERVICE_KEYS = new Set<string>([
  TREE_ID_KEY,
  PARENT_ROW_KEY,
  TREE_LVL_KEY,
]);

/**
 * Копия соответствует исходной строке: те же значения полей, и у копии нет
 * полей, которые у исходной строки удалили (кроме служебных ключей дерева).
 */
const sameFields = (source: object, copy: object): boolean => {
  const sourceRecord = source as Record<string, unknown>;
  const copyRecord = copy as Record<string, unknown>;
  return (
    Object.keys(sourceRecord).every(
      (key) => copyRecord[key] === sourceRecord[key],
    ) &&
    Object.keys(copyRecord).every(
      (key) => key in sourceRecord || TREE_SERVICE_KEYS.has(key),
    )
  );
};

/** Копия дочерней строки со служебными ключами дерева, из кеша, если строка не менялась */
const copyOfSubRow = <RowType, RowIdType extends string | number>(
  r: RowType,
  copyCache: RowCopyCache<RowType>,
  parentId: string | undefined,
  parentRowKey: RowIdType | undefined,
  lvl: number,
): RowType => {
  const place = `${parentId ?? ''}|${parentRowKey ?? ''}|${lvl}`;
  const copies = copyCache.get(r as object);
  const cached = copies?.get(place);
  // Копия годится, пока поля исходной строки те же: потребитель мог поменять
  // поле на месте и отдать новый массив, тогда копия пересобирается.
  if (cached && sameFields(r as object, cached as object)) {
    return cached;
  }
  const copy = {
    ...r,
    ...(parentId && {
      [TREE_ID_KEY]: `${parentId}`,
    }),
    // Ключ родителя для вычисления parentKey в allRowsMap.
    ...(parentRowKey != null && {
      [PARENT_ROW_KEY]: parentRowKey,
    }),
    // Кеш уровня вложенности. getTreeIdAndLvlOfRow для корневой строки
    // возвращает 0 без split, поэтому у корня его нет.
    [TREE_LVL_KEY]: lvl,
  } as RowType;
  // Не перечисляем ссылку при копировании и сериализации строки.
  Object.defineProperty(copy, SUBROW_SOURCE, { value: r });
  if (copies) {
    copies.set(place, copy);
  } else {
    copyCache.set(r as object, new Map([[place, copy]]));
  }
  return copy;
};

export const useFlattenedRows = <
  FilterStateType extends ObjectForExtending,
  RowIdType extends string | number,
  RowType extends ObjectForExtending,
  SummaryRowType = unknown,
>({
  rows,
  tableConfig,
  groupedCols,
}: {
  rows: readonly RowType[];

  tableConfig: TableConfig<RowType, SummaryRowType, RowIdType, FilterStateType>;
  groupedCols: string[] | undefined;
}) => {
  const localExpandedRowsIdsStateAndSetter = useState(
    () => new Set<string | number>(),
  );
  const expandedRowsIdsStateAndSetter =
    tableConfig.subRows?.expandedIdsState ?? localExpandedRowsIdsStateAndSetter;

  const [expandedRowsIds, setExpandedRowsIds] = expandedRowsIdsStateAndSetter;

  // reseting expanded after reGrouping Cols
  useEffect(() => {
    if (groupedCols) {
      setExpandedRowsIds(new Set());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupedCols]);

  const tableConfigSubRowsBoolean = !!tableConfig.subRows;

  const [copyCache] = useState<RowCopyCache<RowType>>(() => new WeakMap());

  // subRows со слиянием: дерево разворачивается в плоский список листьев, а
  // колонки-предки рисуются объединёнными ячейками (чекбокс и номер — на весь
  // блок). Раскрытие по expandedRowsIds тут не используется.
  const mergedSubRows = isMergedSubRowsView(tableConfig.subRows);
  const mergedColumns = tableConfig.subRows?.mergedColumns;

  // Полный обход дерева (все ветки "развёрнуты").
  // expandedAllRowsIds — Set всех ключей (для toggleExpandAll).
  // allRowsMap — Map<rowKey, AllRowsMapEntry> для стабильной нумерации rowMarkers.
  const { expandedAllRowsIds, allRowsMap } = useMemo(() => {
    if (!tableConfigSubRowsBoolean) {
      return { expandedAllRowsIds: null, allRowsMap: null };
    }
    // Вид со слиянием: строки нумеруются по верхнему уровню отдельной функцией,
    // allRowsMap не нужен (дерево не разворачивается).
    if (mergedSubRows) {
      return { expandedAllRowsIds: null, allRowsMap: null };
    }
    const rowKeyGetter = tableConfig.subRows?.rowKeyGetter;
    const getSubRows = tableConfig.subRows?.getSubRows;

    const ids = new Set<string | number>();
    const map = new Map<string | number, AllRowsMapEntry<RowType>>();
    let index = 0;
    let rootCount = 0;
    // Счётчик дочерних по ключу родителя: parentKey → текущий siblingIndex
    const siblingCounters = new Map<string | number | null, number>();

    rows.forEach((currRow) => {
      const rowAndAllOpenedSubRows = getRecursivelyRowAndOpenedSubRows({
        r: currRow,
        getRowIsExpanded: () => true,
        rowKeyGetter,
        getSubRows,
        copyCache,
      });

      rowAndAllOpenedSubRows.forEach((r) => {
        const rowKey = rowKeyGetter?.(r);
        if (rowKey == null) {
          index += 1;
          return;
        }

        const { lvl } = getTreeIdAndLvlOfRow(r as RowType);
        const isRoot = lvl === 0;

        // parentKey: для корневых — null, для дочерних — rowKey родительской строки.
        // PARENT_ROW_KEY записывается в объект строки рекурсивной функцией
        // getRecursivelyRowAndOpenedSubRows. Работает для любой глубины вложенности.
        const parentKey: string | number | null = isRoot
          ? null
          : ((r as { [PARENT_ROW_KEY]?: string | number })?.[PARENT_ROW_KEY] ??
            null);

        // siblingIndex: порядковый номер среди siblings одного родителя
        const siblingKey = parentKey;
        const currentSiblingIndex = siblingCounters.get(siblingKey) ?? 0;
        siblingCounters.set(siblingKey, currentSiblingIndex + 1);

        ids.add(rowKey);
        map.set(rowKey, {
          row: r,
          index,
          rootIndex: isRoot ? rootCount : null,
          siblingIndex: currentSiblingIndex,
          parentKey,
        });

        if (isRoot) {
          rootCount += 1;
        }
        index += 1;
      });
    });

    return { expandedAllRowsIds: ids, allRowsMap: map };
    /**
     * Важно: в зависимостях стоит tableConfigSubRowsBoolean, а не сами функции
     * getSubRows/rowKeyGetter. Причина: их обычно передают прямо в пропсах, без
     * useCallback, и тогда всё дерево пересчитывалось бы на каждый рендер.
     *
     * Побочный эффект: если getSubRows/rowKeyGetter поменяются на лету (другая
     * структура дерева) при том же subRows === true, то allRowsMap и
     * expandedAllRowsIds не пересчитаются и останутся устаревшими.
     *
     * Поэтому getSubRows и rowKeyGetter должны быть стабильными функциями.
     */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    rows,
    // tableConfig.subRows?.getSubRows, - вместо данного стейта вписан в зависимости tableConfigSubRowsBoolean
    // tableConfig.subRows?.rowKeyGetter, - вместо данного стейта вписан в зависимости tableConfigSubRowsBoolean
    tableConfigSubRowsBoolean,
  ]);

  const flattenedRows = useMemo(() => {
    // subRows со слиянием: всегда полностью разворачиваем дерево в листья и
    // переносим в них значения предков. expandedRowsIds не смотрим — сворачивать
    // тут нечего.
    if (mergedSubRows && mergedColumns) {
      const getSubRows = tableConfig.subRows?.getSubRows;
      if (getSubRows) {
        return flattenSubRowsToMergedLeaves(rows, getSubRows, mergedColumns);
      }
    }
    if (!tableConfigSubRowsBoolean || expandedRowsIds.size === 0) {
      return rows;
    }
    const rowKeyGetter = tableConfig.subRows?.rowKeyGetter;
    const getSubRows = tableConfig.subRows?.getSubRows;

    return rows.reduce((acc, currRow) => {
      const rowAndAllOpenedSubRows = getRecursivelyRowAndOpenedSubRows({
        r: currRow,
        getRowIsExpanded(keyOfRow) {
          return expandedRowsIds.has(keyOfRow);
        },
        rowKeyGetter,
        getSubRows,
        copyCache,
      });

      acc.push(...rowAndAllOpenedSubRows);

      return acc;
    }, [] as RowType[]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    expandedRowsIds,
    rows,
    mergedSubRows,
    // tableConfig.subRows?.getSubRows, - вместо данного стейта вписан в зависимости tableConfigSubRowsBoolean
    // tableConfig.subRows?.rowKeyGetter, - вместо данного стейта вписан в зависимости tableConfigSubRowsBoolean
    tableConfigSubRowsBoolean,
  ]);

  const isExpandedAllRows =
    tableConfigSubRowsBoolean &&
    !!expandedAllRowsIds &&
    expandedAllRowsIds.size === flattenedRows.length;

  const externalIsExpandedAllRows = useMemo(() => {
    const getExpandedAll = tableConfig.rowsGrouping?.expandAllBtn?.expandedAll;
    if (!(tableConfigSubRowsBoolean && getExpandedAll)) {
      return null;
    }
    return getExpandedAll({
      allRowsIds: expandedAllRowsIds,
      shownRows: flattenedRows,
      expandedRowsIds,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    expandedAllRowsIds,
    flattenedRows,
    // tableConfig.rowsGrouping?.expandAllBtn?.expandedAll, // функция должна быть чистой, поэтому ее можно не актуализировать
    tableConfigSubRowsBoolean,
  ]);

  const resultExpandedAll = externalIsExpandedAllRows ?? isExpandedAllRows;

  const toggleExpandAllButton = useCallback(() => {
    if (resultExpandedAll) {
      setExpandedRowsIds(new Set());
      return;
    }

    if (expandedAllRowsIds) {
      setExpandedRowsIds(expandedAllRowsIds);
    }
  }, [expandedAllRowsIds, resultExpandedAll, setExpandedRowsIds]);

  return {
    flattenedRows,
    expandedRowsIdsStateAndSetter,
    expandedRowsIds,
    isExpandedAllRows: resultExpandedAll,
    toggleExpandAllButton,
    allRowsMap,
  };
};
