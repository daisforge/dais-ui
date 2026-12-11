import {
  isFilterValueActive,
  isLegacyFilterValueActive,
  isOptionValue,
  isOptionValues,
} from '@ui-kit/utils/filterValue';

import type {
  FilterChip,
  FilterChipOptions,
  FilterChipSelectOptions,
  Group,
  ItemOrGroup,
} from '../types';
import type { createFilterOptionLookup } from './createFilterOptionLookup';

const getLabelForValue = (value: unknown): string => {
  if (value == null) return '';
  if (value instanceof Date) return value.toLocaleDateString();
  if (Array.isArray(value)) return value.map(getLabelForValue).join(', ');
  return String(value);
};

export function buildFilterList<FilterKey extends string>({
  filters,
  filtersInfo,
  options,
  findOptionByFilter,
  updateFilters,
  updateEmptyEditor,
  chipOptions,
  compactGroups,
}: {
  filters: Record<FilterKey, unknown>;
  filtersInfo: Record<
    FilterKey,
    {
      label: string;
      clearedValue: unknown;
      /** Проверяет равенство с очищенным значением у произвольной модели фильтра. */
      compareWithClearedValue?: (
        clearedValue: unknown,
        value: unknown,
      ) => boolean;
    }
  >;
  options: Record<FilterKey, FilterChipSelectOptions['options']>;
  findOptionByFilter: ReadonlyMap<
    string,
    ReturnType<typeof createFilterOptionLookup>
  >;
  updateFilters: (key: FilterKey, next: unknown) => void;
  updateEmptyEditor: (key: FilterKey, next: unknown) => void;
  chipOptions?: Partial<Record<FilterKey, FilterChipOptions>>;
  compactGroups?: boolean;
}) {
  const filterList: ItemOrGroup[] = [];
  // Ключи Object.entries здесь получены из filters.
  const entries = Object.entries(filters) as [FilterKey, unknown][];
  entries.forEach(([key, value]) => {
    const info = filtersInfo[key];
    if (!info) return;
    const findOption = findOptionByFilter.get(key);
    const isZeroOption = value === 0 && findOption?.(value) !== undefined;
    const isActive =
      compactGroups || info.compareWithClearedValue || isZeroOption
        ? isFilterValueActive(
            value,
            info.clearedValue,
            info.compareWithClearedValue,
          )
        : isLegacyFilterValueActive(value, info.clearedValue);
    if (!isActive) return;
    const config = chipOptions?.[key];
    const availableOptions = Object.prototype.hasOwnProperty.call(options, key)
      ? options[key]
      : undefined;
    const multiple = isOptionValues(value);
    const onChange = (next: unknown) => updateFilters(key, next);
    const onClear = () => onChange(info.clearedValue);
    const getLabel = (selected: unknown) =>
      (isOptionValue(selected) ? findOption?.(selected)?.label : undefined) ??
      getLabelForValue(selected);
    const chip: FilterChip = {
      onClear,
      count: multiple && availableOptions ? value.length : undefined,
      label:
        config?.renderLabel?.(value) ??
        (Array.isArray(value) && !(multiple && availableOptions)
          ? getLabelForValue(value)
          : undefined),
    };

    const editor = config?.editor;
    if (typeof editor === 'function') {
      chip.renderEditor = (onClose) => editor({ value, onChange, onClose });
      if (config?.keepEditorOnEmpty) {
        // Сессия редактора хранит этот рендерер после исчезновения чипа.
        chip.renderEmptyEditor = (onClose) =>
          editor({
            value: info.clearedValue,
            onChange: (next) => updateEmptyEditor(key, next),
            onClose,
          });
      }
    } else if (editor === false) {
      chip.disableEditor = true;
    } else if (availableOptions && (multiple || isOptionValue(value))) {
      chip.select = {
        options: availableOptions,
        value,
        onChange,
        clearedValue: info.clearedValue,
      };
    }

    if (typeof value === 'boolean') {
      filterList.push({ id: key, label: info.label, onClick: onClear, chip });
      return;
    }

    const group: Group = { groupId: key, groupLabel: info.label, items: [] };
    if (Array.isArray(value)) {
      group.items = value.map((selected: unknown) => ({
        id: isOptionValue(selected) ? selected : getLabelForValue(selected),
        label: getLabel(selected),
        onClick: () => onChange(value.filter((entry) => entry !== selected)),
      }));
    } else {
      group.items = [
        {
          id: String(value),
          label: getLabel(value),
          onClick: () =>
            onChange('clearedValue' in info ? info.clearedValue : ''),
        },
      ];
    }
    // Без метаданных массив может быть диапазоном или произвольной моделью.
    if (
      !Array.isArray(value) ||
      compactGroups ||
      config ||
      (multiple && availableOptions)
    ) {
      group.chip = chip;
    }
    filterList.push(group);
  });

  return filterList;
}
