import { Box } from '@ui-kit/components/Box';
import React, { FC, ReactNode } from 'react';

import { ActiveViewModsType, ControlBlockSize } from '../types';
import styles from './TitleBlock.module.css';

export type TitleBlockProps = {
  activeView: ActiveViewModsType;
  $borderTopRounded: boolean;
  text: ReactNode;
  rightSlot?: ReactNode;
  size?: ControlBlockSize;
};

export const TitleBlock: FC<TitleBlockProps> = ({
  activeView,
  $borderTopRounded,
  text,
  rightSlot,
  size = 'm',
}) => (
  <Box
    className={styles.root}
    data-view={activeView}
    data-border-top-rounded={$borderTopRounded || undefined}
  >
    <span className={styles.text} data-size={size}>
      {text}
    </span>
    {rightSlot && rightSlot}
  </Box>
);
