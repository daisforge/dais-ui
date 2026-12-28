import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CHECKBOX_COLUMN_KEY } from '../../feature-select-row';
import { ColumnConfigInternal } from '../../types/column-config-internal.type';
import { sameOrder } from '../handlers';
import { useColumnOrder, useOrderedColumns } from '../useReorderDragable';

type Col = ColumnConfigInternal<{ id: number }, unknown>;

const col = (key: string) => ({ key, name: key }) as unknown as Col;

const a = col('a');
const b = col('b');
const c = col('c');
const d = col('d');

const baseProps = {
  reorderIsActive: true,
  tableConfigColumnsControl: { enable: true },
  rowMarkersIsActive: false,
  selectingRowsIsActive: false,
  rowErrorsIsActive: false,
  rowsGroupingIsActive: false,
  showRowInstruments: false,
  tableConfigKeyTextBoolean: false,
  keyText: 'text' as const,
  colsWithKeyTextMap: new Map(),
  pinnedCols: [],
};

type Props = {
  allColumns: readonly Col[];
  columns: readonly Col[];
  reorderIsActive?: boolean;
};

const renderReorder = (initial: Props) =>
  renderHook(
    ({ allColumns, columns, reorderIsActive = true }: Props) => {
      const state = useColumnOrder({
        ...baseProps,
        reorderIsActive,
        columnConfig: allColumns,
      });
      const reorderedColumns = useOrderedColumns(
        columns,
        state.columnsOrder,
        reorderIsActive,
      );
      return { ...state, reorderedColumns };
    },
    { initialProps: initial },
  );

describe('sameOrder', () => {
  it('одинаковые списки ключей', () => {
    expect(sameOrder(['a', 'b'], ['a', 'b'])).toBe(true);
  });

  it('другой порядок или длина', () => {
    expect(sameOrder(['a', 'b'], ['b', 'a'])).toBe(false);
    expect(sameOrder(['a'], ['a', 'b'])).toBe(false);
  });
});

describe('useColumnOrder: скрытие столбцов', () => {
  it('скрытие сразу убирает столбец из reorderedColumns и не трогает порядок', () => {
    const allColumns = [a, b, c];
    const { result, rerender } = renderReorder({
      allColumns,
      columns: allColumns,
    });
    const orderBefore = result.current.columnsOrder;

    rerender({ allColumns, columns: [a, c] });

    expect(result.current.reorderedColumns).toEqual([a, c]);
    expect(result.current.reorderedColumns[0]).toBe(a);
    expect(result.current.columnsOrder).toBe(orderBefore);
  });

  it('новые объекты столбцов с теми же ключами не меняют порядок', () => {
    const { result, rerender } = renderReorder({
      allColumns: [a, b, c],
      columns: [a, b, c],
    });
    const orderBefore = result.current.columnsOrder;

    const rebuilt = [col('a'), col('b'), col('c')];
    rerender({ allColumns: rebuilt, columns: rebuilt });

    expect(result.current.columnsOrder).toBe(orderBefore);
    expect(result.current.reorderedColumns).toEqual(rebuilt);
  });

  it('новый столбец в конфиге встаёт на своё место в порядке', () => {
    const { result, rerender } = renderReorder({
      allColumns: [a, b, c],
      columns: [a, b, c],
    });

    const withD = [a, d, b, c];
    rerender({ allColumns: withD, columns: withD });

    expect(result.current.columnsOrder).toEqual(['a', 'd', 'b', 'c']);
    expect(result.current.reorderedColumns).toEqual(withD);
  });

  it('удалённый из конфига столбец уходит из порядка, скрытый остаётся', () => {
    const { result, rerender } = renderReorder({
      allColumns: [a, b, c],
      columns: [a, b, c],
    });

    rerender({ allColumns: [a, b, c], columns: [a, c] });
    expect(result.current.columnsOrder).toEqual(['a', 'b', 'c']);

    rerender({ allColumns: [a, c], columns: [a, c] });
    expect(result.current.columnsOrder).toEqual(['a', 'c']);
    expect(result.current.reorderedColumns).toEqual([a, c]);
  });

  it('без перестановки reorderedColumns совпадает с видимыми столбцами', () => {
    const { result, rerender } = renderReorder({
      allColumns: [a, b, c],
      columns: [a, b, c],
      reorderIsActive: false,
    });
    const visible = [a, c];

    rerender({
      allColumns: [a, b, c],
      columns: visible,
      reorderIsActive: false,
    });

    expect(result.current.reorderedColumns).toBe(visible);
  });
});

