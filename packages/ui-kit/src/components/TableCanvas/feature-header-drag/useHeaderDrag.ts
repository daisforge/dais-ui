import type { DataEditorProps } from '@daisforge/glide-data-grid';
import { createContext, useMemo, useRef, useState } from 'react';

import { COLUMN_GROUPS_SYMBOL } from '../feature-columns-grouping/columnGroupSymbol';
import { getCols } from '../feature-key-text/handlers';
import type { KeyText, KeyTextMap } from '../feature-key-text/types';
import { sameOrder } from '../feature-reorder-columns/sameOrder';
import { linkedKeys } from './linkedColumns';
import { createHeaderModel, orderHeaderLeaves } from './model';
import type {
  AppliedHeaderMove,
  HeaderDragConfig,
  HeaderDragItem,
  HeaderLocation,
  HeaderMove,
} from './types';

type Leaf = {
  key: string;
  name?: unknown;
  [COLUMN_GROUPS_SYMBOL]?: readonly string[];
};
type Drag = NonNullable<
  NonNullable<DataEditorProps['experimental']>['headerDrag']
>;
export type HeaderKeyboardInput = Parameters<
  NonNullable<Drag['onKeyboardMove']>
>[0];
export type HeaderKeyboardDrag = Drag;
type Panel = {
  canDrag: (key: string, localPinned?: readonly string[]) => boolean;
  linked: ReadonlySet<string>;
  plan: (
    order: string[],
    from: string,
    to: string,
    side: HeaderMove['side'],
    localPinned?: readonly string[],
  ) => { next: string[]; event: AppliedHeaderMove } | undefined;
  notify: (move: AppliedHeaderMove) => void;
  canReset: boolean;
  pending: { current: boolean };
};
// Явный результат сохраняет в декларациях ссылку на публичный DataEditorProps.
// При выводе типа из useColumns в .d.ts попадал внутренний путь node_modules Glide.
export interface HeaderDragState {
  experimental?: { headerDrag: Drag };
  panel?: Panel;
  announcement?: string;
  keyboard?: {
    input: HeaderKeyboardInput;
    columns: readonly Leaf[];
    drag: Drag;
    close: () => void;
    announce: (name: string) => void;
  };
}

export const HeaderPanelContext = createContext<Panel | undefined>(undefined);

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

const emptyKeys: readonly string[] = [];

