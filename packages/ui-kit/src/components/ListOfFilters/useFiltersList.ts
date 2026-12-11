import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';

import { buildFilterList } from './model/buildFilterList';
import { createFilterOptionLookup } from './model/createFilterOptionLookup';
import type {
  FilterChipOptions,
  FilterChipSelectOptions,
  ItemOrGroup,
} from './types';

const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

type UseFiltersListProps<FilterKey extends string, OrderKey extends string> = {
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
  updateFilters: (updatedKey: FilterKey, value: unknown) => void;
  /**
   * Обновляет все фильтры одним вызовом при clearAll.
   * Если не передан, clearAll вызывает updateFilters для каждого поля.
   * Очистка отдельных чипов всегда использует updateFilters.
   */
  updateAllFilters?: (filters: Record<FilterKey, unknown>) => void;
  order?: 'default' | OrderKey[] | ((groups: ItemOrGroup[]) => ItemOrGroup[]);
  /** Переопределения чипов по ключу фильтра. */
  chipOptions?: Partial<Record<FilterKey, FilterChipOptions>>;
};

export const useFiltersListInternal = <
  FilterKey extends string,
  OrderKey extends string = FilterKey,
>({
  filters,
  filtersInfo,
  options,
  updateFilters,
  updateAllFilters,
  order,
  chipOptions,
  compactGroups,
}: UseFiltersListProps<FilterKey, OrderKey> & { compactGroups?: boolean }) => {
  const updateFiltersRef = useRef(updateFilters);
  useIsomorphicLayoutEffect(() => {
    updateFiltersRef.current = updateFilters;
  }, [updateFilters]);

  const { labelFromValueMaps, findOptionByFilter } = useMemo(() => {
    const labelFromValueMaps: Record<
      string,
      Map<string | number, string | number>
    > = {};
    const findOptionByFilter = new Map<
      string,
      ReturnType<typeof createFilterOptionLookup>
    >();
    // Object.entries теряет тип значения, когда Record параметризован ключами.
    const optionEntries = Object.entries(options) as [
      FilterKey,
      FilterChipSelectOptions['options'],
    ][];
    optionEntries.forEach(([key, entries]) => {
      labelFromValueMaps[key] = new Map(
        entries.map(({ value, label }) => [String(value), label]),
      );
      findOptionByFilter.set(key, createFilterOptionLookup(entries));
    });
    return { labelFromValueMaps, findOptionByFilter };
  }, [options]);

  const clearAll = useCallback(() => {
    // Ключи Object.entries здесь получены из Record<FilterKey, ...>.
    const infoEntries = Object.entries(filtersInfo) as [
      FilterKey,
      (typeof filtersInfo)[FilterKey],
    ][];
    if (updateAllFilters) {
      // Object.fromEntries не сохраняет тип ключей входного массива.
      const clearedFilters = Object.fromEntries(
        infoEntries.map(([key, info]) => [key, info.clearedValue]),
      ) as Record<FilterKey, unknown>;
      updateAllFilters(clearedFilters);
      return;
    }
    infoEntries.forEach(([key, info]) => updateFilters(key, info.clearedValue));
  }, [filtersInfo, updateFilters, updateAllFilters]);

  const filterListData = useMemo(() => {
    const filterList = buildFilterList({
      filters,
      filtersInfo,
      options,
      findOptionByFilter,
      updateFilters,
      updateEmptyEditor: (key, next) => updateFiltersRef.current(key, next),
      chipOptions,
      compactGroups,
    });

    // --- УНИВЕРСАЛЬНАЯ СОРТИРОВКА ДЛЯ ItemOrGroup ---
    let orderedFilterList = filterList;

    if (order && order !== 'default') {
      if (typeof order === 'function') {
        // Случай: Функция получает ВЕСЬ массив (и Group, и Item)
        orderedFilterList = order(filterList);
      } else if (Array.isArray(order)) {
        // Случай: Явный массив ключей.
        // Создаем Map для быстрого поиска элемента по его ключу.
        const elementMap = new Map<string, ItemOrGroup>();

        // Заполняем Map. Ключом для Group является groupId, для Item - id (строка).
        filterList.forEach((element) => {
          const key =
            'groupId' in element ? element.groupId : String(element.id);
          elementMap.set(key, element);
        });

        orderedFilterList = [];
        // Идем по массиву предпочтительного порядка (order)
        order.forEach((orderKey) => {
          const element = elementMap.get(orderKey);
          if (element) {
            orderedFilterList.push(element);
            elementMap.delete(orderKey);
          }
        });

        // Добавляем оставшиеся элементы (которых не было в порядке `order`) в конец.
        // Их можно добалять в том порядке, в котором они были исходно, или отсортировав по ключу.
        if (elementMap.size > 0) {
          // Создаем массив из оставшихся ключей и сортируем их для предсказуемости
          const remainingKeys = Array.from(elementMap.keys()).sort();
          remainingKeys.forEach((key) => {
            const element = elementMap.get(key);
            if (element) {
              orderedFilterList.push(element);
            }
          });
        }
      }
    }

    return {
      filterListOpened: filterList.length > 0,
      filterList: orderedFilterList,
    };
  }, [
    filters,
    filtersInfo,
    options,
    findOptionByFilter,
    updateFilters,
    order,
    chipOptions,
    compactGroups,
  ]);

  return { ...filterListData, clearAll, labelFromValueMaps };
};

export const useFiltersList = <
  FilterKey extends string,
  OrderKey extends string = FilterKey,
>(
  props: UseFiltersListProps<FilterKey, OrderKey>,
) => useFiltersListInternal(props);
