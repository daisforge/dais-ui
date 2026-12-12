import { useMemo } from 'react';

import type { ColumnConfig, SelectOptions } from '../../types';
import { getFilterColumnKey } from '../utils';

export const useFilterOptions = <
  HeaderContextValueType extends Record<string, unknown>,
  RowType extends Record<string, unknown>,
  SummaryRowType,
>(
  columnConfig: readonly ColumnConfig<RowType, SummaryRowType>[],
  headerContextValue?: HeaderContextValueType,
) =>
  useMemo(() => {
    const result: Record<
      string,
      Array<{ label: string; value: string | number }>
    > = {};

    columnConfig.forEach((col) => {
      if (col.filtering?.component !== 'select') return;

      const { selectOptions } = col.filtering;
      const source =
        selectOptions.type === 'constant'
          ? selectOptions.options
          : headerContextValue?.[selectOptions.optionsKeyInHeaderContext];
      if (!Array.isArray(source)) return;

      const key = getFilterColumnKey(col);
      result[key] = (source as SelectOptions[])
        .filter((opt) => opt && typeof opt.value !== 'undefined')
        .map((opt) => ({
          label: opt.text?.toString() ?? opt.value.toString(),
          value: opt.value,
        }));
    });

    return result;
  }, [columnConfig, headerContextValue]);
