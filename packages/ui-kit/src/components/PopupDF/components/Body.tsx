import { Box } from '@ui-kit/components/Box';
import { mCls } from '@ui-kit/utils';

import styles from '../PopupDF.module.css';
import type { PopupDFBodyProps } from '../types';

export function Body({ children, className, ...rest }: PopupDFBodyProps) {
  return (
    <Box {...rest} className={mCls(styles.body, className)}>
      {children}
    </Box>
  );
}
