import mergeRefs from '@ui-kit/utils/mergeRefs';
import {
  type ForwardedRef,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';

// На сервере useLayoutEffect даёт предупреждение, а замер там всё равно невозможен.
const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

interface CardSize {
  width: number;
  height: number;
}

/**
 * Размер растянутой карточки и ref корня, объединённый с внешним. Без
 * растягивания возвращает размер по умолчанию, чтобы прежняя вёрстка
 * не зависела от замера. Высота растянутой карточки не меньше высоты размера:
 * это держит её стиль, а замер отдаёт карточке добавку для графика.
 */
export function useStretchSize<T extends HTMLElement>(
  fixed: CardSize,
  stretch: boolean,
  forwardedRef: ForwardedRef<T>,
) {
  const [node, setNode] = useState<T | null>(null);
  const [measuredWidth, setMeasuredWidth] = useState<number>();
  const [measuredHeight, setMeasuredHeight] = useState<number>();
  const ref = useMemo(
    () => mergeRefs<T>(forwardedRef, (element: T | null) => setNode(element)),
    [forwardedRef],
  );

  useIsomorphicLayoutEffect(() => {
    if (!stretch || !node) return undefined;
    // offsetWidth и offsetHeight не зависят от transform, поэтому карточка
    // внутри масштабированного контейнера получает свой размер в пикселях вёрстки.
    const update = () => {
      setMeasuredWidth(node.offsetWidth || undefined);
      setMeasuredHeight(node.offsetHeight || undefined);
    };
    update();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, stretch]);

  const width = stretch && measuredWidth ? measuredWidth : fixed.width;
  const height = stretch && measuredHeight ? measuredHeight : fixed.height;
  return [ref, width, height] as const;
}
