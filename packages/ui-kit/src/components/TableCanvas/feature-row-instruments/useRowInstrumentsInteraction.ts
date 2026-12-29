import type { GridMouseEventArgs } from '@daisforge/glide-data-grid';
import { useId, useLayoutEffect, useReducer, useRef, useState } from 'react';

import {
  isEscapeInProgress,
  trackEscape,
} from '../feature-overlays/canvas/core/hooks/useEscapeClose';
import { useTablePopover } from '../feature-overlays/context';
import type { ObjectForExtending } from '../types';
import {
  type Anchor,
  type Cell,
  getIdentity,
  getPhysicalRow,
  type InteractionProps,
  resolveAnchor,
} from './anchor';
import {
  focusPanel,
  getSelectedCell,
  isPanelShortcut,
  movePanelFocus,
  ownsEscape,
} from './focus';
import { isSameRow } from './rows';

const SCROLL_SETTLE_MS = 500;
type Position = { x: number; y: number };

export function useRowInstrumentsInteraction<
  RowType extends ObjectForExtending,
>(props: InteractionProps<RowType>) {
  const { container, scroller, gridRef, subscribe } = props;
  const inputs = useRef(props);
  const sequence = useRef(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const keyboardFocus = useRef(false);
  const [anchor, setAnchor] = useState<Anchor<RowType>>();
  const [menuRevision, resetMenu] = useReducer(
    (revision: number) => revision + 1,
    0,
  );
  const sourceId = useId();
  const { state, open, close: closeWindow } = useTablePopover();
  const opened =
    state.contentType === 'row-instrument' && state.sourceKey === sourceId;
  const interaction = useRef<{
    prepareRowAction: () => void;
    syncLayout: (layoutChanged: boolean) => void;
    windowReplaced: () => void;
    panelMissing: () => void;
    requestOpen: (activation: number, opened: boolean) => void;
    canInteract: (activation: number) => boolean;
  }>();

  useLayoutEffect(() => {
    const { ownerDocument: doc } = scroller;
    const win = doc.defaultView;
    const canvas =
      container.querySelector<HTMLCanvasElement>('canvas[tabindex]');
    if (!win || !canvas) return undefined;

    let current: Anchor<RowType> | undefined;
    let editing = false;
    let popupOpened = false;
    let usingKeyboard = false;
    let actionHadFocus = false;
    let dragging = false;
    let pointer: Position | undefined;
    let settleTimer: number | undefined;
    let frame: number | undefined;
    let scrollX = scroller.scrollLeft;
    let scrollY = scroller.scrollTop;
    let width = scroller.clientWidth;
    let height = scroller.clientHeight;

    const inActions = (target: EventTarget | null) =>
      target instanceof Node &&
      (panelRef.current?.contains(target) ||
        portalRef.current?.contains(target));

    const inGrid = (target: EventTarget | null) =>
      target === canvas || target === scroller;

    const prepareRowAction = () => {
      const cell = usingKeyboard
        ? getSelectedCell(inputs.current.selection)
        : undefined;
      inputs.current.clearForRowAction(
        cell && cell[1] === current?.rowIdx ? cell : undefined,
      );
    };

    const setPopup = (next: boolean) => {
      if (popupOpened === next) return;
      popupOpened = next;
      if (next && current) {
        prepareRowAction();
        inputs.current.holdRowHover(current.rowIdx);
        open({ contentType: 'row-instrument', sourceKey: sourceId });
      } else {
        // Меню может закрыться под неподвижной мышью. Glide не пришлёт новое наведение.
        const target = pointer && doc.elementFromPoint(pointer.x, pointer.y);
        const overButton = target && panelRef.current?.contains(target);
        const hovered =
          pointer && target && inGrid(target)
            ? gridRef.current?.getMouseArgsForPosition(pointer.x, pointer.y)
            : undefined;
        const cell =
          hovered?.kind === 'cell'
            ? (hovered.rawLocation ?? hovered.location)
            : undefined;
        inputs.current.holdRowHover(
          undefined,
          overButton && current ? [current.col, current.rowIdx] : cell,
        );
        closeWindow({ sourceKey: sourceId });
      }
    };

    const hasActionFocus = () =>
      inActions(doc.activeElement) ||
      (actionHadFocus && doc.activeElement === doc.body);

    const releaseActions = (restoreFocus: boolean) => {
      if (restoreFocus && hasActionFocus() && !editing) {
        inputs.current.returnFocus();
      }
      usingKeyboard = false;
      actionHadFocus = false;
      keyboardFocus.current = false;
      setPopup(false);
    };

    const close = (restoreFocus = false) => {
      releaseActions(restoreFocus);
      if (current) {
        current = undefined;
        setAnchor(undefined);
      }
    };

    const positionRow = (cell: Cell, forcePlacement = false) => {
      const next = resolveAnchor(
        inputs.current,
        current,
        cell,
        forcePlacement,
        sequence.current + 1,
      );
      if (!next || next === current) return next;
      if (next.activation !== current?.activation) {
        releaseActions(usingKeyboard);
        sequence.current = next.activation;
      }
      current = next;
      setAnchor(next);
      return next;
    };

    const hoverBlocked = () =>
      popupOpened ||
      usingKeyboard ||
      dragging ||
      editing ||
      settleTimer !== undefined;

    const showHoveredRow = (event: GridMouseEventArgs | undefined) => {
      const rowIdx = getPhysicalRow(event);
      if (
        !event ||
        rowIdx === undefined ||
        !positionRow([event.location[0], rowIdx])
      ) {
        close();
      }
    };

    // При неподвижном указателе Glide не присылает новое событие после прокрутки.
    const probe = () => {
      if (hoverBlocked()) return;
      const target = pointer && doc.elementFromPoint(pointer.x, pointer.y);
      if (inActions(target ?? null)) return;
      if (pointer && target && inGrid(target)) {
        showHoveredRow(
          gridRef.current?.getMouseArgsForPosition(pointer.x, pointer.y),
        );
      } else {
        close();
      }
    };

    const deferProbe = () => {
      if (frame !== undefined) return;
      frame = win.requestAnimationFrame(() => {
        frame = undefined;
        probe();
      });
    };

    const observeScroll = () => {
      const x = scroller.scrollLeft;
      const y = scroller.scrollTop;
      if (x === scrollX && y === scrollY) return;
      scrollX = x;
      scrollY = y;
      if (settleTimer !== undefined) win.clearTimeout(settleTimer);
      settleTimer = win.setTimeout(() => {
        settleTimer = undefined;
        deferProbe();
      }, SCROLL_SETTLE_MS);
      // Даже focus({ preventScroll: true }) может запустить автопрокрутку Glide.
      close();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      if (inGrid(event.target) || inActions(event.target)) {
        pointer = { x: event.clientX, y: event.clientY };
        return;
      }
      pointer = undefined;
      if (current && !popupOpened && !usingKeyboard) close();
    };

    const onPointerOut = (event: PointerEvent) => {
      if (event.relatedTarget || event.pointerType === 'touch') return;
      pointer = undefined;
      if (!popupOpened && !usingKeyboard) close();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (inActions(event.target)) {
        if (
          event.target instanceof Node &&
          panelRef.current?.contains(event.target)
        ) {
          usingKeyboard = false;
        }
        return;
      }
      // Убираем панель до начала выделения или перетаскивания в Glide.
      dragging = inGrid(event.target);
      if (event.pointerType === 'touch') pointer = undefined;
      close();
    };

    const onPointerEnd = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (event.type === 'pointercancel') pointer = undefined;
      else if (event.pointerType !== 'touch') {
        pointer = { x: event.clientX, y: event.clientY };
      }
      deferProbe();
    };

    const onFocusIn = (event: FocusEvent) => {
      actionHadFocus = !!inActions(event.target);
      if (!usingKeyboard || actionHadFocus) return;
      usingKeyboard = false;
      if (!popupOpened) deferProbe();
    };

    const restorePanelFocus = () => {
      usingKeyboard = true;
      keyboardFocus.current = true;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (popupOpened && event.key === 'Escape') trackEscape(event);
      const panel = panelRef.current;
      if (!popupOpened && panel && movePanelFocus(event, panel)) return;

      const inCanvas =
        event.target instanceof Node && canvas.contains(event.target);
      if (
        event.key === 'Escape' &&
        (inActions(event.target) || (popupOpened && inCanvas))
      ) {
        if (event.defaultPrevented || !(event.target instanceof Element))
          return;
        const host = portalRef.current?.contains(event.target)
          ? portalRef.current
          : panel;
        if (!inCanvas && host && ownsEscape(event.target, host, popupOpened))
          return;
        if (popupOpened) {
          // Escape из beforeList/afterList не доходит до триггера Dropdown.
          // Сбрасываем и внутреннее состояние списка при закрытии со стороны таблицы.
          resetMenu();
          restorePanelFocus();
          setPopup(false);
        } else {
          close(true);
        }
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (!inCanvas || !isPanelShortcut(event) || dragging || editing) return;

      observeScroll();
      // Задержка после прокрутки нужна только для наведения мышью.
      const location = getSelectedCell(inputs.current.selection);
      const previous = current;
      const next = location && positionRow(location);
      if (!next) return;

      event.preventDefault();
      event.stopPropagation();
      usingKeyboard = true;
      if (previous?.activation === next.activation) {
        if (panelRef.current) focusPanel(panelRef.current, buttonRef.current);
        else usingKeyboard = false;
      } else {
        keyboardFocus.current = true;
      }
    };

    const canInteract = (activation: number) => {
      observeScroll();
      if (!current || current.activation !== activation || editing)
        return false;
      const identity = getIdentity(inputs.current, current.rowIdx);
      if (identity && isSameRow(current, identity)) return true;
      close(usingKeyboard);
      deferProbe();
      return false;
    };

    interaction.current = {
      canInteract,
      prepareRowAction,
      windowReplaced: () => {
        if (popupOpened) close();
      },
      panelMissing: () => releaseActions(usingKeyboard),
      requestOpen: (activation, next) => {
        if (!canInteract(activation) || popupOpened === next) return;
        // Escape из Dropdown возвращает фокус к его кнопке и при открытии мышью.
        if (
          !next &&
          (isEscapeInProgress() || (usingKeyboard && hasActionFocus()))
        ) {
          restorePanelFocus();
        }
        setPopup(next);
        if (!next && !usingKeyboard) deferProbe();
      },
      syncLayout: (layoutChanged) => {
        if (
          layoutChanged &&
          current &&
          !positionRow([current.col, current.rowIdx], true)
        ) {
          close(usingKeyboard);
        }
        if (layoutChanged && pointer) deferProbe();
      },
    };

    const handleResize = () => {
      if (width === scroller.clientWidth && height === scroller.clientHeight)
        return;
      width = scroller.clientWidth;
      height = scroller.clientHeight;
      close();
      deferProbe();
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(scroller);
    const unsubscribe = subscribe({
      onMouseMove: (event) => {
        // После касания нет события ухода курсора, поэтому панель осталась бы на строке.
        if (event.isTouch || event.buttons || hoverBlocked()) return;
        if (event.kind === 'out-of-bounds' && !current) return;
        observeScroll();
        if (settleTimer === undefined) showHoveredRow(event);
      },
      onEditorChange: (editorOpened) => {
        if (editing === editorOpened) return;
        editing = editorOpened;
        if (editing) close();
        else if (pointer) deferProbe();
      },
    });

    const listeners = new AbortController();
    const { signal } = listeners;
    const capture = { capture: true, signal };
    doc.addEventListener('pointermove', onPointerMove, capture);
    doc.addEventListener('pointerout', onPointerOut, capture);
    doc.addEventListener('pointerdown', onPointerDown, capture);
    doc.addEventListener('pointerup', onPointerEnd, capture);
    doc.addEventListener('pointercancel', onPointerEnd, capture);
    doc.addEventListener('keydown', onKeyDown, capture);
    doc.addEventListener('focusin', onFocusIn, { signal });
    scroller.addEventListener('scroll', observeScroll, {
      passive: true,
      signal,
    });
    win.addEventListener('resize', handleResize, { signal });

    return () => {
      if (settleTimer !== undefined) win.clearTimeout(settleTimer);
      if (frame !== undefined) win.cancelAnimationFrame(frame);
      close();
      interaction.current = undefined;
      resizeObserver.disconnect();
      unsubscribe();
      listeners.abort();
    };
  }, [container, gridRef, scroller, subscribe, open, closeWindow, sourceId]);

  // Фильтр или другое окно заняло общий слот. Закрываем только свой источник.
  useLayoutEffect(() => {
    if (!opened) interaction.current?.windowReplaced();
  }, [opened]);

  useLayoutEffect(() => {
    const layoutChanged =
      props.rows !== inputs.current.rows ||
      props.rowKeyGetter !== inputs.current.rowKeyGetter ||
      props.layout !== inputs.current.layout ||
      props.treeGrouping !== inputs.current.treeGrouping ||
      props.hasStickyRows !== inputs.current.hasStickyRows ||
      props.summaryRowCount !== inputs.current.summaryRowCount;
    inputs.current = props;
    interaction.current?.syncLayout(layoutChanged);
  }, [props]);

  const identity = anchor && getIdentity(props, anchor.rowIdx);
  const liveAnchor =
    anchor && identity && isSameRow(anchor, identity)
      ? { ...anchor, row: identity.row }
      : undefined;

  return {
    anchor: liveAnchor,
    menuRevision,
    buttonRef,
    opened,
    interaction,
    keyboardFocus,
    panelRef,
    portalRef,
  };
}
