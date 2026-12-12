import { renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { useFiltersInfo } from '../../feature-filtering/hooks/use-filter-info';
import { useFilteredRows } from '../useFilteredRows';

it('использует ключ фильтра для подписи legacy и название колонки для compact', () => {
  const filters = { city: 'Москва' };
  const setFilters = vi.fn();
  const { result, rerender } = renderHook(
    (mode: 'compact' | 'legacy') =>
      useFiltersInfo(
        [
          {
            key: 'city',
            name: 'Город',
            filtering: {
              component: 'custom',
              keyInFilterState: 'city',
              customRender: () => null,
            },
          },
        ],
        filters,
        { filtering: { state: [filters, setFilters], chipPresentation: mode } },
      ),
    { initialProps: 'legacy' },
  );
  expect(result.current.filtersInfo['city']?.label).toBe('city');
  rerender('compact');
  expect(result.current.filtersInfo['city']?.label).toBe('Город');
});

it('восстанавливает старое значение сброса для списка legacy', () => {
  const filters = { city: 'Москва' };
  const { result } = renderHook(() =>
    useFiltersInfo<
      { city: string | undefined },
      { city: string },
      unknown,
      string
    >([], filters, {
      filtering: {
        chipPresentation: 'legacy',
        state: [filters, vi.fn()],
        filtersInfo: {
          city: { label: 'Название из настроек', clearedValue: undefined },
        },
        clearedValue: { city: 'Все города' },
      },
    }),
  );
  expect(result.current.filtersInfo['city']).toMatchObject({
    label: 'Название из настроек',
    clearedValue: 'Все города',
  });
});

it.each([
  { filters: {}, expected: undefined, visible: true },
  { filters: { city: [] }, expected: [], visible: false },
])(
  'передаёт исходное значение multiple при состоянии $filters',
  ({ filters, expected, visible }) => {
    const predicate = vi.fn(
      (cities: string[] | undefined, city: string) =>
        !cities || cities.includes(city),
    );
    const setFilters = vi.fn();
    const rows = [{ city: 'Москва' }];
    const { result } = renderHook(() =>
      useFilteredRows({
        rows,
        columnConfig: [
          {
            key: 'city',
            name: 'Город',
            filtering: {
              component: 'select',
              keyInFilterState: 'city',
              valueInRow: (row) => row.city,
              selectOptions: { type: 'constant', options: [] },
              filter: { typeOfValue: 'multiple', filteringType: predicate },
            },
          },
        ],
        tableConfig: { filtering: { state: [filters, setFilters] } },
        infinityScrollActiveInConfig: false,
        paginationActiveInConfig: false,
        searchingActiveInConfig: false,
        isManualSearching: false,
      }),
    );
    expect(predicate).toHaveBeenCalledWith(expected, 'Москва');
    expect(result.current.filteredRows).toEqual(visible ? rows : []);
    expect(setFilters).not.toHaveBeenCalled();
  },
);

it.each([
  { mode: 'compact' as const, visibleAfterClear: false },
  { mode: 'legacy' as const, visibleAfterClear: true },
])(
  'учитывает правило очистки кастомной колонки согласно режиму $mode',
  ({ mode, visibleAfterClear }) => {
    const cleared = { from: null, to: null };
    const initialProps: { from: string | null; to: string | null } = {
      from: '2026-12-01',
      to: null,
    };
    const setFilters = vi.fn();
    const { result, rerender } = renderHook(
      (range: { from: string | null; to: string | null }) =>
        useFilteredRows({
          rows: [{ range: 'Период' }],
          columnConfig: [
            {
              key: 'range',
              name: 'Период',
              filtering: {
                component: 'custom',
                keyInFilterState: 'range',
                customRender: () => null,
                compareWithClearedValue: (empty, current) =>
                  JSON.stringify(empty) === JSON.stringify(current),
              },
            },
          ],
          tableConfig: {
            filtering: {
              state: [{ range }, setFilters],
              chipPresentation: mode,
              filtersInfo: {
                range: { label: 'Период', clearedValue: cleared },
              },
            },
          },
          infinityScrollActiveInConfig: false,
          paginationActiveInConfig: false,
          searchingActiveInConfig: false,
          isManualSearching: false,
        }),
      { initialProps },
    );
    expect(result.current.filtersAreVisible).toBe(true);
    rerender({ from: null, to: null });
    expect(result.current.filtersAreVisible).toBe(visibleAfterClear);
    expect(setFilters).not.toHaveBeenCalled();
  },
);
