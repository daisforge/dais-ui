import type { ChartCardAccent } from '@ui-kit/components/Charts/constants/chartCardAccents';
import type { ChartCardPendingState } from '@ui-kit/components/Charts/model/cardLoadState';
import {
  CardSkeletonHeading,
  ChartCardState,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { ChartPeriodSelect } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect';
import type { ChartPeriodSelectProps } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/types';
import { forwardRef, type ReactNode, useId } from 'react';

import {
  Body,
  Card,
  CardTitle,
  compositionWidths,
  Header,
  Period,
} from './styled';

interface CompositionCardFrameProps {
  children: ReactNode;
  className: string;
  size: keyof typeof compositionWidths;
  title: string;
  period?: string;
  headerSelect?: ChartPeriodSelectProps;
  cardRadius?: number;
  accent?: ChartCardAccent;
  cardGlow?: number;
  ring?: boolean;
}

type CompositionCardStateFrameProps = ChartCardPendingState &
  Pick<
    CompositionCardFrameProps,
    | 'accent'
    | 'cardGlow'
    | 'cardRadius'
    | 'children'
    | 'className'
    | 'ring'
    | 'size'
  > & {
    onRetry?: () => void;
    hasPeriod?: boolean;
  };

export const CompositionCardStateFrame = forwardRef<
  HTMLElement,
  CompositionCardStateFrameProps
>(
  (
    {
      children,
      className,
      size,
      cardRadius,
      accent,
      cardGlow,
      ring = false,
      hasPeriod,
      loadState,
      onRetry,
    },
    ref,
  ) => (
    <Card
      ref={ref}
      className={className}
      $width={compositionWidths[size]}
      $radius={cardRadius}
      $accent={accent}
      $glow={cardGlow}
      $ring={ring}
      $hasPeriodSelect={false}
    >
      <ChartCardState loadState={loadState} onRetry={onRetry}>
        <Header $ring={ring}>
          <CardSkeletonHeading period={hasPeriod} />
        </Header>
        <Body>{children}</Body>
      </ChartCardState>
    </Card>
  ),
);

export const CompositionCardFrame = forwardRef<
  HTMLElement,
  CompositionCardFrameProps
>(
  (
    {
      children,
      className,
      size,
      title,
      period,
      headerSelect,
      cardRadius,
      accent,
      cardGlow,
      ring = false,
    },
    ref,
  ) => {
    const titleId = useId();
    return (
      <Card
        ref={ref}
        aria-labelledby={titleId}
        className={className}
        $width={compositionWidths[size]}
        $radius={cardRadius}
        $accent={accent}
        $glow={cardGlow}
        $ring={ring}
        $hasPeriodSelect={headerSelect !== undefined}
      >
        <Header $ring={ring}>
          <CardTitle id={titleId} title={title}>
            {title}
          </CardTitle>
          {headerSelect ? (
            <ChartPeriodSelect {...headerSelect} />
          ) : (
            period && (
              <Period title={period} $ring={ring}>
                <span>{period}</span>
              </Period>
            )
          )}
        </Header>
        <Body>{children}</Body>
      </Card>
    );
  },
);

export function partInteractions(
  selection: {
    hover: (key: string) => void;
    leave: () => void;
    focus: (key: string | null) => void;
    toggle: (key: string) => void;
  },
  key: string,
) {
  return {
    onMouseEnter: () => selection.hover(key),
    onMouseLeave: selection.leave,
    onFocus: (event: React.FocusEvent<HTMLButtonElement>) => {
      if (event.currentTarget.matches(':focus-visible')) selection.focus(key);
    },
    onBlur: () => selection.focus(null),
    onClick: () => selection.toggle(key),
  };
}
