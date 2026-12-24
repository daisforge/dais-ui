import type { ChartCardAccent } from '@ui-kit/components/Charts/constants/chartCardAccents';
import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { CardSkeletonHeading } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { ChartPeriodSelect } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect';
import type { ChartPeriodSelectProps } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/types';
import {
  ChartCardTitle,
  ChartPeriodBadge,
} from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import { useStretchSize } from '@ui-kit/components/Charts/shared/useStretchSize';
import {
  createContext,
  forwardRef,
  type ReactNode,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useState,
} from 'react';

import {
  Body,
  Card,
  CardTitle,
  chartBodyHeight,
  compositionHeight,
  compositionWidths,
  Header,
} from './styled';

// На сервере useLayoutEffect даёт предупреждение, а замер там всё равно невозможен.
const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

interface CompositionCardFrameProps extends Pick<
  ChartCardBaseProps,
  'titleLines' | 'titleTooltipProps'
> {
  children: ReactNode;
  className: string;
  size: keyof typeof compositionWidths;
  title?: string;
  /** Полный заголовок для подсказки, когда в S показан shortTitle. */
  fullTitle?: string;
  loadState?: ChartCardLoadState;
  period?: string;
  headerSelect?: ChartPeriodSelectProps;
  accent?: ChartCardAccent;
  ring?: boolean;
  stretch?: boolean;
}

const cardPadding = 32;
const BodyWidthContext = createContext(compositionWidths.s - cardPadding);
const BodyHeightContext = createContext(chartBodyHeight);

/** Ширина области под шапкой: у растянутой карточки по замеру, иначе по размеру. */
export const useCompositionBodyWidth = () => useContext(BodyWidthContext);

/**
 * Высота графика под шапкой. Двухстрочный заголовок отнимает место у графика,
 * поэтому высота берётся по замеру, но не больше обычной. Растянутая по высоте
 * карточка отдаёт графику всю добавку высоты, текст и отступы не растут.
 */
export const useCompositionBodyHeight = () => useContext(BodyHeightContext);

function useBodyHeight(maxHeight: number) {
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const [measured, setMeasured] = useState<number>();
  useIsomorphicLayoutEffect(() => {
    if (!node || typeof ResizeObserver === 'undefined') return undefined;
    const update = () => setMeasured(node.clientHeight || undefined);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);
  return [setNode, Math.min(maxHeight, measured ?? maxHeight)] as const;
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
      fullTitle = title,
      titleLines,
      titleTooltipProps,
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
    const [rootRef, width, height] = useStretchSize<HTMLElement>(
      { width: compositionWidths[size], height: compositionHeight },
      stretch,
      ref,
    );
    const [bodyRef, bodyHeight] = useBodyHeight(
      chartBodyHeight + Math.max(0, height - compositionHeight),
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
            <ChartCardTitle
              as={CardTitle}
              id={titleId}
              text={title}
              fullText={fullTitle}
              titleLines={titleLines}
              titleTooltipProps={titleTooltipProps}
            />
          )}
          {!title && loadState === 'loading' && <CardSkeletonHeading />}
          {headerSelect ? (
            <ChartPeriodSelect {...headerSelect} />
          ) : (
            period && <ChartPeriodBadge period={period} />
          )}
        </Header>
        <Body
          ref={bodyRef}
          $pending={loadState === 'loading' || loadState === 'error'}
        >
          <BodyWidthContext.Provider value={width - cardPadding}>
            <BodyHeightContext.Provider value={bodyHeight}>
              {children}
            </BodyHeightContext.Provider>
          </BodyWidthContext.Provider>
        </Body>
      </Card>
    );
  },
);

/**
 * Выбор части с клавиатуры и щелчком. Наведение подсвечивает часть только на
 * самом графике (плитка мозаики): у пунктов легенды и строк полос оно
 * ничего не меняет, иначе график скачет, пока курсор идёт по списку.
 */
export function partInteractions(
  selection: {
    hover: (key: string) => void;
    leave: () => void;
    focus: (key: string | null) => void;
    toggle: (key: string) => void;
  },
  key: string,
  { hover = false }: { hover?: boolean } = {},
) {
  return {
    ...(hover && {
      onMouseEnter: () => selection.hover(key),
      onMouseLeave: selection.leave,
    }),
    onFocus: (event: React.FocusEvent<HTMLButtonElement>) => {
      if (event.currentTarget.matches(':focus-visible')) selection.focus(key);
    },
    onBlur: () => selection.focus(null),
    onClick: () => selection.toggle(key),
  };
}
