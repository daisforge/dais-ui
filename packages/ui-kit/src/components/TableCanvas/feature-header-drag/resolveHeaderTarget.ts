import type { DataEditorProps } from '@daisforge/glide-data-grid';

import type { ColumnsControlConfig } from '../feature-column-control/types';
import { sameOrder } from '../feature-reorder-columns/sameOrder';
import type { createHeaderModel } from './model';
import type { HeaderDragConfig, HeaderDragItem, HeaderLocation } from './types';

export type HeaderDragAdapter = NonNullable<
  NonNullable<DataEditorProps['experimental']>['headerDrag']
>;
type DragPlan = NonNullable<
  ReturnType<NonNullable<HeaderDragAdapter['resolveDrag']>>
>;
type Resolve = DragPlan['resolve'];

function sameFragment(a: HeaderLocation, b?: HeaderLocation) {
  return (
    a === b ||
    (!!b &&
      a.key === b.key &&
      a.kind === b.kind &&
      sameOrder(a.leafKeys, b.leafKeys) &&
      sameOrder(a.path, b.path))
  );
}

// Общая точка принятия решения для указателя и клавиатуры. До drop
// разрешаем только вычислить цель, применение остаётся у её владельца.
export function resolveHeaderTarget(
  {
    model,
    item,
    config: active,
    order,
    setOrder,
    onReorderingHeader,
  }: {
    model: ReturnType<typeof createHeaderModel>;
    item: HeaderDragItem;
    config: HeaderDragConfig;
    order: string[];
    setOrder: (next: string[]) => void;
    onReorderingHeader?: ColumnsControlConfig['onReorderingHeader'];
  },
  hit: Parameters<Resolve>[0],
  proposed: Parameters<Resolve>[1],
  area: Parameters<Resolve>[2],
): ReturnType<Resolve> {
  const { source } = item;
  if (area?.kind === 'body') return null;
  const hover = hit && model.locate(hit.key, hit.leafKey);
  const anchor = proposed && model.locate(proposed.key, proposed.leafKey);
  const candidate =
    anchor && proposed
      ? model.standard(item, anchor, proposed.xRatio < 0.5 ? 'before' : 'after')
      : null;
  const {
    x = 0,
    y = 0,
    width = 0,
    height = 0,
    xRatio = 0,
    yRatio = 0,
  } = hit ?? {};
  const target = active.resolveTarget
    ? active.resolveTarget({
        item,
        hover,
        hit: {
          kind: area?.kind ?? 'header',
          edges: area?.edges ?? [],
          header: hover,
          yRatio,
        },
        candidate,
        pointer: { xRatio, yRatio },
        bounds: { x, y, width, height },
      })
    : candidate;
  if (!target) return null;
  if (target.kind === 'reject') {
    return {
      rejected: true,
      reason: target.reason,
      drop: () => active.onReject?.({ item, reason: target.reason }),
    };
  }
  if (target.kind === 'outside') {
    if (!active.onDrop || area?.kind !== 'outside') return null;
    return {
      outside: true,
      action: target.action,
      label: target.label?.trim() || 'За пределами таблицы',
      drop: () => active.onDrop?.({ item, target }),
    };
  }
  if (area?.kind === 'outside') return null;
  if (target.kind === 'custom') {
    if (!active.onDrop) return null;
    const line = model.line(target.anchor, target.line);
    if (!line) return null;
    return { line, drop: () => active.onDrop?.({ item, target }) };
  }
  const resolved = sameFragment(target.header, hover) ? hover : anchor;
  if (!hover || !resolved || !sameFragment(target.header, resolved))
    return null;
  const destination = { ...target, header: resolved };
  if (!model.allowed(item, destination, 'header', active)) return null;
  return {
    at: resolved === hover ? 'hover' : 'candidate',
    side: target.side,
    indicator:
      target.indicator ??
      active.indicator ??
      (source.kind === 'group' && !item.headerOnly ? 'branch' : 'level'),
    drop() {
      if (active.onDrop) {
        active.onDrop({ item, target: destination });
        return;
      }
      const result = model.move(order, item, destination, 'header');
      if (result) {
        setOrder(result.next);
        // Старый колбэк получает полный порядок, включая служебные колонки.
        onReorderingHeader?.({
          sourceKey: result.event.sourceKey,
          targetKey: result.event.targetKey,
          newOrder: [...result.next],
        });
        active.onMove?.(result.event);
      }
    },
  };
}
