import { useMemo } from 'react';

import type { ColumnConfig, TableConfig } from '../../types';
import { getFilterColumnKey } from '../utils';

export const useFiltersInfo = <
  FilterStateType extends Record<string, unknown>,
  RowType extends Record<string, unknown>,
  SummaryRowType,
  RowIdType extends string | number,
>(
  columnConfig: readonly ColumnConfig<RowType, SummaryRowType>[],
  filters: FilterStateType | undefined,
  tableConfig: TableConfig<RowType, SummaryRowType, RowIdType, FilterStateType>,
) => {
  const filterColumns = useMemo(() => {
    const columns = new Map<string, ColumnConfig<RowType, SummaryRowType>>();
    columnConfig.forEach((column) => {
      if (!column.filtering) return;
      const key = getFilterColumnKey(column);
      if (!columns.has(key)) columns.set(key, column);
    });
    return columns;
  }, [columnConfig]);

  const compact = tableConfig.filtering?.chipPresentation !== 'legacy';
  const filtersInfo = useMemo(() => {
    const allFilterKeys = new Set([
      ...filterColumns.keys(),
      ...Object.keys(filters ?? {}),
    ]);
    return Object.fromEntries(
      [...allFilterKeys].map((key) => {
        const info = tableConfig.filtering?.filtersInfo?.[key];
        const column = filterColumns.get(key);
        const columnLabel =
          typeof column?.name === 'string' ? column.name : column?.nameAsString;
        const deprecatedClearedValue =
          tableConfig.filtering?.clearedValue?.[key];
        const compactClearedValue = info
          ? info.clearedValue
          : deprecatedClearedValue;
        const usesMultiSelect =
          column?.filtering?.component === 'select' &&
          column.filtering.filter.typeOfValue === 'multiple';
        const clearedValue = compact
          ? compactClearedValue
          : (info?.clearedValue ?? deprecatedClearedValue ?? undefined);
        const compareWithClearedValue =
          compact && column?.filtering?.component === 'custom'
            ? column.filtering.compareWithClearedValue
            : undefined;
        return [
          key,
          {
            label: info?.label ?? (compact ? columnLabel : undefined) ?? key,
            clearedValue:
              compact && usesMultiSelect && clearedValue === undefined
                ? []
                : clearedValue,
            compareWithClearedValue,
          },
        ];
      }),
    );
  }, [
    compact,
    filterColumns,
    filters,
    tableConfig.filtering?.clearedValue,
    tableConfig.filtering?.filtersInfo,
  ]);

  return { filtersInfo, filterColumns };
};
