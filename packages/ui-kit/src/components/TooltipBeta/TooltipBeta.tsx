import { type ComponentProps, forwardRef } from 'react';

import { SddsTooltip } from './sdds';

export type TooltipBetaCompProps = ComponentProps<typeof SddsTooltip>;

export const TooltipBeta: typeof SddsTooltip = forwardRef<
  HTMLDivElement,
  TooltipBetaCompProps
>(({ closeOnScroll = true, ...props }, ref) => (
  <SddsTooltip {...props} ref={ref} closeOnScroll={closeOnScroll} />
));

TooltipBeta.displayName = 'TooltipBeta';
