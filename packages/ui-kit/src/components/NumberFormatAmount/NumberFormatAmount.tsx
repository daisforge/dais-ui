import { NumberFormat } from '@ui-kit/components/NumberFormat';
import { mCls } from '@ui-kit/utils';
import React, { forwardRef } from 'react';

import styles from './NumberFormatAmount.module.css';
import type { NumberFormatAmountProps } from './NumberFormatAmount.types';

type EmptyObj = Record<string, never>;

const sizeClassName = {
  xs: styles.sizeXs,
  s: styles.sizeS,
} satisfies Record<NonNullable<NumberFormatAmountProps['size']>, string>;

export const NumberFormatAmount = forwardRef<
  HTMLInputElement,
  NumberFormatAmountProps
>(({ size = 'xs', className, ...restProps }, ref) => (
  <NumberFormat
    ref={ref as React.Ref<HTMLInputElement>}
    size={size}
    className={mCls(sizeClassName[size], className)}
    {...(restProps as unknown as EmptyObj)}
  />
));

NumberFormatAmount.displayName = 'NumberFormatAmount';
