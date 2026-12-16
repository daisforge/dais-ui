import { Combobox, type ComboboxItemOption } from '@salutejs/sdds-finai/css';
import { getContentRight } from '@ui-kit/shared/utils/inputs';
import type { ComponentProps, ForwardedRef } from 'react';
import React, { forwardRef } from 'react';
import styled from 'styled-components';

const ComboboxComponent = (
  props: ComponentProps<typeof Combobox<ComboboxItemOption>>,
  ref: ForwardedRef<HTMLInputElement>,
) => {
  const { disabled, readOnly, size, contentRight } = props;

  // Пропсы передаются объектом целиком: деструктуризация объединения пропсов
  // Combobox теряет связь multiple с value и onChange.
  return (
    <Combobox
      {...props}
      ref={ref}
      contentRight={getContentRight({ disabled, readOnly, size, contentRight })}
    />
  );
};

const ComboboxWithRef = forwardRef(ComboboxComponent);

ComboboxWithRef.displayName = 'Combobox';

// Пришлось явно указывать typeof Combobox, чтобы TS не ругался(пробовал прокидывать через styled(Combobox)<ComponentProps<typeof Combobox>> дженерики, не помогло, ошибка TS)
export const StyledCombobox: typeof Combobox = styled(ComboboxWithRef)`
  & .has-chips .textfield-input-text-ellipsis {
    color: transparent;
  }
`;
