import { IconSearch } from '@ui-kit/icons';
import { textSecondary } from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import type {
  ComponentProps,
  ForwardRefExoticComponent,
  PropsWithoutRef,
  RefAttributes,
} from 'react';
import React, { forwardRef } from 'react';

import { TextField } from './TextField';
import styles from './TextFieldSearch.module.css';

export type TextFieldSearchBaseProps = {
  /**
   * Размер Поля ввода
   */
  size?: 'xs' | 's';
  /**
   * Действие при выполнении нажатия на кнопку очистки поля ввода
   * @deprecated Используйте onClear
   */
  handlerClear?: () => void;
  /**
   * Действие при выполнении нажатия на кнопку очистки поля ввода
   */
  onClear?: () => void;
};

export type TextFieldSearchProps = ComponentProps<typeof TextField> &
  TextFieldSearchBaseProps;

export const TextFieldSearch: ForwardRefExoticComponent<
  PropsWithoutRef<TextFieldSearchProps> & RefAttributes<HTMLInputElement>
> = forwardRef<HTMLInputElement, TextFieldSearchProps>(
  (
    {
      placeholder = 'Поиск',
      size = 's',
      value,
      onChange,
      handlerClear,
      onClear,
      disabled,
      readOnly,
      className,
      ...restProps
    },
    ref,
  ) => (
    <TextField
      ref={ref}
      value={value}
      placeholder={placeholder}
      size={size}
      onChange={onChange}
      disabled={disabled}
      readOnly={readOnly}
      contentLeft={<IconSearch color={textSecondary} size={size} />}
      onClear={onClear ?? handlerClear}
      {...restProps}
      className={mCls(styles.root, className)}
    />
  ),
);

TextFieldSearch.displayName = 'TextFieldSearch';
