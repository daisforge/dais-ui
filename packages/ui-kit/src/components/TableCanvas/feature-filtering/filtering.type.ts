import type { ReactNode } from 'react';

/** Готовые элементы списка, доступные в аргументе `beforeList`. */
export type TableFilterListControls = {
  /** Поле поиска по подписям вариантов. В режиме 'default' и в сайдбаре передаётся null. */
  search: ReactNode;
  /**
   * Строка «Выбрать всё» для multiple. Переключает весь исходный набор и очищает поиск.
   * При менее чем двух видимых вариантах, в single, в режиме 'default' и в сайдбаре передаётся null.
   */
  selectAll: ReactNode;
};

export type FiltersVariables = {
  filtersAreVisible: boolean;
  toggleFiltersAreVisible: () => void;
};
