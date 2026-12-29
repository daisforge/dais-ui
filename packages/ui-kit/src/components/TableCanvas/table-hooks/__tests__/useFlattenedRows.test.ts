import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useAutoRowHeight } from '../../../TableGlide/hooks/useAutoRowHeight';
import { getActionableRow } from '../../feature-row-instruments/rows';
import { TREE_ID_KEY, TREE_LVL_KEY } from '../../feature-tree/constants';
import { useFlattenedRows } from '../useFlattenedRows';

vi.mock('../../../TableGlide/lib/canvas/hooks/fontsLoaded', () => ({
  subscribeFontsLoaded: () => () => {},
}));

type Row = { id: number; text: string; children?: Row[] };

const CHILD: Row = { id: 10, text: 'b1' };
const ROWS: [Row, Row, Row] = [
  { id: 0, text: 'a' },
  { id: 1, text: 'b', children: [CHILD] },
  { id: 2, text: 'c' },
];
const tableConfig = {
  subRows: {
    getSubRows: (r: Row) => r.children,
    rowKeyGetter: (r: Row) => r.id,
  },
} as never;

const renderFlattened = () =>
  renderHook(() =>
    useFlattenedRows<never, number, Row>({
      rows: ROWS,
      tableConfig,
      groupedCols: undefined as never,
    }),
  );

describe('useFlattenedRows: объекты строк при раскрытии', () => {
  it('инструменты получают исходную дочернюю запись без служебных ключей даже у родителя с ключом 0', () => {
    const leaf = {
      id: 2,
      text: 'Лист',
      level: 'gold',
      parent: 'A',
      customProps: { active: true },
    };
    const child = { id: 1, text: 'Узел', children: [leaf] };
    const rows = [{ id: 0, text: 'Корень', children: [child] }];
    const { result } = renderHook(() =>
      useFlattenedRows<never, number, Row>({
        rows,
        tableConfig,
        groupedCols: undefined,
      }),
    );
    act(() => result.current.expandedRowsIdsStateAndSetter[1](new Set([0, 1])));
    const flat = result.current.flattenedRows;
    expect(getActionableRow(flat, 1)).toStrictEqual(child);
    expect(getActionableRow(flat, 2)).toStrictEqual(leaf);
    expect(flat[1]).toHaveProperty('__parentRowKey', 0);
    expect(flat[2]).toHaveProperty('__parentRowKey', 1);
  });

  it('корневые строки остаются теми же объектами, дочерняя копия одна на раскрытия', () => {
    const { result } = renderFlattened();
    expect(result.current.flattenedRows).toBe(ROWS);

    act(() => result.current.expandedRowsIdsStateAndSetter[1](new Set([1])));
    const expanded = result.current.flattenedRows;
    expect(expanded.map((r) => r.id)).toEqual([0, 1, 10, 2]);
    expect(expanded[0]).toBe(ROWS[0]);
    expect(expanded[1]).toBe(ROWS[1]);
    expect(expanded[3]).toBe(ROWS[2]);
    const child = expanded[2];
    expect(child).not.toBe(CHILD);
    expect(child).toMatchObject({
      id: 10,
      [TREE_ID_KEY]: '1.subRows.0',
      [TREE_LVL_KEY]: 1,
    });

    act(() => result.current.expandedRowsIdsStateAndSetter[1](new Set()));
    expect(result.current.flattenedRows).toBe(ROWS);

    act(() => result.current.expandedRowsIdsStateAndSetter[1](new Set([1])));
    expect(result.current.flattenedRows[2]).toBe(child);
    // Та же копия и в карте всех строк
    expect(result.current.allRowsMap?.get(10)?.row).toBe(child);
  });

  it('rowHeight auto: замеры строк переживают раскрытие', async () => {
    const flattened = renderFlattened();
    const auto = renderHook(
      ({ rows }: { rows: readonly Row[] }) =>
        useAutoRowHeight<Row>({
          enabled: true,
          rows,
          columns: [{ id: 'text', renderCell: () => 't' }] as never,
          theme: {} as never,
          baseHeight: 36,
        }),
      { initialProps: { rows: flattened.result.current.flattenedRows } },
    );
    for (let i = 0; i < 3; i += 1) auto.result.current.heightOf(i);
    await act(async () => {
      auto.result.current
        .reporterFor(ROWS[1], 1, 'text', false)
        .report(200, 90);
      auto.result.current
        .reporterFor(ROWS[2], 2, 'text', false)
        .report(200, 120);
    });
    expect(auto.result.current.heightOf(2)).toBe(120);

    act(() =>
      flattened.result.current.expandedRowsIdsStateAndSetter[1](new Set([1])),
    );
    auto.rerender({ rows: flattened.result.current.flattenedRows });
    expect(auto.result.current.heightOf(1)).toBe(90);
    expect(auto.result.current.heightOf(3)).toBe(120);
  });
});

describe('useFlattenedRows: смена поля дочерней строки на месте', () => {
  it('новый массив строк отдаёт копию с новым значением', () => {
    const child = { id: 10, text: 'b1' };
    const rows: Row[] = [{ id: 1, text: 'b', children: [child] }];
    const { result, rerender } = renderHook(
      ({ data }: { data: Row[] }) =>
        useFlattenedRows<never, number, Row>({
          rows: data,
          tableConfig,
          groupedCols: undefined as never,
        }),
      { initialProps: { data: rows } },
    );
    act(() => result.current.expandedRowsIdsStateAndSetter[1](new Set([1])));
    const before = result.current.flattenedRows[1];
    expect(before?.text).toBe('b1');

    child.text = 'b1 новое';
    rerender({ data: [...rows] });

    const after = result.current.flattenedRows[1];
    expect(after?.text).toBe('b1 новое');
    expect(after).not.toBe(before);

    // Без изменений копия та же
    rerender({ data: [...rows] });
    expect(result.current.flattenedRows[1]).toBe(after);
  });

  it('удалённое поле исходной строки пропадает и из копии', () => {
    type OptionalRow = { id: number; text?: string; children?: OptionalRow[] };
    const child: OptionalRow = { id: 10, text: 'устаревший текст' };
    const rows: OptionalRow[] = [{ id: 1, children: [child] }];
    const { result, rerender } = renderHook(
      ({ data }: { data: OptionalRow[] }) =>
        useFlattenedRows<never, number, OptionalRow>({
          rows: data,
          tableConfig,
          groupedCols: undefined as never,
        }),
      { initialProps: { data: rows } },
    );
    act(() => result.current.expandedRowsIdsStateAndSetter[1](new Set([1])));
    expect(result.current.flattenedRows[1]?.text).toBe('устаревший текст');

    delete child.text;
    rerender({ data: [...rows] });

    expect(result.current.flattenedRows[1]?.text).toBeUndefined();
    expect(result.current.flattenedRows[1]).not.toHaveProperty('text');
  });
});