describe('useColumnOrder: orderForReset', () => {
  const columns = [a, b, c];
  const props = {
    ...baseProps,
    columnConfig: columns,
  };

  it('обновляет цель сброса без перестановки колонок', () => {
    const { result, rerender } = renderHook(
      (orderForReset: string[]) =>
        useColumnOrder({
          ...props,
          tableConfigColumnsControl: {
            enable: true,
            orderDefault: ['c', 'b', 'a'],
            orderForReset,
          },
        }),
      { initialProps: ['b', 'a', 'c'] },
    );
    expect(result.current.columnsOrder).toEqual(['c', 'b', 'a']);
    expect(result.current.getResetColumnsOrder()).toEqual(['b', 'a', 'c']);
    rerender(['a', 'b', 'c']);
    expect(result.current.columnsOrder).toEqual(['c', 'b', 'a']);
    expect(result.current.getResetColumnsOrder()).toEqual(['a', 'b', 'c']);
  });

  it('без orderForReset начинает и сбрасывает к orderDefault', () => {
    const { result } = renderHook(() =>
      useColumnOrder({
        ...props,
        tableConfigColumnsControl: {
          enable: true,
          orderDefault: ['c', 'a', 'b'],
        },
      }),
    );
    expect(result.current.columnsOrder).toEqual(['c', 'a', 'b']);
    expect(result.current.getResetColumnsOrder()).toEqual(['c', 'a', 'b']);
  });

  it('без orderDefault начинает с порядка сброса, даже если columnConfig задан в другом порядке', () => {
    const { result } = renderHook(() =>
      useColumnOrder({
        ...props,
        tableConfigColumnsControl: {
          enable: true,
          orderForReset: ['c', 'a', 'b'],
        },
      }),
    );
    expect(result.current.columnsOrder).toEqual(['c', 'a', 'b']);
    expect(result.current.getResetColumnsOrder()).toEqual(['c', 'a', 'b']);
  });

  it('восстанавливает скрытые, новые и служебные колонки при устаревших сохранённых ключах', () => {
    const { result } = renderHook(() =>
      useColumnOrder({
        ...props,
        selectingRowsIsActive: true,
        tableConfigColumnsControl: {
          enable: true,
          orderDefault: ['c', 'old', 'a', 'c'],
          orderForReset: ['b', 'removed', 'a', 'b'],
        },
      }),
    );
    expect(result.current.columnsOrder).toEqual([
      CHECKBOX_COLUMN_KEY,
      'c',
      'a',
      'b',
    ]);
    expect(
      result.current.columnsOrder.filter((key) => key === 'c' || key === 'a'),
    ).toEqual(['c', 'a']);
    expect(result.current.getResetColumnsOrder()).toEqual([
      CHECKBOX_COLUMN_KEY,
      'b',
      'a',
      'c',
    ]);
  });

  it('восстанавливает позицию пары key/text при показе только кода', () => {
    const pair = { keyKey: 'b_code', textKey: 'b' };
    const { result } = renderHook(() =>
      useColumnOrder({
        ...props,
        tableConfigKeyTextBoolean: true,
        keyText: 'key',
        colsWithKeyTextMap: new Map([
          [pair.keyKey, pair],
          [pair.textKey, pair],
        ]),
        tableConfigColumnsControl: {
          enable: true,
          orderDefault: ['b', 'c', 'a'],
          orderForReset: ['c', 'b_code', 'a'],
        },
      }),
    );
    expect(result.current.columnsOrder).toEqual(['b_code', 'c', 'a']);
    expect(result.current.getResetColumnsOrder()).toEqual(['c', 'b_code', 'a']);
  });
});