export function useHeaderDrag(
  columns: readonly Leaf[],
  config: HeaderDragConfig | undefined,
  order: string[],
  setOrder: (order: string[]) => void,
  pairs: KeyTextMap,
  pinned: string[],
  loading: boolean,
  sticky: readonly string[] = emptyKeys,
  hidden: readonly string[] = emptyKeys,
  keyText: KeyText = 'text',
  keyNames?: ReadonlyMap<string, unknown>,
): HeaderDragState {
  const pending = useRef(false);
  const [announcement, setAnnouncement] = useState('');
  const [keyboard, setKeyboard] = useState<{
    input: HeaderKeyboardInput;
    revision: string | false;
  }>();
  // Сравнение по содержимому сохраняет жест при обычном повторном рендере
  // с новыми объектами props. На pointermove модель заново не строим.
  const { linkedColumns, disabledKeys } = config ?? {};
  const enabledConfig = !!config;
  const revision = useMemo(
    () =>
      enabledConfig &&
      JSON.stringify([
        order,
        keyText,
        pinned,
        sticky,
        hidden,
        linkedColumns,
        disabledKeys,
        columns.map((c) => [c.key, c[COLUMN_GROUPS_SYMBOL]]),
        Array.from(pairs),
      ]),
    [
      order,
      keyText,
      pinned,
      sticky,
      hidden,
      linkedColumns,
      disabledKeys,
      columns,
      pairs,
      enabledConfig,
    ],
  );
  // Закрытое при загрузке или смене структуры окно не должно снова перехватывать фокус.
  if (
    keyboard &&
    (loading || config?.enabled === false || keyboard.revision !== revision)
  )
    setKeyboard(undefined);
  const latest = useRef({ config, revision, loading });
  latest.current = { config, revision, loading };
  return useMemo(() => {
    if (!config) return {};
    const leaves =
      pairs.size === 0
        ? columns
        : columns.flatMap((column) => {
            const pair = pairs.get(column.key);
            if (!pair || column.key !== pair.textKey) return [column];
            const key = {
              ...column,
              key: pair.keyKey,
              name: keyNames?.get(pair.keyKey),
            };
            return getCols({ keyText, key, text: column });
          });
    const ordered = orderHeaderLeaves(
      leaves,
      config.onDrop ? undefined : order,
    );
    const model = createHeaderModel(
      ordered,
      config,
      pairs,
      pinned,
      hidden,
      sticky,
    );
    const panelModel =
      pinned.length || hidden.length
        ? createHeaderModel(ordered, config, pairs, [], [], sticky)
        : model;
    const canDragInPanel = (
      key: string,
      localPinned: readonly string[] = pinned,
    ) =>
      enabled &&
      panelModel.canDrag(key) &&
      !(panelModel.blocks.get(key) ?? [key]).some((k) =>
        localPinned.includes(k),
      );
    const enabled = !loading && config.enabled !== false;
    const canDrag = (key: string) => enabled && model.canDrag(key);
    const panel: Panel = {
      pending,
      canReset:
        enabled &&
        !config.rules &&
        !config.linkedColumns?.length &&
        !config.canDrag &&
        !config.canDrop &&
        !config.disabledKeys?.length,
      linked: linkedKeys(config.linkedColumns, pairs),
      canDrag: canDragInPanel,
      plan: (local, from, to, side, localPinned = pinned) => {
        if (
          !canDragInPanel(from, localPinned) ||
          localPinned.includes(to) ||
          sticky.includes(to) ||
          from === to
        )
          return undefined;
        const source = panelModel.locate(from);
        const header = panelModel.locate(to);
        if (!source || !header) return undefined;
        const item = panelModel.capture(source)?.item;
        const target = { header, side };
        if (!item || !panelModel.allowed(item, target, 'sidebar'))
          return undefined;
        return panelModel.move(local, item, target, 'sidebar');
      },
      notify: (move) => config.onMove?.(move),
    };

    const drag: Drag = {
      onKeyboardMove(input) {
        if (pending.current) return;
        setAnnouncement('');
        setKeyboard({ input, revision });
      },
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
        if (!source) return null;
        const captured = model.capture(source);
        if (!captured) return null;
        const { item: selection, ...appearance } = captured;
        const item: HeaderDragItem = selection;
        let checkedResolver = config.resolveDrag;
        let invalidated = false;
        return {
          ...appearance,
          leafKeys: item.leafKeys,
          headerOnly: item.headerOnly,
          resolve(hit, proposed, area) {
            const {
              config: active,
              revision: currentRevision,
              loading: busy,
            } = latest.current;
            if (invalidated) return null;
            if (
              busy ||
              revision !== currentRevision ||
              !active ||
              active.enabled === false ||
              !!active.onDrop !== !!config.onDrop ||
              active.canDrag?.(source.key) === false ||
              active.disabledKeys?.some(
                (key) => key === source.key || item.leafKeys.includes(key),
              ) ||
              pending.current
            ) {
              invalidated = true;
              return null;
            }
            // Новая функция может оказаться тем же правилом после рендера.
            // Проверяем её один раз, не подменяя захват под движущимся курсором.
            if (active.resolveDrag !== checkedResolver) {
              const next = model.capture(source, active);
              if (
                !next ||
                next.item.headerOnly !== item.headerOnly ||
                !sameOrder(next.item.leafKeys, item.leafKeys)
              ) {
                invalidated = true;
                return null;
              }
              checkedResolver = active.resolveDrag;
            }
            if (area?.kind === 'body') return null;
            const hover = hit && model.locate(hit.key, hit.leafKey);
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
            const resolved = sameFragment(target.header, hover)
              ? hover
              : anchor;
            if (!hover || !resolved || !sameFragment(target.header, resolved))
              return null;
            const destination = { ...target, header: resolved };
            if (!model.allowed(item, destination, 'header', active))
              return null;
            return {
              at: resolved === hover ? 'hover' : 'candidate',
              side: target.side,
              indicator:
                target.indicator ??
                active.indicator ??
                (source.kind === 'group' && !item.headerOnly
                  ? 'branch'
                  : 'level'),
              drop() {
                if (active.onDrop) {
                  active.onDrop({ item, target: destination });
                  return;
                }
                const result = model.move(order, item, destination, 'header');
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
      announcement,
      keyboard:
        enabled && keyboard?.revision === revision && keyboard
          ? {
              input: keyboard.input,
              columns: ordered,
              drag,
              close: () => setKeyboard(undefined),
              announce: (name: string) =>
                setAnnouncement(
                  config.onDrop
                    ? `Действие передано приложению. ${name}`
                    : `Порядок изменён. ${name}`,
                ),
            }
          : undefined,
    };
  }, [
    columns,
    config,
    order,
    setOrder,
    pairs,
    pinned,
    loading,
    sticky,
    hidden,
    keyText,
    keyNames,
    revision,
    keyboard,
    announcement,
  ]);
}
