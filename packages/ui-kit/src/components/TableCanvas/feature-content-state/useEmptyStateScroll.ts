import { queryGlideElements } from '@ui-kit/components/TableGlide/utils/queryGlideElements';
import { createSafeResizeObserver } from '@ui-kit/utils/createSafeResizeObserver';
import { useLayoutEffect, useRef, useState } from 'react';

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

function scrollColumns(event: WheelEvent, scroller: HTMLElement) {
  if (event.ctrlKey || event.defaultPrevented) return;
  const delta = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
  if (!delta || Math.abs(delta) < Math.abs(event.deltaY)) return;
  const maxScroll = scroller.scrollWidth - scroller.clientWidth;
  if (maxScroll <= 0) return;

  // У custom может быть собственная прокручиваемая область.
  for (const element of event.composedPath()) {
    if (
      element instanceof HTMLElement &&
      element.scrollWidth > element.clientWidth
    ) {
      const { overflowX } = getComputedStyle(element);
      if (overflowX === 'auto' || overflowX === 'scroll') return;
    }
    if (element === event.currentTarget) break;
  }

  let distance = delta;
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
    distance *= scroller.clientWidth;
  }
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) distance *= 16;
  const next = Math.max(0, Math.min(maxScroll, scroller.scrollLeft + distance));
  if (next === scroller.scrollLeft) return;
  scroller.scrollLeft = next;
  event.preventDefault();
}

export function useEmptyStateScroll(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [inset, setInset] = useState(0);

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

    const onWheel = (event: WheelEvent) => {
      if (scroller) scrollColumns(event, scroller);
    };
    overlay.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      scroller = null;
      mutations.disconnect();
      resize?.disconnect();
      overlay.removeEventListener('wheel', onWheel);
    };
  }, [enabled]);

  return { ref, inset: enabled ? inset : 0 };
}
