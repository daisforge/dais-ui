import { Tooltip } from '@ui-kit/components/Tooltip';
import { usePopoverCleanup } from '@ui-kit/components/Typography/hooks/usePopoverCleanup';
import { isTextOverflowed } from '@ui-kit/components/Typography/utils/isTextOverflowed';
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

/** Задержка как у TypographyWithAutoTooltip: подсказка не мелькает при проходе курсором. */
const showDelay = 500;

interface ChartTextTooltipOptions {
  /** Сколько строк показывает элемент до многоточия. @default 1 */
  lines?: number;
  /** Показывать подсказку и без обрезки, например с составом «Прочего». */
  always?: boolean;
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
  { lines = 1, always = false }: ChartTextTooltipOptions = {},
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
    if (!always && !isTextOverflowed(element, lines)) return;
    timer.current = setTimeout(() => setOpened(true), showDelay);
  }, [always, lines, text]);

  const onMouseLeave = useCallback(() => {
    clearTimeout(timer.current);
    setOpened(false);
    schedule();
  }, [schedule]);

  const tooltip =
    opened && text ? (
      <Tooltip opened text={text} target={ref} frame={getContainerId()} />
    ) : null;

  return { ref, onMouseEnter, onMouseLeave, tooltip };
}
