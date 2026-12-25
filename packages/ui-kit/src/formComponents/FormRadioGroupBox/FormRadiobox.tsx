import { Radiobox } from '@ui-kit/components/Radiobox';
import { mCls } from '@ui-kit/utils';
import React from 'react';

import styles from './FormRadioGroupBox.module.css';
import type { FormRadioboxProps } from './types';

export const FormRadiobox = ({
  name,
  value,
  $isError,
  className,
  ...rest
}: FormRadioboxProps) => (
  <Radiobox
    {...rest}
    className={mCls($isError && styles.radioboxError, className)}
    name={name}
    value={value}
    data-component="FormRadiobox"
  />
);

FormRadiobox.displayName = 'FormRadiobox';
