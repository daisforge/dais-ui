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

/**
 * Ширина растянутой карточки и ref корня, объединённый с внешним. Без
 * растягивания возвращает фиксированную ширину размера, чтобы прежняя вёрстка
 * не зависела от замера.
 */
export function useStretchWidth<T extends HTMLElement>(
  fixedWidth: number,
  stretch: boolean,
  forwardedRef: ForwardedRef<T>,
) {
  const [node, setNode] = useState<T | null>(null);
  const [measured, setMeasured] = useState<number>();
  const ref = useMemo(
    () => mergeRefs<T>(forwardedRef, (element: T | null) => setNode(element)),
    [forwardedRef],
  );

  useIsomorphicLayoutEffect(() => {
    if (!stretch || !node) return undefined;
    // offsetWidth не зависит от transform, поэтому карточка внутри
    // масштабированного контейнера получает свою ширину в пикселях вёрстки.
    const update = () => setMeasured(node.offsetWidth || undefined);
    update();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, stretch]);

  return [ref, stretch && measured ? measured : fixedWidth] as const;
}
