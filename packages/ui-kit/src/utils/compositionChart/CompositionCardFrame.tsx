import {
  ChartPeriodSelect,
  type ChartPeriodSelectProps,
} from '@ui-kit/shared/ui/ChartPeriodSelect';
import { forwardRef, type ReactNode, useId } from 'react';

import {
  Arrow,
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
  ring?: boolean;
}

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
        $ring={ring}
        $hasPeriodSelect={headerSelect !== undefined}
      >
        <Header $ring={ring}>
          <CardTitle id={titleId} title={title}>
            {title}
          </CardTitle>
          {headerSelect && <ChartPeriodSelect {...headerSelect} />}
          {!headerSelect && period && (
            <Period title={period} $ring={ring}>
              <span>{period}</span>
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                aria-hidden="true"
              >
                <path
                  d="M2 3.5 5 6.5 8 3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </Period>
          )}
        </Header>
        <Body>{children}</Body>
      </Card>
    );
  },
);

export function CompositionArrow() {
  return (
    <Arrow aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 16 16">
        <path
          d="M3 8h10M9 4l4 4-4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Arrow>
  );
}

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
