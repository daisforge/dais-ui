import type { GridSelection } from '@daisforge/glide-data-grid';
import { act, renderHook } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import type { CellsSelectionMode } from '../../types';
import type { SelectionSnapshot, SelectionView } from './selectionViewTypes';
import { EMPTY_SELECTION } from './gridSelection';
import { resolveSelectionForView } from './resolveSelectionForView';
import { useGridSelectionState } from './useGridSelectionState';
import { useSelectionOnViewChange } from './useSelectionOnViewChange';

const col = (id: string) => ({ id, isServiceColumn: false });
const [a, b, c] = [col('a'), col('b'), col('c')] as const;
const columns = [a, b, c];
const rows = [10, 20, 30, 40].map((id) => ({ id, value: 'текст' }));
const view = {
  columns,
  rows,
  rowKey: (row: (typeof rows)[number]) => row.id,
  criteria: {},
  revision: 1,
  loading: false,
  resetOnViewChange: true,
  page: 1,
  perPage: 10,
};
const initial: GridSelection = {
  ...EMPTY_SELECTION,
  current: {
    cell: [1, 1],
    range: { x: 0, y: 1, width: 2, height: 2 },
    rangeStack: [],
  },
};
const singleCell = (x: number, y: number) => ({ x, y, width: 1, height: 1 });
const project = (next: Partial<typeof view>, selection = initial) =>
  resolveSelectionForView(view, { ...view, ...next }, selection, false);

