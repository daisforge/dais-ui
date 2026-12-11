import type { FilterChipOptions } from '@ui-kit/components/ListOfFilters';
import { isFilterValueActive } from '@ui-kit/utils/filterValue';
import { createElement, useCallback, useLayoutEffect } from 'react';

import { useTablePopover } from '../../feature-overlays/context';
import type { ColumnConfig, ObjectForExtending } from '../../types';
import { ColumnFilterContent } from '../header-filter-button/column-filter-content';

const getSourceKey = (key: string) => `filter-chip:${key}`;

export function useFilterChipEditor<
  RowType extends ObjectForExtending,
  SummaryRowType,
>({
  filters,
  filterColumns,
  filtersInfo,
  chipOptions,
  updateFilter,
  enabled,
  listIsOpen,
}: {
  filters?: Record<string, unknown>;
  filterColumns: ReadonlyMap<string, ColumnConfig<RowType, SummaryRowType>>;
  filtersInfo: Record<
    string,
    {
      clearedValue: unknown;
      compareWithClearedValue?: (
        clearedValue: unknown,
        value: unknown,
      ) => boolean;
    }
  >;
  chipOptions?: Partial<Record<string, FilterChipOptions>>;
  updateFilter?: (key: string, value: unknown) => void;
  enabled: boolean;
  listIsOpen: boolean;
}) {
  const { open, close, state } = useTablePopover();
  const openedKey =
    state.isOpen &&
    state.contentType === 'filter-chip' &&
    typeof state.contentData === 'string'
      ? state.contentData
      : null;

  const hasEditor = useCallback(
    (key: string) => {
      if (!enabled || !updateFilter) return false;
      const editor = chipOptions?.[key]?.editor;
      return editor === undefined ? filterColumns.has(key) : editor !== false;
    },
    [chipOptions, enabled, filterColumns, updateFilter],
  );

  const closeEditor = useCallback(() => {
    if (openedKey !== null) close({ sourceKey: getSourceKey(openedKey) });
  }, [close, openedKey]);

  const keepEditorOpenOnEmpty = useCallback(
    (key: string) => {
      const config = chipOptions?.[key];
      return typeof config?.editor === 'function'
        ? config.keepEditorOnEmpty === true
        : filterColumns.get(key)?.filtering?.component === 'input';
    },
    [chipOptions, filterColumns],
  );

  const openEditor = useCallback(
    (key: string) => {
      if (!hasEditor(key)) return;
      if (openedKey === key) {
        closeEditor();
        return;
      }
      open({
        sourceKey: getSourceKey(key),
        contentType: 'filter-chip',
        contentData: key,
        behavior: {
          closeOnScroll: 'x',
          closeOnTableResize: !keepEditorOpenOnEmpty(key),
        },
      });
    },
    [closeEditor, hasEditor, keepEditorOpenOnEmpty, open, openedKey],
  );

  useLayoutEffect(() => {
    if (openedKey === null) return;
    const info = filtersInfo[openedKey];
    const isActive =
      !!filters &&
      Object.prototype.hasOwnProperty.call(filters, openedKey) &&
      isFilterValueActive(
        filters[openedKey],
        info?.clearedValue,
        info?.compareWithClearedValue,
      );
    const isVisible = listIsOpen && isActive;
    if (
      !hasEditor(openedKey) ||
      (!isVisible && (isActive || !keepEditorOpenOnEmpty(openedKey)))
    ) {
      closeEditor();
    }
  }, [
    closeEditor,
    filters,
    filtersInfo,
    hasEditor,
    keepEditorOpenOnEmpty,
    listIsOpen,
    openedKey,
  ]);

  const renderEditor = (key: string) => {
    if (!hasEditor(key) || !updateFilter) return null;
    const column = filterColumns.get(key);
    const editor = chipOptions?.[key]?.editor;
    const clearedValue = filtersInfo[key]?.clearedValue;
    const onClose = () => close({ sourceKey: getSourceKey(key) });

    if (typeof editor === 'function') {
      return editor({
        value:
          filters && Object.prototype.hasOwnProperty.call(filters, key)
            ? filters[key]
            : clearedValue,
        onChange: (value) => updateFilter(key, value),
        onClose,
      });
    }
    if (!column) return null;

    const applyMultiSelection = (value: string[]) => {
      const isLastSelectionRemoved = value.length === 0;
      // Без настройки сброса множественный фильтр получает тот же массив, что и из шапки.
      const next =
        isLastSelectionRemoved && clearedValue !== undefined
          ? clearedValue
          : value;
      updateFilter(key, next);
      if (isLastSelectionRemoved) onClose();
    };

    return createElement(ColumnFilterContent<RowType, SummaryRowType>, {
      columnConfig: column,
      popoverIsOpen: true,
      onClose,
      applyMultiSelection,
    });
  };

  return {
    openedKey,
    hasEditor,
    openEditor,
    closeEditor,
    keepEditorOpenOnEmpty,
    renderEditor,
  };
}
