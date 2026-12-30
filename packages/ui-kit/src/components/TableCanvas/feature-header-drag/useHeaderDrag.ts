import { outlineNegative } from '@ui-kit/tokens';
import {
  createContext,
  type Ref,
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
  HeaderDragAppliedMove,
  HeaderDragConfig,
  HeaderDragItem,
  HeaderDragMove,
  HeaderDragTarget,
} from './types';
import { useStableColumnKeys } from './useStableColumnKeys';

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
  confirm: (move: HeaderDragAppliedMove, expected: string[]) => void;
  canDrag: (key: string, localPinned?: readonly string[]) => boolean;
  linked: ReadonlySet<string>;
  plan: (
    order: string[],
    from: string,
    to: string,
    side: HeaderDragMove['side'],
    localPinned?: readonly string[],
  ) => { next: string[]; event: HeaderDragAppliedMove } | undefined;
  canReset: boolean;
  pending: { current: boolean };
};
// Явный результат сохраняет в декларациях ссылку на публичный DataEditorProps.
// При выводе типа из useColumns в .d.ts попадал внутренний путь node_modules Glide.
export interface HeaderDragState {
  hideIconRef?: Ref<HTMLSpanElement>;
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

type Options = {
  columns: readonly Leaf[];
  config?: HeaderDragConfig;
  order: string[];
  setOrder: (order: string[]) => void;
  pairs: KeyTextMap;
  pinned: string[];
  loading: boolean;
  sticky?: readonly string[];
  hidden?: readonly string[];
  keyText?: KeyText;
  keyNames?: ReadonlyMap<string, unknown>;
  onReorderingHeader?: ColumnsControlConfig['onReorderingHeader'];
};

const forms = new Intl.PluralRules('ru');
export function formatHeaderDragCount(count: number) {
  const form = forms.select(count);
  let unit = 'колонок';
  if (form === 'one') unit = 'колонка';
  if (form === 'few') unit = 'колонки';
  return `${count.toLocaleString('ru-RU')} ${unit}`;
}

// Новые литералы правил не должны инвалидировать модель всей шапки.
function useStructuralRules(config?: HeaderDragConfig) {
  const disabledKeys = config?.disabledKeys ?? emptyKeys;
  const linkedColumns = config?.linkedColumns ?? [];
  const [previous, setPrevious] = useState({ disabledKeys, linkedColumns });
  if (
    sameOrder(previous.disabledKeys, disabledKeys) &&
    previous.linkedColumns.length === linkedColumns.length &&
    linkedColumns.every((block, i) =>
      sameOrder(block, previous.linkedColumns[i] ?? emptyKeys),
    )
  )
    return previous;
  const next = { disabledKeys, linkedColumns };
  setPrevious(next);
  return next;
}

export function useHeaderDrag({
  columns,
  config,
  order,
  setOrder,
  pairs,
  pinned,
  loading,
  sticky = emptyKeys,
  hidden = emptyKeys,
  keyText = 'text',
  keyNames,
  onReorderingHeader,
}: Options): HeaderDragState {
  const hideIconRef = useRef<HTMLSpanElement>(null);
  const pending = useRef(false);
  // При подтверждении панель может сразу закрыться. Сверяем принятый
  // таблицей порядок здесь, после синхронных изменений из onConfirm.
  const confirmation = useRef<
    { move: HeaderDragAppliedMove; expected: string[] } | undefined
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
  const structure = useStructuralRules(config);
  const { linkedColumns, disabledKeys } = structure;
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
    (loading || config?.enable === false || keyboard.revision !== revision)
  )
    setKeyboard(undefined);
  const latest = useRef({ config, revision, loading, onReorderingHeader });
  useLayoutEffect(() => {
    latest.current = { config, revision, loading, onReorderingHeader };
  }, [config, revision, loading, onReorderingHeader]);
  const external = !!config?.onDrop;
  const prepared = useMemo(() => {
    if (!enabledConfig) return undefined;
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
    const ordered = orderHeaderLeaves(leaves, external ? undefined : order);
    const model = createHeaderModel(
      ordered,
      structure,
      pairs,
      pinned,
      hidden,
      sticky,
    );
    const panelModel =
      pinned.length || hidden.length
        ? createHeaderModel(ordered, structure, pairs, [], [], sticky)
        : model;
    return {
      ordered,
      model,
      panelModel,
      linked: linkedKeys(structure.linkedColumns, pairs),
    };
  }, [
    enabledConfig,
    columns,
    pairs,
    keyText,
    keyNames,
    external,
    order,
    structure,
    pinned,
    hidden,
    sticky,
  ]);
  const enabled = !loading && config?.enable !== false;
  const predicate = config?.canDrag;
  // Ручки входят в рендереры колонок. Новая функция с тем же результатом
  // не меняет рендереры, а при изменении прав они обновляются в этом же кадре.
  const handleKeys = useMemo(
    () =>
      enabled && predicate
        ? prepared?.model.draggableKeys(predicate)
        : undefined,
    [enabled, prepared, predicate],
  );
  const stableHandles = useStableColumnKeys(handleKeys);
  const canDrag = useMemo(() => {
    if (stableHandles) {
      const available = new Set(stableHandles);
      return (key: string) => available.has(key);
    }
    return (key: string) => enabled && !!prepared?.model.canDrag(key);
  }, [enabled, prepared, stableHandles]);
  const bindings = useMemo(() => {
    if (!prepared || !config) return undefined;
    const { model, panelModel, linked } = prepared;
    const canDragInPanel = (
      key: string,
      localPinned: readonly string[] = pinned,
    ) =>
      enabled &&
      panelModel.canDrag(key, config) &&
      !(panelModel.blocks.get(key) ?? [key]).some((k) =>
        localPinned.includes(k),
      );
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
        !config.resolveDrag &&
        !config.resolveTarget &&
        !config.rules &&
        !config.linkedColumns?.length &&
        !config.canDrag &&
        !config.canDrop &&
        !config.disabledKeys?.length,
      linked,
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
        const item = panelModel.capture(source, config)?.item;
        const target: HeaderDragTarget = { kind: 'header', header, side };
        if (!item || !panelModel.allowed(item, target, 'sidebar', config))
          return undefined;
        return panelModel.move(local, item, target, 'sidebar');
      },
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
      formatCount: formatHeaderDragCount,
      outsidePreview: external
        ? {
            action: 'hide',
            color: outlineNegative,
            icon: () => hideIconRef.current?.firstElementChild ?? null,
          }
        : undefined,
      autoScroll: config.autoScroll,
      canDrag,
      resolveDrag(point) {
        if (pending.current) return null;
        const source = model.locate(point.key, point.leafKey);
        if (!source) return null;
        const captured = model.capture(source, config);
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
              active.enable === false ||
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
    return { drag, panel };
  }, [
    config,
    prepared,
    external,
    enabled,
    canDrag,
    pinned,
    sticky,
    revision,
    order,
    setOrder,
  ]);
  if (!bindings || !prepared || !config) return {};
  const { drag, panel } = bindings;
  return {
    hideIconRef: external ? hideIconRef : undefined,
    experimental: enabled ? { headerDrag: drag } : undefined,
    panel: external ? undefined : panel,
    announcement,
    keyboard:
      enabled && keyboard?.revision === revision && keyboard
        ? {
            input: keyboard.input,
            columns: prepared.ordered,
            drag,
            close: () => setKeyboard(undefined),
            announce: (name: string) =>
              setAnnouncement(
                external
                  ? `Действие передано приложению. ${name}`
                  : `Порядок изменён. ${name}`,
              ),
          }
        : undefined,
  };
}
