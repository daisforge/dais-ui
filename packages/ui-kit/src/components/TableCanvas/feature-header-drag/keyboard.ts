import type { HeaderKeyboardDrag, HeaderKeyboardInput } from './useHeaderDrag';

type EdgeLeaf = {
  key: string;
  index: number;
  path: readonly string[];
  // Число общих с соседом уровней. Их внешний край не совпадает с краем листа.
  sharedBefore: number;
  sharedAfter: number;
};
export type KeyboardHeader = {
  first: EdgeLeaf;
  last: EdgeLeaf;
  key: string;
  leafKey: string;
  index: number;
  row: number;
  title: string;
};
export type Position =
  | 'before'
  | 'after'
  | 'above'
  | 'below'
  | 'center'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'outside';

function label(name: unknown, fallback: string) {
  return typeof name === 'string' && name.trim() ? name.trim() : fallback;
}

function repeatedTitles(headers: readonly KeyboardHeader[]) {
  const seen = new Set<string>();
  const repeated = new Set<string>();
  for (const { title } of headers) {
    if (seen.has(title)) repeated.add(title);
    seen.add(title);
  }
  return repeated;
}

export function keyboardHeaders(
  input: HeaderKeyboardInput,
  columns: readonly { key: string; name?: unknown; path: readonly string[] }[],
  groups: ReadonlyMap<string, { name?: unknown }>,
) {
  const result: KeyboardHeader[] = [];
  const data = new Map(columns.map((c) => [c.key, c]));
  let parents: KeyboardHeader[] = [];
  let previousIndex = -1;
  for (const { key: leafKey, index } of input.columns) {
    const leaf = data.get(leafKey);
    if (!leaf) continue;
    const names: string[] = [];
    const edge = {
      key: leafKey,
      index,
      path: leaf.path,
      sharedBefore: 0,
      sharedAfter: 0,
    };
    // В списке Glide нет служебных и липких листьев. Разрыв индексов
    // отделяет два видимых фрагмента с одинаковым путём.
    if (previousIndex + 1 !== index) parents = [];
    previousIndex = index;
    parents.length = Math.min(parents.length, leaf.path.length);
    for (const [level, key] of leaf.path.entries()) {
      const name = label(groups.get(key)?.name, '');
      if (name) names.push(name);
      const parent = parents[level];
      if (parent?.key === key) {
        parent.last.sharedAfter = level + 1;
        edge.sharedBefore = level + 1;
        parent.last = edge;
        continue;
      }
      parents.length = level;
      const group = {
        first: edge,
        last: edge,
        key,
        leafKey,
        index,
        row: -2 - level,
        title: name
          ? names.join(' / ')
          : [...names, `Группа ${level + 1}`].join(' / '),
      };
      result.push(group);
      parents.push(group);
    }
    names.push(label(leaf.name, `Колонка ${index + 1}`));
    result.push({
      first: edge,
      last: edge,
      key: leafKey,
      leafKey,
      index,
      row: -1,
      title: names.join(' / '),
    });
  }
  // У разорванной группы несколько заголовков с одним ключом. Различаем
  // их по первому видимому листу, а одинаковые метрики — по позиции в сетке.
  const repeated = repeatedTitles(result);
  if (!repeated.size) return result;
  for (const h of result) {
    if (h.row === -1 || !repeated.has(h.title)) continue;
    const first = label(data.get(h.leafKey)?.name, `Колонка ${h.index + 1}`);
    h.title += ` — ${first}`;
  }
  const duplicates = repeatedTitles(result);
  for (const h of result) {
    if (duplicates.has(h.title)) h.title += ` (${h.index + 1})`;
  }
  return result;
}

type KeyboardPlan = NonNullable<
  ReturnType<NonNullable<HeaderKeyboardDrag['resolveDrag']>>
>;
type KeyboardDecision = NonNullable<ReturnType<KeyboardPlan['resolve']>> & {
  confirmationKey?: string;
};

// Список выбирает логическую часть ячейки. Границы и правила остаются теми же, что для мыши.
export function keyboardDecision(
  drag: HeaderKeyboardDrag,
  input: HeaderKeyboardInput,
  source: KeyboardHeader,
  target: KeyboardHeader,
  position: Position,
): KeyboardDecision | null {
  function point(
    h: Pick<KeyboardHeader, 'index' | 'row' | 'key' | 'leafKey'>,
    xRatio: number,
    yRatio: number,
  ) {
    const bounds = input.bounds(h.index, h.row);
    if (!bounds) return undefined;
    return {
      key: h.key,
      leafKey: h.leafKey,
      row: h.row,
      ...bounds,
      xRatio,
      yRatio,
    };
  }
  const start = point(source, 0.5, 0.5);
  if (!start || !drag.canDrag(source.key)) return null;
  const plan = drag.resolveDrag?.(start);
  if (!plan) return null;
  if (position === 'outside') {
    const decision = plan.resolve(undefined, undefined, {
      kind: 'outside',
      edges: [],
    });
    if (!decision) return null;
    // Одинаковая подпись возможна у разных действий. При каждой отправке
    // сверяем заново разрешённое действие и фактический состав переноса.
    return {
      ...decision,
      confirmationKey: JSON.stringify([
        decision.action,
        decision.label,
        source.key,
        source.leafKey,
        source.row,
        plan.headerOnly,
        plan.leafKeys,
      ]),
    };
  }
  const edge =
    position === 'top' ||
    position === 'bottom' ||
    position === 'left' ||
    position === 'right';
  const xValues: Partial<Record<Position, number>> = {
    before: 0.25,
    after: 0.75,
  };
  const yValues: Partial<Record<Position, number>> = {
    above: 0.25,
    below: 0.75,
  };
  const x = xValues[position] ?? 0.5;
  const y = yValues[position] ?? 0.5;
  const hover = point(target, x, y);
  if (!hover) return null;
  // Как в Glide, hover сохраняет выбранную ячейку, а обычная вставка
  // определяется по уровню источника на выбранном краю заголовка.
  const boundary = position === 'after' ? target.last : target.first;
  const level = -2 - source.row;
  const shared =
    position === 'after' ? boundary.sharedAfter : boundary.sharedBefore;
  const key = source.row === -1 ? boundary.key : boundary.path[level];
  const candidate =
    (position === 'before' || position === 'after') &&
    (source.row === -1 || level >= shared) &&
    key !== undefined
      ? point(
          {
            key,
            leafKey: boundary.key,
            index: boundary.index,
            row: source.row,
          },
          x,
          y,
        )
      : undefined;
  const decision = plan.resolve(hover, candidate, {
    kind: 'header',
    edges: edge ? [position] : [],
  });
  if (!decision || decision.rejected) return decision;
  if (decision.line) {
    const sides: Partial<Record<Position, string>> = {
      before: 'left',
      after: 'right',
      above: 'top',
      below: 'bottom',
    };
    const anchor = decision.line.anchor;
    if (
      anchor &&
      ((position === 'before' && anchor.first !== target.first.key) ||
        (position === 'after' && anchor.last !== target.last.key))
    )
      return null;
    if (
      position === 'center' ||
      decision.line.edge !== (sides[position] ?? position)
    )
      return null;
  } else if (
    decision.side === 'inside'
      ? position !== 'center'
      : decision.side !== position
  )
    return null;
  return decision;
}
