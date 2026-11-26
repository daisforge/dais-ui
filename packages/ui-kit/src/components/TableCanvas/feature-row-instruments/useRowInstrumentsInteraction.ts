import type { DataEditorRef, GridSelection } from '@daisforge/glide-data-grid';
import { type RefObject, useLayoutEffect, useRef, useState } from 'react';

import type { Key, ObjectForExtending } from '../types';
import {
  getRowInstrumentsPlacement,
  type RowInstrumentsPlacement,
} from './geometry';
import {
  getActionableRow,
  getRowInstrumentsIdentity,
  isSameRow,
  type RowInstrumentsIdentity,
} from './rows';

const SCROLL_SETTLE_MS = 500;
const EDITOR_SELECTOR = "[id^='gdg-overlay-']";
const FOCUSABLE_ACTION =
  'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

type Position = { x: number; y: number };
type Cell = readonly [number, number];
type MouseArgs = ReturnType<DataEditorRef['getMouseArgsForPosition']>;

const getPhysicalRow = (event: MouseArgs) =>
  event?.kind === 'cell' ? (event.rawLocation ?? event.location)[1] : undefined;

export type InteractionProps<RowType> = {
  container: HTMLDivElement;
  scroller: HTMLDivElement;
  gridRef: RefObject<DataEditorRef>;
  editorPortalRef: RefObject<HTMLDivElement>;
  selection: GridSelection;
  lastColumnIndex: number;
  hasStickyRows: boolean;
  layout: object;
  rows: readonly RowType[];
  summaryRowCount: number;
  rowKeyGetter?: (row: RowType) => Key;
};

type Anchor<RowType> = RowInstrumentsIdentity<RowType> & {
  activation: number;
  col: number;
  rowIdx: number;
  placement: RowInstrumentsPlacement;
};

export function useRowInstrumentsInteraction<
  RowType extends ObjectForExtending,
