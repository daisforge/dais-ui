import {
  CompactSelection,
  type GridSelection,
  type Rectangle,
} from '@daisforge/glide-data-grid';
import { act, renderHook } from '@testing-library/react';
import { type PointerEvent, useState } from 'react';
import { describe, expect, it, onTestFinished, vi } from 'vitest';

import { useCopy } from '../../../TableCanvas/feature-cell-transfer/hooks/useCopy';
import { usePaste } from '../../../TableCanvas/feature-cell-transfer/hooks/usePaste';
import type {
  CellTransferConfig,
  TransferColumnConfig,
} from '../../../TableCanvas/feature-cell-transfer/types';
import { resolveTransferTargets } from '../../../TableCanvas/feature-cell-transfer/utils/resolveTransferTargets';
import type {
  CellsSelectionMode,
  ColumnGlideLast,
  ObjectForExtending,
} from '../../types';
import type { SelectionSnapshot } from './selectionViewTypes';
import { useGridInteractionGuard } from './useGridInteractionGuard';
import { useGridSelectionState } from './useGridSelectionState';
import { useSelectionOnViewChange } from './useSelectionOnViewChange';
import { useTableSelectionSystem } from './useTableSelectionSystem';

// Колонки: [нумерация(service), a, b, c] → firstDataCol = 1, numberingColumnIndex = 0.
const COLUMNS = [
  { id: 'row-markers', isServiceColumn: true },
  { id: 'a', isServiceColumn: false },
  { id: 'b', isServiceColumn: false },
  { id: 'c', isServiceColumn: false },
] as unknown as readonly ColumnGlideLast<ObjectForExtending, unknown>[];

const EMPTY_SELECTION: GridSelection = {
  current: undefined,
  rows: CompactSelection.empty(),
  columns: CompactSelection.empty(),
};

/** Мок glide-выделения с current.range. */
const gridSel = (
  cell: [number, number],
  range: { x: number; y: number; width: number; height: number }
): GridSelection =>
  ({ current: { cell, range, rangeStack: [] } } as unknown as GridSelection);

/** Событие клика по шапке (нужны только модификаторы). */
const headerEvent = (mods: Partial<{ shiftKey: boolean; ctrlKey: boolean }>) =>
  ({ shiftKey: false, ctrlKey: false, metaKey: false, ...mods } as never);

const BASE_PROPS = {
  columns: COLUMNS,
  cellsSelectionMode: 'range-cell' as const,
  highlightActiveType: 'disabled' as const,
  enableColumnSelection: true,
  enableRowSelection: true,
  enableSelectAll: true,
  leadingServiceColumnsCount: 1,
  dataRowCount: 5,
};

function setup(overrides: Record<string, unknown> = {}) {
  const handleGridSelectionChange = vi.fn();
  const handleSelectionCleared = vi.fn();

  const props = {
    ...BASE_PROPS,
    selection: EMPTY_SELECTION,
    handleGridSelectionChange,
    handleSelectionCleared,
    ...overrides,
  };

  const view = renderHook((p: typeof props) => useTableSelectionSystem(p), {
    initialProps: props,
  });

  return { view, handleGridSelectionChange };
}

const INITIAL_ROWS = Array.from({ length: 8 }, (_, i) => i);
const WITH_CHECKBOXES = [
  COLUMNS[0],
  { id: 'checkbox', isServiceColumn: true },
  ...COLUMNS.slice(1),
] as typeof COLUMNS;

function copyGridSelection({ current, ...axes }: GridSelection): GridSelection {
  return {
    ...axes,
    current: current && {
      ...current,
      range: { ...current.range },
      rangeStack: current.rangeStack.map((rect) => ({ ...rect })),
    },
  };
}

interface SelectionOptions {
  resetOnViewChange?: boolean;
  dataColumns?: typeof COLUMNS;
  copyOnChange?: boolean;
}

/** Система выделения поверх настоящего useGridSelectionState: `onSelectionEmit` — то, что получит потребитель */
function setupWithNative(
  rowCount = BASE_PROPS.dataRowCount,
  initialMode: CellsSelectionMode = BASE_PROPS.cellsSelectionMode,
  {
    resetOnViewChange = false,
    dataColumns = COLUMNS,
    copyOnChange = false,
  }: SelectionOptions = {},
) {
  const onSelectionEmit = vi.fn();
  const history: { current: SelectionSnapshot<number> | undefined } = {
    current: undefined,
  };
  const criteria = {};
  const rowKey = (row: number) => row;
  const checkboxColumns = WITH_CHECKBOXES.slice(0, dataColumns.length + 1);
  const initialProps: {
    rows: number[];
    checkboxes: boolean;
    visibleColumns?: typeof dataColumns;
    cellsSelectionMode?: CellsSelectionMode;
  } = {
    rows: Array.from({ length: rowCount }, (_, i) => i),
    checkboxes: false,
  };
  const view = renderHook(
    ({
      rows,
      checkboxes,
      visibleColumns = dataColumns,
      cellsSelectionMode = initialMode,
    }) => {
      const columns = checkboxes ? checkboxColumns : visibleColumns;
      const [external, setExternal] = useState(EMPTY_SELECTION);
      const controlled = copyOnChange ? external : undefined;
      const native = useGridSelectionState({
        cellsSelectionMode,
        columns,
        gridSelection: controlled,
        onExternalSelectionChange: (_, initial) => {
          if (!initial) system.resetAxes();
        },
        onGridSelectionChange: (next) => setExternal(copyGridSelection(next)),
        onSelectionEmit,
      });
      const system = useTableSelectionSystem({
        ...BASE_PROPS,
        cellsSelectionMode,
        columns,
        leadingServiceColumnsCount: checkboxes ? 2 : 1,
        dataRowCount: rows.length,
        selection: native.selection,
        handleGridSelectionChange: native.handleGridSelectionChange,
        handleSelectionCleared: native.handleSelectionCleared,
      });
      useSelectionOnViewChange({
        view: { rows, rowKey, criteria, loading: false, resetOnViewChange },
        history,
        columns,
        acceptExternalCoordinates: native.acceptExternalCoordinates,
        controlled,
        mode: cellsSelectionMode,
        selection: native.selection,
        hasAxes: system.hasAxisSelection,
        selectedRows: system.headerSelectedRowIndexes,
        shiftSelection: system.shiftSelection,
        selectedColumns: system.storedColumnIndexes,
        getBlock: (x, y) => ({ x, y, width: 1, height: 1 }),
        apply: native.applyViewSelection,
        applyAxes: system.applyClippedAxes,
      });
      const guard = useGridInteractionGuard(
        { rows, columns },
        { current: undefined },
        { onGridSelectionChange: system.handleGridSelectionWithColumnReset },
      );
      return {
        ...system,
        guard,
        nativeSelection: native.selection,
        history,
        external,
        echo: () => setExternal(copyGridSelection),
      };
    },
    { initialProps },
  );
  return { view, onSelectionEmit };
}

describe('useTableSelectionSystem — выделение колонок', () => {
  it('после сброса Shift начинает выбор с новой колонки', () => {
    const { view, onSelectionEmit } = setupWithNative();
    act(() => view.result.current.selectColumnFromHeader(3, headerEvent({})));
    act(() => view.result.current.resetAxes());
    act(() => view.result.current.selectColumnFromHeader(1, headerEvent({ shiftKey: true })));
    expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({x: 1, y: 0, width: 1, height: 5});
  });

  it('numberingColumnIndex вычисляется по служебной колонке row-markers', () => {
    const { view } = setup();
    expect(view.result.current.numberingColumnIndex).toBe(0);
  });

  it('Ctrl+клик по колонке → своё состояние (selectedColumnIndexes), glide очищается', () => {
    const { view, handleGridSelectionChange } = setup();

    act(() => {
      view.result.current.selectColumnFromHeader(
        2,
        headerEvent({ ctrlKey: true })
      );
    });

    expect(view.result.current.selectedColumnIndexes).toEqual([2]);
    // Ctrl-выбор несмежных колонок → нативное glide-выделение чистим.
    expect(
      handleGridSelectionChange.mock.lastCall?.[0].current
    ).toBeUndefined();
  });

  it('одиночный клик по колонке → нативный вертикальный range (рисует glide, не своё состояние)', () => {
    const { view, handleGridSelectionChange } = setup();

    act(() => {
      view.result.current.selectColumnFromHeader(1, headerEvent({}));
    });

    // Реальный current.range на всю высоту данных.
    expect(handleGridSelectionChange).toHaveBeenCalledWith(
      expect.objectContaining({
        current: expect.objectContaining({
          range: { x: 1, y: 0, width: 1, height: 5 },
        }),
      })
    );
    // Смежный выбор идёт нативным путём — в собственном наборе колонок пусто.
    expect(view.result.current.selectedColumnIndexes).toEqual([]);
  });
});

describe('useTableSelectionSystem — инвариант взаимоисключения', () => {
  it('обычное выделение ячеек сбрасывает ранее выбранные Ctrl-колонки', () => {
    const { view } = setup();

    act(() => {
      view.result.current.selectColumnFromHeader(
        2,
        headerEvent({ ctrlKey: true })
      );
    });
    expect(view.result.current.selectedColumnIndexes).toEqual([2]);

    act(() => {
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([1, 1], { x: 1, y: 1, width: 1, height: 1 })
      );
    });

    expect(view.result.current.selectedColumnIndexes).toEqual([]);
  });
});

