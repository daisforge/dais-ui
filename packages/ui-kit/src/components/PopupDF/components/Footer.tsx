import { Box } from '@ui-kit/components/Box';
import { mCls } from '@ui-kit/utils';

import styles from '../PopupDF.module.css';
import type { PopupDFFooterProps } from '../types';

export function Footer({ children, className, ...rest }: PopupDFFooterProps) {
  return (
    <Box {...rest} className={mCls(styles.footer, className)}>
      {children}
    </Box>
  );
}
