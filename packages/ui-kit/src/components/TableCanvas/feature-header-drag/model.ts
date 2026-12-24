import { COLUMN_GROUPS_SYMBOL } from '../feature-columns-grouping/columnGroupSymbol';
import type { KeyTextMap } from '../feature-key-text/types';
import { linkedColumnsIndex } from './linkedColumns';
import type {
  AppliedHeaderMove,
  HeaderDragConfig,
  HeaderDragItem,
  HeaderDragSelection,
  HeaderLine,
  HeaderLocation,
  HeaderMove,
  HeaderRef,
  HeaderTarget,
} from './types';

type Leaf = { key: string; [COLUMN_GROUPS_SYMBOL]?: readonly string[] };
type Span = {
  first: number;
  last: number;
  path: readonly string[];
  group: boolean;
  members?: string[];
};

function isList<T>(value: unknown): value is readonly T[] {
  return Array.isArray(value);
}
function rowOf(header: HeaderLocation) {
  return header.kind === 'leaf' ? -1 : -2 - header.path.length;
}

// Для восстановления сохранённого порядка используем одни и те же ключи
// при построении ручек и при проверке самого жеста.
export function orderHeaderLeaves(
  columns: readonly Leaf[],
  order?: readonly string[],
) {
  if (!order?.length) return columns;
  const byKey = new Map(columns.map((c) => [c.key, c]));
  const result: Leaf[] = [];
  for (const key of order) {
    const column = byKey.get(key);
    if (column) {
      result.push(column);
      byKey.delete(key);
    }
  }
  return result.concat(Array.from(byKey.values()));
}

