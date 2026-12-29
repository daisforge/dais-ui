import { type ComponentProps, createElement, lazy } from 'react';

const ListOfFiltersLazy = lazy(
  () => import('@ui-kit/components/ListOfFilters/ListOfFilters.lazy'),
);

type ListOfFiltersLazyProps = ComponentProps<typeof ListOfFiltersLazy>;

// paddingTop — после спреда: в sc-версии его задавал .attrs, а значения из
// attrs перекрывали переданные пропсы
const ListOfFiltersWithPadding = (props: ListOfFiltersLazyProps) =>
  createElement(ListOfFiltersLazy, { ...props, paddingTop: 8 });

// Публичный тип — typeof ListOfFiltersLazy, как у прежней sc-обёртки (она
// приводилась к нему так же): функция-обёртка — не LazyExoticComponent, но
// пропсы у них одни
export const FiltersActionsListOfFilters =
  ListOfFiltersWithPadding as unknown as typeof ListOfFiltersLazy;

export const TableFiltersActionsListOfFilters = lazy(() =>
  import('@ui-kit/components/ListOfFilters/ListOfFilters.lazy').then(
    (module) => ({
      default: module.ListOfFiltersInternal,
    }),
  ),
);
