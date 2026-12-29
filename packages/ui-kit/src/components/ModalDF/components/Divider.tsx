import { Divider as SDDSDivider } from '@ui-kit/components/Divider';
import { mCls } from '@ui-kit/utils';
import { type ComponentProps, forwardRef } from 'react';

import styles from '../ModalDF.module.css';

type DividerProps = ComponentProps<typeof SDDSDivider>;

// length и orientation фиксированы, как раньше в .attrs: перекрывают пропсы.
// forwardRef — прежний styled(SDDSDivider) передавал ref атому
export const Divider: typeof SDDSDivider = forwardRef<
  HTMLDivElement,
  DividerProps
>(({ className, ...rest }, ref) => (
  <SDDSDivider
    {...rest}
    ref={ref}
    length="16px"
    orientation="vertical"
    className={mCls(styles.divider, className)}
  />
));
Divider.displayName = 'ModalDF.Divider';