export function createHeaderModel(
  columns: readonly Leaf[],
  config: HeaderDragConfig,
  pairs: KeyTextMap,
  pinned: readonly string[] = [],
  hidden: readonly string[] = [],
) {
  const invisible = new Set(hidden);
  const blocked = new Set([...(config.disabledKeys ?? []), ...pinned]);
  // Запрет распространяется на обе части пары даже в режиме показа одной из них.
  for (const key of blocked) {
    const pair = pairs.get(key);
    if (pair) {
      blocked.add(pair.keyKey);
      blocked.add(pair.textKey);
    }
  }
  const keys = columns.map((column) => column.key);
  const links = linkedColumnsIndex(
    keys,
    config.linkedColumns ?? [],
    pairs,
    blocked,
  );
  const fragments = new Set<string>();
  const byKey = new Map<string, Span>();
  const byLeaf = new Map<string, Map<string, Span>>();
  // Непрерывность определяет видимая шапка. Скрытый чужой лист между
  // двумя частями одной группы не разрывает её и не входит в перенос.
  let previousVisible = -1;
  columns.forEach((column, index) => {
    const path = column[COLUMN_GROUPS_SYMBOL] ?? [];
    const parts = new Map<string, Span>();
    byLeaf.set(column.key, parts);
    byKey.set(column.key, { first: index, last: index, group: false, path });
    path.forEach((key, level) => {
      const previous = byKey.get(key);
      const part: Span =
        previous && previous.last >= previousVisible
          ? previous
          : {
              first: index,
              last: index,
              group: true,
              members: [],
              path: path.slice(0, level),
            };
      if (previous && previous !== part) fragments.add(key);
      part.last = index;
      part.members?.push(column.key);
      parts.set(key, part);
      byKey.set(key, part);
    });
    if (!invisible.has(column.key)) previousVisible = index;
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
      leafKeys: part.members ?? [key],
    };
  }

  function reference(ref: HeaderRef) {
    if (typeof ref !== 'string') return locate(ref.key, ref.leafKey);
    return fragments.has(ref) ? undefined : locate(ref);
  }

  function region(from: HeaderRef, to: HeaderRef = from) {
    const start = reference(from);
    const end = reference(to);
    const first = start?.leafKeys.find((key) => !invisible.has(key));
    const last = end?.leafKeys.filter((key) => !invisible.has(key)).at(-1);
    if (!first || !last || !start || !end) return undefined;
    if ((byKey.get(first)?.first ?? 0) > (byKey.get(last)?.last ?? 0))
      return undefined;
    return { first, last, row: rowOf(start), endRow: rowOf(end) };
  }

  function line(anchor: HeaderRef | undefined, value: HeaderLine) {
    const at = anchor !== undefined ? region(anchor) : undefined;
    if (anchor !== undefined && !at) return undefined;
    const span =
      typeof value.span === 'object'
        ? region(value.span.from, value.span.to)
        : value.span;
    if (value.span && !span) return undefined;
    return { anchor: at, edge: value.edge, span };
  }

  function capture(source: HeaderLocation) {
    if (!canDrag(source.key)) return null;
    const result = config.resolveDrag ? config.resolveDrag(source) : {};
    if (result === null) return null;
    if (result === 'header')
      return config.onDrop && source.kind === 'group'
        ? { item: { source, leafKeys: [], headerOnly: true } }
        : null;

    // Массив сохраняет прежний контракт выбора детей. Объект разрешает
    // дополнительно захватить соседей, включая листья за пределами родителя.
    const short = isList<string>(result);
    const options: HeaderDragSelection = short ? { leafKeys: result } : result;
    const input = options.leafKeys ?? source.leafKeys;
    if (
      !input.length ||
      input.some(
        (k) => !byLeaf.has(k) || (short && !source.leafKeys.includes(k)),
      )
    )
      return null;
    const leafKeys = links.expand(input);
    if (leafKeys.some((k) => blocked.has(k))) return null;
    const item: HeaderDragItem = { source, leafKeys, headerOnly: false };
    const dimmed = options.dimmed?.flatMap((mask) => {
      const part = region(mask.from, mask.to);
      return part && part.row === part.endRow
        ? [{ ...part, scope: mask.scope }]
        : [];
    });
    if (dimmed?.length !== options.dimmed?.length) return null;

    const parent = source.path.at(-1);
    const group =
      source.kind === 'leaf' && parent && links.blocks.has(source.key)
        ? locate(parent, source.key)
        : undefined;
    // Расширяем исходную область вверх только для целиком выбранной группы.
    const whole =
      group &&
      group.leafKeys.length === leafKeys.length &&
      group.leafKeys.every((key, index) => key === leafKeys[index]);
    const startRow = rowOf(whole ? group : source);
    let previewRow = startRow;
    let previewKeys: readonly string[] | undefined;
    let preview: 'header' | 'branch' | undefined;
    if (isList<HeaderRef>(options.preview)) {
      const headers = options.preview.map(reference);
      const first = headers[0];
      if (!first || headers.some((h) => !h || rowOf(h) !== rowOf(first)))
        return null;
      previewRow = rowOf(first);
      previewKeys = [...new Set(headers.flatMap((h) => h?.leafKeys ?? []))];
      preview = 'header';
    } else {
      preview = options.preview;
      if (preview === 'header') {
        previewKeys = source.leafKeys;
        previewRow = rowOf(source);
      }
    }
    const visible = leafKeys.filter((k) => !invisible.has(k));
    const first = visible[0];
    const last = visible.at(-1);
    const groupMask =
      whole && first && last
        ? [{ first, last, row: startRow, scope: 'columns' as const }]
        : undefined;
    return {
      item,
      previewRow,
      previewKeys,
      preview,
      dimmed: dimmed ?? groupMask,
    };
  }

  function closed(header: HeaderLocation, side: HeaderMove['side']) {
    const key = side === 'before' ? header.leafKeys[0] : header.leafKeys.at(-1);
    const part = key && byKey.get(key);
    if (!part || links.invalid.has(key)) return true;
    const block = links.blocks.get(key);
    if (block && invisible.size) {
      const offset = block.indexOf(key);
      const rest =
        side === 'before' ? block.slice(0, offset) : block.slice(offset + 1);
      return rest.some((k) => !invisible.has(k));
    }
    return links.closed.has(part.first + (side === 'after' ? 1 : 0));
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
    if (closed(header, side)) return null;
    // Связка может выйти за пределы группы-источника. Нельзя вставить
    // выбранные листья относительно якоря, который сам уедет вместе с ними.
    if (!item.headerOnly && header.kind === 'group') {
      const first = byKey.get(header.leafKeys[0] ?? '');
      const last = byKey.get(header.leafKeys.at(-1) ?? '');
      if (
        !first ||
        !last ||
        item.leafKeys.some((key) => {
          const position = byKey.get(key)?.first;
          return (
            position !== undefined &&
            position >= first.first &&
            position <= last.first
          );
        })
      )
        return null;
    }
    const boundary =
      side === 'before' ? header.leafKeys[0] : header.leafKeys.at(-1);
    const block = boundary ? links.blocks.get(boundary) : undefined;
    const edge = side === 'before' ? block?.[0] : block?.at(-1);
    const anchor = boundary && byKey.get(edge ?? boundary);
    if (!anchor) return null;
    const slot = anchor.first + (side === 'after' ? 1 : 0);
    const selection = item.headerOnly ? source.leafKeys : item.leafKeys;
    const start = byKey.get(selection[0] ?? '');
    const end = byKey.get(selection.at(-1) ?? '');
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
    if (side !== 'inside' && closed(header, side)) return false;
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
    const anchors = expand(links.expand(header.leafKeys));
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
  return {
    canDrag,
    locate,
    capture,
    standard,
    allowed,
    move,
    line,
    blocks: links.blocks,
  };
}
