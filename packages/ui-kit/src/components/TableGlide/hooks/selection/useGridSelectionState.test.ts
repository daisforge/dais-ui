import {
  CompactSelection,
  type GridSelection,
} from '@daisforge/glide-data-grid';
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { shiftSelectionColumns } from './gridSelection';
import { useGridSelectionState } from './useGridSelectionState';

const service = { isServiceColumn: true };
const data = { isServiceColumn: false };

// Нумерация и три колонки данных; после появления столбца ошибок перед
// данными две служебные колонки.
const ONE_SERVICE = [service, data, data, data];
const TWO_SERVICE = [service, service, data, data, data];

const cellSelection = (col: number, row: number): GridSelection => ({
  columns: CompactSelection.empty(),
  rows: CompactSelection.empty(),
  current: {
    cell: [col, row],
    range: { x: col, y: row, width: 1, height: 1 },
    rangeStack: [],
  },
});

describe('shiftSelectionColumns', () => {
  it('сдвигает ячейку, диапазон, стек диапазонов и выбранные колонки', () => {
    const selection: GridSelection = {
      columns: CompactSelection.fromSingleSelection([2, 4]),
      rows: CompactSelection.fromSingleSelection(1),
      current: {
        cell: [3, 7],
        range: { x: 2, y: 7, width: 2, height: 1 },
        rangeStack: [{ x: 1, y: 0, width: 1, height: 1 }],
      },
    };
    const shifted = shiftSelectionColumns(selection, 1);
    expect(shifted.current?.cell).toEqual([4, 7]);
    expect(shifted.current?.range).toEqual({ x: 3, y: 7, width: 2, height: 1 });
    expect(shifted.current?.rangeStack).toEqual([
      { x: 2, y: 0, width: 1, height: 1 },
    ]);
    expect(shifted.columns.toArray()).toEqual([3, 4]);
    expect(shifted.rows.toArray()).toEqual([1]);
  });

  it('возвращает исходный объект, если сдвиг нулевой или выделения нет', () => {
    const empty: GridSelection = {
      columns: CompactSelection.empty(),
      rows: CompactSelection.empty(),
      current: undefined,
    };
    expect(shiftSelectionColumns(empty, 1)).toBe(empty);
    const sel = cellSelection(2, 0);
    expect(shiftSelectionColumns(sel, 0)).toBe(sel);
  });

  it('не сдвигает в отрицательные индексы', () => {
    const sel = cellSelection(0, 0);
    expect(shiftSelectionColumns(sel, -1)).toBe(sel);
  });
});

describe('useGridSelectionState: смена числа ведущих служебных колонок', () => {
  it('uncontrolled: активная ячейка остаётся на той же колонке данных', () => {
    const onSelectionEmit = vi.fn();
    const { result, rerender } = renderHook(
      (columns: readonly { isServiceColumn?: boolean }[]) =>
        useGridSelectionState({
          cellsSelectionMode: 'cell',
          columns,
          onSelectionEmit,
        }),
      { initialProps: ONE_SERVICE },
    );

    act(() => {
      result.current.handleGridSelectionChange(cellSelection(3, 8));
    });
    expect(result.current.selection.current?.cell).toEqual([3, 8]);

    rerender(TWO_SERVICE);
    expect(result.current.selection.current?.cell).toEqual([4, 8]);
    expect(result.current.selection.current?.range.x).toBe(4);
    expect(onSelectionEmit).toHaveBeenLastCalledWith(result.current.selection);

    rerender(ONE_SERVICE);
    expect(result.current.selection.current?.cell).toEqual([3, 8]);
  });

  it('controlled: сдвинутое выделение уходит во внешний сеттер', () => {
    const onGridSelectionChange = vi.fn();
    const { rerender } = renderHook(
      (columns: readonly { isServiceColumn?: boolean }[]) =>
        useGridSelectionState({
          cellsSelectionMode: 'cell',
          columns,
          gridSelection: cellSelection(1, 2),
          onGridSelectionChange,
        }),
      { initialProps: ONE_SERVICE },
    );

    rerender(TWO_SERVICE);
    expect(onGridSelectionChange).toHaveBeenCalledTimes(1);
    expect(onGridSelectionChange.mock.calls[0]?.[0].current.cell).toEqual([2, 2]);
  });

  it('без выделения смена колонок ничего не вызывает', () => {
    const onSelectionEmit = vi.fn();
    const { rerender } = renderHook(
      (columns: readonly { isServiceColumn?: boolean }[]) =>
        useGridSelectionState({
          cellsSelectionMode: 'cell',
          columns,
          onSelectionEmit,
        }),
      { initialProps: ONE_SERVICE },
    );
    rerender(TWO_SERVICE);
    expect(onSelectionEmit).not.toHaveBeenCalled();
  });
});