describe('выделение после изменения таблицы', () => {
  it.each([true, false])(
    'серверная сортировка двумя обновлениями, controlled=%s',
    (controlled) => {
      const sync = vi.fn();
      const emit = vi.fn();
      const { result, rerender } = renderHook(
        (v: typeof view) => {
          const [external, setExternal] = useState(EMPTY_SELECTION);
          const native = useGridSelectionState({
            cellsSelectionMode: 'range-cell',
            columns: v.columns,
            gridSelection: controlled ? external : undefined,
            onGridSelectionChange: setExternal,
            onExternalSelectionChange: sync,
            onSelectionEmit: emit,
          });
          useSelectionOnViewChange({
            view: v,
            columns: v.columns,
            selection: native.selection,
            controlled: controlled ? external : undefined,
            hasAxes: false,
            getBlock: singleCell,
            apply: native.applyViewSelection,
          });
          return native;
        },
        { initialProps: view },
      );
      act(() => result.current.handleGridSelectionChange(initial));
      emit.mockClear();
      const sorted = { ...view, criteria: { sort: 'desc' } };
      rerender({ ...sorted, loading: true, rows: [] });
      expect(result.current.selection).toEqual(EMPTY_SELECTION);
      rerender({ ...sorted, rows: [...rows].reverse() });
      expect(result.current.selection).toEqual(EMPTY_SELECTION);
      expect(sync).not.toHaveBeenCalledWith(EMPTY_SELECTION, false);
      expect(emit).toHaveBeenCalledTimes(1);
      expect(emit).toHaveBeenLastCalledWith(EMPTY_SELECTION);
    },
  );

  it.each([2, 3])(
    'после оверлея учитывает, для какой страницы задан внешний выбор, страница %s',
    (page) => {
      const apply = vi.fn();
      const history = {
        current: {
          view,
          controlled: initial,
        } as SelectionSnapshot<(typeof rows)[number]>,
      };
      const next: SelectionView<(typeof rows)[number]> = {
        ...view,
        page,
        beforeOverlayClosed: {
          query: { ...view, page: 2 },
          controlled: initial,
          explicit: true,
        },
      };
      const { result } = renderHook(() =>
        useSelectionOnViewChange({
          view: next,
          history,
          columns,
          selection: initial,
          controlled: initial,
          hasAxes: false,
          getBlock: singleCell,
          apply,
        }),
      );

      if (page === 2) {
        expect(result.current).toBeUndefined();
        expect(apply).not.toHaveBeenCalled();
      } else {
        expect(result.current).toBe(EMPTY_SELECTION);
        expect(apply).toHaveBeenCalledTimes(1);
        expect(apply.mock.calls[0]?.[0]).toBe(EMPTY_SELECTION);
      }
    },
  );

  it.each([true, false])(
    'относит выбор при закрытии оверлея к последнему запросу, приложение задало новый выбор: %s',
    (externalChange) => {
      const apply = vi.fn();
      const history: {
        current: SelectionSnapshot<(typeof rows)[number]> | undefined;
      } = {
        current: {
          view: { ...view, rows: [], loading: true },
          controlled: initial,
          controlledPending: true,
        },
      };
      const selection: GridSelection = externalChange
        ? {
            ...EMPTY_SELECTION,
            current: { cell: [0, 0], range: singleCell(0, 0), rangeStack: [] },
          }
        : initial;
      const { result } = renderHook(() =>
        useSelectionOnViewChange({
          view: {
            ...view,
            beforeOverlayClosed: {
              query: { ...view, page: 2 },
              controlled: initial,
              explicit: true,
            },
          },
          history,
          columns,
          selection,
          controlled: selection,
          hasAxes: false,
          getBlock: singleCell,
          apply,
        }),
      );
      expect(result.current).toBe(externalChange ? selection : EMPTY_SELECTION);
      expect(apply).toHaveBeenCalledTimes(externalChange ? 0 : 1);
    },
  );

  it('снимает и активную ячейку при смене страницы, размера или потере строки', () => {
    expect(project({ page: 2 })).toBe(EMPTY_SELECTION);
    expect(project({ perPage: 20 })).toBe(EMPTY_SELECTION);
    expect(project({ rows: rows.slice(2) })).toBe(EMPTY_SELECTION);
  });

  it('сохраняет диапазон при редактировании, вставке, заполнении и дозагрузке', () => {
    const edited = rows.map((row) => ({ ...row, value: 'изменено' }));
    expect(project({ rows: edited })).toBeUndefined();
    expect(
      project({ rows: [...rows, { id: 50, value: 'новая строка' }] }),
    ).toBeUndefined();
    expect(project({ revision: 2 })).toBe(EMPTY_SELECTION);
  });

  it('при раскрытии дерева сверяет весь диапазон даже с той же версией данных', () => {
    const collapsed = { ...view, expandedRows: new Set<number>() };
    const expanded = {
      ...view,
      expandedRows: new Set([20]),
      rows: [
        ...rows.slice(0, 2),
        { id: 21, value: 'подстрока' },
        ...rows.slice(2),
      ],
    };
    const aboveGroup: GridSelection = {
      ...EMPTY_SELECTION,
      current: { cell: [1, 0], range: singleCell(1, 0), rangeStack: [] },
    };

    expect(resolveSelectionForView(collapsed, expanded, initial, false)).toBe(
      EMPTY_SELECTION,
    );
    expect(
      resolveSelectionForView(collapsed, expanded, aboveGroup, false),
    ).toBeUndefined();
  });

  it('удерживает выделение при повторном получении данных с ключом и без ключа', () => {
    const before = { ...view, revision: undefined };
    const after = { ...before, rows: rows.map((row) => ({ ...row })) };
    expect(
      resolveSelectionForView(before, after, initial, false),
    ).toBeUndefined();
    expect(
      resolveSelectionForView(
        { ...before, rowKey: undefined },
        { ...after, rowKey: undefined },
        initial,
        false,
      ),
    ).toBeUndefined();
    const unkeyed = { ...before, rowKey: undefined };
    expect(
      resolveSelectionForView(
        unkeyed,
        { ...unkeyed, criteria: { filter: 1 } },
        initial,
        false,
      ),
    ).toBe(EMPTY_SELECTION);
  });

  it('переносит рамку и активную ячейку по ключам соседних колонок', () => {
    const moved = project({ columns: [c, a, b] });
    expect(moved?.current).toEqual({
      cell: [2, 1],
      range: { x: 1, y: 1, width: 2, height: 2 },
      rangeStack: [],
    });
    expect(project({ columns: [a, b] })).toBeUndefined();
    expect(project({ columns: [b, a, c] })?.current?.cell).toEqual([0, 1]);
    expect(project({ columns: [c, a, b], rows: [...rows].reverse() })).toBe(
      EMPTY_SELECTION,
    );
  });

  it('сбрасывает диапазон при разрыве или скрытии выбранной колонки', () => {
    for (const next of [
      [a, c, b],
      [a, c],
    ]) {
      expect(project({ columns: next })).toBe(EMPTY_SELECTION);
    }
  });

  it('при смене критерия полностью снимает диапазон 3×3 без поиска записи', () => {
    const rowKey = vi.fn(view.rowKey);
    const range = { x: 0, y: 0, width: 3, height: 3 };
    const selection = { ...initial, current: { ...initial.current!, range } };
    const next = {
      ...view,
      criteria: { sort: 'desc' },
      rows: [...rows].reverse(),
      rowKey,
    };
    expect(resolveSelectionForView(view, next, selection, false)).toBe(
      EMPTY_SELECTION,
    );
    expect(rowKey).not.toHaveBeenCalled();
  });

  it('сохраняет диапазон при равнозначной замене условий', () => {
    const criteria = () => ({
      sort: [],
      filters: [{ key: 'name', value: 'А' }],
    });
    expect(
      resolveSelectionForView(
        { ...view, criteria: criteria() },
        { ...view, criteria: criteria() },
        initial,
        false,
      ),
    ).toBeUndefined();
  });

  it('сохраняет колонку данных при дозагрузке и появлении колонки нумерации', () => {
    const full = {
      ...initial,
      current: {
        cell: [0, 0] as const,
        range: { x: 0, y: 0, width: 1, height: view.rows.length },
        rangeStack: [],
      },
    };
    const appended = {
      ...view,
      rows: [...view.rows, { id: 50, value: 'новая строка' }],
      columns: [{ id: 'marker', isServiceColumn: true }, ...view.columns],
    };
    expect(
      resolveSelectionForView(view, appended, full, false, [], true)?.current,
    ).toEqual({
      cell: [1, 0],
      range: { x: 1, y: 0, width: 1, height: appended.rows.length },
      rangeStack: [],
    });
  });

  it('при отключённом сбросе сохраняет выделение при перестановке записей и колонок', () => {
    const rowKey = vi.fn(view.rowKey);
    const selected: GridSelection = {
      ...initial,
      current: { ...initial.current!, rangeStack: [singleCell(2, 0)] },
    };
    const before = { ...view, rowKey };
    const next = {
      ...before,
      rows: [...rows].reverse(),
      columns: [c, a, b],
      resetOnViewChange: false,
    };
    expect(
      resolveSelectionForView(before, next, selected, false),
    ).toBeUndefined();
    expect(rowKey).not.toHaveBeenCalled();
  });

  it.each([true, false])(
    'сдвигает Ctrl-колонки между разными наборами служебных столбцов, resetOnViewChange=%s',
    (resetOnViewChange) => {
      const marker = { id: 'marker', isServiceColumn: true };
      const errors = { id: 'errors', isServiceColumn: true };
      const before = {
        ...view,
        resetOnViewChange,
        columns: [marker, ...columns],
      };
      const after = { ...before, columns: [marker, errors, ...columns] };
      expect(
        resolveSelectionForView(
          before,
          after,
          EMPTY_SELECTION,
          true,
          [],
          false,
          [1, 2],
        )?.columns.toArray(),
      ).toEqual([2, 3]);
      expect(
        resolveSelectionForView(
          after,
          before,
          EMPTY_SELECTION,
          true,
          [],
          false,
          [2, 3],
        )?.columns.toArray(),
      ).toEqual([1, 2]);
    },
  );

  it('при отключённом сбросе сохраняет выбор осей при подходящих координатах', () => {
    const next = {
      ...view,
      rows: [...rows].reverse(),
      columns: [c, a, b],
      resetOnViewChange: false,
      page: 2,
    };
    expect(
      resolveSelectionForView(view, next, EMPTY_SELECTION, true, [1, 3]),
    ).toBeUndefined();
  });

  it('без сброса оставляет Ctrl-строку даже при потере якоря и очищает пустой набор', () => {
    const next = { ...view, resetOnViewChange: false, rows: rows.slice(0, 1) };
    const clipped = resolveSelectionForView(view, next, initial, true, [0, 1]);
    expect(clipped?.current).toBeUndefined();
    expect(clipped?.rows.toArray()).toEqual([0]);
    expect(resolveSelectionForView(view, next, initial, true, [1, 2])).toBe(
      EMPTY_SELECTION,
    );
    expect(
      resolveSelectionForView(
        view,
        { ...next, columns: [a] },
        EMPTY_SELECTION,
        true,
        [],
        false,
        [1, 2],
      ),
    ).toBe(EMPTY_SELECTION);
  });

  it('при отключённом сбросе расширяет выбранную колонку и проверяет её границы', () => {
    const rowKey = vi.fn(view.rowKey);
    const before = { ...view, rowKey };
    const current = {
      cell: [1, 0] as const,
      range: { x: 1, y: 0, width: 1, height: rows.length },
      rangeStack: [],
    };
    const selected = { ...initial, current };
    const next = {
      ...before,
      resetOnViewChange: false,
      page: 2,
      placeholderCount: 2,
    };
    expect(
      resolveSelectionForView(before, next, selected, false, [], true)?.current,
    ).toEqual({
      ...current,
      range: { ...current.range, height: rows.length + 2 },
    });
    expect(
      resolveSelectionForView(
        before,
        { ...next, columns: [a] },
        selected,
        false,
        [],
        true,
      ),
    ).toBe(EMPTY_SELECTION);
    expect(rowKey).not.toHaveBeenCalled();
  });

  it('без сброса сохраняет основные ячейки, если дополнительный диапазон исчез', () => {
    const selected: GridSelection = {
      ...initial,
      current: { ...initial.current!, rangeStack: [singleCell(2, 0)] },
    };
    expect(
      resolveSelectionForView(
        view,
        { ...view, resetOnViewChange: false, columns: [a, b] },
        selected,
        false,
      ),
    ).toEqual(initial);
  });

  it('без сброса обрезает каждый диапазон, пока активная ячейка видна', () => {
    const selected: GridSelection = {
      ...initial,
      current: {
        ...initial.current!,
        rangeStack: [{ x: 1, y: 0, width: 2, height: 3 }],
      },
    };
    const next = {
      ...view,
      resetOnViewChange: false,
      columns: [a, b],
      rows: rows.slice(0, 2),
    };
    expect(
      resolveSelectionForView(view, next, selected, false)?.current,
    ).toEqual({
      cell: [1, 1],
      range: { x: 0, y: 1, width: 2, height: 1 },
      rangeStack: [{ x: 1, y: 0, width: 1, height: 2 }],
    });
    expect(
      resolveSelectionForView(
        view,
        { ...next, rows: rows.slice(0, 1) },
        selected,
        false,
      ),
    ).toBe(EMPTY_SELECTION);
  });

  it('выделение всей колонки включает итоговые строки после обновления записей', () => {
    const before = { ...view, summaryCount: 1 };
    const full = {
      ...initial,
      current: {
        cell: [1, 0] as const,
        range: { x: 1, y: 0, width: 1, height: rows.length + 1 },
        rangeStack: [],
      },
    };
    const updated = rows.map((row) => ({ ...row }));
    expect(
      resolveSelectionForView(
        before,
        { ...before, rows: updated },
        full,
        false,
      ),
    ).toBeUndefined();
    expect(
      resolveSelectionForView(
        before,
        { ...before, summaryCount: 0 },
        full,
        false,
      ),
    ).toBe(EMPTY_SELECTION);
  });

  it('сохраняет Ctrl-выбор при дозагрузке и обнаруживает замену выбранной записи', () => {
    const before = { ...view, revision: undefined };
    const appended = [
      ...rows.map((row) => ({ ...row })),
      { id: 99, value: '' },
    ];
    for (const selectedRows of [[], [1, 3]]) {
      expect(
        resolveSelectionForView(
          before,
          { ...before, rows: appended },
          EMPTY_SELECTION,
          true,
          selectedRows,
        ),
      ).toBeUndefined();
    }
    appended[1] = { id: 123, value: '' };
    expect(
      resolveSelectionForView(
        before,
        { ...before, rows: appended },
        EMPTY_SELECTION,
        true,
        [1, 3],
      ),
    ).toBe(EMPTY_SELECTION);
  });

  it('при стабильной версии проверяет только выбранные позиции из 100 000 строк', () => {
    const many = Array.from({ length: 100000 }, (_, id) => ({ id, value: '' }));
    const rowKey = vi.fn(view.rowKey);
    const before = { ...view, rows: many, rowKey };
    const selected = {
      ...initial,
      current: {
        cell: [1, 50] as const,
        range: { x: 1, y: 50, width: 1, height: 2 },
        rangeStack: [singleCell(1, 90000)],
      },
    };
    expect(
      resolveSelectionForView(
        before,
        { ...before, rows: many.map((row) => ({ ...row })) },
        selected,
        false,
      ),
    ).toBeUndefined();
    expect(new Set(rowKey.mock.calls.map(([row]) => row.id))).toEqual(
      new Set([50, 51, 90000]),
    );
  });

  it.each([2, 3])(
    'при прежней версии замечает замену в выделенной строке %s',
    (index) => {
      const selected: GridSelection = {
        ...initial,
        current: { ...initial.current!, rangeStack: [singleCell(1, 3)] },
      };
      expect(
        project(
          {
            rows: rows.map((row, i) =>
              i === index ? { ...row, id: 100 } : row,
            ),
          },
          selected,
        ),
      ).toBe(EMPTY_SELECTION);
    },
  );

  it('при обновлении черновиков без ключей сохраняет их позиции в выделении', () => {
    const drafts = rows.map((row) => ({ ...row, key: undefined }));
    const before = {
      ...view,
      rows: drafts,
      rowKey: (row: (typeof drafts)[number]) => row.key,
    };
    expect(
      resolveSelectionForView(
        before,
        {
          ...before,
          rows: drafts.map((draft) => ({ ...draft, value: 'изменён' })),
        },
        initial,
        false,
      ),
    ).toBeUndefined();
  });

  it.each([
    { target: 'заглушка', targetRow: rows.length, accepted: false },
    {
      target: 'итог после заглушек',
      targetRow: rows.length + 2,
      accepted: true,
    },
  ])(
    'после загрузки проверяет дополнительный диапазон: $target',
    ({ targetRow, accepted }) => {
      const apply = vi.fn();
      const external: GridSelection = {
        ...initial,
        current: {
          ...initial.current!,
          rangeStack: [singleCell(0, targetRow)],
        },
      };
      const { result, rerender } = renderHook(
        (v: SelectionView<(typeof rows)[number]>) =>
          useSelectionOnViewChange({
            view: v,
            columns,
            selection: external,
            controlled: external,
            hasAxes: false,
            getBlock: singleCell,
            apply,
          }),
        {
          initialProps: { ...view, rows: [], loading: true } as SelectionView<
            (typeof rows)[number]
          >,
        },
      );
      rerender({ ...view, placeholderCount: 2, summaryCount: 1 });
      expect(result.current).toBe(accepted ? external : EMPTY_SELECTION);
      expect(apply).toHaveBeenCalledTimes(accepted ? 0 : 1);
    },
  );

  it('сдвигает координаты перед нормализацией в режим одной ячейки', () => {
    const apply = vi.fn();
    const getBlock = vi.fn(singleCell);
    const { result, rerender } = renderHook(
      (props: { mode: CellsSelectionMode; columns: typeof columns }) =>
        useSelectionOnViewChange({
          view,
          columns: props.columns,
          selection: initial,
          hasAxes: false,
          getBlock,
          mode: props.mode,
          apply,
        }),
      { initialProps: { mode: 'range-cell', columns } },
    );
    rerender({
      mode: 'cell',
      columns: [{ ...col('service'), isServiceColumn: true }, ...columns],
    });
    expect(result.current?.current).toEqual({
      cell: [2, 1],
      range: singleCell(2, 1),
      rangeStack: [],
    });
    expect(getBlock).toHaveBeenCalledWith(2, 1);
    expect(apply).toHaveBeenCalledOnce();
  });

  it('снимает все диапазоны при скрытии колонки', () => {
    const primary = singleCell(1, 1);
    const keep = singleCell(0, 2);
    const multi: GridSelection = {
      ...initial,
      current: {
        cell: [1, 1],
        range: primary,
        rangeStack: [keep, singleCell(2, 0)],
      },
    };
    expect(project({ columns: [a, b] }, multi)).toBe(EMPTY_SELECTION);
  });

  it('сбрасывает строку, выбранную по номеру, при перестановке колонок данных', () => {
    const marker = { id: 'row-markers', isServiceColumn: true };
    const selection: GridSelection = {
      ...EMPTY_SELECTION,
      current: {
        cell: [0, 1],
        range: { x: 1, y: 1, width: 2, height: 1 },
        rangeStack: [],
      },
    };
    const moved = resolveSelectionForView(
      { ...view, columns: [marker, a, b] },
      { ...view, columns: [marker, b, a] },
      selection,
      false,
    );
    expect(moved).toBe(EMPTY_SELECTION);
  });

  it('выбор всей колонки сохраняется и растёт при дозагрузке со скелетонами', () => {
    const before = { ...view, placeholderCount: 5 };
    const selection: GridSelection = {
      ...EMPTY_SELECTION,
      current: {
        cell: [0, 0],
        range: { x: 0, y: 0, width: 1, height: rows.length + 5 },
        rangeStack: [],
      },
    };
    const refreshed = rows.map((row) => ({ ...row }));
    expect(
      resolveSelectionForView(
        before,
        { ...before, rows: refreshed },
        selection,
        false,
        [],
        true,
      ),
    ).toBeUndefined();
    const appended = {
      ...before,
      rows: [...refreshed, { id: 100, value: 'новая' }],
    };
    expect(
      resolveSelectionForView(before, appended, selection, false, [], true)
        ?.current?.range.height,
    ).toBe(rows.length + 6);
    expect(
      resolveSelectionForView(
        before,
        { ...appended, placeholderCount: 0 },
        selection,
        false,
        [],
        true,
      )?.current?.range.height,
    ).toBe(rows.length + 1);
  });

  it.each([
    [1, 1],
    [0, 3],
  ])(
    'сбрасывает выбор колонок x=%i шириной %i после сортировки и фильтра',
    (x, width) => {
      const full: GridSelection = {
        ...initial,
        current: {
          cell: [x, 0],
          range: { x, y: 0, width, height: rows.length },
          rangeStack: [],
        },
      };
      const sorted = {
        ...view,
        criteria: { sort: 'desc' },
        rows: [...rows].reverse(),
      };
      expect(resolveSelectionForView(view, sorted, full, false, [], true)).toBe(
        EMPTY_SELECTION,
      );
      expect(resolveSelectionForView(view, sorted, EMPTY_SELECTION, true)).toBe(
        EMPTY_SELECTION,
      );
    },
  );

  it('сохраняет выбор по шапке только при сортировке тех же записей', () => {
    const full = {
      ...initial,
      current: {
        ...initial.current!,
        range: { x: 0, y: 0, width: 3, height: rows.length },
      },
    };
    const before = { ...view, page: undefined, perPage: undefined };
    const sorted = {
      ...before,
      sortColumns: ['name'],
      rows: [...rows].reverse(),
    };
    const column = (next: typeof sorted) =>
      resolveSelectionForView(before, next, full, false, [], true);
    expect(column(sorted)).toBeUndefined();
    expect(
      resolveSelectionForView(
        before,
        sorted,
        EMPTY_SELECTION,
        true,
        [],
        false,
        [0, 2],
      ),
    ).toBeUndefined();
    expect(resolveSelectionForView(before, sorted, initial, false)).toBe(
      EMPTY_SELECTION,
    );
    expect(column({ ...sorted, criteria: { filter: true } })).toBe(
      EMPTY_SELECTION,
    );
    expect(column({ ...sorted, rows: rows.slice(1) })).toBe(EMPTY_SELECTION);
    expect(
      column({ ...sorted, rows: rows.map((r) => ({ ...r, id: r.id + 1 })) }),
    ).toBe(EMPTY_SELECTION);
    expect(
      resolveSelectionForView(
        view,
        { ...view, sortColumns: ['name'] },
        full,
        false,
        [],
        true,
      ),
    ).toBe(EMPTY_SELECTION);
  });

  it('проверяет состав выбранной колонки после ответа на сортировку', () => {
    const apply = vi.fn();
    const selection: GridSelection = {
      ...initial,
      current: {
        cell: [0, 0],
        range: { x: 0, y: 0, width: 1, height: rows.length },
        rangeStack: [],
      },
    };
    const { rerender } = renderHook(
      (data: SelectionView<(typeof rows)[number]>) =>
        useSelectionOnViewChange({
          view: data,
          columns,
          selection,
          columnsSelected: true,
          hasAxes: false,
          getBlock: singleCell,
          apply,
        }),
      { initialProps: { ...view, page: undefined, perPage: undefined } },
    );
    const sorted = {
      ...view,
      page: undefined,
      perPage: undefined,
      sortColumns: ['name'],
    };
    rerender({ ...sorted, loading: true, rows: [] });
    expect(apply).not.toHaveBeenCalled();
    rerender({ ...sorted, rows: rows.slice(1) });
    expect(apply).toHaveBeenCalledWith(EMPTY_SELECTION, false);
  });

  it('переносит ячейку итогов при дозагрузке с исчезновением заглушек', () => {
    const before = { ...view, summaryCount: 2, placeholderCount: 1 };
    const selected: GridSelection = {
      ...initial,
      current: { cell: [1, 6], range: singleCell(1, 6), rangeStack: [] },
    };
    const next = { ...before, rows: [...rows, ...rows], placeholderCount: 0 };
    expect(
      resolveSelectionForView(before, next, selected, false)?.current,
    ).toEqual({
      cell: [1, 9],
      range: singleCell(1, 9),
      rangeStack: [],
    });
  });

  it('снимает выбор итоговой строки при фильтрации и исчезновении итога', () => {
    const v = { ...view, summaryCount: 2, placeholderCount: 1 };
    const y = rows.length + 2;
    const selected: GridSelection = {
      ...initial,
      current: { cell: [1, y], range: singleCell(1, y), rangeStack: [] },
    };
    for (const records of [rows.slice(1), [...rows, ...rows]]) {
      const changed = {
        ...v,
        rows: records,
        placeholderCount: 0,
        criteria: { filter: true },
      };
      expect(resolveSelectionForView(v, changed, selected, false)).toBe(
        EMPTY_SELECTION,
      );
    }
    expect(
      resolveSelectionForView(v, { ...v, summaryCount: 1 }, selected, false),
    ).toBe(EMPTY_SELECTION);
  });

  it('при новом режиме сохраняет только допустимое выделение', () => {
    const multi = {
      ...initial,
      current: { ...initial.current!, rangeStack: [singleCell(0, 0)] },
    };
    const { result, rerender } = renderHook(
      ({ mode }: { mode: CellsSelectionMode }) => {
        const [selection, setSelection] = useState<GridSelection>(multi);
        useSelectionOnViewChange({
          view,
          columns,
          selection,
          hasAxes: false,
          getBlock: singleCell,
          mode,
          apply: (value) => setSelection(value),
        });
        return selection;
      },
      { initialProps: { mode: 'multi-range-cell' as CellsSelectionMode } },
    );
    rerender({ mode: 'range-cell' });
    expect(result.current.current?.rangeStack).toEqual([]);
    expect(result.current.current?.range.width).toBe(2);
    rerender({ mode: 'cell' });
    expect(result.current.current?.range).toEqual(singleCell(1, 1));
    rerender({ mode: 'disabled' });
    expect(result.current).toBe(EMPTY_SELECTION);
  });

  it('сохраняет выбор нескольких строк при переходе в режим одного диапазона', () => {
    const apply = vi.fn();
    const { rerender } = renderHook(
      (mode: CellsSelectionMode) =>
        useSelectionOnViewChange({
          view,
          columns,
          selection: EMPTY_SELECTION,
          selectedRows: [1, 3],
          hasAxes: true,
          getBlock: singleCell,
          apply,
          mode,
        }),
      { initialProps: 'multi-range-cell' as CellsSelectionMode },
    );
    rerender('range-cell');
    expect(apply).not.toHaveBeenCalled();
  });

  it('подсветка следует за ключом и снимается при исчезновении записи', () => {
    const commit = vi.fn();
    const { rerender } = renderHook(
      ({ records, activeRow }) => {
        useSelectionOnViewChange({
          view: { ...view, rows: records },
          columns,
          selection: EMPTY_SELECTION,
          activeRow,
          commitActiveRow: commit,
          hasAxes: false,
          getBlock: singleCell,
          apply: vi.fn(),
        });
      },
      { initialProps: { records: rows, activeRow: 0 } },
    );
    const reversed = [...rows].reverse();
    rerender({ records: reversed, activeRow: 0 });
    expect(commit).toHaveBeenLastCalledWith(3);
    rerender({ records: reversed, activeRow: 3 });
    rerender({ records: reversed.slice(0, 3), activeRow: 3 });
    expect(commit).toHaveBeenLastCalledWith(undefined);
  });

  it('ждёт серверный ответ и не подменяет новый выбор приложения прежней подсветкой', () => {
    const commit = vi.fn();
    const { rerender } = renderHook(
      ({ loading, activeRow, page, records }) =>
        useSelectionOnViewChange({
          view: { ...view, page, loading, rows: records },
          columns,
          selection: EMPTY_SELECTION,
          activeRow,
          activeRowControlled: true,
          commitActiveRow: commit,
          hasAxes: false,
          getBlock: singleCell,
          apply: vi.fn(),
        }),
      {
        initialProps: { loading: false, activeRow: 0, page: 1, records: rows },
      },
    );
    rerender({ loading: true, activeRow: 0, page: 2, records: [] });
    expect(commit).not.toHaveBeenCalled();
    rerender({
      loading: false,
      activeRow: 0,
      page: 2,
      records: [...rows].reverse(),
    });
    expect(commit.mock.calls).toEqual([[3]]);
    rerender({ loading: true, activeRow: 1, page: 3, records: [] });
    rerender({ loading: false, activeRow: 1, page: 3, records: rows });
    expect(commit.mock.calls).toEqual([[3]]);
  });

  it('при отключённом сбросе не очищает подсветку на другой странице', () => {
    const commit = vi.fn();
    const { rerender } = renderHook(
      (page: number) =>
        useSelectionOnViewChange({
          view: { ...view, page, resetOnViewChange: false },
          columns,
          selection: EMPTY_SELECTION,
          activeRow: 0,
          commitActiveRow: commit,
          hasAxes: false,
          getBlock: singleCell,
          apply: vi.fn(),
        }),
      { initialProps: 1 },
    );
    rerender(2);
    expect(commit).not.toHaveBeenCalled();
  });

  it('при ресайзе и пустом выделении обход строк не нужен', () => {
    const rowKey = vi.fn(view.rowKey);
    resolveSelectionForView(
      view,
      { ...view, columns: columns.map((col) => ({ ...col })), rowKey },
      initial,
      false,
    );
    resolveSelectionForView(
      view,
      { ...view, rows: [...rows].reverse(), rowKey },
      EMPTY_SELECTION,
      false,
    );
    expect(rowKey).not.toHaveBeenCalled();
  });
});
