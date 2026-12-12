import type { ReactElement } from 'react';

import type { TooltipProps } from '../Tooltip';
import type { TypographyProps, TypographyVariant } from './Typography';

export type TypographyWithAutoTooltipProps<T extends TypographyVariant> = {
  tooltipText?: React.ReactNode;
  tooltipProps?: Omit<TooltipProps, 'text' | 'target' | 'trigger' | 'opened'>;
  lines?: number;
  /** Укорачивает многоточием слова, которые шире строки. Для строкового текста. @default false */
  truncateByWords?: boolean;
} & Omit<TypographyProps<T>, 'frame'>;

export type TypographyWithAutoTooltipComp = <T extends TypographyVariant>(
  props: TypographyWithAutoTooltipProps<T>,
) => ReactElement;
export type TypographyWithAutoTooltipCompGeneric<T extends TypographyVariant> =
  (props: TypographyWithAutoTooltipProps<T>) => ReactElement;
