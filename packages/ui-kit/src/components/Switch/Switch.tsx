import { Switch as SwitchBase } from '@salutejs/sdds-finai/css';
import { mCls } from '@ui-kit/utils';
import { forwardRef } from 'react';

import styles from './Switch.module.css';
import { BaseSwitchProps } from './types';

const Switch = forwardRef<HTMLInputElement, Omit<BaseSwitchProps, 'ref'>>(
  ({ hasBackground, size, className, ...rest }, ref) => (
    <SwitchBase
      ref={ref}
      size={hasBackground ? 'm' : size}
      {...rest}
      className={mCls(
        styles.root,
        hasBackground && styles.withBackground,
        className,
      )}
    />
  ),
);

export { Switch };
