import type {
  DropdownItemOption,
  DropdownProps as SDDSDropdownProps,
} from '@salutejs/sdds-finai/css';
import type { RefAttributes } from 'react';

export type { DropdownItemOption } from '@salutejs/sdds-finai/css';
export { Dropdown } from '@salutejs/sdds-finai/css';

export type DropdownProps<T extends DropdownItemOption = DropdownItemOption> =
  SDDSDropdownProps<T> & RefAttributes<HTMLButtonElement>;
