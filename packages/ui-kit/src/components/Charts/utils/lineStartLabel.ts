/** Точка линии в пикселях. y = null — пропуск, линия в этом месте рвётся. */
export interface LinePoint {
  x: number;
  y: number | null;
}

interface LineStartLabelOptions {
  /** Все линии графика. Подпись не должна их задевать. */
  lines: readonly (readonly LinePoint[])[];
  /** Индекс подписываемой линии в lines. */
  anchor: number;
  /** Левый край подписи. */
  left: number;
  /** Ширина подписи. */
  width: number;
  /** Выше этой отметки верх текста не поднимается. */
  top: number;
  /** Ниже этой отметки опорная линия текста не опускается. */
  bottom: number;
  /** Высота строчных и прописных букв над опорной линией. @default 9 */
  capHeight?: number;
  /** Зазор между текстом и линией. @default 5 */
  gap?: number;
}

/** Значение линии в точке x по прямой между соседними точками, вне линии — null. */
function yAt(line: readonly LinePoint[], x: number) {
  const index = line.findIndex(
    (point, at) => at > 0 && point.x >= x && (line[at - 1]?.x ?? x) <= x,
  );
  const from = line[index - 1];
  const to = line[index];
  if (!from || !to || from.y === null || to.y === null) return null;
  if (to.x === from.x) return Math.min(from.y, to.y);
  return from.y + ((to.y - from.y) * (x - from.x)) / (to.x - from.x);
}

/** Высоты линии под подписью: точки внутри и края отрезков на границах подписи. */
function heightsUnder(line: readonly LinePoint[], left: number, right: number) {
  const heights = line.flatMap(({ x, y }) =>
    y !== null && x >= left && x <= right ? [y] : [],
  );
  [left, right].forEach((edge) => {
    const y = yAt(line, edge);
    if (y !== null) heights.push(y);
  });
  return heights;
}

const mean = (values: readonly number[]) =>
  values.reduce((sum, value) => sum + value, 0) / values.length;

/**
 * Опорная линия подписи у начала линии, например «План» у левого края. Подпись
 * стоит с той стороны линии, где нет других линий, чтобы её не приняли за
 * подпись соседней. Отступ считается по всей ширине текста, а не от первой
 * точки: линия, которая сразу растёт или падает, иначе проходит через буквы.
 * Если с нужной стороны не хватает места до края графика, подпись уходит на
 * другую сторону.
 */
export function lineStartLabelBaseline({
  lines,
  anchor,
  left,
  width,
  top,
  bottom,
  capHeight = 9,
  gap = 5,
}: LineStartLabelOptions) {
  const right = left + width;
  const own = lines[anchor] ?? [];
  const start = own.find((point) => point.y !== null)?.y ?? (top + bottom) / 2;
  const all = lines.flatMap((line) => heightsUnder(line, left, right));
  const highest = all.length ? Math.min(...all) : start;
  const lowest = all.length ? Math.max(...all) : start;

  // Сторона без соседей: остальные линии под подписью в среднем ниже — подпись над линией.
  const ownHeights = heightsUnder(own, left, right);
  const others = lines.flatMap((line, index) =>
    index === anchor ? [] : heightsUnder(line, left, right),
  );
  const preferAbove =
    !others.length || !ownHeights.length || mean(others) >= mean(ownHeights);

  // Полпикселя на толщину линии.
  const above = highest - gap - 1;
  const below = lowest + gap + 1 + capHeight;
  const fitsAbove = above - capHeight >= top;
  const fitsBelow = below <= bottom;
  if (preferAbove ? fitsAbove : !fitsBelow && fitsAbove) return above;
  if (fitsBelow) return below;
  return preferAbove
    ? Math.max(above, top + capHeight)
    : Math.min(below, bottom);
}
