import { act, renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import type { ColumnsControlConfig } from '../feature-column-control/types';
import { getHeaderDragConfig } from '../feature-header-drag/getHeaderDragConfig';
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
  control?: ColumnsControlConfig;
  loadingOverlay?: { mode: 'cover' | 'replace'; active?: boolean };
  stickyColumns?: readonly string[] | ((column: ColumnConfig<Row>) => boolean);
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
    ({
      control,
      loadingOverlay,
      stickyColumns,
      view,
      grouped = [],
      keyText,
    }: Options) =>
      useColumns({
        ...props,
        dragConfig: getHeaderDragConfig(
          control ?? { enable: true, reorderingHeader: { onMove } },
        ),
        keyText,
        colsWithKeyTextMap: useColsWithKeyTextMap({
          tableConfigKeyTextBoolean: true,
          columnConfig: columns,
          keyText,
        }),
        tablePopoverValue: useTablePopoverState(),
        tableConfig: {
          loadingOverlay,
          stickyColumns,
          columnsControl: control ?? {
            enable: true,
            reorderingHeader: { onMove },
          },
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

it.each([{ mode: 'cover' }, { mode: 'replace', active: true }] as const)(
  'отменяет перенос и закрывает окно при загрузке $mode',
  (loadingOverlay) => {
    const { result, rerender } = setup({ keyText: 'text' });
    const drag = result.current.headerDrag.experimental?.headerDrag;
    const plan = drag?.resolveDrag?.(point('a'));
    act(() => drag?.onKeyboardMove?.({ columns: [], bounds: () => undefined }));
    expect(result.current.headerDrag.keyboard).toBeDefined();
    rerender({ keyText: 'text', loadingOverlay });
    expect(result.current.headerDrag.keyboard).toBeUndefined();
    expect(result.current.headerDrag.experimental).toBeUndefined();
    expect(plan?.resolve(point('c'), point('c'))).toBeNull();
    rerender({
      keyText: 'text',
      loadingOverlay: { ...loadingOverlay, active: false },
    });
    expect(result.current.headerDrag.keyboard).toBeUndefined();
    expect(result.current.headerDrag.experimental?.headerDrag).toBeDefined();
  },
);

it('передаёт в Glide то же решение о sticky, по которому доступны ручки', () => {
  const stickyColumns = vi.fn(
    (c: ColumnConfig<Row>) =>
      c.key === 'b' || (c.key === 'a' && c.minWidth !== undefined),
  );
  const { result } = setup({ keyText: 'text', stickyColumns });
  const drag = result.current.headerDrag.experimental?.headerDrag;
  expect(result.current.stickyColumnsConfig).toEqual(['b']);
  expect(drag?.canDrag('a')).toBe(true);
  expect(drag?.canDrag('b')).toBe(false);
  expect(stickyColumns.mock.calls.filter(([c]) => c.key === 'a')).toHaveLength(
    1,
  );
});

it('сохраняет колонки при новом canDrag с тем же результатом и обновляет изменившиеся ручки', () => {
  const props = (blocked: string): Options => ({
    keyText: 'text',
    control: {
      enable: true,
      reorderingHeader: { canDrag: (key) => key !== blocked },
    },
  });
  const { result, rerender } = setup(props('a'));
  const before = result.current.columns;
  const drag = () => result.current.headerDrag.experimental?.headerDrag;
  expect(drag()?.canDrag('a')).toBe(false);
  rerender(props('a'));
  expect(result.current.columns).toBe(before);
  rerender(props('c'));
  expect(result.current.columns).not.toBe(before);
  expect(drag()?.canDrag('a')).toBe(true);
  expect(drag()?.canDrag('c')).toBe(false);
  expect(drag()?.resolveDrag(point('c'))).toBeNull();
});

it('сохраняет колонки при новой функции stickyColumns с тем же результатом и обновляет закрепление пары', () => {
  const props = (stickyKey: string): Options => ({
    keyText: 'keyText',
    stickyColumns: (col) => col.key === stickyKey,
  });
  const { result, rerender } = setup(props('a'));
  const before = result.current.columns;
  const sticky = result.current.stickyColumnsConfig;
  expect(sticky).toEqual(['a']);
  rerender(props('a'));
  expect(result.current.columns).toBe(before);
  expect(result.current.stickyColumnsConfig).toBe(sticky);
  rerender(props('code'));
  expect(result.current.columns).not.toBe(before);
  expect(result.current.stickyColumnsConfig).toEqual(['code']);
  const drag = result.current.headerDrag.experimental?.headerDrag;
  expect(drag?.canDrag('a')).toBe(true);
  expect(drag?.canDrag('code')).toBe(false);
  expect(drag?.canDrag('b')).toBe(false);
});

it('не вычисляет закрепление повторно при стабильной функции и передаёт её в Glide в прежнем режиме', () => {
  const stickyColumns = vi.fn((col: ColumnConfig<Row>) => col.key === 'a');
  const props: Options = { keyText: 'text', stickyColumns };
  const { result, rerender } = setup(props);
  expect(result.current.stickyColumnsConfig).toEqual(['a']);
  stickyColumns.mockClear();
  rerender({ ...props });
  expect(stickyColumns).not.toHaveBeenCalled();
  rerender({ ...props, control: { enable: true, reorderingHeader: true } });
  expect(result.current.stickyColumnsConfig).toBe(stickyColumns);
  expect(stickyColumns).not.toHaveBeenCalled();
});

it('сравнивает массив stickyColumns по ключам и пересчитывает ручки при их изменении', () => {
  const { result, rerender } = setup({ keyText: 'text', stickyColumns: ['a'] });
  const before = result.current.columns;
  const sticky = result.current.stickyColumnsConfig;
  rerender({ keyText: 'text', stickyColumns: ['a'] });
  expect(result.current.columns).toBe(before);
  expect(result.current.stickyColumnsConfig).toBe(sticky);
  rerender({ keyText: 'text', stickyColumns: ['c'] });
  expect(result.current.columns).not.toBe(before);
  const drag = result.current.headerDrag.experimental?.headerDrag;
  expect(drag?.canDrag('a')).toBe(true);
  expect(drag?.canDrag('c')).toBe(false);
});

it.each([
  { enable: true, reorderingHeader: true },
  { enable: true },
  { enable: true, reorderingHeader: false },
  { enable: false, reorderingHeader: true },
  { enable: false, reorderingHeader: {} },
  { enable: true, reorderingHeader: { enable: false } },
])('не подключает расширенный перенос при %j', (control) => {
  const { result } = setup({ keyText: 'text', control });
  expect(result.current.headerDrag.experimental).toBeUndefined();
});

it.each([true, false])(
  'передаёт новый порядок в onReorderingHeader при простой настройке %s',
  (simple) => {
    const onReorderingHeader = vi.fn();
    const onMove = vi.fn();
    const { result } = setup({
      keyText: 'text',
      control: {
        enable: true,
        reorderingHeader: simple ? { enable: true } : { onMove },
        onReorderingHeader,
      },
    });
    const plan =
      result.current.headerDrag.experimental?.headerDrag?.resolveDrag?.(
        point('a'),
      );
    const target = point('c', 0.9);
    act(() => plan?.resolve(target, target)?.drop());
    expect(onReorderingHeader).toHaveBeenCalledOnce();
    expect(onReorderingHeader).toHaveBeenCalledWith({
      sourceKey: 'a',
      targetKey: 'c',
      newOrder: result.current.columnsOrder,
    });
    expect(result.current.renderColKeys.slice(-3)).toEqual(['b', 'c', 'a']);
    expect(onMove).toHaveBeenCalledTimes(simple ? 0 : 1);
  },
);
