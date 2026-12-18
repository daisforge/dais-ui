import { Box } from '@ui-kit/components/Box';
import { mCls } from '@ui-kit/utils';

import styles from '../PopoverDF.module.css';
import type { PopoverDFBodyProps } from '../types';

export function Body({ children, className, ...rest }: PopoverDFBodyProps) {
  return (
    <Box {...rest} className={mCls(styles.body, className)}>
      {children}
    </Box>
  );
}
