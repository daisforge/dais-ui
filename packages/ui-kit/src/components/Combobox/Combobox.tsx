import { Combobox, type ComboboxItemOption } from '@salutejs/sdds-finai/css';
import { getContentRight } from '@ui-kit/shared/utils/inputs';
import { mCls } from '@ui-kit/utils';
import type { ComponentProps, ForwardedRef } from 'react';
import React, { forwardRef } from 'react';

import styles from './Combobox.module.css';

const ComboboxComponent = (
  props: ComponentProps<typeof Combobox<ComboboxItemOption>>,
  ref: ForwardedRef<HTMLInputElement>,
) => {
  const { disabled, readOnly, size, contentRight, className } = props;

  // Пропсы передаются объектом целиком: деструктуризация объединения пропсов
  // Combobox теряет связь multiple с value и onChange.
  return (
    <Combobox
      {...props}
      ref={ref}
      className={mCls(styles.root, className)}
      contentRight={getContentRight({ disabled, readOnly, size, contentRight })}
    />
  );
};

const ComboboxWithRef = forwardRef(ComboboxComponent);

ComboboxWithRef.displayName = 'Combobox';

// Combobox из sdds-finai — дженерик по типу элемента списка, а forwardRef
// возвращает компонент с конкретными пропсами: дженерик через него не
// выражается. Приведение сохраняет публичный тип typeof Combobox.
export const StyledCombobox = ComboboxWithRef as typeof Combobox;
