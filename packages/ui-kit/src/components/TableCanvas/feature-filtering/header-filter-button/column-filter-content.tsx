import React from 'react';

import {
  type HeaderContextValueTypeInstance,
  useHeaderContext,
} from '../../contexts';
import type { ColumnConfig, ObjectForExtending } from '../../types';
import type { FiltersVariables } from '../filtering.type';
import { FilterComponentInPopover } from './filter-component-in-popover';

/** Общий контент фильтра для шапки и чипа. */
export function ColumnFilterContent<R extends ObjectForExtending, SR>({
  columnConfig,
  onClose,
  popoverIsOpen,
  applyMultiSelection,
}: {
  columnConfig: ColumnConfig<R, SR>;
  onClose: () => void;
  popoverIsOpen: boolean;
  applyMultiSelection?: (value: string[]) => void;
}) {
  const headerContextState = useHeaderContext<
    HeaderContextValueTypeInstance<ObjectForExtending> & FiltersVariables
  >();

  return (
    <FilterComponentInPopover
      columnConfig={columnConfig}
      popoverIsOpen={popoverIsOpen}
      setPopoverIsOpen={(open) => {
        if (!(typeof open === 'function' ? open(popoverIsOpen) : open)) {
          onClose();
        }
      }}
      tabIndex={-1}
      headerContextState={headerContextState}
      filterSource="header"
      applyMultiSelection={applyMultiSelection}
    />
  );
}
