import { Tooltip as SddsTooltip } from '@salutejs/sdds-finai';
import { type ComponentProps, forwardRef } from 'react';

export const Tooltip: typeof SddsTooltip = forwardRef<
  HTMLDivElement,
  ComponentProps<typeof SddsTooltip>
>(({ closeOnScroll = true, ...props }, ref) => (
  <SddsTooltip {...props} ref={ref} closeOnScroll={closeOnScroll} />
));

Tooltip.displayName = 'Tooltip';
