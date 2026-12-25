import {
  CompactSelection,
  type GridSelection,
} from '@daisforge/glide-data-grid';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import type { RowAxisState } from './selectionViewTypes';

const MODIFIER_KEYS = new Set(['Control', 'Meta', 'Shift', 'Alt']);
const RANGE_KEYS = /^(ArrowUp|ArrowDown|Home|End)$/;
const SIDE_KEYS = /^Arrow(Left|Right)$/;

const EMPTY_ROWS: RowAxisState = {
  rows: CompactSelection.empty(),
  phase: 'ctrl',
  cellRangeCount: 0,
};

interface RowGesture {
  ctrlBase: CompactSelection;
  ctrl: boolean;
  shift: boolean;
  keepRows: boolean;
  retain: boolean;
  pointer: boolean;
  rightClick: boolean;
  pendingClick: boolean;
}

type Current = NonNullable<GridSelection['current']>;

function nextRowSelection(
  state: RowAxisState,
  gesture: RowGesture,
  current: Current,
  previous: GridSelection['current'],
  allowCells: boolean,
) {
  const { y, height } = current.range;
  const anchor = current.cell[1];
  if (gesture.shift && state.base) {
    const next: RowAxisState = {
      ...state,
      rows: state.base.add([y, y + Math.max(height, 1)]),
      phase: 'active',
      anchor,
    };
    return { next, ctrlBase: gesture.ctrlBase };
  }
  if (!gesture.ctrl) return undefined;

  let base = gesture.ctrlBase;
  let { cellRangeCount } = state;
  if (!state.rows.length && previous?.range.width !== 0) {
    cellRangeCount = 0;
    if (allowCells && previous) {
      cellRangeCount = previous.rangeStack.filter((r) => r.width > 0).length;
      if (previous.cell[0] !== current.cell[0]) cellRangeCount++;
    }
    // До первого Ctrl строка хранится в нативном диапазоне.
    // После снятия выбора в нём остаётся только якорь нулевой ширины.
    if (!base.length && previous && previous.cell[0] === current.cell[0]) {
      const { y, height } = previous.range;
      base = base.add([y, y + Math.max(height, 1)]);
    }
  }

  const toggle = height <= 1;
  let rows: CompactSelection;
  if (toggle) {
    // При возврате Ctrl-протяжки к началу с пустой базой снимаем первую строку.
    const remove = base.hasIndex(y) || (!base.length && state.rows.hasIndex(y));
    rows = remove ? base.remove(y) : base.add(y);
  } else {
    rows = base.add([y, y + Math.max(height, 1)]);
  }
  const snapshot = toggle ? rows : base;
  const next: RowAxisState = {
    rows,
    phase: rows.length && state.phase !== 'ctrl' ? 'extended' : 'ctrl',
    base: rows.length ? snapshot : undefined,
    anchor,
    cellRangeCount,
  };
  return { next, ctrlBase: base };
}

function clipRows(rows: CompactSelection, limit: number) {
  return CompactSelection.create(
    rows.items
      .filter(([start]) => start < limit)
      .map(([start, end]) => [start, Math.min(end, limit)]),
  );
}

