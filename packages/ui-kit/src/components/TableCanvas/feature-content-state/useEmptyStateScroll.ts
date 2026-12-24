import { queryGlideElements } from '@ui-kit/components/TableGlide/utils/queryGlideElements';
import { createSafeResizeObserver } from '@ui-kit/utils/createSafeResizeObserver';
import {
  useLayoutEffect,
  useRef,
  useState,
  type WheelEvent as ReactWheelEvent,
} from 'react';

function getScrollbarInset(container: HTMLElement, scroller: HTMLElement) {
  const height = scroller.offsetHeight - scroller.clientHeight;
  if (!height || scroller.scrollWidth <= scroller.clientWidth) return 0;

  const rect = scroller.getBoundingClientRect();
  if (!rect.height) return 0;
  // Координаты экрана могут быть масштабированы, а clientHeight задан в CSS-пикселях.
  const scale = rect.height / scroller.offsetHeight;
  const bottom = (container.getBoundingClientRect().bottom - rect.top) / scale;
  const inset = Math.ceil(bottom - scroller.clientTop - scroller.clientHeight);
  return Math.max(0, Math.min(height, inset));
}

function scrollColumns(
  wheel: ReactWheelEvent,
  scroller: HTMLElement,
  overlay: HTMLElement,
) {
  const event = wheel.nativeEvent;
  if (event.ctrlKey || event.defaultPrevented) return;
  const delta = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
  if (!delta || Math.abs(delta) < Math.abs(event.deltaY)) return;
  const maxScroll = scroller.scrollWidth - scroller.clientWidth;
  if (maxScroll <= 0) return;
  if (wheel.defaultPrevented) {
    event.preventDefault();
    return;
  }

  // У custom может быть собственная прокручиваемая область.
  for (const element of event.composedPath()) {
    if (
      element instanceof HTMLElement &&
      element.scrollWidth > element.clientWidth
    ) {
      const { overflowX } = getComputedStyle(element);
      if (overflowX === 'auto' || overflowX === 'scroll') return;
    }
    if (element === overlay) break;
  }

  let distance = delta;
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
    distance *= scroller.clientWidth;
  }
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) distance *= 16;
  const left = scroller.scrollLeft;
  const next = left + distance;
  scroller.scrollLeft =
    getComputedStyle(scroller).direction === 'rtl'
      ? Math.max(-maxScroll, Math.min(0, next))
      : Math.max(0, Math.min(maxScroll, next));
  if (scroller.scrollLeft !== left) event.preventDefault();
}

export function useEmptyStateScroll(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const reactWheel = useRef<ReactWheelEvent | null>(null);
  const [inset, setInset] = useState(0);

  const onWheel = (event: ReactWheelEvent) => {
    reactWheel.current = event;
  };

  useLayoutEffect(() => {
    const overlay = ref.current;
    const container = overlay?.parentElement;
    if (!enabled || !overlay || !container) return undefined;

    let scroller: HTMLElement | null = null;
    const measure = () => {
      if (scroller) setInset(getScrollbarInset(container, scroller));
    };
    const resize =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : createSafeResizeObserver(measure);
    // Glide монтирует скроллер после измерения контейнера и пересоздаёт при раскрытии.
    const connect = () => {
      if (scroller && container.contains(scroller)) return;
      if (scroller) resize?.unobserve(scroller);
      scroller = queryGlideElements(container).scroller;
      if (!scroller) {
        setInset(0);
        return;
      }
      resize?.observe(scroller);
      measure();
    };
    const mutations = new MutationObserver(connect);
    mutations.observe(container, { childList: true, subtree: true });
    connect();

    // Вложенный onWheel в React срабатывает после нативного слушателя оверлея.
    // React слушает wheel пассивно, поэтому применяем preventDefault из custom
    // или прокручиваем колонки в конце всплытия того же события.
    const doc = overlay.ownerDocument;
    const afterReact = (event: WheelEvent) => {
      const wheel = reactWheel.current;
      reactWheel.current = null;
      if (scroller && wheel?.nativeEvent === event) {
        scrollColumns(wheel, scroller, overlay);
      }
    };
    const listenForWheel = () => {
      doc.addEventListener('wheel', afterReact, { once: true, passive: false });
    };
    overlay.addEventListener('wheel', listenForWheel, { passive: false });
    return () => {
      scroller = null;
      reactWheel.current = null;
      mutations.disconnect();
      resize?.disconnect();
      overlay.removeEventListener('wheel', listenForWheel);
      doc.removeEventListener('wheel', afterReact);
    };
  }, [enabled]);

  return {
    ref,
    inset: enabled ? inset : 0,
    onWheel: enabled ? onWheel : undefined,
  };
}
