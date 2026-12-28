import { createSafeResizeObserver } from '@ui-kit/utils/createSafeResizeObserver';
import {
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { AutoTooltip } from '../AutoTooltip';
import type { TypographyWithAutoTooltipProps } from '../TypographyWithAutoTooltip.types';
import { isTextOverflowed } from '../utils/isTextOverflowed';
import { usePopoverCleanup } from './usePopoverCleanup';

const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

const textTooltipOffset: [number, number] = [3, 8];

interface AutoTooltipOptions {
  lines?: number;
  lineClamped?: boolean;
  checkChildOverflow?: boolean;
  always?: boolean;
  tooltipProps?: TypographyWithAutoTooltipProps<'BodyM'>['tooltipProps'];
}

/** Подсказка с привязкой к элементу без дополнительной обёртки вокруг текста. */
export function useAutoTooltip<T extends HTMLElement>(
  text: ReactNode,
  {
    lines,
    lineClamped = false,
    checkChildOverflow = false,
    always = false,
    tooltipProps,
  }: AutoTooltipOptions,
) {
  const {
    mouseEnterDelay = 500,
    mouseLeaveDelay = 0,
    placement: requestedPlacement,
    offset = textTooltipOffset,
    ...otherTooltipProps
  } = tooltipProps ?? {};
  const preferTop = requestedPlacement === undefined;
  const verticalOffset = offset?.[1] ?? 8;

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
    if (!preferTop || !tooltipElement || !target || !view) return undefined;

    // Массив placement включает автоматический выбор стороны. Сохраняем верх,
    // пока там помещается подсказка целиком.
    const viewport = view.visualViewport;
    let disposed = false;
    const updatePlacement = () => {
      // После закрытия подсказки в очереди может остаться кадр.
      if (disposed) return;
      const viewportTop = viewport?.offsetTop ?? 0;
      const viewportBottom =
        viewportTop + (viewport?.height ?? view.innerHeight);
      const targetBounds = target.getBoundingClientRect();
      const tooltipHeight =
        tooltipElement.getBoundingClientRect().height + verticalOffset;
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
        : createSafeResizeObserver(updatePlacement);
    observer?.observe(tooltipElement);
    observer?.observe(target);
    view.addEventListener('scroll', updatePlacement, true);
    view.addEventListener('resize', updatePlacement);
    viewport?.addEventListener('scroll', updatePlacement);
    viewport?.addEventListener('resize', updatePlacement);
    return () => {
      disposed = true;
      observer?.disconnect();
      view.removeEventListener('scroll', updatePlacement, true);
      view.removeEventListener('resize', updatePlacement);
      viewport?.removeEventListener('scroll', updatePlacement);
      viewport?.removeEventListener('resize', updatePlacement);
    };
  }, [preferTop, tooltipElement, verticalOffset]);

  const enabled = Boolean(text);
  const onMouseEnter = useCallback(() => {
    const element = ref.current;
    clearTimeout(timer.current);
    if (!element || !enabled) return;
    if (
      !always &&
      !isTextOverflowed(element, lines, lineClamped) &&
      !(
        checkChildOverflow &&
        Array.from(element.children).some(
          (child) => child.scrollWidth > child.clientWidth,
        )
      )
    ) {
      if (opened) {
        setOpened(false);
        schedule();
      }
      return;
    }
    timer.current = setTimeout(() => setOpened(true), mouseEnterDelay);
  }, [
    always,
    checkChildOverflow,
    enabled,
    lineClamped,
    lines,
    mouseEnterDelay,
    opened,
    schedule,
  ]);

  const onMouseLeave = useCallback(() => {
    clearTimeout(timer.current);
    const close = () => {
      setOpened(false);
      schedule();
    };
    if (mouseLeaveDelay > 0) {
      timer.current = setTimeout(close, mouseLeaveDelay);
    } else {
      close();
    }
  }, [mouseLeaveDelay, schedule]);

  // Подсказка с ref-целью кладёт в неё слой на всю площадь. Рендерим его
  // потомком цели, чтобы наведение на слой не засчитывалось как уход курсора.
  function renderTooltip() {
    if (!opened || !enabled) return null;
    const preferredPlacement = tooltipElement ? placement : 'top';

    return (
      <AutoTooltip
        onScrollClose={() => {
          clearTimeout(timer.current);
          setOpened(false);
          schedule();
        }}
        text={text ?? ''}
        target={ref}
        frame={getContainerId()}
        ref={preferTop ? setTooltipElement : undefined}
        placement={preferTop ? preferredPlacement : requestedPlacement}
        offset={offset}
        {...otherTooltipProps}
      />
    );
  }

  return { ref, onMouseEnter, onMouseLeave, tooltip: renderTooltip() };
}
