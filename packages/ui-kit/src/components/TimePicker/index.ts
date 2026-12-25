import type { TimePicker as BaseTimePicker } from '@salutejs/sdds-finai/css';
import { ComponentProps } from 'react';

export { TimePicker } from './TimePicker';
export { timePickerClasses, timePickerTokens } from '@salutejs/sdds-finai/css';
export type TimePickerProps = ComponentProps<typeof BaseTimePicker>;