describe('useGridSelectionState: растягивание выбора до объединённого блока', () => {
  it('выделение ячеек выключено: блок не растягиваем, как и одиночную ячейку', () => {
    const { result } = renderHook(() =>
      useGridSelectionState({
        cellsSelectionMode: 'disabled',
        columns: ONE_SERVICE,
      }),
    );
    expect(result.current.spanRangeBehavior).toBe('allowPartial');
  });

  it.each(['cell', 'range-cell', 'multi-range-cell'] as const)(
    'режим %s: выбор растягивается до блока',
    (cellsSelectionMode) => {
      const { result } = renderHook(() =>
        useGridSelectionState({ cellsSelectionMode, columns: ONE_SERVICE }),
      );
      expect(result.current.spanRangeBehavior).toBe('default');
    },
  );
});

describe('useGridSelectionState: программная смена controlled-выделения', () => {
  const renderControlled = () => {
    const onSelectionEmit = vi.fn();
    const onExternalSelectionChange = vi.fn();
    const setState = vi.fn();
    const hook = renderHook(
      ({ gridSelection }: { gridSelection: GridSelection }) =>
        useGridSelectionState({
          cellsSelectionMode: 'range-cell',
          columns: ONE_SERVICE,
          gridSelection,
          onGridSelectionChange: setState,
          onSelectionEmit,
          onExternalSelectionChange,
        }),
      { initialProps: { gridSelection: cellSelection(1, 0) } },
    );
    return { hook, onSelectionEmit, onExternalSelectionChange, setState };
  };

  it('выделение из state уходит во внутренний канал, но не в onSelectionEmit', () => {
    const { hook, onSelectionEmit, onExternalSelectionChange } =
      renderControlled();
    expect(onExternalSelectionChange).toHaveBeenCalledTimes(1);

    const programmatic = cellSelection(2, 3);
    hook.rerender({ gridSelection: programmatic });

    expect(onExternalSelectionChange).toHaveBeenCalledTimes(2);
    expect(onExternalSelectionChange).toHaveBeenLastCalledWith(
      programmatic,
      false,
    );
    expect(onExternalSelectionChange.mock.calls[0]?.[1]).toBe(true);
    expect(onSelectionEmit).not.toHaveBeenCalled();
  });

  it('после выделения со своими осями программное «снять всё» отличается от эха по объекту', () => {
    const { hook, onExternalSelectionChange, setState } = renderControlled();
    onExternalSelectionChange.mockClear();
    const empty: GridSelection = {
      current: undefined,
      rows: CompactSelection.empty(),
      columns: CompactSelection.empty(),
    };
    const emitted: GridSelection = {
      ...empty,
      columns: CompactSelection.fromSingleSelection([1, 3]),
    };
    // Ctrl-колонки: в сеттер уходит пустое нативное выделение, наружу оси
    act(() => hook.result.current.handleGridSelectionChange(empty, emitted));
    expect(setState).toHaveBeenLastCalledWith(empty);
    // Эхо тем же объектом не считается сменой
    hook.rerender({ gridSelection: empty });
    expect(onExternalSelectionChange).not.toHaveBeenCalled();
    // Программное пустое выделение другим объектом это смена
    hook.rerender({ gridSelection: { ...empty } });
    expect(onExternalSelectionChange).toHaveBeenCalledTimes(1);
  });

  it('после выделения со своими осями копия от сеттера считается эхом, следующее «снять всё» сменой', () => {
    const { hook, onExternalSelectionChange } = renderControlled();
    onExternalSelectionChange.mockClear();
    const empty: GridSelection = {
      current: undefined,
      rows: CompactSelection.empty(),
      columns: CompactSelection.empty(),
    };
    const emitted: GridSelection = {
      ...empty,
      columns: CompactSelection.fromSingleSelection([1, 3]),
    };
    act(() => hook.result.current.handleGridSelectionChange(empty, emitted));
    // Сеттер потребителя кладёт в state копию (redux, immer, setSel({ ...s }))
    hook.rerender({ gridSelection: { ...empty } });
    expect(onExternalSelectionChange).not.toHaveBeenCalled();
    hook.rerender({ gridSelection: { ...empty } });
    expect(onExternalSelectionChange).toHaveBeenCalledTimes(1);
  });

  it('выделение, отданное в сеттер и вернувшееся из state, программным не считается', () => {
    const { hook, onExternalSelectionChange, setState } = renderControlled();
    onExternalSelectionChange.mockClear();

    const next = cellSelection(3, 1);
    act(() => hook.result.current.handleGridSelectionChange(next));
    expect(setState).toHaveBeenCalledWith(next);
    // Потребитель положил в state копию объекта
    hook.rerender({ gridSelection: { ...next } });

    expect(onExternalSelectionChange).not.toHaveBeenCalled();
  });
});
