import { Popover } from '@salutejs/sdds-finai/css';
import { ComponentProps } from 'react';

export type {
  PopoverPlacement,
  PopoverProps,
  PopoverTrigger,
} from '@salutejs/sdds-finai/css';

type PopoverCompProps = ComponentProps<typeof Popover>;
/**
 * @deprecated, используйте `PopoverCompProps`
 */
type CompPopoverProps = PopoverCompProps;

export { Popover };
export type { CompPopoverProps, PopoverCompProps };
