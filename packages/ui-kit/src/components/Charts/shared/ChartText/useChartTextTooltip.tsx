import { Tooltip, type TooltipProps } from '@ui-kit/components/Tooltip';
import { usePopoverCleanup } from '@ui-kit/components/Typography/hooks/usePopoverCleanup';
import { isTextOverflowed } from '@ui-kit/components/Typography/utils/isTextOverflowed';
import {
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

const tooltipOffset: [number, number] = [3, 8];

export interface ChartTextTooltipOptions {
  /** Сколько строк показывает элемент до многоточия. @default 1 */
  lines?: number;
  /** Элемент переносит строки даже когда видна только одна строка. */
  lineClamped?: boolean;
  /** Проверять также обрезку отдельных групп слов в заголовке. */
  checkChildOverflow?: boolean;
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
    checkChildOverflow = false,
    always = false,
    mouseEnterDelay = 500,
    mouseLeaveDelay = 0,
    maxWidth,
  }: ChartTextTooltipOptions = {},
) {
  const ref = useRef<T>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const [opened, setOpened] = useState(false);
  const [tooltipElement, setTooltipElement] = useState<HTMLDivElement | null>(
    null,
  );
  const [placement, setPlacement] = useState<'top' | 'bottom'>('top');
  const { schedule, getContainerId, createContainer } = usePopoverCleanup();

  useEffect(() => createContainer(), [createContainer]);
  useEffect(
    () => () => {
      clearTimeout(timer.current);
      schedule();
    },
    [schedule],
  );

  useIsomorphicLayoutEffect(() => {
    const target = ref.current;
    const view = tooltipElement?.ownerDocument.defaultView;
    if (!tooltipElement || !target || !view) return undefined;

    // Массив placement в Tooltip включает автоматический выбор стороны.
    // Нам нужно сохранять верх, пока там помещается пузырь целиком.
    const viewport = view.visualViewport;
    const updatePlacement = () => {
      const viewportTop = viewport?.offsetTop ?? 0;
      const viewportBottom =
        viewportTop + (viewport?.height ?? view.innerHeight);
      const targetBounds = target.getBoundingClientRect();
      const tooltipHeight =
        tooltipElement.getBoundingClientRect().height + tooltipOffset[1];
      const availableAbove = targetBounds.top - viewportTop;
      const availableBelow = viewportBottom - targetBounds.bottom;
      setPlacement(
        availableAbove >= tooltipHeight || availableAbove >= availableBelow
          ? 'top'
          : 'bottom',
      );
    };

    updatePlacement();
    const observer =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(updatePlacement);
    observer?.observe(tooltipElement);
    observer?.observe(target);
    view.addEventListener('scroll', updatePlacement, true);
    view.addEventListener('resize', updatePlacement);
    viewport?.addEventListener('scroll', updatePlacement);
    viewport?.addEventListener('resize', updatePlacement);
    return () => {
      observer?.disconnect();
      view.removeEventListener('scroll', updatePlacement, true);
      view.removeEventListener('resize', updatePlacement);
      viewport?.removeEventListener('scroll', updatePlacement);
      viewport?.removeEventListener('resize', updatePlacement);
    };
  }, [tooltipElement]);

  const onMouseEnter = useCallback(() => {
    const element = ref.current;
    clearTimeout(timer.current);
    if (!element || !text) return;
    if (
      !always &&
      !isTextOverflowed(element, lines, lineClamped) &&
      !(
        checkChildOverflow &&
        Array.from(element.children).some(
          (child) => child.scrollWidth > child.clientWidth,
        )
      )
    )
      return;
    timer.current = setTimeout(() => setOpened(true), mouseEnterDelay);
  }, [always, checkChildOverflow, lineClamped, lines, mouseEnterDelay, text]);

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
        ref={setTooltipElement}
        placement={tooltipElement ? placement : 'top'}
        offset={tooltipOffset}
        target={ref}
        frame={getContainerId()}
        maxWidth={maxWidth}
      />
    ) : null;

  return { ref, onMouseEnter, onMouseLeave, tooltip };
}
