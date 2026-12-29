import { frozenFirst } from '../feature-column-control/columnsRenderOrder';
import { COLUMN_GROUPS_SYMBOL } from '../feature-columns-grouping/columnGroupSymbol';
import type { KeyTextMap } from '../feature-key-text/types';
import { sameOrder } from '../feature-reorder-columns/sameOrder';
import { linkedColumnsIndex } from './linkedColumns';
import type {
  HeaderDragAppliedMove,
  HeaderDragConfig,
  HeaderDragItem,
  HeaderDragLine,
  HeaderDragLocation,
  HeaderDragMove,
  HeaderDragRef,
  HeaderDragSelection,
  HeaderDragTarget,
  HeaderDragTargetContext,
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
function rowOf(header: HeaderDragLocation) {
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
  sticky: readonly string[] = [],
) {
  const invisible = new Set(hidden);
  const frozen = new Set(pinned);
  const fixed = new Set([...pinned, ...sticky]);
  const blocked = new Set([...(config.disabledKeys ?? []), ...fixed]);
  // Запрет распространяется на обе части пары даже в режиме показа одной из них.
  for (const key of blocked) {
    const pair = pairs.get(key);
    if (pair) {
      blocked.add(pair.keyKey);
      blocked.add(pair.textKey);
    }
  }
  // Сохраняемый порядок включает скрытые ключи. Для заголовков используем
  // ту же перестановку закреплённых колонок, что и при отрисовке таблицы.
  const keys = columns.map((column) => column.key);
  const physical = frozen.size
    ? frozenFirst(columns, (c) => frozen.has(c.key))
    : columns;
  const visibleIndex = new Map<string, number>();
  function visibleEdge(list: readonly string[], side: HeaderDragMove['side']) {
    const step = side === 'before' ? 1 : -1;
    for (
      let i = step === 1 ? 0 : list.length - 1;
      i >= 0 && i < list.length;
      i += step
    ) {
      const key = list[i];
      if (key !== undefined && visibleIndex.has(key)) return key;
    }
    return undefined;
  }
  const links = linkedColumnsIndex(
    keys,
    config.linkedColumns ?? [],
    pairs,
    blocked,
  );
  const fragments = new Set<string>();
  const fixedGroups = new Set<readonly string[]>();
  const byKey = new Map<string, Span>();
  const byLeaf = new Map<string, Map<string, Span>>();
  // Непрерывность определяет видимая шапка. Скрытый чужой лист между
  // двумя частями одной группы не разрывает её и не входит в перенос.
  let previousVisible = -1;
  physical.forEach((column, index) => {
    if (!invisible.has(column.key))
      visibleIndex.set(column.key, visibleIndex.size);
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
      if (part.members && fixed.has(column.key) && !invisible.has(column.key))
        fixedGroups.add(part.members);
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

  function canDrag(key: string, policy = config) {
    return (
      byKey.has(key) &&
      !invisible.has(key) &&
      !blocked.has(key) &&
      (policy.canDrag?.(key) ?? true)
    );
  }

  function draggableKeys(predicate: NonNullable<HeaderDragConfig['canDrag']>) {
    const policy = { canDrag: predicate };
    const result: string[] = [];
    for (const key of byKey.keys()) {
      if (canDrag(key, policy)) result.push(key);
    }
    return result;
  }

  function locate(key: string, leaf?: string): HeaderDragLocation | undefined {
    if (leaf !== undefined && !byLeaf.has(leaf)) return undefined;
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

  function reference(ref: HeaderDragRef) {
    if (typeof ref !== 'string') return locate(ref.key, ref.leafKey);
    return fragments.has(ref) ? undefined : locate(ref);
  }

  function region(from: HeaderDragRef, to: HeaderDragRef = from) {
    const start = reference(from);
    const end = reference(to);
    if (!start || !end) return undefined;
    const first = visibleEdge(start.leafKeys, 'before');
    const last = visibleEdge(end.leafKeys, 'after');
    if (!first || !last || fixed.has(first) || fixed.has(last))
      return undefined;
    if ((byKey.get(first)?.first ?? 0) > (byKey.get(last)?.last ?? 0))
      return undefined;
    return { first, last, row: rowOf(start), endRow: rowOf(end) };
  }

  function line(anchor: HeaderDragRef | undefined, value: HeaderDragLine) {
    const at = anchor !== undefined ? region(anchor) : undefined;
    if (anchor !== undefined && !at) return undefined;
    const span =
      typeof value.span === 'object'
        ? region(value.span.from, value.span.to)
        : value.span;
    if (value.span && !span) return undefined;
    return { anchor: at, edge: value.edge, span };
  }

  function capture(source: HeaderDragLocation, policy = config) {
    if (!canDrag(source.key, policy)) return null;
    const result = policy.resolveDrag ? policy.resolveDrag(source) : {};
    if (result === null) return null;
    if (result === 'header')
      return policy.onDrop && source.kind === 'group'
        ? { item: { source, leafKeys: [], headerOnly: true } }
        : null;

    const options: HeaderDragSelection = result;
    const input = options.leafKeys ?? source.leafKeys;
    if (!input.length || input.some((k) => !byLeaf.has(k))) return null;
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
    const whole = group && sameOrder(group.leafKeys, leafKeys);
    const startRow = rowOf(whole ? group : source);
    let previewRow = startRow;
    let previewKeys: readonly string[] | undefined;
    let preview: 'header' | 'branch' | undefined;
    if (isList<HeaderDragRef>(options.preview)) {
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
    const first = visibleEdge(leafKeys, 'before');
    const last = visibleEdge(leafKeys, 'after');
    if (!first || !last) return null;
    if (
      previewKeys &&
      (!visibleEdge(previewKeys, 'before') ||
        previewKeys.some((k) => fixed.has(k)))
    )
      return null;
    const groupMask = whole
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

  // Стык определяет видимый край заголовка. Скрытый край остаётся с
  // группой, пока его связка не уведёт вставку за видимого соседа.
  function insertionAnchor(
    header: HeaderDragLocation,
    side: HeaderDragMove['side'],
  ) {
    // Указатель отвергает целиком группу с видимой закреплённой частью.
    // Та же проверка нужна при выборе места с клавиатуры.
    if (fixedGroups.has(header.leafKeys)) return undefined;
    const boundary = visibleEdge(header.leafKeys, side);
    if (!boundary || fixed.has(boundary) || links.invalid.has(boundary))
      return undefined;
    const block = links.blocks.get(boundary);
    if (block && visibleEdge(block, side) !== boundary) return undefined;
    const edge =
      (side === 'before' ? header.leafKeys[0] : header.leafKeys.at(-1)) ??
      boundary;
    const outer = links.blocks.get(edge);
    const beyond = outer && visibleEdge(outer, side);
    // Скрытый закреплённый край в физической шапке может оказаться
    // на другом конце сохранённого порядка.
    if (fixed.has(edge) || (beyond && beyond !== boundary))
      return { boundary, keys: block ?? [boundary] };
    return { boundary, keys: outer ?? [edge] };
  }

  // Достаточно проверить участок назначения в физической шапке. Даже
  // частичное пересечение связки с ним исключает обычную вставку.
  function overlaps(selected: readonly string[], header: HeaderDragLocation) {
    if (header.kind === 'leaf') return selected.includes(header.key);
    const head = byKey.get(header.leafKeys[0] ?? '');
    const tail = byKey.get(header.leafKeys.at(-1) ?? '');
    if (!head || !tail) return true;
    return selected.some((key) => {
      const position = byKey.get(key)?.first;
      return (
        position !== undefined &&
        position >= head.first &&
        position <= tail.last
      );
    });
  }

  function canInsert(
    item: HeaderDragItem,
    header: HeaderDragLocation,
    side: HeaderDragMove['side'],
    origin: HeaderDragMove['origin'],
    external: boolean,
  ) {
    const source = item.source;
    const sameLevel =
      source.kind === 'group'
        ? source.path.at(-1) === header.path.at(-1)
        : header.kind === 'leaf';
    if (!sameLevel && !external && origin === 'header') return false;

    const edge = insertionAnchor(header, side);
    if (!edge) return false;

    const selected = item.headerOnly ? source.leafKeys : item.leafKeys;
    const first = visibleEdge(selected, 'before');
    const last = visibleEdge(selected, 'after');
    if (!first || !last) return false;
    const start = visibleIndex.get(first);
    const end = visibleIndex.get(last);
    const anchor = visibleIndex.get(edge.boundary);
    if (start === undefined || end === undefined || anchor === undefined)
      return false;

    if (overlaps(selected, header)) return false;
    // Для черновика панели сравнение выполняется в move по локальному
    // порядку. Смена уровня через onDrop может не менять порядок листьев.
    if (origin === 'sidebar' || !sameLevel) return true;
    const slot = anchor + (side === 'after' ? 1 : 0);
    if (slot < start || slot > end + 1) return true;
    // Только непрерывный блок уже стоит на своём месте. Если между
    // выбранными листьями есть видимый сосед, вставка соберёт их вместе.
    const count =
      invisible.size === 0
        ? selected.length
        : selected.reduce((n, key) => n + Number(visibleIndex.has(key)), 0);
    return count < end - start + 1;
  }

  function standard(
    item: HeaderDragItem,
    header: HeaderDragLocation,
    side: HeaderDragMove['side'],
  ): HeaderDragTargetContext['candidate'] {
    return canInsert(item, header, side, 'header', false)
      ? { kind: 'header', header, side }
      : null;
  }

  function allowed(
    item: HeaderDragItem,
    target: HeaderDragTarget,
    origin: HeaderDragMove['origin'],
    policy = config,
  ) {
    const { header, side } = target;
    const { source } = item;
    if (
      !canDrag(source.key, policy) ||
      header.path.includes(source.key) ||
      header === source
    )
      return false;
    if (source.key === header.key && overlaps(source.leafKeys, header))
      return false;
    if (
      side !== 'inside' &&
      !canInsert(item, header, side, origin, !!policy.onDrop)
    )
      return false;
    const rules = policy.rules;
    const hasRule =
      rules && Object.prototype.hasOwnProperty.call(rules, source.key);
    if (
      side === 'inside' &&
      (!policy.onDrop ||
        header.kind !== 'group' ||
        blocked.has(header.key) ||
        overlaps(item.headerOnly ? source.leafKeys : item.leafKeys, header))
    )
      return false;
    if (hasRule && !rules[source.key]?.[side]?.includes(header.key))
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
    target: HeaderDragTarget,
    origin: HeaderDragMove['origin'],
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
    const edge = insertionAnchor(header, side);
    if (!edge) return undefined;
    const selected = expand(item.leafKeys);
    const anchors = expand(edge.keys);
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
    if (sameOrder(next, order)) return undefined;
    const dataKey = (key: string) => byKey.has(key) || pairs.has(key);
    const event: HeaderDragAppliedMove = {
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
    draggableKeys,
    locate,
    capture,
    standard,
    allowed,
    move,
    line,
    blocks: links.blocks,
  };
}