describe('useTableSelectionSystem — выделение строк по нумерации', () => {
  it('клик по нумерации (без Ctrl) → нативный range на ширину данных', () => {
    const { view, handleGridSelectionChange } = setup();

    act(() => {
      window.dispatchEvent(new Event('pointerdown'));
      // клик по колонке нумерации (x=0), строки 2..3
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 2], { x: 0, y: 2, width: 1, height: 2 })
      );
    });

    // Реальный горизонтальный range: x = firstDataCol(1), width = 4-1 = 3.
    expect(handleGridSelectionChange).toHaveBeenCalledWith(
      expect.objectContaining({
        current: expect.objectContaining({
          range: { x: 1, y: 2, width: 3, height: 2 },
        }),
      })
    );
    // Смежные строки идут нативным путём — своё состояние строк пустое.
    expect(view.result.current.headerSelectedRowIndexes).toEqual([]);
  });

  it('Ctrl+клик по нумерации → несмежные строки, наружу по одному onChange на клик', () => {
    const { view, onSelectionEmit } = setupWithNative();

    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { ctrlKey: true }));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 1], { x: 0, y: 1, width: 1, height: 1 })
      );
    });
    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { ctrlKey: true }));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 3], { x: 0, y: 3, width: 1, height: 1 })
      );
    });

    expect(view.result.current.headerSelectedRowIndexes).toEqual([1, 3]);
    expect(onSelectionEmit).toHaveBeenCalledTimes(2);
    const emitted = onSelectionEmit.mock.lastCall?.[0];
    expect(emitted.current).toBeUndefined();
    expect(emitted.rows.toArray()).toEqual([1, 3]);
  });

  function setupRowClicks(
    mode: CellsSelectionMode = 'range-cell',
    options: SelectionOptions = {},
  ) {
    const { view, onSelectionEmit } = setupWithNative(8, mode, options);
    const resize = (length: number) =>
      view.rerender({ rows: INITIAL_ROWS.slice(0, length), checkboxes: false });
    const press = (anchor: number, row: number, modifiers: MouseEventInit) => {
      window.dispatchEvent(new MouseEvent('pointerdown', modifiers));
      const target = document.createElement('div');
      target.className = 'gdg-table';
      view.result.current.guard.beginGesture({
        target,
        button: modifiers.button ?? 0,
        pointerId: 1,
      } as unknown as PointerEvent<HTMLDivElement>);
      updateRange(anchor, row, modifiers);
    };
    const updateRange = (
      anchor: number,
      row: number,
      modifiers?: MouseEventInit,
      onChange = view.result.current.guard.handlers.onGridSelectionChange,
    ) => {
      act(() => {
        const previous = view.result.current.nativeSelection.current;
        let rangeStack: readonly Rectangle[] = [];
        if (mode === 'multi-range-cell' && previous) {
          if (modifiers?.ctrlKey || modifiers?.metaKey) {
            // Glide не добавляет прежний диапазон, если новый его поглотил.
            const { x, y, width, height } = previous.range;
            const contained =
              x + width <= 1 &&
              y >= Math.min(anchor, row) &&
              y + height <= Math.max(anchor, row) + 1;
            rangeStack = contained
              ? previous.rangeStack
              : [...previous.rangeStack, previous.range];
          } else if (!modifiers || modifiers.shiftKey) {
            rangeStack = previous.rangeStack;
          }
        }
        onChange({
          ...EMPTY_SELECTION,
          current: {
            cell: [0, anchor],
            range: {
              x: 0,
              y: Math.min(anchor, row),
              width: 1,
              height: Math.abs(row - anchor) + 1,
            },
            rangeStack,
          },
        });
      });
    };
    const shiftRange = (
      anchor: number,
      row: number,
      init: KeyboardEventInit = {},
    ) => {
      const key = init.key ?? 'ArrowDown';
      window.dispatchEvent(
        new KeyboardEvent('keydown', { ...init, key, shiftKey: true }),
      );
      updateRange(anchor, row);
      window.dispatchEvent(new KeyboardEvent('keyup', { key }));
    };
    const release = () =>
      window.dispatchEvent(
        Object.assign(new Event('pointerup'), { pointerId: 1 }),
      );
    const click = (anchor: number, row: number, modifiers: MouseEventInit) => {
      press(anchor, row, modifiers);
      release();
    };
    const drag = (anchor: number, row: number, modifiers: MouseEventInit) => {
      press(anchor, anchor, modifiers);
      updateRange(anchor, row);
      release();
    };
    const selected = () => onSelectionEmit.mock.lastCall?.[0].rows.toArray();
    const clickCell = (col: number, row: number, modifiers: MouseEventInit) => {
      const previous = view.result.current.nativeSelection.current;
      const rangeStack =
        mode === 'multi-range-cell' &&
        (modifiers.ctrlKey || modifiers.metaKey) &&
        previous
          ? [...previous.rangeStack, previous.range]
          : [];
      act(() => {
        window.dispatchEvent(new MouseEvent('pointerdown', modifiers));
        view.result.current.handleGridSelectionWithColumnReset({
          ...EMPTY_SELECTION,
          current: {
            cell: [col, row],
            range: { x: col, y: row, width: 1, height: 1 },
            rangeStack,
          },
        });
        release();
      });
    };
    const altArrow = (key: string, x: number, y: number) => {
      const previous = view.result.current.nativeSelection.current;
      if (!previous) throw new Error('Нет якоря');
      window.dispatchEvent(new KeyboardEvent('keydown', { key, altKey: true }));
      act(() => {
        view.result.current.handleGridSelectionWithColumnReset({
          ...EMPTY_SELECTION,
          current: {
            cell: [x, y],
            range: { x, y, width: 1, height: 1 },
            rangeStack: [...previous.rangeStack, previous.range],
          },
        });
      });
      window.dispatchEvent(new KeyboardEvent('keyup', { key }));
    };
    const clickAnchor = (row: number) => {
      act(() => {
        window.dispatchEvent(new MouseEvent('pointerdown'));
        release();
        view.result.current.handleRowAnchorClick([0, row]);
      });
    };
    return {
      view,
      click,
      clickCell,
      clickAnchor,
      altArrow,
      drag,
      press,
      updateRange,
      shiftRange,
      release,
      resize,
      selected,
      onSelectionEmit,
    };
  }

  it('Shift после Ctrl сохраняет выбранные строки и пересчитывает только активный диапазон', () => {
    const { click, selected, onSelectionEmit } = setupRowClicks();

    click(0, 0, {});
    click(2, 2, { ctrlKey: true });
    expect(selected()).toEqual([0, 2]);
    click(2, 4, { shiftKey: true });
    expect(selected()).toEqual([0, 2, 3, 4]);
    click(2, 1, { shiftKey: true });
    expect(selected()).toEqual([0, 1, 2]);
    click(2, 2, { shiftKey: true });
    expect(selected()).toEqual([0, 2]);

    click(3, 3, {});
    click(3, 4, { shiftKey: true });
    expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
      x: 1,
      y: 3,
      width: 3,
      height: 2,
    });
    expect(onSelectionEmit).toHaveBeenCalledTimes(7);
  });

  it.each(['range-cell', 'multi-range-cell'] as const)(
    '%s: Shift сужает Ctrl-протяжку и сохраняет строки до начала жеста',
    (mode) => {
      const { click, drag, selected } = setupRowClicks(mode);
      click(1, 1, {});
      drag(4, 6, { ctrlKey: true });
      expect(selected()).toEqual([1, 4, 5, 6]);

      click(4, 5, { shiftKey: true });
      expect(selected()).toEqual([1, 4, 5]);
      click(4, 3, { shiftKey: true });
      expect(selected()).toEqual([1, 3, 4]);
    },
  );

  describe.each(['range-cell', 'multi-range-cell'] as const)(
    '%s: Shift+стрелка поверх набора строк',
    (mode) => {
      it('после Ctrl-кликов меняет только активный диапазон', () => {
        const { click, shiftRange, selected } = setupRowClicks(mode);
        click(0, 0, {});
        click(2, 2, { ctrlKey: true });

        shiftRange(2, 3);
        expect(selected()).toEqual([0, 2, 3]);
        shiftRange(2, 4);
        expect(selected()).toEqual([0, 2, 3, 4]);
        shiftRange(2, 3, { key: 'ArrowUp' });
        expect(selected()).toEqual([0, 2, 3]);
        shiftRange(2, 2, { key: 'ArrowUp' });
        expect(selected()).toEqual([0, 2]);
        shiftRange(2, 1, { key: 'ArrowUp' });
        expect(selected()).toEqual([0, 1, 2]);
      });

      it('после Shift-клика растит и сужает его диапазон, строки набора сохраняются', () => {
        const { click, shiftRange, selected } = setupRowClicks(mode);
        click(1, 1, {});
        click(4, 4, { ctrlKey: true });
        click(4, 6, { shiftKey: true });
        expect(selected()).toEqual([1, 4, 5, 6]);

        shiftRange(4, 7);
        expect(selected()).toEqual([1, 4, 5, 6, 7]);
        shiftRange(4, 5, { key: 'ArrowUp' });
        expect(selected()).toEqual([1, 4, 5]);
      });

      it('после Ctrl-протяжки сужает её и сохраняет строки до начала жеста', () => {
        const { click, drag, shiftRange, selected } = setupRowClicks(mode);
        click(1, 1, {});
        drag(4, 6, { ctrlKey: true });

        shiftRange(4, 5, { key: 'ArrowUp' });
        expect(selected()).toEqual([1, 4, 5]);
      });

      it.each(['ctrlKey', 'metaKey'] as const)(
        '%s+Shift+стрелка тянет диапазон до края таблицы',
        (modifier) => {
          const { click, shiftRange, selected } = setupRowClicks(mode);
          click(1, 1, {});
          click(3, 3, { ctrlKey: true });

          shiftRange(3, 7, { [modifier]: true });
          expect(selected()).toEqual([1, 3, 4, 5, 6, 7]);
          shiftRange(3, 0, { key: 'ArrowUp', [modifier]: true });
          expect(selected()).toEqual([0, 1, 2, 3]);
        },
      );

      it.each(['ArrowRight', 'ArrowLeft'])(
        'Shift+%s не меняет набор строк',
        (key) => {
          const { click, shiftRange, selected, onSelectionEmit } =
            setupRowClicks(mode);
          click(1, 1, {});
          click(4, 4, { ctrlKey: true });
          click(4, 6, { shiftKey: true });

          // Glide меняет только ширину диапазона, строки остаются прежними.
          const calls = onSelectionEmit.mock.calls.length;
          shiftRange(4, 6, { key });
          expect(selected()).toEqual([1, 4, 5, 6]);
          expect(onSelectionEmit).toHaveBeenCalledTimes(calls);

          shiftRange(4, 7);
          expect(selected()).toEqual([1, 4, 5, 6, 7]);
        },
      );

      it.each([
        ['ArrowRight', 'Ctrl+Shift'],
        ['ArrowLeft', 'Ctrl+Shift'],
        ['ArrowRight', 'Ctrl'],
        ['ArrowLeft', 'Ctrl'],
      ] as const)(
        'Shift+%s не возвращает в набор строку, снятую через %s',
        (key, modifier) => {
          const { view, click, shiftRange, selected, onSelectionEmit } =
            setupRowClicks(mode);
          click(1, 1, {});
          click(4, 4, { ctrlKey: true });
          if (modifier === 'Ctrl+Shift') {
            click(4, 4, { ctrlKey: true, shiftKey: true });
          } else {
            // Повторный Ctrl-клик по текущему якорю Glide пропускает,
            // поэтому сначала переносим якорь на другую строку.
            click(6, 6, { ctrlKey: true });
            click(4, 4, { ctrlKey: true });
          }
          const rows = modifier === 'Ctrl+Shift' ? [1] : [1, 6];
          expect(selected()).toEqual(rows);

          const calls = onSelectionEmit.mock.calls.length;
          shiftRange(4, 4, { key });
          expect(view.result.current.headerSelectedRowIndexes).toEqual(rows);
          expect(onSelectionEmit).toHaveBeenCalledTimes(calls);
        },
      );

      it.each(['ArrowRight', 'ArrowLeft'])(
        'Shift+%s не выделяет единственную снятую строку',
        (key) => {
          const { view, click, shiftRange, selected, onSelectionEmit } =
            setupRowClicks(mode);
          click(4, 4, {});
          click(4, 4, { ctrlKey: true, shiftKey: true });
          expect(selected()).toEqual([]);

          const calls = onSelectionEmit.mock.calls.length;
          shiftRange(4, 4, { key });
          expect(onSelectionEmit).toHaveBeenCalledTimes(calls);
          expect(view.result.current.nativeSelection.current?.range.width).toBe(
            0,
          );
        },
      );

      it.each(['ArrowRight', 'ArrowLeft'])(
        'Shift+%s не меняет обычное выделение строки',
        (key) => {
          const { view, click, shiftRange } = setupRowClicks(mode);
          click(4, 4, {});

          shiftRange(4, 4, { key });
          expect(view.result.current.nativeSelection.current?.range).toEqual({
            x: 1,
            y: 4,
            width: 3,
            height: 1,
          });
          expect(view.result.current.headerSelectedRowIndexes).toEqual([]);
        },
      );

      it('стрелка без Shift сбрасывает набор и выделяет одну строку', () => {
        const { view, click, selected, onSelectionEmit } = setupRowClicks(mode);
        click(1, 1, {});
        click(4, 4, { ctrlKey: true });
        click(4, 6, { shiftKey: true });

        act(() => {
          window.dispatchEvent(
            new KeyboardEvent('keydown', { key: 'ArrowDown' }),
          );
          view.result.current.guard.handlers.onGridSelectionChange({
            ...EMPTY_SELECTION,
            ...gridSel([0, 5], { x: 0, y: 5, width: 1, height: 1 }),
          });
        });

        expect(selected()).toEqual([]);
        expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
          x: 1,
          y: 5,
          width: 3,
          height: 1,
        });
      });

      it('после сокращения таблицы Shift-клик не возвращает исчезнувшую строку', () => {
        const { click, shiftRange, resize, selected } = setupRowClicks(mode);
        click(6, 6, {});
        click(1, 1, { ctrlKey: true });
        shiftRange(1, 2);
        expect(selected()).toEqual([1, 2, 6]);

        resize(5);
        click(1, 3, { shiftKey: true });
        expect(selected()).toEqual([1, 2, 3]);
      });

      it('при сокращении таблицы до отпускания стрелки Shift-клик не возвращает исчезнувшую строку', () => {
        const { click, updateRange, resize, selected } = setupRowClicks(mode);
        click(7, 7, {});
        click(1, 1, { ctrlKey: true });

        const key = 'ArrowDown';
        window.dispatchEvent(
          new KeyboardEvent('keydown', { key, shiftKey: true }),
        );
        updateRange(1, 2);
        expect(selected()).toEqual([1, 2, 7]);
        // Данные обновились, пока клавиша ещё нажата.
        resize(5);
        expect(selected()).toEqual([1, 2]);
        window.dispatchEvent(new KeyboardEvent('keyup', { key }));

        click(1, 3, { shiftKey: true });
        expect(selected()).toEqual([1, 2, 3]);
      });
    },
  );

  it('Alt+Shift+стрелка работает как Alt+стрелка, а не как Shift-диапазон', () => {
    const run = (shiftKey: boolean) => {
      const { view, click, onSelectionEmit } = setupRowClicks();
      click(4, 4, { ctrlKey: true });
      click(4, 6, { shiftKey: true });
      const previous = view.result.current.nativeSelection.current;
      if (!previous) throw new Error('Нет якоря');
      window.dispatchEvent(
        new KeyboardEvent('keydown', {
          key: 'ArrowDown',
          altKey: true,
          shiftKey,
        }),
      );
      act(() => {
        view.result.current.handleGridSelectionWithColumnReset({
          ...EMPTY_SELECTION,
          current: {
            cell: [0, 5],
            range: { x: 0, y: 5, width: 1, height: 1 },
            rangeStack: [...previous.rangeStack, previous.range],
          },
        });
      });
      return transferTargets(onSelectionEmit.mock.lastCall?.[0]);
    };

    expect(run(true)).toMatchObject({
      status: 'ok',
      targets: { rowTargets: [4, 5, 6] },
    });
    expect(run(true)).toEqual(run(false));
  });

  it('Ctrl-протяжка с пустого выбора и возвратом к началу снова оставляет пустой выбор', () => {
    const { press, updateRange, release, selected } = setupRowClicks();
    press(4, 4, { ctrlKey: true });
    updateRange(4, 7);
    expect(selected()).toEqual([4, 5, 6, 7]);
    updateRange(4, 4);
    release();
    expect(selected()).toEqual([]);
  });

  it('в режиме cell после Shift обычный клик по якорю выбирает одну строку', () => {
    const { click, clickAnchor, onSelectionEmit, selected } =
      setupRowClicks('cell');
    click(1, 1, {});
    click(4, 4, { ctrlKey: true });
    click(4, 4, { shiftKey: true });
    expect(selected()).toEqual([1, 4]);
    clickAnchor(4);
    expect(onSelectionEmit.mock.lastCall?.[0].current.range.y).toBe(4);
    expect(selected()).toEqual([]);
  });

  it.each([
    ['ArrowRight', 1, 4],
    ['ArrowUp', 0, 3],
    ['ArrowDown', 0, 5],
  ] as const)(
    'Alt+%s сохраняет полные строки Shift при переходе к новой позиции',
    (key, x, y) => {
      const { click, altArrow, onSelectionEmit, updateRange } =
        setupRowClicks('multi-range-cell');
      click(7, 7, {});
      click(4, 4, { ctrlKey: true });
      click(4, 5, { shiftKey: true });
      altArrow(key, x, y);
      const emitted = onSelectionEmit.mock.lastCall?.[0];
      expect(emitted.current.cell).toEqual([x, y]);
      expect(emitted.current.rangeStack).toEqual([
        { x: 1, y: 4, width: 3, height: 2 },
        { x: 1, y: 7, width: 3, height: 1 },
      ]);
      if (x === 0) {
        updateRange(2, 2, {});
        expect(onSelectionEmit.mock.lastCall?.[0].current.rangeStack).toEqual(
          [],
        );
      }
    },
  );

  it('Ctrl-выбор ячеек в multi-range-cell сохраняет только актуальные строки Shift', () => {
    const { click, clickCell, onSelectionEmit } =
      setupRowClicks('multi-range-cell');
    click(1, 1, {});
    click(4, 4, { ctrlKey: true });
    click(4, 7, { shiftKey: true });
    click(4, 5, { shiftKey: true });
    clickCell(1, 6, { ctrlKey: true });
    const emitted = onSelectionEmit.mock.lastCall?.[0];
    expect(emitted.rows.length).toBe(0);
    expect(emitted.current.rangeStack).toEqual([
      { x: 1, y: 1, width: 3, height: 1 },
      { x: 1, y: 4, width: 3, height: 2 },
    ]);
  });

  it.each([
    ['Ctrl', [2, 4, 5, 6, 7]],
    ['Cmd', [2, 4, 5, 6, 7]],
    ['Ctrl+Shift', [2, 3, 4, 5, 6, 7]],
    ['Ctrl-протяжка', [1, 2, 4, 5, 6, 7]],
    ['снятие строки', [4, 5, 7]],
  ] as const)(
    'выбор ячейки с Ctrl сохраняет строки после Shift и следующего действия (%s)',
    (gesture, rows) => {
      const { view, click, clickCell, drag, onSelectionEmit, selected } =
        setupRowClicks('multi-range-cell');
      view.rerender({ rows: [...INITIAL_ROWS, 8], checkboxes: false });
      click(4, 4, { ctrlKey: true });
      click(4, 7, { shiftKey: true });
      const modifier =
        gesture === 'Cmd' ? { metaKey: true } : { ctrlKey: true };
      if (gesture === 'Ctrl-протяжка') drag(2, 1, modifier);
      else if (gesture === 'Ctrl+Shift') {
        click(4, 2, { ctrlKey: true, shiftKey: true });
      } else if (gesture === 'снятие строки') click(6, 6, { ctrlKey: true });
      else click(2, 2, modifier);

      expect(selected()).toEqual(rows);
      clickCell(1, 8, modifier);
      const emitted: GridSelection = onSelectionEmit.mock.lastCall?.[0];
      expect(emitted.current?.cell).toEqual([1, 8]);
      expect(emitted.rows.length).toBe(0);
      expect(
        emitted.current?.rangeStack.flatMap(({ x, y, width, height }) => {
          expect({ x, width }).toEqual({ x: 1, width: 3 });
          return Array.from({ length: height }, (_, i) => y + i);
        }),
      ).toEqual(rows);
    },
  );

  it.each([false, true])(
    'чекбокс не меняет выбор строк и якорь Shift (resetOnViewChange: %s)',
    (resetOnViewChange) => {
      const { click, clickCell, view, onSelectionEmit, selected } =
        setupRowClicks('range-cell', { resetOnViewChange });
      view.rerender({ rows: INITIAL_ROWS, checkboxes: true });
      click(1, 1, {});
      click(4, 4, { ctrlKey: true });
      click(4, 7, { shiftKey: true });
      const calls = onSelectionEmit.mock.calls.length;
      clickCell(1, 2, {});
      expect(onSelectionEmit).toHaveBeenCalledTimes(calls);
      expect(selected()).toEqual([1, 4, 5, 6, 7]);
      expect(view.result.current.nativeSelection.current?.cell).toEqual([0, 4]);

      view.rerender({ rows: INITIAL_ROWS, checkboxes: false });
      expect(selected()).toEqual([1, 4, 5, 6, 7]);
      expect(view.result.current.nativeSelection.current?.cell).toEqual([0, 4]);
      click(4, 5, { shiftKey: true });
      expect(selected()).toEqual([1, 4, 5]);
    },
  );

  it.each([
    ['клик', 'multi-range-cell'],
    ['Ctrl-клик и Shift-клик', 'multi-range-cell'],
    ['клик', 'range-cell'],
    ['Ctrl-клик и Shift-клик', 'range-cell'],
  ] as const)(
    'обычный клик возвращает строку после снятия через Ctrl+Shift (исходный выбор — %s, %s)',
    (initial, mode) => {
      const { click, clickAnchor, selected, onSelectionEmit } =
        setupRowClicks(mode);
      if (initial === 'клик') {
        click(4, 4, {});
      } else {
        click(4, 4, { ctrlKey: true });
        click(4, 4, { shiftKey: true });
      }
      click(4, 4, { ctrlKey: true, shiftKey: true });
      expect(selected()).toEqual([]);
      clickAnchor(4);
      expect(onSelectionEmit).toHaveBeenCalledTimes(initial === 'клик' ? 3 : 4);
      expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
        x: 1,
        y: 4,
        width: 3,
        height: 1,
      });
    },
  );

  const transferColumns = (columns: typeof COLUMNS) =>
    columns.map(({ id, isServiceColumn }) => ({
      key: String(id),
      name: String(id),
      isServiceColumn,
    }));

  function setupCopy(
    columns: readonly TransferColumnConfig[],
    flattenedRows: readonly ObjectForExtending[],
  ) {
    const writeText = vi.fn(async (_text: string) => {});
    const onBeforeCopy = vi.fn<NonNullable<CellTransferConfig['onBeforeCopy']>>(
      () => false,
    );
    const selectionRef = { current: EMPTY_SELECTION };
    const { result } = renderHook(() =>
      useCopy({
        cellTransferConfig: { onBeforeCopy },
        columns,
        flattenedRows,
        selectionRef,
      }),
    );
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    onTestFinished(() => {
      vi.unstubAllGlobals();
    });
    const copy = (selection: GridSelection) => {
      selectionRef.current = selection;
      result.current.handleCopy();
    };
    return { copy, writeText, onBeforeCopy };
  }

  const transferTargets = (selection: GridSelection) =>
    resolveTransferTargets(selection, transferColumns(COLUMNS), 8);

  it('Ctrl-клик внутри выбранной строки сохраняет копирование и вставку несмежных строк после Shift', () => {
    const { click, clickCell, onSelectionEmit } =
      setupRowClicks('multi-range-cell');
    click(1, 1, {});
    click(4, 4, { ctrlKey: true });
    click(4, 6, { shiftKey: true });
    clickCell(2, 5, { ctrlKey: true });

    expect(transferTargets(onSelectionEmit.mock.lastCall?.[0])).toMatchObject({
      status: 'ok',
      targets: {
        kind: 'rows',
        rowTargets: [1, 4, 5, 6],
        colTargets: [1, 2, 3],
      },
      exactPasteRows: true,
    });

    clickCell(2, 2, { ctrlKey: true });
    expect(transferTargets(onSelectionEmit.mock.lastCall?.[0])).toEqual({
      status: 'unsupported',
      reason: 'scattered-2d',
    });
  });

  it.each(['range-cell', 'multi-range-cell'] as const)(
    '%s: Alt+↓ внутри Shift-диапазона сохраняет несмежные строки для буфера',
    (mode) => {
      const { click, altArrow, onSelectionEmit } = setupRowClicks(mode);
      click(0, 0, {});
      click(4, 4, { ctrlKey: true });
      click(4, 6, { shiftKey: true });
      altArrow('ArrowDown', 0, 5);
      const selection = onSelectionEmit.mock.lastCall?.[0];
      expect(transferTargets(selection)).toMatchObject({
        status: 'ok',
        targets: { rowTargets: [0, 4, 5, 6], colTargets: [1, 2, 3] },
        copyRange: { y: 0, height: 7 },
      });
    },
  );

  it.each(['Shift+↓', 'Ctrl+ячейка'] as const)(
    'после Alt+↓ и Ctrl-клика %s сохраняет предыдущий активный диапазон',
    (action) => {
      const { click, clickCell, altArrow, shiftRange, onSelectionEmit } =
        setupRowClicks('multi-range-cell');
      click(1, 1, {});
      altArrow('ArrowDown', 0, 2);
      click(3, 3, { ctrlKey: true });
      if (action === 'Shift+↓') {
        shiftRange(3, 4);
      } else {
        clickCell(1, 2, { ctrlKey: true });
      }
      const selection = onSelectionEmit.mock.lastCall?.[0];
      expect(transferTargets(selection)).toMatchObject({
        status: 'ok',
        targets: {
          rowTargets: action === 'Shift+↓' ? [1, 2, 3, 4] : [1, 2],
          colTargets: [1, 2, 3],
        },
      });
    },
  );

  it.each(['Alt+↓', 'обрезка строк', 'скрытие колонок'] as const)(
    'после Alt+↓ выбор строк остаётся доступным для onBeforeCopy (%s)',
    (action) => {
      const { click, altArrow, resize, view, onSelectionEmit } =
        setupRowClicks('range-cell');
      click(0, 0, {});
      click(4, 4, { ctrlKey: true });
      click(4, 6, { shiftKey: true });
      altArrow('ArrowDown', 0, 5);
      const columns =
        action === 'скрытие колонок' ? COLUMNS.slice(0, 2) : COLUMNS;
      if (action === 'Alt+↓') altArrow('ArrowDown', 0, 6);
      if (action === 'обрезка строк') resize(6);
      if (action === 'скрытие колонок') {
        view.rerender({
          rows: INITIAL_ROWS,
          checkboxes: false,
          visibleColumns: columns,
        });
      }
      const clipped = action === 'обрезка строк';
      const result = resolveTransferTargets(
        onSelectionEmit.mock.lastCall?.[0],
        transferColumns(columns),
        clipped ? 6 : 8,
      );
      expect(result).toMatchObject({
        status: 'ok',
        targets: { rowTargets: clipped ? [0, 4, 5] : [0, 4, 5, 6] },
        copyRange: { y: 0, height: clipped ? 6 : 7, width: columns.length - 1 },
      });
    },
  );

  it('в range-cell Alt+↓ сохраняет для копирования весь Shift-диапазон', () => {
    const { click, altArrow, onSelectionEmit } = setupRowClicks('range-cell');
    click(4, 4, { ctrlKey: true });
    click(4, 6, { shiftKey: true });
    altArrow('ArrowDown', 0, 5);
    const selection = onSelectionEmit.mock.lastCall?.[0];
    expect(transferTargets(selection)).toMatchObject({
      status: 'ok',
      targets: { rowTargets: [4, 5, 6], colTargets: [1, 2, 3] },
    });
  });

  it('после Alt+↓ новый Ctrl и Shift сохраняют в буфере предыдущую строку', () => {
    const { click, altArrow, onSelectionEmit } =
      setupRowClicks('multi-range-cell');
    click(1, 1, {});
    altArrow('ArrowDown', 0, 2);
    click(3, 3, { ctrlKey: true });
    click(3, 4, { shiftKey: true });
    const selection = onSelectionEmit.mock.lastCall?.[0];
    expect(transferTargets(selection)).toMatchObject({
      status: 'ok',
      targets: { rowTargets: [1, 2, 3, 4], colTargets: [1, 2, 3] },
    });
  });

  it('после Shift+↓ новый Ctrl и Shift сохраняют ячейку из предыдущего диапазона', () => {
    const { click, clickCell, shiftRange, onSelectionEmit } =
      setupRowClicks('multi-range-cell');
    clickCell(1, 1, {});
    click(4, 4, { ctrlKey: true });
    shiftRange(4, 5);
    click(6, 6, { ctrlKey: true });
    click(6, 7, { shiftKey: true });
    const selection = onSelectionEmit.mock.lastCall?.[0];
    expect(selection.current?.rangeStack ?? []).toContainEqual({
      x: 1,
      y: 1,
      width: 1,
      height: 1,
    });
    expect(transferTargets(selection)).toMatchObject({
      status: 'unsupported',
      reason: 'scattered-2d',
    });
  });

  it('после Alt+↓ новый Ctrl и Shift сохраняют ячейку и ранее выбранные строки', () => {
    const { click, clickCell, altArrow, onSelectionEmit } =
      setupRowClicks('multi-range-cell');
    clickCell(1, 1, {});
    click(3, 3, { ctrlKey: true });
    click(3, 5, { shiftKey: true });
    altArrow('ArrowDown', 0, 4);
    click(6, 6, { ctrlKey: true });
    click(6, 7, { shiftKey: true });
    const selection = onSelectionEmit.mock.lastCall?.[0];
    expect(selection.current?.rangeStack).toEqual(
      expect.arrayContaining([
        { x: 1, y: 1, width: 1, height: 1 },
        { x: 1, y: 3, width: 3, height: 3 },
      ]),
    );
    expect(transferTargets(selection)).toMatchObject({
      status: 'unsupported',
      reason: 'scattered-2d',
    });
  });

  it.each([
    [1, 4, true, [2, 5, 6, 7]],
    [2, 4, true, [2, 5, 6, 7]],
    [1, 2, true, [2, 3, 5, 6, 7]],
    [1, 5, false, [2, 5, 6, 7]],
    [2, 5, false, [2, 5, 6, 7]],
  ] as const)(
    'смешанный выбор учитывает отмену копирования (колонок %i, индекс строки %i, ячейка первой — %s)',
    (width, cellRow, cellFirst, selectedRows) => {
      const dataColumns = COLUMNS.slice(0, width + 1);
      const { click, clickCell, onSelectionEmit } = setupRowClicks(
        'multi-range-cell',
        { dataColumns },
      );
      if (cellFirst) clickCell(1, cellRow, {});
      click(1, 1, { ctrlKey: cellFirst });
      click(4, 4, { ctrlKey: true });
      click(4, 6, { shiftKey: true });
      if (!cellFirst) clickCell(width, cellRow, { ctrlKey: true });

      const columns = transferColumns(dataColumns);
      const selection = onSelectionEmit.mock.lastCall?.[0];
      const { copy, writeText, onBeforeCopy } = setupCopy(
        columns,
        INITIAL_ROWS.map((i) => ({ a: i + 1, b: i + 1 })),
      );
      copy(selection);
      expect(onBeforeCopy).toHaveBeenCalledExactlyOnceWith(
        selectedRows.map((n) => Array(width).fill(String(n))),
        expect.objectContaining({ range: { x: 1, y: 1, width, height: 6 } }),
      );
      expect(writeText).not.toHaveBeenCalled();
      expect(resolveTransferTargets(selection, columns, 8)).toMatchObject({
        status: 'ok',
        exactPasteRows: true,
        targets: {
          rowTargets: selectedRows.map((n) => n - 1),
          range: { height: selectedRows.length, width },
        },
      });
    },
  );

  it('скрытие и возврат колонок обновляют ширину смешанного выбора для буфера', () => {
    const { click, clickCell, view, onSelectionEmit } = setupRowClicks(
      'multi-range-cell',
      { copyOnChange: true },
    );
    clickCell(1, 1, {});
    click(4, 4, { ctrlKey: true });
    click(4, 6, { shiftKey: true });
    const narrow = COLUMNS.slice(0, 2);
    const show = (visibleColumns: typeof COLUMNS) =>
      view.rerender({ rows: INITIAL_ROWS, checkboxes: false, visibleColumns });
    onSelectionEmit.mockClear();
    show(narrow);
    expect(onSelectionEmit).toHaveBeenCalledOnce();
    const selection = onSelectionEmit.mock.lastCall?.[0];
    expect(selection.current.range.width).toBe(1);
    const result = resolveTransferTargets(
      selection,
      transferColumns(narrow),
      8,
    );
    expect(result).toMatchObject({
      status: 'ok',
      exactPasteRows: true,
      targets: { rowTargets: [1, 4, 5, 6], colTargets: [1] },
    });
    show(narrow);
    expect(onSelectionEmit).toHaveBeenCalledOnce();
    show(COLUMNS);
    expect(onSelectionEmit).toHaveBeenCalledTimes(2);
    expect(onSelectionEmit.mock.lastCall?.[0].current.range.width).toBe(3);
  });

  it('выбор ячейки перед строками сохраняется при Shift и блокирует разрозненную вставку', async () => {
    const { click, clickCell, view, onSelectionEmit } =
      setupRowClicks('multi-range-cell');
    clickCell(1, 1, {});
    click(4, 4, { ctrlKey: true });
    click(4, 7, { shiftKey: true });
    const firstCell = { x: 1, y: 1, width: 1, height: 1 };
    expect(view.result.current.nativeSelection.current?.rangeStack).toEqual([
      firstCell,
    ]);

    const onRowsChange = vi.fn();
    const onBeforePaste = vi.fn((data: string[][]) => data);
    const onNotification = vi.fn();
    const { result } = renderHook(() =>
      usePaste({
        editModeEnabled: true,
        cellTransferConfig: { onBeforePaste },
        columns: COLUMNS.map(({ id, isServiceColumn }) => ({
          key: String(id),
          name: String(id),
          isServiceColumn,
          editable: true,
          editingCell: { component: 'inputString' as const },
        })),
        flattenedRows: INITIAL_ROWS.map((i) => ({ a: String(i + 1) })),
        selectionRef: { current: onSelectionEmit.mock.lastCall?.[0] },
        onRowsChange,
        onNotification,
      }),
    );
    await result.current.handlePaste('новое');
    expect(onNotification).toHaveBeenCalledWith(
      expect.objectContaining({ code: 'multi-range-scattered' }),
    );
    expect(onBeforePaste).not.toHaveBeenCalled();
    expect(onRowsChange).not.toHaveBeenCalled();
    click(4, 5, { shiftKey: true });
    clickCell(2, 7, { ctrlKey: true });
    expect(onSelectionEmit.mock.lastCall?.[0].current.rangeStack).toEqual([
      firstCell,
      { x: 1, y: 4, width: 3, height: 2 },
    ]);
  });

  it('снятие всех строк и новый Ctrl не теряют ранее выбранную ячейку', () => {
    const { click, clickCell, onSelectionEmit } =
      setupRowClicks('multi-range-cell');
    clickCell(1, 1, {});
    click(4, 4, { ctrlKey: true });
    click(4, 4, { shiftKey: true });
    click(4, 4, { ctrlKey: true, shiftKey: true });
    click(6, 6, { ctrlKey: true });
    click(6, 7, { shiftKey: true });
    expect(
      onSelectionEmit.mock.lastCall?.[0].current?.rangeStack,
    ).toContainEqual({ x: 1, y: 1, width: 1, height: 1 });
  });

  it.each([false, true])(
    'замена записи из стека сбрасывает смешанный выбор (чекбоксы: %s)',
    (checkboxes) => {
      const { click, clickCell, view, onSelectionEmit } = setupRowClicks(
        'multi-range-cell',
        { resetOnViewChange: true },
      );
      clickCell(1, 0, {});
      click(4, 4, { ctrlKey: true });
      click(4, 7, { shiftKey: true });
      view.rerender({ rows: [999, ...INITIAL_ROWS.slice(1)], checkboxes });
      expect(onSelectionEmit.mock.lastCall?.[0]).toEqual(EMPTY_SELECTION);
    },
  );

  it.each(['range-cell', 'multi-range-cell'] as const)(
    '%s: повторная копия state сохраняет выбор перед следующим Shift',
    (mode) => {
      const { click, view, selected } = setupRowClicks(mode, {
        copyOnChange: true,
      });
      click(1, 1, {});
      click(4, 4, { ctrlKey: true });
      click(4, 5, { shiftKey: true });
      act(() => view.result.current.echo());
      expect(selected()).toEqual([1, 4, 5]);
      click(4, 6, { shiftKey: true });
      expect(selected()).toEqual([1, 4, 5, 6]);
    },
  );

  it.each(['range-cell', 'multi-range-cell'] as const)(
    '%s: после снятия последней строки Ctrl и Shift не возвращают её в выбор',
    (mode) => {
      const { click, selected, view } = setupRowClicks(mode);
      click(4, 4, {});
      click(4, 4, { ctrlKey: true, shiftKey: true });
      expect(selected()).toEqual([]);
      expect(view.result.current.nativeSelection.current?.rangeStack).toEqual(
        [],
      );
      click(6, 6, { ctrlKey: true });
      expect(selected()).toEqual([6]);
      click(6, 7, { shiftKey: true });
      expect(selected()).toEqual([6, 7]);
    },
  );

  it('после Ctrl-протяжки Shift не возвращает снятый якорь', () => {
    const { click, drag, selected } = setupRowClicks();
    click(4, 4, {});
    click(4, 4, { ctrlKey: true, shiftKey: true });
    drag(6, 8, { ctrlKey: true });
    click(6, 7, { shiftKey: true });
    expect(selected()).toEqual([6, 7]);
  });

  it('после нескольких Ctrl-кликов Shift отличает снятый якорь от повторного выбора', () => {
    const { click, selected } = setupRowClicks();
    click(4, 4, {});
    click(4, 4, { ctrlKey: true, shiftKey: true });
    click(1, 1, { ctrlKey: true });
    click(6, 6, { ctrlKey: true });
    expect(selected()).toEqual([1, 6]);
    click(6, 7, { shiftKey: true });
    expect(selected()).toEqual([1, 6, 7]);
    click(4, 4, { ctrlKey: true });
    click(4, 3, { shiftKey: true });
    expect(selected()).toEqual([1, 3, 4, 6, 7]);
  });

  it('переход в range-cell оставляет активный диапазон смешанного выбора', () => {
    const { click, clickCell, view, onSelectionEmit } =
      setupRowClicks('multi-range-cell');
    clickCell(1, 0, {});
    click(4, 4, { ctrlKey: true });
    click(4, 7, { shiftKey: true });
    view.rerender({
      rows: INITIAL_ROWS,
      checkboxes: false,
      cellsSelectionMode: 'range-cell',
    });
    expect(onSelectionEmit.mock.lastCall?.[0].current).toMatchObject({
      range: { x: 1, y: 4, width: 3, height: 4 },
      rangeStack: [],
    });
  });

  it.each([
    [4, true, 5, 3],
    [6, false, 4, 2],
  ] as const)(
    'смена режима не возвращает снятую строку с индексом %s',
    (row, shiftKey, y, height) => {
      const { click, clickCell, view, onSelectionEmit } =
        setupRowClicks('multi-range-cell');
      clickCell(1, 1, {});
      click(4, 4, { ctrlKey: true });
      click(4, 7, { shiftKey: true });
      click(row, row, { ctrlKey: true, shiftKey });
      view.rerender({
        rows: INITIAL_ROWS,
        checkboxes: false,
        cellsSelectionMode: 'range-cell',
      });
      const current = onSelectionEmit.mock.lastCall?.[0].current;
      expect(current.range).toEqual({ x: 1, y, width: 3, height });
      expect(current.cell[1]).toBe(y);
      expect(current.rangeStack).toEqual([]);
    },
  );

  it.each([
    ['range-cell', 'rows', false],
    ['multi-range-cell', 'rows', false],
    ['range-cell', 'Ctrl', false],
    ['multi-range-cell', 'Ctrl', false],
    ['range-cell', 'Ctrl+Shift', false],
    ['multi-range-cell', 'Ctrl+Shift', false],
    ['range-cell', 'Ctrl-протяжка', false],
    ['multi-range-cell', 'Ctrl-протяжка', false],
    ['multi-range-cell', 'cell', false],
    ['multi-range-cell', 'clip', false],
    ['multi-range-cell', 'checkboxes', false],
    ['multi-range-cell', 'clip', true],
    ['multi-range-cell', 'checkboxes', true],
    ['multi-range-cell', 'extraCell', true],
    ['multi-range-cell', 'remount', true],
  ] as const)(
    '%s: onBeforePaste проверяет фактические строки (%s, копия из state: %s)',
    async (mode, step, copyOnChange) => {
      const { click, clickCell, drag, onSelectionEmit, view, resize } =
        setupRowClicks(mode, {
          dataColumns: COLUMNS.slice(0, 2),
          copyOnChange,
        });
      const rowsOnly = ['rows', 'Ctrl', 'Ctrl+Shift', 'Ctrl-протяжка'].includes(
        step,
      );
      if (rowsOnly) click(1, 1, {});
      if (step === 'Ctrl-протяжка') {
        drag(4, 5, { ctrlKey: true });
      } else {
        click(4, 4, { ctrlKey: true });
        if (step === 'Ctrl') click(5, 5, { ctrlKey: true });
        else {
          click(4, step === 'clip' ? 7 : 5, {
            shiftKey: true,
            ctrlKey: step === 'Ctrl+Shift',
          });
        }
      }
      if (!rowsOnly) {
        click(1, 1, { ctrlKey: true });
        clickCell(1, 5, { ctrlKey: true });
      }
      if (step === 'extraCell') clickCell(1, 7, { ctrlKey: true });
      if (step === 'clip') resize(6);
      if (step === 'checkboxes') {
        view.rerender({ rows: INITIAL_ROWS, checkboxes: true });
        view.rerender({ rows: INITIAL_ROWS, checkboxes: false });
      }
      const selectionRef = { current: onSelectionEmit.mock.lastCall?.[0] };
      if (step === 'remount') {
        const { external, history } = view.result.current;
        view.unmount();
        renderHook(() =>
          useGridSelectionState({
            cellsSelectionMode: mode,
            columns: COLUMNS.slice(0, 2),
            gridSelection: external,
            restoringView: true,
            previousControlled: history.current?.controlled,
            onExternalSelectionChange: (next) => {
              selectionRef.current = next;
            },
          }),
        );
      }
      const onRowsChange = vi.fn();
      const onBeforePaste = vi.fn<
        NonNullable<CellTransferConfig['onBeforePaste']>
      >((data, meta) =>
        meta.targetCells.some((row) => row[0]?.rowIndex === 4) ? false : data,
      );
      const { result } = renderHook(() =>
        usePaste({
          editModeEnabled: true,
          cellTransferConfig: { onBeforePaste },
          flattenedRows: INITIAL_ROWS.map((i) => ({ a: String(i + 1) })),
          columns: [
            { key: 'id', name: '№', isServiceColumn: true },
            {
              key: 'a',
              name: 'A',
              editable: true,
              editingCell: { component: 'inputString' },
            },
          ],
          selectionRef,
          onRowsChange,
        }),
      );
      const targets = () =>
        onBeforePaste.mock.lastCall?.[1].targetCells.map((row) => [
          row[0]?.rowIndex,
          row[0]?.colIndex,
        ]);
      await result.current.handlePaste('111\n222\n333');
      const indexes = step === 'extraCell' ? [1, 4, 5, 7] : [1, 4, 5];
      expect(targets()).toEqual(indexes.map((row) => [row, 1]));
      expect(onRowsChange).not.toHaveBeenCalled();

      onBeforePaste.mockImplementationOnce((data) => data);
      await result.current.handlePaste('новое');
      expect(onRowsChange).toHaveBeenCalledOnce();
      expect(onRowsChange.mock.lastCall?.[1].indexes).toEqual(indexes);
      expect(targets()?.map(([row]) => row)).toEqual(indexes);
    },
  );

  it.each([false, true])(
    'чекбоксы не сбрасывают Shift поверх Ctrl (resetOnViewChange: %s)',
    (resetOnViewChange) => {
      const { click, view, selected, onSelectionEmit } = setupRowClicks(
        'range-cell',
        { resetOnViewChange },
      );
      click(1, 1, {});
      click(4, 4, { ctrlKey: true });
      click(4, 7, { shiftKey: true });
      view.rerender({ rows: INITIAL_ROWS, checkboxes: true });
      expect(onSelectionEmit).toHaveBeenCalledTimes(4);
      expect(selected()).toEqual([1, 4, 5, 6, 7]);
      expect(view.result.current.nativeSelection.current).toMatchObject({
        cell: [0, 4],
        range: { x: 2, y: 4, width: 0, height: 4 },
      });
      click(4, 5, { shiftKey: true });
      view.rerender({ rows: INITIAL_ROWS, checkboxes: false });
      expect(onSelectionEmit).toHaveBeenCalledTimes(6);
      expect(selected()).toEqual([1, 4, 5]);
      expect(view.result.current.nativeSelection.current?.range.x).toBe(1);
    },
  );

  it('после Cmd-протяжки вверх Shift сохраняет выбранную ранее строку внутри диапазона', () => {
    const { click, drag, selected } = setupRowClicks();
    click(2, 2, {});
    drag(6, 1, { metaKey: true });
    expect(selected()).toEqual([1, 2, 3, 4, 5, 6]);

    click(6, 5, { shiftKey: true });
    expect(selected()).toEqual([2, 5, 6]);
  });

  it('после обрезки Ctrl-протяжки Shift сужает оставшийся диапазон', () => {
    const { click, drag, resize, selected } = setupRowClicks();
    click(1, 1, {});
    drag(4, 7, { ctrlKey: true });
    resize(7);
    expect(selected()).toEqual([1, 4, 5, 6]);

    click(4, 5, { shiftKey: true });
    expect(selected()).toEqual([1, 4, 5]);
  });

  it.each(['range-cell', 'multi-range-cell'] as const)(
    '%s: onBeforeCopy отменяет и преобразует копирование Shift-диапазона поверх Ctrl',
    (mode) => {
      const { click, resize, onSelectionEmit } = setupRowClicks(mode);
      const { copy, writeText, onBeforeCopy } = setupCopy(
        [
          { key: 'id', name: '№', isServiceColumn: true },
          { key: 'a', name: 'A', isServiceColumn: false },
        ],
        INITIAL_ROWS.map((i) => ({ a: String(i + 1) })),
      );
      click(1, 1, {});
      click(4, 4, { ctrlKey: true });
      copy(onSelectionEmit.mock.lastCall?.[0]);
      expect(onBeforeCopy).not.toHaveBeenCalled();
      expect(writeText).toHaveBeenCalledWith('2\n5');
      writeText.mockClear();

      click(4, 1, { shiftKey: true });
      copy(onSelectionEmit.mock.lastCall?.[0]);
      expect(onBeforeCopy).toHaveBeenCalledWith(
        [['2'], ['3'], ['4'], ['5']],
        expect.objectContaining({
          range: { x: 1, y: 1, width: 1, height: 4 },
        }),
      );
      expect(writeText).not.toHaveBeenCalled();

      click(4, 7, { shiftKey: true });
      resize(6);
      onBeforeCopy.mockReturnValueOnce([['замена']]);
      copy(onSelectionEmit.mock.lastCall?.[0]);
      expect(onBeforeCopy).toHaveBeenCalledTimes(2);
      expect(onBeforeCopy).toHaveBeenLastCalledWith(
        [['2'], ['5'], ['6']],
        expect.objectContaining({
          range: { x: 1, y: 1, width: 1, height: 5 },
          cells: [1, 4, 5].map((rowIndex) => [
            expect.objectContaining({ rowIndex, colIndex: 1 }),
          ]),
        }),
      );
      expect(writeText).toHaveBeenCalledExactlyOnceWith('замена');

      click(2, 2, { ctrlKey: true });
      copy(onSelectionEmit.mock.lastCall?.[0]);
      expect(onBeforeCopy).toHaveBeenCalledTimes(2);
      expect(writeText).toHaveBeenLastCalledWith('2\n3\n5\n6');
    },
  );

  it('при сокращении таблицы протяжка прерывается до следующего жеста', () => {
    const rows = setupRowClicks();
    rows.click(7, 7, {});
    rows.press(4, 4, { ctrlKey: true });
    rows.updateRange(4, 5);
    rows.resize(7);
    expect(rows.selected()).toEqual([4, 5]);
    expect(rows.view.result.current.guard.isGestureCurrent()).toBe(false);
    const calls = rows.onSelectionEmit.mock.calls.length;
    rows.updateRange(4, 3);
    rows.release();
    expect(rows.onSelectionEmit).toHaveBeenCalledTimes(calls);

    rows.click(4, 4, { shiftKey: true });
    expect(rows.onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
      x: 1,
      y: 4,
      width: 3,
      height: 1,
    });
  });

  it.each([true, false])(
    'если обработчик получил ещё один диапазон после обрезки, он не закрепляется в снимке (сохранилась база: %s)',
    (keepBase) => {
      const { click, press, updateRange, release, resize, selected, view } =
        setupRowClicks();
      if (keepBase) {
        click(1, 1, {});
        click(7, 7, { ctrlKey: true });
      } else {
        click(7, 7, {});
      }
      press(4, 4, { ctrlKey: true });
      updateRange(4, 5);
      resize(7);
      updateRange(
        4,
        3,
        undefined,
        view.result.current.handleGridSelectionWithColumnReset,
      );
      release();
      click(4, 4, { shiftKey: true });

      expect(selected()).toEqual(keepBase ? [1, 4] : [4]);
    },
  );

  it.each(['ctrlKey', 'metaKey'] as const)(
    'Shift сужает последний диапазон после %s + Shift',
    (modifier) => {
      const { click, selected } = setupRowClicks();
      click(1, 1, {});
      click(4, 4, { [modifier]: true });
      click(4, 6, { [modifier]: true, shiftKey: true });
      expect(selected()).toEqual([1, 4, 5, 6]);

      click(4, 5, { shiftKey: true });
      expect(selected()).toEqual([1, 4, 5]);
    },
  );

  it('после сокращения таблицы Shift сужает диапазон и сохраняет исходный Ctrl-выбор', () => {
    const { click, resize, selected, onSelectionEmit } = setupRowClicks();
    click(1, 1, {});
    click(4, 4, { ctrlKey: true });
    click(4, 7, { shiftKey: true });

    resize(7);
    expect(selected()).toEqual([1, 4, 5, 6]);
    click(4, 5, { shiftKey: true });
    expect(selected()).toEqual([1, 4, 5]);
    expect(onSelectionEmit).toHaveBeenCalledTimes(5);
  });

  it('при сокращении таблицы до pointerup следующий Shift-клик не возвращает удалённую строку', () => {
    const { click, press, release, resize, selected } = setupRowClicks();
    click(7, 7, {});
    click(1, 1, { ctrlKey: true });
    press(1, 2, { shiftKey: true });
    resize(5);
    release();
    expect(selected()).toEqual([1, 2]);

    click(1, 3, { shiftKey: true });
    expect(selected()).toEqual([1, 2, 3]);
  });

  it.each(['Shift', 'Ctrl+Shift', 'Ctrl-протяжка'] as const)(
    '%s: после обрезки всего Ctrl-набора Shift не возвращает снятую строку из rangeStack',
    (gesture) => {
      const { click, drag, resize, selected, onSelectionEmit } =
        setupRowClicks('multi-range-cell');
      click(0, 0, {});
      click(7, 7, { ctrlKey: true });
      if (gesture === 'Ctrl-протяжка') {
        click(0, 0, { ctrlKey: true });
        expect(selected()).toEqual([7]);
        drag(2, 5, { ctrlKey: true });
      } else {
        click(2, 2, { ctrlKey: true });
        click(0, 0, { ctrlKey: true });
        click(2, 2, { ctrlKey: true });
        expect(selected()).toEqual([7]);
        click(2, 5, { shiftKey: true, ctrlKey: gesture === 'Ctrl+Shift' });
      }
      expect(selected()).toEqual([2, 3, 4, 5, 7]);
      resize(5);
      expect(selected()).toEqual([2, 3, 4]);

      click(2, 3, { shiftKey: true });
      expect(onSelectionEmit.mock.lastCall?.[0].current).toEqual({
        cell: [0, 2],
        range: { x: 1, y: 2, width: 3, height: 2 },
        rangeStack: [],
      });
    },
  );

  it.each([
    ['range-cell', false],
    ['range-cell', true],
    ['multi-range-cell', false],
    ['multi-range-cell', true],
  ] as const)(
    '%s: обычный клик по якорю после Shift оставляет одну строку (обрезка: %s)',
    (mode, clip) => {
      const { view, click, clickAnchor, resize, onSelectionEmit } =
        setupRowClicks(mode);
      click(1, 1, {});
      click(4, 4, { ctrlKey: true });
      click(4, 7, { shiftKey: true });
      if (clip) resize(5);
      else click(4, 4, { shiftKey: true });

      // Glide не вызывает onGridSelectionChange для повторного клика
      // по якорю с пустым стеком и диапазоном 0 × 1.
      expect(view.result.current.nativeSelection.current).toMatchObject({
        range: { width: 0, height: 1 },
        rangeStack: [],
      });
      expect(view.result.current.headerSelectedRowIndexes).toEqual([1, 4]);
      const calls = onSelectionEmit.mock.calls.length;
      clickAnchor(4);
      expect(view.result.current.headerSelectedRowIndexes).toEqual([]);
      expect(onSelectionEmit).toHaveBeenCalledTimes(calls + 1);
      expect(onSelectionEmit.mock.lastCall?.[0].current).toEqual({
        cell: [0, 4],
        range: { x: 1, y: 4, width: 3, height: 1 },
        rangeStack: [],
      });
    },
  );

  it('после Shift и снятия якоря через Ctrl+Shift обычный клик выбирает якорь', () => {
    const { click, clickAnchor, selected, onSelectionEmit } =
      setupRowClicks('multi-range-cell');
    click(1, 1, {});
    click(4, 4, { ctrlKey: true });
    click(4, 4, { shiftKey: true });
    click(4, 4, { ctrlKey: true, shiftKey: true });
    expect(selected()).toEqual([1]);

    clickAnchor(4);
    expect(onSelectionEmit).toHaveBeenCalledTimes(5);
    expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
      x: 1,
      y: 4,
      width: 3,
      height: 1,
    });
  });

  it.each(['range-cell', 'multi-range-cell'] as const)(
    '%s: без Shift клик по якорю не добавляет onChange за Glide',
    (mode) => {
      const { click, clickAnchor, selected, onSelectionEmit } =
        setupRowClicks(mode);
      click(4, 4, { ctrlKey: true });
      clickAnchor(4);
      expect(onSelectionEmit).toHaveBeenCalledTimes(1);
      expect(selected()).toEqual([4]);
    },
  );

  it.each([
    ['range-cell', 'Shift-клика'],
    ['multi-range-cell', 'Shift-клика'],
    ['range-cell', 'обрезки строк'],
    ['multi-range-cell', 'обрезки строк'],
  ] as const)(
    '%s: клик по якорю, оставшемуся единственной строкой после %s, не вызывает onChange',
    (mode, reason) => {
      const { view, click, clickAnchor, resize, onSelectionEmit } =
        setupRowClicks(mode);
      click(4, 4, { ctrlKey: true });
      click(4, 7, { shiftKey: true });
      if (reason === 'обрезки строк') resize(5);
      else click(4, 4, { shiftKey: true });
      expect(view.result.current.headerSelectedRowIndexes).toEqual([4]);

      const calls = onSelectionEmit.mock.calls.length;
      clickAnchor(4);
      expect(view.result.current.headerSelectedRowIndexes).toEqual([4]);
      expect(onSelectionEmit).toHaveBeenCalledTimes(calls);
    },
  );

  it.each([
    ['range-cell', 'выбран'],
    ['range-cell', 'снят через Ctrl+Shift'],
    ['multi-range-cell', 'выбран'],
    ['multi-range-cell', 'снят через Ctrl+Shift'],
    ['cell', 'выбран'],
  ] as const)(
    '%s: обычный клик по якорю после Ctrl-клика оставляет одну строку (якорь %s)',
    (mode, anchorState) => {
      const { view, click, clickAnchor, onSelectionEmit } =
        setupRowClicks(mode);
      click(1, 1, {});
      click(4, 4, { ctrlKey: true });
      if (anchorState === 'выбран') {
        expect(view.result.current.headerSelectedRowIndexes).toEqual([1, 4]);
      } else {
        click(4, 4, { ctrlKey: true, shiftKey: true });
        expect(view.result.current.headerSelectedRowIndexes).toEqual([1]);
      }

      const calls = onSelectionEmit.mock.calls.length;
      if (mode !== 'multi-range-cell') {
        // Glide пропускает клик: диапазон 0 × 1, rangeStack пуст.
        clickAnchor(4);
      } else {
        // В rangeStack осталась первая строка, Glide сообщает о клике сам.
        click(4, 4, {});
        act(() => view.result.current.handleRowAnchorClick([0, 4]));
      }
      expect(view.result.current.headerSelectedRowIndexes).toEqual([]);
      expect(onSelectionEmit).toHaveBeenCalledTimes(calls + 1);
      expect(onSelectionEmit.mock.lastCall?.[0].current).toEqual({
        cell: [0, 4],
        range: { x: 1, y: 4, width: 3, height: 1 },
        rangeStack: [],
      });
    },
  );

  it('после Shift и нового Ctrl-клика обычный клик по новому якорю оставляет одну строку', () => {
    const { click, clickAnchor, selected, onSelectionEmit } = setupRowClicks();
    click(1, 1, {});
    click(4, 4, { ctrlKey: true });
    click(4, 7, { shiftKey: true });
    click(4, 4, { shiftKey: true });
    click(3, 3, { ctrlKey: true });
    expect(selected()).toEqual([1, 3, 4]);
    clickAnchor(3);
    expect(onSelectionEmit).toHaveBeenCalledTimes(6);
    expect(selected()).toEqual([]);
    expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
      x: 1,
      y: 3,
      width: 3,
      height: 1,
    });
  });

  it('при обрезке сохраняется доступная часть исходного диапазона Ctrl', () => {
    const { click, resize, selected } = setupRowClicks();
    click(4, 7, { ctrlKey: true });
    click(1, 1, { ctrlKey: true });
    click(1, 3, { shiftKey: true });

    resize(6);
    expect(selected()).toEqual([1, 2, 3, 4, 5]);
    click(1, 2, { shiftKey: true });
    expect(selected()).toEqual([1, 2, 4, 5]);
  });

  it('Shift включает в диапазон строку, с которой Ctrl снял выделение, если она осталась якорем', () => {
    const { click, selected } = setupRowClicks();
    click(0, 0, {});
    click(2, 2, { ctrlKey: true });
    click(4, 4, { ctrlKey: true });
    click(2, 2, { ctrlKey: true });
    expect(selected()).toEqual([0, 4]);

    click(2, 5, { shiftKey: true });
    expect(selected()).toEqual([0, 2, 3, 4, 5]);
  });

  it.each(['копирования', 'правого клика внутри выделения'])(
    'Shift сужает диапазон после %s',
    (action) => {
      const { click, selected, onSelectionEmit } = setupRowClicks();
      click(0, 0, {});
      click(2, 2, { ctrlKey: true });
      click(2, 4, { shiftKey: true });
      expect(selected()).toEqual([0, 2, 3, 4]);

      if (action === 'копирования') {
        window.dispatchEvent(
          new KeyboardEvent('keydown', { key: 'c', ctrlKey: true }),
        );
      } else {
        click(3, 3, { button: 2 });
        window.dispatchEvent(new MouseEvent('contextmenu', { button: 2 }));
      }
      expect(onSelectionEmit).toHaveBeenCalledTimes(3);

      click(2, 3, { shiftKey: true });
      expect(selected()).toEqual([0, 2, 3]);
      expect(onSelectionEmit).toHaveBeenCalledTimes(4);
    },
  );

  it.each(['ctrlKey', 'metaKey'] as const)(
    '%s вместе с Shift накапливает диапазоны строк',
    (modifier) => {
      const { click, selected } = setupRowClicks();
      const modifiers = { [modifier]: true, shiftKey: true };
      click(0, 0, {});
      click(2, 2, { [modifier]: true });
      click(2, 4, modifiers);
      click(2, 3, modifiers);
      expect(selected()).toEqual([0, 2, 3, 4]);

      click(2, 2, { shiftKey: true });
      expect(selected()).toEqual([0, 2, 3, 4]);
    },
  );

  it('правый клик по строке из Ctrl-набора не сбрасывает выделенные строки', () => {
    const { view, handleGridSelectionChange } = setup();

    for (const row of [1, 3]) {
      act(() => {
        window.dispatchEvent(new MouseEvent('pointerdown', { ctrlKey: true }));
        view.result.current.handleGridSelectionWithColumnReset(
          gridSel([0, row], { x: 0, y: row, width: 1, height: 1 })
        );
      });
    }
    handleGridSelectionChange.mockClear();

    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { button: 2 }));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 3], { x: 0, y: 3, width: 1, height: 1 })
      );
    });

    expect(view.result.current.headerSelectedRowIndexes).toEqual([1, 3]);
    expect(handleGridSelectionChange).not.toHaveBeenCalled();
  });

  it('правый клик внутри нативного диапазона строк не сужает его до одной строки', () => {
    const { view, handleGridSelectionChange } = setup({
      selection: gridSel([0, 0], { x: 1, y: 0, width: 3, height: 3 }),
    });

    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { button: 2 }));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 1], { x: 0, y: 1, width: 1, height: 1 })
      );
    });

    expect(handleGridSelectionChange).not.toHaveBeenCalled();
  });

  it('правый клик по строке вне выделения выбирает эту строку', () => {
    const { view, handleGridSelectionChange } = setup({
      selection: gridSel([0, 0], { x: 1, y: 0, width: 3, height: 3 }),
    });

    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { button: 2 }));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 4], { x: 0, y: 4, width: 1, height: 1 })
      );
    });

    expect(handleGridSelectionChange).toHaveBeenCalledWith(
      expect.objectContaining({
        current: expect.objectContaining({
          range: { x: 1, y: 4, width: 3, height: 1 },
        }),
      })
    );
  });

  it('фокус грида без выделения (активная ячейка в нумерации, без мыши) → первая ячейка данных, а не строка', () => {
    const { view, handleGridSelectionChange } = setup();

    act(() => {
      window.dispatchEvent(new Event('pointerup'));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 0], { x: 0, y: 0, width: 1, height: 1 })
      );
    });

    expect(handleGridSelectionChange).toHaveBeenCalledWith(
      expect.objectContaining({
        current: expect.objectContaining({
          cell: [1, 0],
          range: { x: 1, y: 0, width: 1, height: 1 },
        }),
      })
    );
  });
});

