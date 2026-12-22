import { withNonBreakingSpaces } from '@ui-kit/components/Charts/utils/numberFormat';
import { mCls } from '@ui-kit/utils';
import type { ElementType, HTMLAttributes, MouseEvent, ReactNode } from 'react';

import styles from './TruncatedText.module.css';
import {
  type ChartTextTooltipOptions,
  useChartTextTooltip,
} from './useChartTextTooltip';

export interface TruncatedTextProps extends HTMLAttributes<HTMLElement> {
  /** Текст из данных или собранный карточкой. Короткие слова держатся за соседние. */
  text: string;
  /** Содержимое подсказки. По умолчанию тот же текст целиком. */
  tooltip?: ReactNode;
  /** Сколько строк помещается до многоточия. @default 1 */
  lines?: number;
  /** Параметры показа подсказки. */
  tooltipProps?: Pick<
    ChartTextTooltipOptions,
    'mouseEnterDelay' | 'mouseLeaveDelay' | 'maxWidth'
  >;
  /** Показывать подсказку и без обрезки. */
  alwaysTooltip?: boolean;
  /** Элемент или компонент со стилями обрезки, получает className и ref. @default 'span' */
  as?: ElementType;
}

/** Текст с многоточием и подсказкой ДС, которая появляется только у обрезанного текста. */
export function TruncatedText({
  text,
  tooltip = text,
  lines = 1,
  tooltipProps,
  alwaysTooltip = false,
  as: Text = 'span',
  className,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: TruncatedTextProps) {
  const popup = useChartTextTooltip<HTMLElement>(tooltip, {
    ...tooltipProps,
    lines,
    always: alwaysTooltip,
  });

  return (
    <Text
      {...rest}
      className={mCls(styles.text, className)}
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
