import {
  createContext,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';

import type { ColumnsControlConfig } from '../feature-column-control/types';
import { COLUMN_GROUPS_SYMBOL } from '../feature-columns-grouping/columnGroupSymbol';
import { getCols } from '../feature-key-text/handlers';
import type { KeyText, KeyTextMap } from '../feature-key-text/types';
import { sameOrder } from '../feature-reorder-columns/sameOrder';
import { linkedKeys } from './linkedColumns';
import { createHeaderModel, orderHeaderLeaves } from './model';
import {
  type HeaderDragAdapter as Drag,
  resolveHeaderTarget,
} from './resolveHeaderTarget';
import type {
  AppliedHeaderMove,
  HeaderDragConfig,
  HeaderDragItem,
  HeaderMove,
} from './types';

type Leaf = {
  key: string;
  name?: unknown;
  [COLUMN_GROUPS_SYMBOL]?: readonly string[];
};
export type HeaderKeyboardInput = Parameters<
  NonNullable<Drag['onKeyboardMove']>
>[0];
export type HeaderKeyboardDrag = Drag;
type Panel = {
  revision: string | false;
  confirm: (move: AppliedHeaderMove, expected: string[]) => void;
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
  onReorderingHeader?: ColumnsControlConfig['onReorderingHeader'],
): HeaderDragState {
  const pending = useRef(false);
  // При подтверждении панель может сразу закрыться. Сверяем принятый
  // таблицей порядок здесь, после синхронных изменений из onConfirm.
  const confirmation = useRef<
    { move: AppliedHeaderMove; expected: string[] } | undefined
  >(undefined);
  // При откате порядок может остаться прежним. Обрабатываем запрос и в этом случае.
  const [confirmationId, requestConfirmation] = useReducer(
    (id: number) => id + 1,
    0,
  );
  useLayoutEffect(() => {
    const confirmed = confirmation.current;
    confirmation.current = undefined;
    if (confirmed && sameOrder(order, confirmed.expected))
      config?.onMove?.(confirmed.move);
  }, [confirmationId, order, config]);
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
  const latest = useRef({ config, revision, loading, onReorderingHeader });
  useLayoutEffect(() => {
    latest.current = { config, revision, loading, onReorderingHeader };
  }, [config, revision, loading, onReorderingHeader]);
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
      revision:
        enabled && !config.resolveDrag && !config.resolveTarget && revision,
      confirm: (move, expected) => {
        confirmation.current = { move, expected };
        requestConfirmation();
      },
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
            return resolveHeaderTarget(
              {
                model,
                item,
                config: active,
                order,
                setOrder,
                onReorderingHeader: latest.current.onReorderingHeader,
              },
              hit,
              proposed,
              area,
            );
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