describe('useTableSelectionSystem — клавиатура и правый клик после выбора строки', () => {
  /** Клик по нумерации строки `row`: pointerdown, выделение от glide, pointerup */
  const clickNumbering = (
    view: ReturnType<typeof setupWithNative>['view'],
    row: number,
  ) => {
    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { button: 0 }));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, row], { x: 0, y: row, width: 1, height: 1 }),
      );
      window.dispatchEvent(new Event('pointerup'));
    });
  };

  it('Shift+стрелка вниз после клика по нумерации растит диапазон строк', () => {
    const { view, onSelectionEmit } = setupWithNative();
    clickNumbering(view, 2);
    onSelectionEmit.mockClear();

    // glide держит якорь в нумерации и растит range на вторую строку
    act(() => {
      window.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowDown', shiftKey: true }),
      );
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 2], { x: 1, y: 2, width: 3, height: 2 }),
      );
    });

    expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
      x: 1,
      y: 2,
      width: 3,
      height: 2,
    });
  });

  it('стрелка вниз после клика по нумерации выделяет следующую строку', () => {
    const { view, onSelectionEmit } = setupWithNative();
    clickNumbering(view, 2);
    onSelectionEmit.mockClear();

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 3], { x: 0, y: 3, width: 1, height: 1 }),
      );
    });

    expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
      x: 1,
      y: 3,
      width: 3,
      height: 1,
    });
  });

  it('правый клик по нумерации, contextmenu после pointerup (Windows): строка выделяется', () => {
    const { view, onSelectionEmit } = setupWithNative();

    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { button: 2 }));
      window.dispatchEvent(new Event('pointerup'));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 4], { x: 0, y: 4, width: 1, height: 1 }),
      );
    });

    expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
      x: 1,
      y: 4,
      width: 3,
      height: 1,
    });
  });

  it('правый клик внутри выделенных строк после pointerup не сужает выделение', () => {
    const { view, onSelectionEmit } = setupWithNative();
    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { button: 0 }));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 0], { x: 0, y: 0, width: 1, height: 3 }),
      );
      window.dispatchEvent(new Event('pointerup'));
    });
    onSelectionEmit.mockClear();

    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { button: 2 }));
      window.dispatchEvent(new Event('pointerup'));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 1], { x: 0, y: 1, width: 1, height: 1 }),
      );
    });

    expect(onSelectionEmit).not.toHaveBeenCalled();
  });

  it('клавиша после правого клика снова считается клавиатурой: Shift+стрелка растит диапазон', () => {
    const { view, onSelectionEmit } = setupWithNative();
    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { button: 2 }));
      window.dispatchEvent(new Event('pointerup'));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 2], { x: 0, y: 2, width: 1, height: 1 }),
      );
    });
    onSelectionEmit.mockClear();

    act(() => {
      window.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowDown', shiftKey: true }),
      );
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([0, 2], { x: 1, y: 2, width: 3, height: 2 }),
      );
    });

    expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
      x: 1,
      y: 2,
      width: 3,
      height: 2,
    });
  });
});