>(props: InteractionProps<RowType>) {
  const { container, scroller, gridRef, editorPortalRef } = props;
  const inputs = useRef(props);
  const panelRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const keyboardFocus = useRef<HTMLElement | true>();
  const [anchor, setAnchor] = useState<Anchor<RowType>>();
  const [opened, setOpened] = useState(false);
  const interaction = useRef<{
    syncLayout: (layoutChanged: boolean) => void;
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
    let sequence = 0;
    let popupOpened = false;
    let usingKeyboard = false;
    let panelFocus: HTMLElement | undefined;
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

    const editing = () =>
      editorPortalRef.current?.querySelector(EDITOR_SELECTOR) != null;

    const setPopup = (next: boolean) => {
      if (popupOpened === next) return;
      popupOpened = next;
      setOpened(next);
    };

    const releaseActions = (restoreFocus: boolean) => {
      if (
        restoreFocus &&
        (inActions(doc.activeElement) ||
          (actionHadFocus && doc.activeElement === doc.body)) &&
        !editing()
      ) {
        gridRef.current?.focus();
      }
      usingKeyboard = false;
      actionHadFocus = false;
      panelFocus = undefined;
      keyboardFocus.current = undefined;
      setPopup(false);
    };

    const close = (restoreFocus = false) => {
      releaseActions(restoreFocus);
      if (current) {
        current = undefined;
        setAnchor(undefined);
      }
    };

    const getIdentity = (rowIdx: number) => {
      const { rows, rowKeyGetter } = inputs.current;
      const row = getActionableRow(rows, rowIdx);
      return row && getRowInstrumentsIdentity(row, rowIdx, rowKeyGetter);
    };

    const positionRow = ([col, rowIdx]: Cell, forcePlacement = false) => {
      const identity = getIdentity(rowIdx);
      if (!identity) return undefined;
      const previous =
        current?.rowIdx === rowIdx && isSameRow(current, identity)
          ? current
          : undefined;

      // X внутри одной строки не меняет позицию панели. Геометрию обновляют
      // подписки на resize и смену раскладки, а прокрутка сбрасывает якорь.
      if (previous && !forcePlacement && previous.row === identity.row)
        return previous;

      const latest = inputs.current;
      const grid = gridRef.current;
      const bounds = grid?.getBounds(col, rowIdx);
      if (!grid || !bounds || latest.lastColumnIndex < 0) return undefined;

      const placement = getRowInstrumentsPlacement(
        scroller,
        bounds,
        grid.getBounds(col, -1),
        latest.summaryRowCount > 0
          ? grid.getBounds(col, latest.rows.length)
          : undefined,
        scroller.scrollWidth <= scroller.clientWidth
          ? grid.getBounds(latest.lastColumnIndex, rowIdx)
          : undefined,
        latest.hasStickyRows
          ? (x, y) =>
              getPhysicalRow(grid.getMouseArgsForPosition(x, y)) === rowIdx
          : undefined,
      );
      if (!placement) return undefined;

      const previousPlacement = previous?.placement;
      if (
        previous?.row !== identity.row ||
        previousPlacement?.x !== placement.x ||
        previousPlacement.y !== placement.y ||
        previousPlacement.height !== placement.height ||
        previousPlacement.maxWidth !== placement.maxWidth
      ) {
        if (!previous) {
          close(usingKeyboard);
          sequence += 1;
        }
        current = {
          ...identity,
          col,
          rowIdx,
          placement,
          activation: previous?.activation ?? sequence,
        };
        setAnchor(current);
      }
      return current;
    };

    const hitTest = (target: EventTarget | null, position: Position) => {
      if (dragging || settleTimer !== undefined || editing()) {
        close();
        return;
      }
      if (popupOpened || usingKeyboard || inActions(target)) return;
      if (inGrid(target)) {
        const event = gridRef.current?.getMouseArgsForPosition(
          position.x,
          position.y,
        );
        const rowIdx = getPhysicalRow(event);
        if (
          event &&
          rowIdx !== undefined &&
          positionRow([event.location[0], rowIdx])
        ) {
          return;
        }
      }
      close();
    };

    const probe = () => {
      if (pointer) hitTest(doc.elementFromPoint(pointer.x, pointer.y), pointer);
      else if (!popupOpened && !usingKeyboard) close();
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
      pointer = { x: event.clientX, y: event.clientY };
      if (!current && !inGrid(event.target)) return;
      if (event.buttons !== 0 && !inActions(event.target)) return;
      observeScroll();
      hitTest(event.target, pointer);
    };

    const onPointerOut = (event: PointerEvent) => {
      if (event.relatedTarget || event.pointerType === 'touch') return;
      pointer = undefined;
      if (!popupOpened && !usingKeyboard) close();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (inActions(event.target)) {
        if (
          event.target instanceof Element &&
          panelRef.current?.contains(event.target)
        ) {
          panelFocus =
            event.target.closest<HTMLElement>(FOCUSABLE_ACTION) ?? undefined;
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
      if (
        event.target instanceof HTMLElement &&
        panelRef.current?.contains(event.target)
      ) {
        panelFocus = event.target;
      }
      if (!usingKeyboard || actionHadFocus) return;
      usingKeyboard = false;
      if (!popupOpened) deferProbe();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const panel = panelRef.current;
      if (
        event.key === 'Tab' &&
        !event.altKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        !popupOpened &&
        panel &&
        event.target instanceof HTMLElement &&
        panel.contains(event.target)
      ) {
        const controls = getFocusableActions(panel);
        const index = controls.indexOf(event.target);
        const next = controls[index + (event.shiftKey ? -1 : 1)];
        if (next) {
          event.preventDefault();
          event.stopPropagation();
          next.focus({ preventScroll: true });
          return;
        }
      }

      const inCanvas =
        event.target instanceof Node && canvas.contains(event.target);
      if (
        event.key === 'Escape' &&
        (inActions(event.target) || (popupOpened && inCanvas))
      ) {
        if (popupOpened) {
          usingKeyboard = true;
          keyboardFocus.current = panelFocus ?? true;
          setPopup(false);
          // Dropdown сам закрывает вложенный список по Esc. Canvas не должен
          // получить Esc, если фокус остался в таблице при открытии попапа.
          if (!inCanvas) return;
        } else {
          close(true);
        }
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (
        !inCanvas ||
        event.defaultPrevented ||
        event.repeat ||
        !event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.key !== 'F10' ||
        dragging ||
        settleTimer !== undefined ||
        editing()
      ) {
        return;
      }

      observeScroll();
      if (settleTimer !== undefined) return;
      const { current: cell, rows } = inputs.current.selection;
      const lastSelectedRow = rows.last();
      const location =
        cell?.cell ??
        (lastSelectedRow === undefined
          ? undefined
          : ([0, lastSelectedRow] as const));
      const previous = current;
      const next = location && positionRow(location);
      if (!next) return;

      event.preventDefault();
      event.stopPropagation();
      usingKeyboard = true;
      if (previous?.activation === next.activation) {
        if (panelRef.current) focusPanel(panelRef.current);
        else usingKeyboard = false;
      } else {
        keyboardFocus.current = true;
      }
    };

    const canInteract = (activation: number) => {
      observeScroll();
      if (!current || current.activation !== activation || editing())
        return false;
      const identity = getIdentity(current.rowIdx);
      if (identity && isSameRow(current, identity)) return true;
      close(usingKeyboard);
      deferProbe();
      return false;
    };

    interaction.current = {
      canInteract,
      panelMissing: () => releaseActions(usingKeyboard),
      requestOpen: (activation, next) => {
        if (!canInteract(activation) || popupOpened === next) return;
        setPopup(next);
        if (!next && !usingKeyboard) deferProbe();
      },
      syncLayout: (layoutChanged) => {
        syncEditorObserver();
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
    const editorObserver = new MutationObserver(() => {
      if (editing()) close();
      else if (pointer) deferProbe();
    });
    let observedEditorPortal: HTMLDivElement | null = null;
    const syncEditorObserver = () => {
      const next = editorPortalRef.current;
      if (observedEditorPortal === next) return;
      editorObserver.disconnect();
      if (next) editorObserver.observe(next, { childList: true });
      observedEditorPortal = next;
    };
    syncEditorObserver();

    doc.addEventListener('pointermove', onPointerMove, true);
    doc.addEventListener('pointerout', onPointerOut, true);
    doc.addEventListener('pointerdown', onPointerDown, true);
    doc.addEventListener('pointerup', onPointerEnd, true);
    doc.addEventListener('pointercancel', onPointerEnd, true);
    doc.addEventListener('keydown', onKeyDown, true);
    doc.addEventListener('focusin', onFocusIn);
    scroller.addEventListener('scroll', observeScroll, { passive: true });
    win.addEventListener('resize', handleResize);

    return () => {
      if (settleTimer !== undefined) win.clearTimeout(settleTimer);
      if (frame !== undefined) win.cancelAnimationFrame(frame);
      close();
      interaction.current = undefined;
      resizeObserver.disconnect();
      editorObserver.disconnect();
      doc.removeEventListener('pointermove', onPointerMove, true);
      doc.removeEventListener('pointerout', onPointerOut, true);
      doc.removeEventListener('pointerdown', onPointerDown, true);
      doc.removeEventListener('pointerup', onPointerEnd, true);
      doc.removeEventListener('pointercancel', onPointerEnd, true);
      doc.removeEventListener('keydown', onKeyDown, true);
      doc.removeEventListener('focusin', onFocusIn);
      scroller.removeEventListener('scroll', observeScroll);
      win.removeEventListener('resize', handleResize);
    };
  }, [container, editorPortalRef, gridRef, scroller]);

  useLayoutEffect(() => {
    const layoutChanged =
      props.rows !== inputs.current.rows ||
      props.rowKeyGetter !== inputs.current.rowKeyGetter ||
      props.layout !== inputs.current.layout ||
      props.hasStickyRows !== inputs.current.hasStickyRows ||
      props.summaryRowCount !== inputs.current.summaryRowCount;
    inputs.current = props;
    interaction.current?.syncLayout(layoutChanged);
  }, [props]);

  const row = anchor && getActionableRow(props.rows, anchor.rowIdx);
  let liveAnchor;
  if (
    anchor &&
    row &&
    isSameRow(
      anchor,
      getRowInstrumentsIdentity(row, anchor.rowIdx, props.rowKeyGetter),
    )
  ) {
    liveAnchor = row === anchor.row ? anchor : { ...anchor, row };
  }

  return {
    anchor: liveAnchor,
    opened,
    interaction,
    keyboardFocus,
    panelRef,
    portalRef,
  };
}

function getFocusableActions(panel: HTMLDivElement) {
  return Array.from(
    panel.querySelectorAll<HTMLElement>(FOCUSABLE_ACTION),
  ).filter(
    (element) => element.tabIndex >= 0 && element.getClientRects().length > 0,
  );
}

export function focusPanel(panel: HTMLDivElement, preferred?: HTMLElement) {
  const button =
    preferred && panel.contains(preferred)
      ? preferred
      : getFocusableActions(panel)[0];
  (button ?? panel).focus({ preventScroll: true });
}
