import { act, renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import type { KeyText } from '../feature-key-text/types';
import { useColsWithKeyTextMap } from '../feature-key-text/useColsWithKeyTextMap';
import { useTablePopoverState } from '../feature-overlays/hooks/useTablePopoverState';
import type { ColumnConfig } from '../types';
import { useColumns } from './useColumns';

type Row = { a: string; b: string; c: string; code: string };
const columns: ColumnConfig<Row>[] = [
  { key: 'a', name: 'А' },
  { key: 'b', name: 'Б', keyText: { key: 'code', name: 'Код' } },
  { key: 'c', name: 'В' },
];
const point = (key: string, xRatio = 0.1) => ({
  key,
  leafKey: key,
  row: -1,
  x: 0,
  y: 0,
  width: 150,
  height: 33,
  xRatio,
  yRatio: 0.5,
});

type Options = {
  view?: 'tree' | 'merged';
  grouped?: string[];
  keyText: KeyText;
};
function setup(initial: Options) {
  const onMove = vi.fn();
  const props = {
    columnConfig: columns,
    selectingRowsIsActive: false,
    isLoadingTable: false,
    pinnedCols: [],
    hiddenCols: [],
    reorderIsActive: true,
    reorderInHeaderIsActive: false,
    showRowInstruments: false,
    tableConfigKeyTextBoolean: true,
    editModeEnabled: false,
    onUnpinColumn: vi.fn(),
    getColumnPinningDisabled: () => false,
    rowsRef: { current: [] },
    allRowsMapRef: { current: null },
    rowSize: 'small' as const,
  };
  return renderHook(
    ({ view, grouped = [], keyText }: Options) =>
      useColumns({
        ...props,
        keyText,
        colsWithKeyTextMap: useColsWithKeyTextMap({
          tableConfigKeyTextBoolean: true,
          columnConfig: columns,
          keyText,
        }),
        tablePopoverValue: useTablePopoverState(),
        tableConfig: {
          headerDrag: { onMove },
          rowsGrouping: view
            ? {
                view,
                groupByState: [grouped, vi.fn()],
                rowKeyGetter: (row) => row.a,
              }
            : undefined,
        },
      }),
    { initialProps: initial },
  );
}

it('сверяет перенос с колонками, которые остались после группировки строк', () => {
  const { result, rerender } = setup({ view: 'tree', keyText: 'keyText' });
  const drag = () => result.current.headerDrag.experimental?.headerDrag;
  const start = () => drag()?.resolveDrag?.(point('a'));
  const prev = start();
  rerender({ view: 'tree', keyText: 'keyText', grouped: ['b'] });
  expect(result.current.renderColKeys.slice(-2)).toEqual(['a', 'c']);
  expect(start()?.resolve(point('c'), point('c'))).toBeNull();
  expect(drag()?.canDrag('code')).toBe(false);
  expect(prev?.resolve(point('c'), point('c'))).toBeNull();
  rerender({ view: 'merged', keyText: 'keyText', grouped: ['b'] });
  expect(drag()?.canDrag('code')).toBe(true);
  expect(start()?.resolve(point('c'), point('c'))?.side).toBe('before');
});

it.each(['key', 'keyText', 'textKey'] as const)(
  'при переходе text → %s пара сохраняет новое место',
  (keyText) => {
    const { result, rerender } = setup({ keyText: 'text' });
    const plan =
      result.current.headerDrag.experimental?.headerDrag?.resolveDrag?.(
        point('b'),
      );
    act(() => {
      plan?.resolve(point('c', 0.9), point('c', 0.9))?.drop();
    });
    expect(result.current.renderColKeys).toEqual(['a', 'c', 'b']);
    rerender({ keyText });
    const pair = {
      key: ['code'],
      keyText: ['code', 'b'],
      textKey: ['b', 'code'],
    };
    expect(result.current.renderColKeys).toEqual(['a', 'c', ...pair[keyText]]);
    rerender({ keyText: 'text' });
    expect(result.current.renderColKeys).toEqual(['a', 'c', 'b']);
  },
);

it('группировка по дополнительному ключу не исключает видимую часть пары', () => {
  const { result } = setup({ view: 'tree', keyText: 'key', grouped: ['code'] });
  const drag = result.current.headerDrag.experimental?.headerDrag;
  expect(result.current.renderColKeys.slice(-3)).toEqual(['a', 'code', 'c']);
  expect(drag?.canDrag('code')).toBe(true);
  expect(
    drag?.resolveDrag?.(point('a'))?.resolve(point('c'), point('c'))?.side,
  ).toBe('before');
});
