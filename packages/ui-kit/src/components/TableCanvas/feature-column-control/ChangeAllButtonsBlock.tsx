import { Box } from '@ui-kit/components/Box';
import { Button } from '@ui-kit/components/Button';
import { Switch } from '@ui-kit/components/Switch';
import { IconListView, IconPinOutline } from '@ui-kit/icons';
import React from 'react';

import styles from './ColumnsControl.module.css';
import { ColumnsControlConfig } from './types';

export const ChangeAllButtonsBlock = ({
  clearLocalPinned,
  disabledClearPinnedButton,
  resetToDefaultOrder,
  disableResetToDefaultOrderButton,
  allColumnsIsVisible,
  allColumnsVisibilityChanger,
  columnsControlConfig,
}: {
  clearLocalPinned: () => void;
  disabledClearPinnedButton: boolean;
  resetToDefaultOrder: () => void;
  disableResetToDefaultOrderButton: boolean;
  allColumnsIsVisible: boolean;
  allColumnsVisibilityChanger: () => void;
  columnsControlConfig: ColumnsControlConfig;
}) => (
  <Box className={styles.changeAllButtons}>
    {columnsControlConfig.pinning && (
      <Button
        view="secondary"
        size="xs"
        contentLeft={<IconPinOutline color="inherit" size="xs" />}
        onClick={clearLocalPinned}
        disabled={disabledClearPinnedButton}
      >
        Открепить все
      </Button>
    )}
    {(columnsControlConfig.reorderingAside ||
      columnsControlConfig.reorderingHeader) && (
      <Button
        view="secondary"
        size="xs"
        contentLeft={<IconListView color="inherit" size="xs" />}
        onClick={resetToDefaultOrder}
        disabled={disableResetToDefaultOrderButton}
      >
        Сбросить порядок
      </Button>
    )}
    {columnsControlConfig.hiding && (
      <Box className={styles.showAllSwitch}>
        <Switch
          label="Включить все столбцы"
          checked={allColumnsIsVisible}
          onChange={allColumnsVisibilityChanger}
          size="s"
          toggleSize="s"
        />
      </Box>
    )}
  </Box>
);
