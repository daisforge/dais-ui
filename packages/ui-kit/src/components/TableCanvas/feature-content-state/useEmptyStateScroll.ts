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
  delta: number,
) {
  const event = wheel.nativeEvent;
  if (event.defaultPrevented) return;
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
  const wheelRoot = useRef<EventTarget | null>(null);
  const reactWheel = useRef<ReactWheelEvent | null>(null);
  const [inset, setInset] = useState(0);

  const onWheelCapture = (event: ReactWheelEvent) => {
    // В nativeEvent это узел, на котором React делегирует события.
    wheelRoot.current = event.nativeEvent.currentTarget;
  };

  const onWheel = (event: ReactWheelEvent) => {
    // Из портала custom событие всплывает по дереву React, но не через оверлей.
    if (event.nativeEvent.composedPath().includes(event.currentTarget)) {
      reactWheel.current = event;
    }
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

    // React слушает wheel пассивно. Отменить прокрутку страницы можно
    // в следующем слушателе на том же узле, даже если React-предок
    // остановил всплытие до document.
    let cancelPending: (() => void) | undefined;
    const listenForWheel = (event: WheelEvent) => {
      cancelPending?.();
      const root = wheelRoot.current;
      if (!root || !scroller || event.ctrlKey) return;
      const delta =
        event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
      if (!delta || Math.abs(delta) < Math.abs(event.deltaY)) return;
      reactWheel.current = null;
      const afterReact = (bubbled: Event) => {
        const wheel = reactWheel.current;
        cancelPending?.();
        if (bubbled === event && scroller && wheel?.nativeEvent === event) {
          scrollColumns(wheel, scroller, overlay, delta);
        }
      };
      root.addEventListener('wheel', afterReact, {
        passive: false,
        once: true,
      });
      // Нативный обработчик между оверлеем и корнем может остановить событие
      // раньше React. Тогда удаляем слушатель, не дожидаясь чужого wheel.
      const timer = setTimeout(() => cancelPending?.(), 0);
      cancelPending = () => {
        clearTimeout(timer);
        root.removeEventListener('wheel', afterReact);
        reactWheel.current = null;
        cancelPending = undefined;
      };
    };
    overlay.addEventListener('wheel', listenForWheel, { passive: false });
    return () => {
      scroller = null;
      cancelPending?.();
      wheelRoot.current = null;
      reactWheel.current = null;
      mutations.disconnect();
      resize?.disconnect();
      overlay.removeEventListener('wheel', listenForWheel);
    };
  }, [enabled]);

  return {
    ref,
    inset: enabled ? inset : 0,
    onWheelCapture: enabled ? onWheelCapture : undefined,
    onWheel: enabled ? onWheel : undefined,
  };
}
