import type { TimePicker as BaseTimePicker } from '@salutejs/sdds-finai';
import { ComponentProps } from 'react';

export { TimePicker } from './TimePicker';
export type { timePickerClasses, timePickerTokens } from '@salutejs/sdds-finai';
export type TimePickerProps = ComponentProps<typeof BaseTimePicker>;
