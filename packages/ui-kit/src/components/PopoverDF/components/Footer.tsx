import { Box } from '@ui-kit/components/Box';
import { mCls } from '@ui-kit/utils';

import styles from '../PopoverDF.module.css';
import type { PopoverDFFooterProps } from '../types';

export function Footer({ children, className, ...rest }: PopoverDFFooterProps) {
  return (
    <Box {...rest} className={mCls(styles.footer, className)}>
      {children}
    </Box>
  );
}
