import { TextArea as TextAreaBase } from '@salutejs/sdds-finai/css';
import { getContentRight } from '@ui-kit/shared/utils/inputs';
import { mCls } from '@ui-kit/utils';
import type {
  ForwardRefExoticComponent,
  PropsWithoutRef,
  RefAttributes,
} from 'react';
import React, { forwardRef } from 'react';

import styles from './TextArea.module.css';
import { TextAreaProps } from './TextArea.types';

export const TextArea: ForwardRefExoticComponent<
  PropsWithoutRef<TextAreaProps> & RefAttributes<HTMLTextAreaElement>
> = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      disabled,
      readOnly,
      contentRight,
      size = 's',
      value,
      onClear,
      className,
      ...rest
    },
    ref,
  ) => (
    <TextAreaBase
      {...rest}
      ref={ref}
      size={size}
      value={value}
      disabled={disabled}
      readOnly={readOnly}
      contentRight={getContentRight({
        disabled,
        readOnly,
        value,
        onClear,
        size,
        contentRight,
      })}
      className={mCls(
        Boolean(contentRight && onClear) && styles.hasManyIcons,
        className,
      )}
    />
  ),
);

TextArea.displayName = 'TextArea';
