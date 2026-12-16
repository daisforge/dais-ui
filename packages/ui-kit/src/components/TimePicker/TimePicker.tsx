// eslint-disable-next-line no-restricted-imports -- обёртка над TimePicker из sdds-finai
import { TimePicker as BaseTimePicker } from '@salutejs/sdds-finai/css';
import { getContentRight } from '@ui-kit/shared/utils/inputs';
import type { ComponentPropsWithoutRef } from 'react';
import React, { forwardRef } from 'react';

type TimePickerProps = ComponentPropsWithoutRef<typeof BaseTimePicker>;

const TimePickerWithRef = forwardRef<HTMLInputElement, TimePickerProps>(
  (props, ref) => {
    // У TimePicker в sdds-finai проп называется readonly, а не readOnly.
    const { disabled, readonly, size, contentRight } = props;

    // Пропсы передаются объектом целиком: деструктуризация объединения пропсов
    // sdds-finai теряет связь appearance с остальными пропсами.
    return (
      <BaseTimePicker
        {...props}
        ref={ref}
        contentRight={getContentRight({
          disabled,
          readOnly: readonly,
          size,
          contentRight,
        })}
      />
    );
  },
);

TimePickerWithRef.displayName = 'TimePicker';

// Тип sdds-finai сохраняет публичную сигнатуру: пропсы и ref те же.
export const TimePicker: typeof BaseTimePicker = TimePickerWithRef;