describe('useTableSelectionSystem — сброс выделения и правый клик по Ctrl-набору', () => {
  it('клавиатурное действие оставляет только текущую ячейку без повторного onChange', () => {
    const { view, onSelectionEmit } = setupWithNative();
    const cell = [2, 1] as const;
    act(() => view.result.current.handleGridSelectionWithColumnReset({
      ...EMPTY_SELECTION,
      current: {
        cell,
        range: { x: 1, y: 1, width: 3, height: 2 },
        rangeStack: [{ x: 1, y: 0, width: 1, height: 1 }],
      },
    }));
    onSelectionEmit.mockClear();
    act(() => view.result.current.clearForRowAction(cell));
    act(() => view.result.current.clearForRowAction(cell));
    expect(view.result.current.nativeSelection).toEqual({
      ...EMPTY_SELECTION,
      current: { cell, range: { x: 2, y: 1, width: 1, height: 1 }, rangeStack: [] },
    });
    expect(onSelectionEmit).toHaveBeenCalledTimes(1);
  });

  it('действие строки снимает Ctrl-выбор колонок один раз и сохраняет активную запись', () => {
    const { view, onSelectionEmit } = setupWithNative();
    act(() => view.result.current.selectColumnFromHeader(1, headerEvent({ ctrlKey: true })));
    act(() => view.result.current.selectColumnFromHeader(3, headerEvent({ ctrlKey: true })));
    act(() => view.result.current.commitActiveRow(2));
    expect(view.result.current.selectedColumnIndexes).toEqual([1, 3]);
    expect(view.result.current.activeRow).toBe(2);
    onSelectionEmit.mockClear();
    act(() => view.result.current.clearForRowAction());
    act(() => view.result.current.clearForRowAction());
    expect(view.result.current.activeRow).toBe(2);
    expect(view.result.current.selectedColumnIndexes).toEqual([]);
    expect(onSelectionEmit).toHaveBeenCalledTimes(1);
    expect(onSelectionEmit).toHaveBeenCalledWith(EMPTY_SELECTION);
  });

  it('Escape и клик по пустой области: пустое выделение и onSelectionCleared дают один onChange', () => {
    const { view, onSelectionEmit } = setupWithNative();
    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { button: 0 }));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([2, 2], { x: 2, y: 2, width: 1, height: 1 }),
      );
      window.dispatchEvent(new Event('pointerup'));
    });
    onSelectionEmit.mockClear();

    // Порядок вызовов glide: сначала пустое выделение, потом onSelectionCleared
    act(() => {
      view.result.current.handleGridSelectionWithColumnReset(EMPTY_SELECTION);
      view.result.current.handleSelectionClearedWithColumns();
    });

    expect(onSelectionEmit).toHaveBeenCalledTimes(1);
    expect(onSelectionEmit.mock.lastCall?.[0].current).toBeUndefined();
  });

  it('Escape без выделения ничего не эмитит', () => {
    const { view, onSelectionEmit } = setupWithNative();

    act(() => {
      view.result.current.handleGridSelectionWithColumnReset(EMPTY_SELECTION);
      view.result.current.handleSelectionClearedWithColumns();
    });

    expect(onSelectionEmit).not.toHaveBeenCalled();
  });

  it('сброс при Ctrl-выбранных колонках: один onChange, уже без колонок', () => {
    const { view, onSelectionEmit } = setupWithNative();
    act(() => {
      view.result.current.selectColumnFromHeader(
        1,
        headerEvent({ ctrlKey: true }),
      );
    });
    act(() => {
      view.result.current.selectColumnFromHeader(
        3,
        headerEvent({ ctrlKey: true }),
      );
    });
    expect(view.result.current.selectedColumnIndexes).toEqual([1, 3]);
    onSelectionEmit.mockClear();

    act(() => {
      view.result.current.handleGridSelectionWithColumnReset(EMPTY_SELECTION);
      view.result.current.handleSelectionClearedWithColumns();
    });

    expect(onSelectionEmit).toHaveBeenCalledTimes(1);
    expect(onSelectionEmit.mock.lastCall?.[0].columns.length).toBe(0);
    expect(view.result.current.selectedColumnIndexes).toEqual([]);
  });

  it('правый клик по ячейке внутри Ctrl-выбранных строк сохраняет набор', () => {
    const { view, onSelectionEmit } = setupWithNative();
    for (const row of [1, 3]) {
      act(() => {
        window.dispatchEvent(
          new MouseEvent('pointerdown', { button: 0, ctrlKey: true }),
        );
        view.result.current.handleGridSelectionWithColumnReset(
          gridSel([0, row], { x: 0, y: row, width: 1, height: 1 }),
        );
        window.dispatchEvent(new Event('pointerup'));
      });
    }
    expect(view.result.current.headerSelectedRowIndexes).toEqual([1, 3]);
    onSelectionEmit.mockClear();

    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { button: 2 }));
      window.dispatchEvent(new Event('pointerup'));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([2, 3], { x: 2, y: 3, width: 1, height: 1 }),
      );
    });

    expect(view.result.current.headerSelectedRowIndexes).toEqual([1, 3]);
    expect(onSelectionEmit).not.toHaveBeenCalled();
  });

  it('правый клик по ячейке внутри Ctrl-выбранных колонок сохраняет набор', () => {
    const { view, onSelectionEmit } = setupWithNative();
    act(() => {
      view.result.current.selectColumnFromHeader(
        1,
        headerEvent({ ctrlKey: true }),
      );
    });
    act(() => {
      view.result.current.selectColumnFromHeader(
        3,
        headerEvent({ ctrlKey: true }),
      );
    });
    onSelectionEmit.mockClear();

    act(() => {
      window.dispatchEvent(new MouseEvent('pointerdown', { button: 2 }));
      window.dispatchEvent(new Event('pointerup'));
      view.result.current.handleGridSelectionWithColumnReset(
        gridSel([3, 2], { x: 3, y: 2, width: 1, height: 1 }),
      );
    });

    expect(view.result.current.selectedColumnIndexes).toEqual([1, 3]);
    expect(onSelectionEmit).not.toHaveBeenCalled();
  });
});

