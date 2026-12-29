import { Counter } from '@ui-kit/components/Counter';
import { mCls } from '@ui-kit/utils';
import React, {
  ComponentPropsWithoutRef,
  ComponentRef,
  forwardRef,
} from 'react';

import styles from './AnimatedCounter.module.css';

export const AnimatedCounter = forwardRef<
  ComponentRef<typeof Counter>,
  ComponentPropsWithoutRef<typeof Counter>
>(({ className, ...props }, ref) => (
  <Counter {...props} ref={ref} className={mCls(styles.counter, className)} />
));
AnimatedCounter.displayName = 'AnimatedCounter';
