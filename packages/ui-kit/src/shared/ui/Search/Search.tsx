import { IconButton } from '@ui-kit/components/IconButton';
import { TextFieldSearch } from '@ui-kit/components/TextField';
import { mCls } from '@ui-kit/utils';
import React, {
  ComponentPropsWithoutRef,
  ComponentRef,
  forwardRef,
} from 'react';

import styles from './Search.module.css';

/** Поле поиска панели таблицы: внутренние отступы и скругление рамки */
export const StyledSearchBlock = forwardRef<
  ComponentRef<typeof TextFieldSearch>,
  ComponentPropsWithoutRef<typeof TextFieldSearch>
>(({ className, ...props }, ref) => (
  <TextFieldSearch
    {...props}
    ref={ref}
    className={mCls(styles.searchBlock, className)}
  />
));
StyledSearchBlock.displayName = 'StyledSearchBlock';

/** Прозрачная кнопка очистки поиска во всю высоту поля */
export const StyledClearBtn = forwardRef<
  ComponentRef<typeof IconButton>,
  ComponentPropsWithoutRef<typeof IconButton>
>(({ className, ...props }, ref) => (
  <IconButton
    {...props}
    ref={ref}
    className={mCls(styles.clearBtn, className)}
  />
));
StyledClearBtn.displayName = 'StyledClearBtn';
