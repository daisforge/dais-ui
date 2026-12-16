import { useState } from 'react';

import type {
  RowInstrumentsColumnConfig,
  RowInstrumentsConfig,
} from '../feature-row-instruments/types';
import type { ObjectForExtending } from '../types';

export const useRowInstruments = <RowType extends ObjectForExtending>(
  config?: RowInstrumentsConfig<RowType> | RowInstrumentsColumnConfig<RowType>,
) => {
  const isOverlay = config?.mode === 'hover' || !!config?.renderActions;
  const column = isOverlay ? undefined : config;
  const [opened, setOpened] = useState(column?.defaultOpened ?? false);

  return {
    overlay: isOverlay ? config : undefined,
    showRowInstruments: !!column && (column.openedState?.[0] ?? opened),
    setShowRowInstruments: column?.openedState?.[1] ?? setOpened,
    getRowDropdownConfig: column?.getRowDropdownConfig ?? null,
  };
};
