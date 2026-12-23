import type { DataEditorProps } from '@daisforge/glide-data-grid';
import { createContext, useMemo, useRef } from 'react';

import { COLUMN_GROUPS_SYMBOL } from '../feature-columns-grouping/columnGroupSymbol';
import type { KeyTextMap } from '../feature-key-text/types';
import { createHeaderModel } from './model';
import type {
  AppliedHeaderMove,
  HeaderDragConfig,
  HeaderMove,
  HeaderTarget,
} from './types';

type Leaf = { key: string; [COLUMN_GROUPS_SYMBOL]: readonly string[] };
type Drag = NonNullable<
  NonNullable<DataEditorProps['experimental']>['headerDrag']
>;
type Panel = {
  canDrag: (key: string) => boolean;
  plan: (
    order: string[],
    from: string,
    to: string,
    side: HeaderMove['side'],
  ) => { next: string[]; event: AppliedHeaderMove } | undefined;
  notify: (move: AppliedHeaderMove) => void;
  canReset: boolean;
  pending: { current: boolean };
};
export const HeaderPanelContext = createContext<Panel | undefined>(undefined);

export function useHeaderDrag(
  columns: readonly Leaf[],
  config: HeaderDragConfig | undefined,
  order: string[],
  setOrder: (order: string[]) => void,
  pairs: KeyTextMap,
  pinned: string[],
  loading: boolean,
) {
  const pending = useRef(false);
  const latest = useRef(config);
  latest.current = config;
  return useMemo(() => {
    if (!config) return {};
    const byKey = new Map(columns.map((c) => [c.key, c]));
    const ordered =
      config.onDrop || !order.length
        ? columns
        : order.flatMap((k) => byKey.get(k) ?? []);
    const model = createHeaderModel(ordered, config, pairs);
    const enabled = !loading && config.enabled !== false;
    const canDrag = (key: string) => enabled && model.canDrag(key);
    const panel: Panel = {
      pending,
      canReset:
        enabled &&
        !config.rules &&
        !config.canDrag &&
        !config.canDrop &&
        !config.disabledKeys?.length,
      canDrag: (key) => canDrag(key) && !pinned.includes(key),
      plan: (local, from, to, side) => {
        if (
          !canDrag(from) ||
          pinned.includes(from) ||
          pinned.includes(to) ||
          from === to
        )
          return undefined;
        const source = model.locate(from);
        const header = model.locate(to);
        if (!source || !header) return undefined;
        const item = model.capture(source);
        const target = { header, side };
        if (!item || !model.allowed(item, target, 'sidebar')) return undefined;
        return model.move(local, item, target, 'sidebar');
      },
      notify: (move) => config.onMove?.(move),
    };

    const drag: Drag = {
      startDelayMs: config.startDelayMs,
      preview: config.preview,
      previewScale: config.previewScale,
      dimming: config.dimming,
      indicator: config.indicator,
      autoScroll: config.autoScroll,
      canDrag,
      resolveDrag(point) {
        if (pending.current) return null;
        const source = model.locate(point.key, point.leafKey);
        const item = source && model.capture(source);
        if (!item) return null;
        return {
          leafKeys: item.leafKeys,
          headerOnly: item.headerOnly,
          resolve(hit, proposed) {
            const active = latest.current;
            if (
              !active ||
              active.enabled === false ||
              !!active.onDrop !== !!config.onDrop ||
              active.canDrag?.(source.key) === false ||
              active.disabledKeys?.some(
                (key) => key === source.key || item.leafKeys.includes(key),
              ) ||
              pending.current
            )
              return null;
            const hover = model.locate(hit.key, hit.leafKey);
            if (!hover) return null;
            const anchor =
              proposed && model.locate(proposed.key, proposed.leafKey);
            const candidate =
              anchor && proposed
                ? model.standard(
                    item,
                    anchor,
                    proposed.xRatio < 0.5 ? 'before' : 'after',
                  )
                : null;
            const { x, y, width, height, xRatio, yRatio } = hit;
            const target: HeaderTarget | null = active.resolveTarget
              ? active.resolveTarget({
                  item,
                  hover,
                  candidate,
                  pointer: { xRatio, yRatio },
                  bounds: { x, y, width, height },
                })
              : candidate;
            if (
              !target ||
              (target.header !== hover && target.header !== anchor) ||
              !model.allowed(item, target, 'header', active)
            )
              return null;
            return {
              at: target.header === hover ? 'hover' : 'candidate',
              side: target.side,
              indicator:
                target.indicator ??
                active.indicator ??
                (source.kind === 'group' && !item.headerOnly
                  ? 'branch'
                  : 'level'),
              drop() {
                if (active.onDrop) {
                  active.onDrop({ item, target });
                  return;
                }
                const result = model.move(order, item, target, 'header');
                if (result) {
                  setOrder(result.next);
                  active.onMove?.(result.event);
                }
              },
            };
          },
        };
      },
    };
    return {
      experimental: enabled ? { headerDrag: drag } : undefined,
      panel: config.onDrop ? undefined : panel,
    };
  }, [columns, config, order, setOrder, pairs, pinned, loading]);
}
