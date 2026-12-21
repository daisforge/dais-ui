import { Box } from '@ui-kit/components/Box';
import { Button } from '@ui-kit/components/Button';
import React from 'react';

import styles from './ColumnsControl.module.css';

export const ConfirmOrResetBlock = ({
  confirmAllLocalChanging,
  resetAllLocalChanging,
}: {
  confirmAllLocalChanging: () => void;
  resetAllLocalChanging: () => void;
}) => (
  <Box className={styles.confirmBlock}>
    <Button size="xs" view="secondary" onClick={resetAllLocalChanging}>
      Отменить
    </Button>
    <Button size="xs" view="accent" onClick={confirmAllLocalChanging}>
      Применить
    </Button>
  </Box>
);
