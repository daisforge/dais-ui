import type { ChartCardAccent } from '@ui-kit/components/Charts/constants/chartCardAccents';
import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { CardSkeletonHeading } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { ChartCardTitle } from '@ui-kit/components/Charts/shared/ChartCardTitle';
import { ChartPeriodSelect } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect';
import type { ChartPeriodSelectProps } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/types';
import { forwardRef, type ReactNode, useId } from 'react';

import { Body, Card, compositionWidths, Header, Period } from './styled';

interface CompositionCardFrameProps
  extends Pick<ChartCardBaseProps, 'titleLines' | 'titleTooltipProps'> {
  children: ReactNode;
  className: string;
  size: keyof typeof compositionWidths;
  title?: string;
  fullTitle?: string;
  loadState?: ChartCardLoadState;
  period?: string;
  headerSelect?: ChartPeriodSelectProps;
  accent?: ChartCardAccent;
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
      fullTitle,
      titleLines,
      titleTooltipProps,
      loadState,
      period,
      headerSelect,
      accent,
      ring = false,
    },
    ref,
  ) => {
    const titleId = useId();
    return (
      <Card
        ref={ref}
        aria-labelledby={title ? titleId : undefined}
        className={className}
        $width={compositionWidths[size]}
        $accent={accent}
        $ring={ring}
        $hasPeriodSelect={headerSelect !== undefined}
      >
        <Header $ring={ring}>
          {title && (
            <ChartCardTitle
              id={titleId}
              title={title}
              fullTitle={fullTitle}
              level={3}
              titleLines={titleLines}
              titleTooltipProps={titleTooltipProps}
            />
          )}
          {!title && loadState === 'loading' && <CardSkeletonHeading />}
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
        <Body $pending={loadState === 'loading' || loadState === 'error'}>
          {children}
        </Body>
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
