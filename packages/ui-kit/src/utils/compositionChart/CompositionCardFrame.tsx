import {
  ChartPeriodSelect,
  type ChartPeriodSelectProps,
} from '@ui-kit/shared/ui/ChartPeriodSelect';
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
