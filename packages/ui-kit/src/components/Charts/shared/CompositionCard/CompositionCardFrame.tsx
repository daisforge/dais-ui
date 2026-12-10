import type { ChartCardAccent } from '@ui-kit/components/Charts/constants/chartCardAccents';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { CardSkeletonHeading } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { ChartPeriodSelect } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect';
import type { ChartPeriodSelectProps } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/types';
import { useStretchWidth } from '@ui-kit/components/Charts/shared/useStretchWidth';
import {
  createContext,
  forwardRef,
  type ReactNode,
  useContext,
  useId,
} from 'react';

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
  title?: string;
  loadState?: ChartCardLoadState;
  period?: string;
  headerSelect?: ChartPeriodSelectProps;
  accent?: ChartCardAccent;
  ring?: boolean;
  stretch?: boolean;
}

const cardPadding = 32;
const BodyWidthContext = createContext(compositionWidths.s - cardPadding);

/** Ширина области под шапкой: у растянутой карточки по замеру, иначе по размеру. */
export const useCompositionBodyWidth = () => useContext(BodyWidthContext);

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
      loadState,
      period,
      headerSelect,
      accent,
      ring = false,
      stretch = false,
    },
    ref,
  ) => {
    const titleId = useId();
    const [rootRef, width] = useStretchWidth<HTMLElement>(
      compositionWidths[size],
      stretch,
      ref,
    );
    return (
      <Card
        ref={rootRef}
        aria-labelledby={title ? titleId : undefined}
        className={className}
        $width={compositionWidths[size]}
        $stretch={stretch}
        $accent={accent}
        $ring={ring}
        $hasPeriodSelect={headerSelect !== undefined}
      >
        <Header $ring={ring}>
          {title && (
            <CardTitle id={titleId} title={title}>
              {title}
            </CardTitle>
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
          <BodyWidthContext.Provider value={width - cardPadding}>
            {children}
          </BodyWidthContext.Provider>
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
