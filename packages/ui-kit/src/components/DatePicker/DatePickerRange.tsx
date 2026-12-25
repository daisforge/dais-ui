import { DatePickerRange as BaseDatePickerRange } from '@salutejs/sdds-finai/css';
import { getContentRight } from '@ui-kit/shared/utils/inputs';
import type { ElementRef } from 'react';
import React, { forwardRef } from 'react';

import type { DatePickerRangeCompProps } from './DatePicker.types';

const DatePickerRangeWithRef = forwardRef<
  ElementRef<typeof BaseDatePickerRange>,
  DatePickerRangeCompProps
>((props, ref) => {
  const {
    disabled,
    readOnly,
    size,
    contentRight,
    secondTextfieldContentRight,
  } = props;

  // Замок кладётся в правый слот второго поля: там отступ, как у TextField.
  // Общий contentRight sdds-finai оборачивает в кнопку без отступа, а при
  // disabled его, как и у TextField, заменяет замок.
  return (
    <BaseDatePickerRange
      {...props}
      ref={ref}
      contentRight={disabled ? undefined : contentRight}
      secondTextfieldContentRight={getContentRight({
        disabled,
        readOnly,
        size,
        contentRight: secondTextfieldContentRight,
      })}
    />
  );
});

DatePickerRangeWithRef.displayName = 'DatePickerRange';

// Тип sdds-finai сохраняет публичную сигнатуру: пропсы и ref те же.
export const DatePickerRange: typeof BaseDatePickerRange =
  DatePickerRangeWithRef;
