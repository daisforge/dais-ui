import type { Rectangle } from '@daisforge/glide-data-grid';

export type RowInstrumentsPlacement = {
  x: number;
  y: number;
  height: number;
  maxWidth: number;
  rightInset: number;
  /** Верх и высота полной строки внутри обрезанной подложки. */
  rowTop: number;
  rowHeight: number;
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
  const viewportRight = left + scroller.clientWidth * scale;
  const columnRight = lastColumn ? lastColumn.x + lastColumn.width : Infinity;
  const right = Math.min(viewportRight, columnRight);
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

  const maxWidth = (right - left) / scale;
  // На срезе колонки зазор откроет фрагменты текста. У настоящей границы
  // резервируем целые физические пиксели даже при дробном масштабе.
  const dpr = scroller.ownerDocument.defaultView?.devicePixelRatio || 1;
  return {
    x: maxWidth + scroller.scrollLeft,
    y: (visibleTop - top) / scale + scroller.scrollTop,
    height: (visibleBottom - visibleTop) / scale,
    rowTop: (row.y - visibleTop) / scale,
    rowHeight: row.height / scale - 1,
    maxWidth,
    rightInset: columnRight <= viewportRight + scale ? Math.ceil(dpr) / dpr : 0,
  };
}
