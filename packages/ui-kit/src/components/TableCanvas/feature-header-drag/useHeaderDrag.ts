import type { DataEditorProps } from '@daisforge/glide-data-grid';
import { useMemo, useState } from 'react';

import { COLUMN_GROUPS_SYMBOL } from '../feature-columns-grouping/columnGroupSymbol';
import { useLastLvlColumnConfig } from '../feature-columns-grouping/useLastLvlColumnConfig';
import type { ColumnOrColumnGroupConfig, ObjectForExtending } from '../types';
import type { HeaderDragConfig, HeaderMove } from './types';

type Leaf = { key: string; [COLUMN_GROUPS_SYMBOL]: readonly string[] };
type Span = { first: number; last: number; parent?: string; group: boolean };

function arrangeHeaders<T extends Leaf>(nodes: T[], order: readonly string[]) {
  if (!order.length) return nodes;
  // Порядок меняет только позиции листьев. Их пути группировки остаются исходными.
  const byKey = new Map(nodes.map((node) => [node.key, node]));
  const known = new Set(order);
  const sorted = order.flatMap((key) => byKey.get(key) ?? []);
  let index = 0;
  return nodes.map((node) =>
    known.has(node.key) ? (sorted[index++] ?? node) : node,
  );
}

function headerModel(columns: readonly Leaf[], config: HeaderDragConfig) {
  const blocked = new Set(config.disabledKeys);
  const keys = columns.map((column) => column.key);
  const byKey = new Map<string, Span>();
  const byLeaf = new Map<string, Map<string, Span>>();

  // При разрыве группы каждая видимая часть имеет свой диапазон.
  // Ключ листа под мышью позволяет найти его без обхода дерева на каждом кадре.
  columns.forEach((column, index) => {
    const path = column[COLUMN_GROUPS_SYMBOL];
    const parts = new Map<string, Span>();
    byLeaf.set(column.key, parts);
    byKey.set(column.key, {
      first: index,
      last: index,
      group: false,
      parent: path.at(-1),
    });
    path.forEach((key, level) => {
      const previous = byKey.get(key);
      const part =
        previous && previous.last === index - 1
          ? previous
          : { first: index, last: index, group: true, parent: path[level - 1] };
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
    return byKey.has(key) && !blocked.has(key);
  }

  function locate(key: string, leaf?: string) {
    if (leaf === undefined || key === leaf) return byKey.get(key);
    return byLeaf.get(leaf)?.get(key);
  }

  function placement(
    sourceKey: string,
    targetKey: string,
    side: HeaderMove['side'],
    sourceLeaf?: string,
    targetLeaf?: string,
  ) {
    const source = locate(sourceKey, sourceLeaf);
    const target = locate(targetKey, targetLeaf);
    if (
      !source ||
      !target ||
      !canDrag(sourceKey) ||
      // Отдельный лист можно вставить между любыми листьями. Ветвь
      // можно поставить рядом с группой или листом того же родителя.
      (source.group ? source.parent !== target.parent : target.group)
    )
      return undefined;
    const slot = side === 'after' ? target.last + 1 : target.first;
    if (slot >= source.first && slot <= source.last + 1) return undefined;
    return { source, slot };
  }

  function canDrop(
    sourceKey: string,
    targetKey: string,
    side: HeaderMove['side'],
    sourceLeaf?: string,
    targetLeaf?: string,
  ) {
    if (!placement(sourceKey, targetKey, side, sourceLeaf, targetLeaf))
      return false;
    const rules = config.rules;
    if (
      rules &&
      Object.prototype.hasOwnProperty.call(rules, sourceKey) &&
      !rules[sourceKey]?.[side]?.includes(targetKey)
    )
      return false;
    return config.canDrop?.({ sourceKey, targetKey, side }) ?? true;
  }

  function move(
    { sourceKey, targetKey, side }: HeaderMove,
    sourceLeaf?: string,
    targetLeaf?: string,
  ) {
    const place = placement(sourceKey, targetKey, side, sourceLeaf, targetLeaf);
    if (!place) return undefined;
    const { source, slot } = place;
    const next = keys.slice();
    const moved = next.splice(source.first, source.last - source.first + 1);
    next.splice(slot > source.last ? slot - moved.length : slot, 0, ...moved);
    return next;
  }
  return { canDrag, canDrop, move };
}

export function useHeaderDrag<R extends ObjectForExtending, SR>(
  nodes: readonly ColumnOrColumnGroupConfig<R, SR>[],
  config?: HeaderDragConfig,
): {
  columnConfigWithGroupsInfo: ReturnType<typeof useLastLvlColumnConfig<R, SR>>;
  experimental?: {
    headerDrag: NonNullable<
      NonNullable<DataEditorProps['experimental']>['headerDrag']
    >;
  };
} {
  const groups = useLastLvlColumnConfig(nodes);
  const [order, setOrder] = useState<readonly string[]>([]);
  const active = config !== undefined;
  const columnConfigWithGroupsInfo = useMemo(() => {
    if (!active || !order.length) return groups;
    return {
      ...groups,
      columnConfig: arrangeHeaders(groups.columnConfig, order),
    };
  }, [groups, order, active]);

  const experimental = useMemo(() => {
    if (!config || config.enabled === false) return undefined;
    const model = headerModel(columnConfigWithGroupsInfo.columnConfig, config);
    return {
      headerDrag: {
        startDelayMs: config.startDelayMs,
        preview: config.preview,
        previewScale: config.previewScale,
        dimming: config.dimming,
        indicator: config.indicator,
        autoScroll: config.autoScroll,
        canDrag: model.canDrag,
        canDrop: model.canDrop,
        onDrop(
          sourceKey: string,
          targetKey: string,
          side: HeaderMove['side'],
          sourceLeaf?: string,
          targetLeaf?: string,
        ) {
          const event = { sourceKey, targetKey, side };
          const next = model.move(event, sourceLeaf, targetLeaf);
          if (!next) return;
          setOrder(next);
          config.onMove?.(event);
        },
      },
    };
  }, [columnConfigWithGroupsInfo, config]);
  return { columnConfigWithGroupsInfo, experimental };
}
