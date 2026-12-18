import { Divider } from '@ui-kit/components/Divider';
import { mCls } from '@ui-kit/utils';
import { type ComponentProps, forwardRef } from 'react';

import styles from '../Widget.module.css';

type DividerProps = ComponentProps<typeof Divider>;

// length и orientation фиксированы, как раньше в .attrs: перекрывают пропсы.
// forwardRef — прежний styled(Divider) передавал ref атому
export const WidgetDivider: typeof Divider = forwardRef<
  HTMLDivElement,
  DividerProps
>(({ className, ...rest }, ref) => (
  <Divider
    {...rest}
    ref={ref}
    length="16px"
    orientation="vertical"
    className={mCls(styles.divider, className)}
  />
));
WidgetDivider.displayName = 'Widget.Divider';
