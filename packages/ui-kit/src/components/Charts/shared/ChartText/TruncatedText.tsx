import { withNonBreakingSpaces } from '@ui-kit/components/Charts/utils/numberFormat';
import {
  type ElementType,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';
import styled, { css } from 'styled-components';

import {
  type ChartTextTooltipOptions,
  useChartTextTooltip,
} from './useChartTextTooltip';

const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

const Word = styled.span`
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  vertical-align: middle;
  white-space: nowrap;
`;

// Неразрывные пробелы остаются внутри группы, а обычные пробелы допускают перенос.
const wordGroups = /[^ \t\n\r\f]+|[ \t\n\r\f]+/gu;

// Подсказка с ref-целью кладёт в элемент слой на всю его площадь.
const Text = styled.span<{ $lineClamp?: number }>`
  position: relative;
  ${({ $lineClamp }) =>
    $lineClamp !== undefined &&
    css`
      -webkit-line-clamp: ${$lineClamp};
    `}
`;

export interface TruncatedTextProps extends HTMLAttributes<HTMLElement> {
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
  const [layout, setLayout] = useState<'text' | 'words' | 'words-clamped'>(
    'text',
  );
  const wrapWords = lineClamp !== undefined && layout !== 'text';
  const formatted = withNonBreakingSpaces(text);
  const popup = useChartTextTooltip<HTMLElement>(tooltip, {
    ...tooltipProps,
    lines: lineClamp ?? lines,
    lineClamped: lineClamp !== undefined,
    checkChildOverflow: wrapWords,
    always: alwaysTooltip,
  });

  const { ref } = popup;
  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (lineClamp === undefined || !element) return undefined;

    const update = () => {
      const words = Array.from(
        element.querySelectorAll<HTMLElement>(String(Word)),
      );
      const wordOverflow = wrapWords
        ? words.some((word) => word.scrollWidth > word.clientWidth)
        : element.scrollWidth > element.clientWidth;

      if (!wordOverflow) {
        setLayout('text');
        return;
      }

      // WebKit может добавить многоточие на последней строке с inline-block.
      // Считаем занятые строки, поскольку высота бокса меняется при включении clamp.
      const rows = new Set(words.map((word) => word.offsetTop)).size;
      setLayout(rows > lineClamp ? 'words-clamped' : 'words');
    };
    update();
    const observer =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(update);
    observer?.observe(element);
    for (const word of Array.from(element.children)) observer?.observe(word);

    // Загрузка шрифта может изменить ширину текста при прежнем размере заголовка.
    const fonts = element.ownerDocument.fonts;
    fonts?.addEventListener?.('loadingdone', update);

    return () => {
      observer?.disconnect();
      fonts?.removeEventListener?.('loadingdone', update);
    };
  }, [as, formatted, lineClamp, ref, wrapWords]);

  return (
    <Text
      {...rest}
      as={as}
      $lineClamp={layout === 'words' ? undefined : lineClamp}
      ref={ref}
      onMouseEnter={(event: MouseEvent<HTMLElement>) => {
        onMouseEnter?.(event);
        popup.onMouseEnter();
      }}
      onMouseLeave={(event: MouseEvent<HTMLElement>) => {
        onMouseLeave?.(event);
        popup.onMouseLeave();
      }}
    >
      {wrapWords
        ? Array.from(formatted.matchAll(wordGroups), ({ 0: part, index }) =>
            part.trim() ? <Word key={index}>{part}</Word> : part,
          )
        : formatted}
      {popup.tooltip}
    </Text>
  );
}
