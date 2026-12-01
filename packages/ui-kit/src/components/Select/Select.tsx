// eslint-disable-next-line no-restricted-imports -- обёртка над Select из sdds-finai
import {
  Select as BaseSelect,
  type SelectItemOption,
  type SelectProps,
} from '@salutejs/sdds-finai';
import { getContentRight } from '@ui-kit/shared/utils/inputs';
import type { ForwardedRef } from 'react';
import React, { forwardRef } from 'react';

const SelectComponent = (
  props: SelectProps<SelectItemOption>,
  ref: ForwardedRef<HTMLButtonElement>,
) => {
  // У button-like нет правого слота: стрелку рисует сама кнопка. Проверка через
  // props, а не деструктуризацию: так TS сужает объединение пропсов ниже.
  // eslint-disable-next-line react/destructuring-assignment
  if (props.target === 'button-like') {
    return <BaseSelect {...props} ref={ref} />;
  }

  const { disabled, readOnly, size, contentRight } = props;

  // Пропсы передаются объектом целиком: деструктуризация объединения
  // SelectProps теряет связь multiselect с value и onChange.
  return (
    <BaseSelect
      {...props}
      ref={ref}
      contentRight={getContentRight({ disabled, readOnly, size, contentRight })}
    />
  );
};

const SelectWithRef = forwardRef(SelectComponent);

SelectWithRef.displayName = 'Select';

// forwardRef теряет дженерик K у элементов списка, поэтому возвращаем исходную
// сигнатуру sdds-finai: пропсы и ref компонент принимает те же.
export const Select = SelectWithRef as typeof BaseSelect;
