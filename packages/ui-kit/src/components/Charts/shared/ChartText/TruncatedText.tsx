import { withNonBreakingSpaces } from '@ui-kit/components/Charts/utils/numberFormat';
import type { ElementType, HTMLAttributes, MouseEvent, ReactNode } from 'react';
import styled, { css } from 'styled-components';

import {
  type ChartTextTooltipOptions,
  useChartTextTooltip,
} from './useChartTextTooltip';

// Подсказка с ref-целью кладёт в элемент слой на всю его площадь.
const Text = styled.span<{ $lineClamp?: number }>`
  position: relative;
  ${({ $lineClamp }) =>
    $lineClamp !== undefined &&
    css`
      -webkit-line-clamp: ${$lineClamp};
    `}
`;

/** Служебные пропсы styled-компонента из as, например $active. */
type StyledProps = Record<`$${string}`, unknown>;

export interface TruncatedTextProps
  extends HTMLAttributes<HTMLElement>, StyledProps {
  /** Текст из данных или собранный карточкой. Короткие слова держатся за соседние. */
  text: string;
  /** Содержимое подсказки. По умолчанию тот же текст целиком. */
  tooltip?: ReactNode;
  /** Сколько строк помещается до многоточия. @default 1 */
  lines?: number;
  /** Число строк для элемента со стилем line-clamp. */
  lineClamp?: number;
  /** Параметры показа подсказки. */
  tooltipProps?: Pick<
    ChartTextTooltipOptions,
    'mouseEnterDelay' | 'mouseLeaveDelay' | 'maxWidth'
  >;
  /** Показывать подсказку и без обрезки. */
  alwaysTooltip?: boolean;
  /** Элемент или styled-компонент со стилями обрезки. @default 'span' */
  as?: ElementType;
}

/** Текст с многоточием и подсказкой ДС, которая появляется только у обрезанного текста. */
export function TruncatedText({
  text,
  tooltip = text,
  lines = 1,
  lineClamp,
  tooltipProps,
  alwaysTooltip = false,
  as,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: TruncatedTextProps) {
  const popup = useChartTextTooltip<HTMLElement>(tooltip, {
    ...tooltipProps,
    lines: lineClamp ?? lines,
    lineClamped: lineClamp !== undefined,
    always: alwaysTooltip,
  });
  return (
    <Text
      {...rest}
      as={as}
      $lineClamp={lineClamp}
      ref={popup.ref}
      onMouseEnter={(event: MouseEvent<HTMLElement>) => {
        onMouseEnter?.(event);
        popup.onMouseEnter();
      }}
      onMouseLeave={(event: MouseEvent<HTMLElement>) => {
        onMouseLeave?.(event);
        popup.onMouseLeave();
      }}
    >
      {withNonBreakingSpaces(text)}
      {popup.tooltip}
    </Text>
  );
}
