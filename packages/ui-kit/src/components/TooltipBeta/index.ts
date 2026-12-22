import { Tooltip as SddsTooltip } from '@salutejs/sdds-finai/beta';
import { type ComponentProps, createElement, forwardRef } from 'react';

export type TooltipBetaCompProps = ComponentProps<typeof SddsTooltip>;

export const TooltipBeta: typeof SddsTooltip = forwardRef<
  HTMLDivElement,
  TooltipBetaCompProps
>(({ closeOnScroll = true, ...props }, ref) =>
  createElement(SddsTooltip, { ...props, ref, closeOnScroll }),
);

TooltipBeta.displayName = 'TooltipBeta';
