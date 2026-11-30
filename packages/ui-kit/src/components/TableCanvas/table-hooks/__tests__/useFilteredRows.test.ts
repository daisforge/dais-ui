import { renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { useFilteredRows } from '../useFilteredRows';

it('передаёт пустой массив в предикат multiple, если ключ фильтра ещё отсутствует', () => {
  const predicate = vi.fn(
    (cities: string[], city: string) => !cities.length || cities.includes(city),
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
      tableConfig: { filtering: { state: [{}, setFilters] } },
      infinityScrollActiveInConfig: false,
      paginationActiveInConfig: false,
      searchingActiveInConfig: false,
      isManualSearching: false,
    }),
  );
  expect(predicate).toHaveBeenCalledWith([], 'Москва');
  expect(result.current.filteredRows).toEqual(rows);
  expect(setFilters).not.toHaveBeenCalled();
});