describe('useTableSelectionSystem — наружу одно итоговое выделение на действие', () => {
  it('Ctrl+клик по шапке → один onChange с выбранной колонкой, без промежуточного пустого', () => {
    const { view, onSelectionEmit } = setupWithNative();

    act(() => {
      view.result.current.selectColumnFromHeader(
        2,
        headerEvent({ ctrlKey: true })
      );
    });

    expect(onSelectionEmit).toHaveBeenCalledTimes(1);
    expect(onSelectionEmit.mock.lastCall?.[0].columns.toArray()).toEqual([2]);
  });

  it('программный выбор несмежных колонок по ключам отдаёт их наружу', () => {
    const { view, onSelectionEmit } = setupWithNative();

    act(() => {
      view.result.current.selectColumnsByKeys(['a', 'c']);
    });

    expect(onSelectionEmit).toHaveBeenCalledTimes(1);
    expect(onSelectionEmit.mock.lastCall?.[0].columns.toArray()).toEqual([
      1, 3,
    ]);
  });

  it('обычный клик по шапке → один onChange с нативным диапазоном', () => {
    const { view, onSelectionEmit } = setupWithNative();

    act(() => {
      view.result.current.selectColumnFromHeader(1, headerEvent({}));
    });

    expect(onSelectionEmit).toHaveBeenCalledTimes(1);
    expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
      x: 1,
      y: 0,
      width: 1,
      height: 5,
    });
  });
});