export function useRowAxisSelection(restored?: RowAxisState) {
  const [state, setState] = useState(restored ?? EMPTY_ROWS);
  const headerSelectedRowIndexes = useMemo(
    () => state.rows.toArray(),
    [state.rows],
  );
  const stateRef = useRef(state);
  stateRef.current = state;
  const gestureRef = useRef<RowGesture>({
    ctrlBase: EMPTY_ROWS.rows,
    ctrl: false,
    shift: false,
    keepRows: false,
    retain: false,
    pointer: false,
    rightClick: false,
    pendingClick: false,
  });

  const clearRowSelection = useCallback(() => setState(EMPTY_ROWS), []);

  const selectRows = useCallback(
    (
      current: Current,
      previous: GridSelection['current'],
      allowCells: boolean,
    ) => {
      const gesture = gestureRef.current;
      const result = nextRowSelection(
        stateRef.current,
        gesture,
        current,
        previous,
        allowCells,
      );
      if (result) gesture.ctrlBase = result.ctrlBase;
      setState(result?.next ?? EMPTY_ROWS);
      return result?.next;
    },
    [],
  );

  const applyClippedRows = useCallback((rows: CompactSelection) => {
    // Базу текущей протяжки и базу следующего Shift ограничиваем независимо.
    const limit = (rows.last() ?? -1) + 1;
    const gesture = gestureRef.current;
    gesture.ctrlBase =
      gesture.pointer && gesture.ctrl
        ? clipRows(gesture.ctrlBase, limit)
        : rows;
    const previous = stateRef.current;
    const base = previous.base && clipRows(previous.base, limit);
    const next = rows.length
      ? { ...previous, rows, base: base?.length ? base : undefined }
      : EMPTY_ROWS;
    setState(next);
    return next;
  }, []);

  useEffect(() => {
    const gesture = gestureRef.current;
    const onPointerDown = (event: PointerEvent) => {
      gesture.retain = false;
      gesture.ctrl = event.ctrlKey || event.metaKey;
      gesture.ctrlBase = stateRef.current.rows;
      gesture.shift = event.button === 0 && event.shiftKey && !gesture.ctrl;
      gesture.keepRows = false;
      // Обычный клик по якорю после Shift или Ctrl Glide может пропустить.
      // Исключение — якорь остался единственной выбранной строкой: клик
      // по нему дал бы onChange без видимых изменений.
      const { anchor, rows } = stateRef.current;
      gesture.pendingClick =
        anchor !== undefined &&
        !(rows.length === 1 && rows.hasIndex(anchor)) &&
        event.button === 0 &&
        !gesture.ctrl &&
        !event.shiftKey;
      gesture.pointer = true;
      gesture.rightClick = event.button === 2;
    };
    const onPointerUp = () => {
      gesture.pointer = false;
      gesture.shift = false;
    };
    // Клавиатура это не жест мышью: признаки правой кнопки и Ctrl с прошлого
    // клика не должны менять смысл стрелок. Сами модификаторы не считаются,
    // иначе автоповтор зажатого Ctrl сбрасывал бы признак посреди протяжки.
    const onKeyDown = (event: KeyboardEvent) => {
      if (MODIFIER_KEYS.has(event.key)) return;
      gesture.rightClick = false;
      gesture.ctrl = false;
      gesture.retain = event.altKey && event.key.startsWith('Arrow');
      const shiftOnly = event.shiftKey && !event.altKey;
      // Shift+↑/↓, Home и End меняют активный диапазон так же, как
      // Shift-клик: Glide держит якорь и двигает край.
      gesture.shift = shiftOnly && RANGE_KEYS.test(event.key);
      // Shift+←/→ меняет у Glide только ширину диапазона. Набор строк
      // остаётся прежним, пересчёт вернул бы в него снятый якорь.
      gesture.keepRows = shiftOnly && SIDE_KEYS.test(event.key);
    };
    // Glide меняет выделение синхронно на keydown, после отпускания признак
    // не нужен.
    const onKeyUp = (event: KeyboardEvent) => {
      if (event.key.startsWith('Arrow')) gesture.retain = false;
      if (!MODIFIER_KEYS.has(event.key)) {
        gesture.shift = false;
        gesture.keepRows = false;
      }
    };
    // Признак правого клика снимается сразу после contextmenu. Слушаем в фазе
    // захвата: stopPropagation на элементе слушателю не мешает.
    let contextMenuTimer: ReturnType<typeof setTimeout> | undefined;
    const onContextMenu = () => {
      clearTimeout(contextMenuTimer);
      contextMenuTimer = setTimeout(() => {
        gesture.rightClick = false;
      }, 0);
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('pointerup', onPointerUp, true);
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('keyup', onKeyUp, true);
    window.addEventListener('contextmenu', onContextMenu, true);
    return () => {
      clearTimeout(contextMenuTimer);
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('pointerup', onPointerUp, true);
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('keyup', onKeyUp, true);
      window.removeEventListener('contextmenu', onContextMenu, true);
    };
  }, []);

  return {
    gestureRef,
    state,
    selectRows,
    applyClippedRows,
    headerSelectedRowIndexes,
    clearRowSelection,
  };
}
