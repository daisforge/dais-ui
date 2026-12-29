import { Box } from '@ui-kit/components/Box';
import {
  ColumnConfig,
  ObjectForExtending,
} from '@ui-kit/components/TableCanvas';
import React, { PropsWithChildren } from 'react';

import { KeyText, KeyTextMap } from '../feature-key-text/types';
import styles from './ColumnsControl.module.css';
import { ColumnsControlInner } from './ColumnsControlInner';
import { ColumnsControlConfig } from './types';

export const ColumnsControl = <Row extends ObjectForExtending, SummaryRow>({
  opened,
  onClose,
  ...innerControlProps
}: {
  opened: boolean;
  onClose: () => void;
  columnsOrder: string[];
  getResetColumnsOrder: () => string[];
  setColumnsOrder: React.Dispatch<React.SetStateAction<string[]>>;
  pinnedCols: string[];
  setPinnedCols: React.Dispatch<React.SetStateAction<string[]>>;
  hiddenCols: string[];
  setHiddenCols: React.Dispatch<React.SetStateAction<string[]>>;
  columnConfig: readonly ColumnConfig<Row, SummaryRow>[];
  columnsControlConfig: ColumnsControlConfig;
  colsWithKeyTextMap: KeyTextMap;
  keyText: KeyText;
  tableConfigKeyTextBoolean: boolean;
} & PropsWithChildren) => (
  <Box className={styles.root}>
    <ColumnsControlInner {...{ ...innerControlProps, onClose, opened }} />
  </Box>
);
