import { useState } from 'react';

import type { RowInstrumentsColumnConfig } from '../feature-row-instruments/types';
import { ObjectForExtending } from '../types';

export const useRowInstruments = <RowType extends ObjectForExtending>(
  rowInstrumentsConfig?: RowInstrumentsColumnConfig<RowType>,
) => {
  const [internalShowRowInstruments, setInternalShowRowInstruments] = useState(
    rowInstrumentsConfig?.defaultOpened ?? false,
  );

  const showRowInstruments =
    !!rowInstrumentsConfig &&
    (rowInstrumentsConfig.openedState?.[0] ?? internalShowRowInstruments);

  const setShowRowInstruments: React.Dispatch<React.SetStateAction<boolean>> = (
    value,
  ) => {
    if (rowInstrumentsConfig?.openedState?.[1]) {
      return rowInstrumentsConfig.openedState?.[1](value);
    }
    return setInternalShowRowInstruments(value);
  };

  return {
    showRowInstruments,
    setShowRowInstruments,
    getRowDropdownConfig: rowInstrumentsConfig?.getRowDropdownConfig ?? null,
  };
};
