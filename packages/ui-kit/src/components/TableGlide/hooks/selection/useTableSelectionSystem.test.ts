import {
  CompactSelection,
  type GridSelection,
  type Rectangle,
} from '@daisforge/glide-data-grid';
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type {
  CellsSelectionMode,
  ColumnGlideLast,
  ObjectForExtending,
} from '../../types';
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

/** Система выделения поверх настоящего useGridSelectionState: `onSelectionEmit` — то, что получит потребитель */
function setupWithNative(
  rowCount = BASE_PROPS.dataRowCount,
  cellsSelectionMode: CellsSelectionMode = BASE_PROPS.cellsSelectionMode,
) {
  const onSelectionEmit = vi.fn();
  const criteria = {};
  const view = renderHook(
    (rows: number[]) => {
      const native = useGridSelectionState({
        cellsSelectionMode,
        columns: COLUMNS,
        onSelectionEmit,
      });
      const system = useTableSelectionSystem({
        ...BASE_PROPS,
        cellsSelectionMode,
        dataRowCount: rows.length,
        selection: native.selection,
        handleGridSelectionChange: native.handleGridSelectionChange,
        handleSelectionCleared: native.handleSelectionCleared,
      });
      useSelectionOnViewChange({
        view: { rows, criteria, loading: false, resetOnViewChange: false },
        columns: COLUMNS,
        mode: cellsSelectionMode,
        selection: native.selection,
        hasAxes: system.hasAxisSelection,
        selectedRows: system.headerSelectedRowIndexes,
        selectedColumns: system.storedColumnIndexes,
        getBlock: (x, y) => ({ x, y, width: 1, height: 1 }),
        apply: native.applyViewSelection,
        applyAxes: system.applyClippedAxes,
      });
      return { ...system, nativeSelection: native.selection };
    },
    { initialProps: Array.from({ length: rowCount }, (_, i) => i) },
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

  function setupRowClicks(mode: CellsSelectionMode = 'range-cell') {
    const { view, onSelectionEmit } = setupWithNative(8, mode);
    const resize = (length: number) =>
      view.rerender(Array.from({ length }, (_, i) => i));
    const press = (anchor: number, row: number, modifiers: MouseEventInit) => {
      act(() => {
        window.dispatchEvent(new MouseEvent('pointerdown', modifiers));
        const previous = view.result.current.nativeSelection.current;
        let rangeStack: readonly Rectangle[] = [];
        if (mode === 'multi-range-cell' && previous) {
          if (modifiers.ctrlKey || modifiers.metaKey) {
            // Glide не добавляет прежний диапазон, если новый его поглотил.
            const { x, y, width, height } = previous.range;
            const contained =
              x + width <= 1 &&
              y >= Math.min(anchor, row) &&
              y + height <= Math.max(anchor, row) + 1;
            rangeStack = contained
              ? previous.rangeStack
              : [...previous.rangeStack, previous.range];
          } else if (modifiers.shiftKey) {
            rangeStack = previous.rangeStack;
          }
        }
        view.result.current.handleGridSelectionWithColumnReset({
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
    const release = () => window.dispatchEvent(new Event('pointerup'));
    const click = (anchor: number, row: number, modifiers: MouseEventInit) => {
      press(anchor, row, modifiers);
      release();
    };
    const selected = () => onSelectionEmit.mock.lastCall?.[0].rows.toArray();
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
      clickAnchor,
      press,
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

  it('после обрезки всего Ctrl-набора Shift не возвращает снятую строку из rangeStack', () => {
    const { click, resize, selected, onSelectionEmit } =
      setupRowClicks('multi-range-cell');
    click(0, 0, {});
    click(7, 7, { ctrlKey: true });
    click(2, 2, { ctrlKey: true });
    click(0, 0, { ctrlKey: true });
    click(2, 2, { ctrlKey: true });
    expect(selected()).toEqual([7]);

    click(2, 5, { shiftKey: true });
    expect(selected()).toEqual([2, 3, 4, 5, 7]);
    resize(5);
    expect(selected()).toEqual([2, 3, 4]);

    click(2, 3, { shiftKey: true });
    expect(onSelectionEmit.mock.lastCall?.[0].current).toEqual({
      cell: [0, 2],
      range: { x: 1, y: 2, width: 3, height: 2 },
      rangeStack: [],
    });
  });

  it.each([false, true])(
    'обычный клик по якорю после Shift оставляет одну строку (обрезка: %s)',
    (clip) => {
      const { view, click, clickAnchor, resize, onSelectionEmit } =
        setupRowClicks('multi-range-cell');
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
      const calls = onSelectionEmit.mock.calls.length;
      clickAnchor(4);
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

  it('без Shift клик по якорю не добавляет onChange за Glide', () => {
    const { click, clickAnchor, selected, onSelectionEmit } =
      setupRowClicks('multi-range-cell');
    click(4, 4, { ctrlKey: true });
    clickAnchor(4);
    expect(onSelectionEmit).toHaveBeenCalledTimes(1);
    expect(selected()).toEqual([4]);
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
