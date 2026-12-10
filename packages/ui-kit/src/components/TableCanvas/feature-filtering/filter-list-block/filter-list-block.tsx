import type { FilterChipOptions } from '@ui-kit/components/ListOfFilters';
import { useFiltersListInternal } from '@ui-kit/components/ListOfFilters/useFiltersList';
import { TableFiltersActionsListOfFilters } from '@ui-kit/layouts/FiltersActions/components/ListOfFilters';
import React, { useCallback } from 'react';

import {
  COLORS,
  DURATION,
  HEIGHT_FILTERLIST_BLOCK,
  outerBorderColor,
  TABLE_BORDER_RADIUS,
} from '../../styles';
import type {
  ActiveViewModsType,
  ColumnConfig,
  ObjectForExtending,
  TableConfig,
} from '../../types';
import { useFilterChipEditor } from '../hooks/use-filter-chip-editor';
import { useFilterManagement } from '../hooks/use-filter-management';

const BORDER_WIDTH = 1;
const PADDING_INLINE = 8;
const BORDER = `${BORDER_WIDTH}px solid ${outerBorderColor}`;

const EMPTY_OBJ = {};
export const FilterListBlock = <
  FilterStateType extends ObjectForExtending,
  RowIdType extends string | number,
  RowType extends ObjectForExtending,
  HeaderContextValueType extends ObjectForExtending,
  SummaryRowType = unknown,
>({
  isOpened,
  isTableCollapsed = false,
  activeView,
  columnConfig,
  tableConfig,
  headerContextValue,
  $borderLeftTopRadiusRounded,
  $borderRightTopRadiusRounded,
}: {
  isOpened: boolean;
  isTableCollapsed?: boolean;
  activeView: ActiveViewModsType;
  columnConfig: readonly ColumnConfig<RowType, SummaryRowType>[];
  tableConfig: TableConfig<RowType, SummaryRowType, RowIdType, FilterStateType>;
  headerContextValue: HeaderContextValueType | undefined;
  $borderLeftTopRadiusRounded: boolean;
  $borderRightTopRadiusRounded: boolean;
}) => {
  const { filtering } = tableConfig;
  const [filters, setFilters] = filtering?.state ?? [];
  const { options, filtersInfo, filtersOrder, filterColumns } =
    useFilterManagement({
      columnConfig,
      filters,
      tableConfig,
      headerContextValue,
    });
  // Состояние фильтров задаётся приложением, ключи для отображения — строки.
  const chipOptions = filtering?.chipOptions as
    Partial<Record<string, FilterChipOptions>> | undefined;
  const chipPresentation = filtering?.chipPresentation ?? 'compact';
  const updateFilter = useCallback(
    (key: string, value: unknown) => {
      setFilters?.((prev) => ({ ...(prev ?? EMPTY_OBJ), [key]: value }));
    },
    [setFilters],
  );
  const chipEditor = useFilterChipEditor({
    filters,
    filtersInfo,
    filterColumns,
    chipOptions,
    updateFilter: setFilters ? updateFilter : undefined,
    enabled: !!filtering && chipPresentation === 'compact' && !isTableCollapsed,
    listIsOpen: isOpened,
  });
  const { filterList, clearAll } = useFiltersListInternal({
    filters: filters ?? EMPTY_OBJ,
    options,
    chipOptions,
    compactGroups: chipPresentation === 'compact',
    updateFilters: updateFilter,
    updateAllFilters: (nextFilters) =>
      setFilters?.(nextFilters as FilterStateType),
    filtersInfo,
    order: filtersOrder,
  });

  if (!filtering) {
    return null;
  }

  return (
    <TableFiltersActionsListOfFilters
      clearAll={clearAll}
      opened={isOpened}
      items={filterList}
      chipPresentation={chipPresentation}
      chipEditor={chipEditor}
      resetAllFiltersAsChip={chipPresentation === 'compact'}
      sizeOnOpen={HEIGHT_FILTERLIST_BLOCK}
      paddingTop={0}
      paddingInline={PADDING_INLINE}
      maxHeight={HEIGHT_FILTERLIST_BLOCK}
      extraCss={{
        marginTop: 0,
        borderInline: BORDER,
        borderTop: BORDER,
        borderTopLeftRadius: $borderLeftTopRadiusRounded
          ? TABLE_BORDER_RADIUS
          : undefined,
        borderTopRightRadius: $borderRightTopRadiusRounded
          ? TABLE_BORDER_RADIUS
          : undefined,
        backgroundColor: COLORS.white,
        transition: `all ${DURATION}s ease`,
        ...(activeView === 'cards' && {
          backgroundColor: 'transparent',
          borderColor: 'transparent',
        }),
      }}
      chipStyle={filtering.chipStyle}
      renderGroupLabel={filtering.renderGroupLabel}
      renderChipLabel={filtering.renderChipLabel}
    />
  );
};