describe('useTableSelectionSystem — признак правой кнопки снимается после contextmenu', () => {
  const checkFlagClearedAfter = (fireContextMenu: () => void) => {
    vi.useFakeTimers();
    try {
      const { view, onSelectionEmit } = setupWithNative();
      act(() => {
        window.dispatchEvent(new MouseEvent('pointerdown', { button: 2 }));
        window.dispatchEvent(new Event('pointerup'));
        fireContextMenu();
        view.result.current.handleGridSelectionWithColumnReset(
          gridSel([0, 4], { x: 0, y: 4, width: 1, height: 1 }),
        );
      });
      // Правый клик по нумерации ещё считается жестом мышью: строка выделена
      expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
        x: 1,
        y: 4,
        width: 3,
        height: 1,
      });
      act(() => {
        vi.runAllTimers();
      });
      onSelectionEmit.mockClear();
      // Фокус грида без мыши: якорь в нумерации переносится на данные
      act(() => {
        view.result.current.handleSelectionClearedWithColumns();
      });
      act(() => {
        view.result.current.handleGridSelectionWithColumnReset(
          gridSel([0, 0], { x: 0, y: 0, width: 1, height: 1 }),
        );
      });
      expect(onSelectionEmit.mock.lastCall?.[0].current.range).toEqual({
        x: 1,
        y: 0,
        width: 1,
        height: 1,
      });
    } finally {
      vi.useRealTimers();
    }
  };

  it('после contextmenu и следующей задачи смена выделения без мыши клавиатурная', () => {
    checkFlagClearedAfter(() => {
      window.dispatchEvent(new MouseEvent('contextmenu', { button: 2 }));
    });
  });

  it('contextmenu, остановленный на элементе, тоже снимает признак', () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    target.addEventListener('contextmenu', (event) => event.stopPropagation());
    try {
      checkFlagClearedAfter(() => {
        target.dispatchEvent(
          new MouseEvent('contextmenu', { button: 2, bubbles: true }),
        );
      });
    } finally {
      target.remove();
    }
  });
});
