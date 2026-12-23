import { COLUMN_GROUPS_SYMBOL } from '../feature-columns-grouping/columnGroupSymbol';
import type { KeyTextMap } from '../feature-key-text/types';
import type {
  AppliedHeaderMove,
  HeaderDragConfig,
  HeaderDragItem,
  HeaderLocation,
  HeaderMove,
  HeaderTarget,
} from './types';

type Leaf = { key: string; [COLUMN_GROUPS_SYMBOL]: readonly string[] };
type Span = {
  first: number;
  last: number;
  path: readonly string[];
  group: boolean;
};

export function createHeaderModel(
  columns: readonly Leaf[],
  config: HeaderDragConfig,
  pairs: KeyTextMap,
) {
  const blocked = new Set(config.disabledKeys);
  const keys = columns.map((column) => column.key);
  const byKey = new Map<string, Span>();
  const byLeaf = new Map<string, Map<string, Span>>();
  // Разорванная группа может встречаться несколько раз на одном уровне.
  columns.forEach((column, index) => {
    const path = column[COLUMN_GROUPS_SYMBOL];
    const parts = new Map<string, Span>();
    byLeaf.set(column.key, parts);
    byKey.set(column.key, { first: index, last: index, group: false, path });
    path.forEach((key, level) => {
      const previous = byKey.get(key);
      const part =
        previous && previous.last === index - 1
          ? previous
          : {
              first: index,
              last: index,
              group: true,
              path: path.slice(0, level),
            };
      part.last = index;
      parts.set(key, part);
      byKey.set(key, part);
    });
    let locked = blocked.has(column.key);
    for (let i = path.length - 1; i >= 0; i--) {
      const key = path[i];
      if (key === undefined) continue;
      if (locked) blocked.add(key);
      locked ||= blocked.has(key);
    }
  });

  function canDrag(key: string) {
    return (
      byKey.has(key) && !blocked.has(key) && (config.canDrag?.(key) ?? true)
    );
  }

  function locate(key: string, leaf?: string): HeaderLocation | undefined {
    const part =
      leaf !== undefined && key !== leaf
        ? byLeaf.get(leaf)?.get(key)
        : byKey.get(key);
    if (!part) return undefined;
    return {
      key,
      kind: part.group ? 'group' : 'leaf',
      path: part.path,
      leafKeys: keys.slice(part.first, part.last + 1),
    };
  }

  function capture(source: HeaderLocation): HeaderDragItem | null {
    if (!canDrag(source.key)) return null;
    const selection = config.resolveDrag
      ? config.resolveDrag(source)
      : source.leafKeys;
    if (selection === null) return null;
    if (selection === 'header')
      return config.onDrop && source.kind === 'group'
        ? { source, leafKeys: [], headerOnly: true }
        : null;
    const selected = new Set(selection);
    const leafKeys = source.leafKeys.filter((key) => selected.has(key));
    if (
      !leafKeys.length ||
      leafKeys.length !== selected.size ||
      leafKeys.some((key) => blocked.has(key))
    )
      return null;
    return { source, leafKeys, headerOnly: false };
  }

  function standard(
    item: HeaderDragItem,
    header: HeaderLocation,
    side: HeaderMove['side'],
  ): HeaderTarget | null {
    const source = item.source;
    if (
      source.kind === 'group'
        ? source.path.at(-1) !== header.path.at(-1)
        : header.kind === 'group'
    )
      return null;
    const boundary =
      side === 'before' ? header.leafKeys[0] : header.leafKeys.at(-1);
    const anchor = boundary && byKey.get(boundary);
    if (!anchor) return null;
    const slot = anchor.first + (side === 'after' ? 1 : 0);
    const start = byKey.get(source.leafKeys[0] ?? '');
    const end = byKey.get(source.leafKeys.at(-1) ?? '');
    if (!start || !end || (slot >= start.first && slot <= end.last + 1))
      return null;
    return { header, side };
  }

  function allowed(
    item: HeaderDragItem,
    target: HeaderTarget,
    origin: HeaderMove['origin'],
    policy = config,
  ) {
    const { header, side } = target;
    const { source } = item;
    if (
      !canDrag(source.key) ||
      header.path.includes(source.key) ||
      header === source
    )
      return false;
    if (
      source.key === header.key &&
      source.leafKeys.some((key) => header.leafKeys.includes(key))
    )
      return false;
    const rules = policy.rules;
    const hasRule =
      rules && Object.prototype.hasOwnProperty.call(rules, source.key);
    if (
      side === 'inside' &&
      (!policy.onDrop || header.kind !== 'group' || blocked.has(header.key))
    )
      return false;
    if (hasRule && !rules[source.key]?.[side]?.includes(header.key))
      return false;
    if (
      origin === 'header' &&
      !policy.onDrop &&
      (side === 'inside' || !standard(item, header, side))
    )
      return false;
    return (
      policy.canDrop?.({
        sourceKey: source.key,
        targetKey: header.key,
        side,
        item,
        origin,
      }) ?? true
    );
  }

  // Полный порядок включает скрытые столбцы и служебные ключи. Для приложения
  // оставляем только ключи данных. Пары key/text всегда перемещаются вместе.
  function move(
    order: readonly string[],
    item: HeaderDragItem,
    target: HeaderTarget,
    origin: HeaderMove['origin'],
  ) {
    const { header, side } = target;
    if (side === 'inside' || item.headerOnly) return undefined;
    function expand(list: readonly string[]) {
      const set = new Set(list);
      for (const key of list) {
        const pair = pairs.get(key);
        if (pair) {
          set.add(pair.keyKey);
          set.add(pair.textKey);
        }
      }
      return set;
    }
    const selected = expand(item.leafKeys);
    const anchors = expand(header.leafKeys);
    const moved = order.filter((key) => selected.has(key));
    if (!moved.length || moved.some((key) => anchors.has(key)))
      return undefined;
    const next = order.filter((key) => !selected.has(key));
    let index = next.findIndex((key) => anchors.has(key));
    if (index < 0) return undefined;
    if (side === 'after') {
      for (let i = index; i < next.length; i++)
        if (anchors.has(next[i] ?? '')) index = i + 1;
    }
    next.splice(index, 0, ...moved);
    if (next.every((key, i) => key === order[i])) return undefined;
    const dataKey = (key: string) => byKey.has(key) || pairs.has(key);
    const event: AppliedHeaderMove = {
      sourceKey: item.source.key,
      targetKey: header.key,
      side,
      item,
      origin,
      previousOrder: order.filter(dataKey),
      nextOrder: next.filter(dataKey),
    };
    return { next, event };
  }
  return { canDrag, locate, capture, standard, allowed, move };
}
