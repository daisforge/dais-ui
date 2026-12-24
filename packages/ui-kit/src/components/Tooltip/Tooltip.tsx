import {
  Tooltip as SddsTooltip,
  type TooltipProps as SddsTooltipProps,
} from '@salutejs/sdds-finai';
import { forwardRef } from 'react';

export interface TooltipProps extends SddsTooltipProps {
  /** Причина необязательна для совместимости с вызовом onDismiss() в обёртках. */
  onDismiss?: (reason?: 'esc' | 'scroll') => void;
}

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  ({ closeOnScroll = true, ...props }, ref) => (
    <SddsTooltip {...props} ref={ref} closeOnScroll={closeOnScroll} />
  ),
);

Tooltip.displayName = 'Tooltip';
