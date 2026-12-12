import type { TooltipProps } from '@ui-kit/components/Tooltip';
import { useAutoTooltip } from '@ui-kit/components/Typography/hooks/useAutoTooltip';
import type { ReactNode } from 'react';

export interface ChartTextTooltipOptions {
  /** Сколько строк показывает элемент до многоточия. @default 1 */
  lines?: number;
  /** Показывать подсказку и без обрезки, например с составом «Прочего». */
  always?: boolean;
  mouseEnterDelay?: number;
  mouseLeaveDelay?: number;
  maxWidth?: TooltipProps['maxWidth'];
}

/** Рендерить подсказку внутри элемента, на который направлен ref. */
export function useChartTextTooltip<T extends HTMLElement>(
  text: ReactNode,
  { lines, always, ...tooltipProps }: ChartTextTooltipOptions = {},
) {
  return useAutoTooltip<T>(text, { lines, always, tooltipProps });
}
