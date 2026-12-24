import type { HeaderKeyboardDrag, HeaderKeyboardInput } from './useHeaderDrag';

export type KeyboardHeader = {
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

export function keyboardHeaders(
  input: HeaderKeyboardInput,
  columns: readonly { key: string; name?: unknown; path: readonly string[] }[],
  groups: ReadonlyMap<string, { name?: unknown }>,
) {
  const result: KeyboardHeader[] = [];
  const data = new Map(columns.map((c) => [c.key, c]));
  let previous: readonly string[] = [];
  for (const { key: leafKey, index } of input.columns) {
    const leaf = data.get(leafKey);
    if (!leaf) continue;
    const names: string[] = [];
    let common = true;
    for (const [level, key] of leaf.path.entries()) {
      const label = groups.get(key)?.name;
      names.push(typeof label === 'string' ? label : key);
      common = common && previous[level] === key;
      if (!common)
        result.push({
          key,
          leafKey,
          index,
          row: -2 - level,
          title: names.join(' / '),
        });
    }
    names.push(typeof leaf.name === 'string' ? leaf.name : leaf.key);
    result.push({
      key: leafKey,
      leafKey,
      index,
      row: -1,
      title: names.join(' / '),
    });
    previous = leaf.path;
  }
  return result;
}

// Список выбирает логическую часть ячейки. Границы и правила остаются теми же, что для мыши.
export function keyboardDecision(
  drag: HeaderKeyboardDrag,
  input: HeaderKeyboardInput,
  source: KeyboardHeader,
  target: KeyboardHeader,
  position: Position,
) {
  function point(h: KeyboardHeader, xRatio: number, yRatio: number) {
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
  // Пустая ось и вложение не должны молча превратиться в обычную перестановку.
  const candidate =
    position === 'before' || position === 'after' ? hover : undefined;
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
