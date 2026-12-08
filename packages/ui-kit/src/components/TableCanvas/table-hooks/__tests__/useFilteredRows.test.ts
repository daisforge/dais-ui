import { renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { useFilteredRows } from '../useFilteredRows';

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
