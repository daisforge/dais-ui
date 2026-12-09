import { expect, it } from 'vitest';

import type { ColumnConfig } from '../../types';
import { checkIsFilterActive } from './header-filter-button';

const column: ColumnConfig<{ city: string }> = {
  key: 'city',
  name: 'Город',
  filtering: {
    component: 'select',
    keyInFilterState: 'city',
    filter: { typeOfValue: 'multiple' },
    selectOptions: { type: 'constant', options: [] },
  },
};

it('показывает индикатор только при отличии выбора от очищенного значения', () => {
  expect(checkIsFilterActive(column, {}, {})).toBe(false);
  expect(checkIsFilterActive(column, { city: [] }, {})).toBe(false);
  expect(checkIsFilterActive(column, { city: ['Москва'] }, {})).toBe(true);
});

it('различает пустой массив и отсутствие значения для пользовательского предиката', () => {
  const custom: ColumnConfig<{ city: string }> = {
    ...column,
    filtering: {
      component: 'select',
      keyInFilterState: 'city',
      filter: {
        typeOfValue: 'multiple',
        filteringType: (cities, city) => !cities || cities.includes(city),
      },
      selectOptions: { type: 'constant', options: [] },
    },
  };
  expect(checkIsFilterActive(custom, {}, {})).toBe(false);
  expect(checkIsFilterActive(custom, { city: [] }, {})).toBe(true);
  expect(checkIsFilterActive(custom, {}, { city: [] })).toBe(true);
  expect(checkIsFilterActive(custom, { city: [] }, { city: [] })).toBe(false);
});

it('сравнивает значения независимо от порядка и сохраняет массивы приложения', () => {
  const selected = ['Самара', 'Москва', 'Казань'];
  const cleared = ['Москва', 'Казань', 'Самара'];
  expect(
    checkIsFilterActive(column, { city: selected }, { city: cleared }),
  ).toBe(false);
  expect(selected).toEqual(['Самара', 'Москва', 'Казань']);
  expect(cleared).toEqual(['Москва', 'Казань', 'Самара']);
});

it('различает ключи с запятой внутри значения', () => {
  expect(
    checkIsFilterActive(column, { city: ['a,b', 'c'] }, { city: ['a', 'b,c'] }),
  ).toBe(true);
});
