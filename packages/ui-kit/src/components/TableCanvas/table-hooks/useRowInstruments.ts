import { useState } from 'react';

import { getEditingEnabledState } from '../feature-edit/getEditingEnabledState';
import type {
  RowInstrumentsColumnConfig,
  RowInstrumentsConfig,
} from '../feature-row-instruments/types';
import type { ObjectForExtending } from '../types';

export const useRowInstruments = <RowType extends ObjectForExtending>(
  config?: RowInstrumentsConfig<RowType> | RowInstrumentsColumnConfig<RowType>,
) => {
  const panel = config?.getRowInstrument ? config : undefined;
  const column = config?.getRowInstrument ? undefined : config;
  const [enabled, setEnabled] = getEditingEnabledState(
    panel?.enabled,
    useState(panel?.defaultEnabled ?? true),
  );
  const [opened, setOpened] = useState(column?.defaultOpened ?? false);

  return {
    overlay: enabled ? panel : undefined,
    enabled,
    setEnabled,
    showRowInstruments: !!column && (column.openedState?.[0] ?? opened),
    setShowRowInstruments: column?.openedState?.[1] ?? setOpened,
    getRowDropdownConfig: column?.getRowDropdownConfig ?? null,
  };
};
