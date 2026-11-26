import type { Rectangle } from '@daisforge/glide-data-grid';

import { viewportToContainerPosition } from '../utils';

export type RowInstrumentsPlacement = {
  x: number;
  y: number;
  height: number;
  maxWidth: number;
};

export function getRowInstrumentsPlacement(
  scroller: HTMLDivElement,
  row: Rectangle,
  header: Rectangle | undefined,
  firstSummary: Rectangle | undefined,
  lastColumn: Rectangle | undefined,
  isRowAt?: (x: number, y: number) => boolean,
): RowInstrumentsPlacement | undefined {
  const viewport = scroller.getBoundingClientRect();
  const scale = viewport.width / scroller.offsetWidth || 1;
  const left = viewport.left + scroller.clientLeft * scale;
  const top = viewport.top + scroller.clientTop * scale;
  const right = Math.min(
    left + scroller.clientWidth * scale,
    lastColumn ? lastColumn.x + lastColumn.width : Infinity,
  );
  let visibleTop = Math.max(
    top,
    row.y,
    header ? header.y + header.height : top,
  );
  const visibleBottom = Math.min(
    top + scroller.clientHeight * scale,
    row.y + row.height - scale,
    firstSummary?.y ?? Infinity,
  );

  if (right <= left || visibleBottom <= visibleTop) return undefined;

  if (isRowAt) {
    // getBounds возвращает весь прямоугольник строки, в том числе часть
    // под закреплёнными строками. Находим начало видимого участка через hit test.
    const insetX = Math.min(scale / 4, (right - left) / 2);
    const x = Math.max(
      left + insetX,
      Math.min(row.x + row.width / 2, right - insetX),
    );
    const insetY = Math.min(scale / 4, (visibleBottom - visibleTop) / 2);
    if (!isRowAt(x, visibleTop + insetY)) {
      let above = visibleTop;
      let inside = visibleBottom - insetY;
      if (!isRowAt(x, inside)) return undefined;
      while (inside - above > scale / 4) {
        const middle = (inside + above) / 2;
        if (isRowAt(x, middle)) inside = middle;
        else above = middle;
      }
      visibleTop = inside;
    }
  }

  const { x, y } = viewportToContainerPosition(right, visibleTop, scroller);
  return {
    x:
      (x - scroller.scrollLeft) / scale +
      scroller.scrollLeft -
      scroller.clientLeft,
    y:
      (y - scroller.scrollTop) / scale +
      scroller.scrollTop -
      scroller.clientTop,
    height: (visibleBottom - visibleTop) / scale,
    maxWidth: (right - left) / scale,
  };
}
