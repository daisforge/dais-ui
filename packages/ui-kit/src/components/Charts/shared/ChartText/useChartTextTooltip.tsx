import { Tooltip, type TooltipProps } from '@ui-kit/components/Tooltip';
import { usePopoverCleanup } from '@ui-kit/components/Typography/hooks/usePopoverCleanup';
import { isTextOverflowed } from '@ui-kit/components/Typography/utils/isTextOverflowed';
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

export interface ChartTextTooltipOptions {
  /** Сколько строк показывает элемент до многоточия. @default 1 */
  lines?: number;
  /** Элемент переносит строки даже когда видна только одна строка. */
  lineClamped?: boolean;
  /** Показывать подсказку и без обрезки, например с составом «Прочего». */
  always?: boolean;
  mouseEnterDelay?: number;
  mouseLeaveDelay?: number;
  maxWidth?: TooltipProps['maxWidth'];
}

/**
 * Подсказка ДС у текста карточки вместо системного атрибута title. По умолчанию
 * появляется, только если текст элемента под ref правда обрезан. Подсказка
 * привязана к самому элементу через ref, поэтому вёрстка вокруг текста не меняется.
 *
 * tooltip нужно рендерить внутри элемента с обработчиками наведения: подсказка
 * кладёт в цель слой на всю её площадь, и для React он должен быть потомком
 * этого элемента, иначе курсор над слоем засчитывается как уход и подсказка мигает.
 */
export function useChartTextTooltip<T extends HTMLElement>(
  text: ReactNode,
  {
    lines = 1,
    lineClamped = false,
    always = false,
    mouseEnterDelay = 500,
    mouseLeaveDelay = 0,
    maxWidth,
  }: ChartTextTooltipOptions = {},
) {
  const ref = useRef<T>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const [opened, setOpened] = useState(false);
  const { schedule, getContainerId, createContainer } = usePopoverCleanup();

  useEffect(() => createContainer(), [createContainer]);
  useEffect(
    () => () => {
      clearTimeout(timer.current);
      schedule();
    },
    [schedule],
  );

  const onMouseEnter = useCallback(() => {
    const element = ref.current;
    clearTimeout(timer.current);
    if (!element || !text) return;
    if (!always && !isTextOverflowed(element, lines, lineClamped)) return;
    timer.current = setTimeout(() => setOpened(true), mouseEnterDelay);
  }, [always, lineClamped, lines, mouseEnterDelay, text]);

  const onMouseLeave = useCallback(() => {
    clearTimeout(timer.current);
    const close = () => {
      setOpened(false);
      schedule();
    };
    if (mouseLeaveDelay > 0) timer.current = setTimeout(close, mouseLeaveDelay);
    else close();
  }, [mouseLeaveDelay, schedule]);

  const tooltip =
    opened && text ? (
      <Tooltip
        opened
        text={text}
        target={ref}
        frame={getContainerId()}
        maxWidth={maxWidth}
      />
    ) : null;

  return { ref, onMouseEnter, onMouseLeave, tooltip };
}
