import { act, renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { useTablePopoverState } from '../feature-overlays/hooks/useTablePopoverState';
import type { ColumnConfig } from '../types';
import { useColumns } from './useColumns';

type Row = { city: string };
const columnConfig: ColumnConfig<Row>[] = [{ key: 'city', name: 'Город' }];

const props = {
  columnConfig,
  selectingRowsIsActive: false,
  isLoadingTable: false,
  pinnedCols: [],
  hiddenCols: [],
  reorderIsActive: false,
  reorderInHeaderIsActive: false,
  showRowInstruments: false,
  keyText: 'text' as const,
  tableConfigKeyTextBoolean: false,
  colsWithKeyTextMap: new Map(),
  editModeEnabled: false,
  dataEditorRef: { current: null },
  onUnpinColumn: vi.fn(),
  getColumnPinningDisabled: () => false,
  rowsRef: { current: [] },
  allRowsMapRef: { current: null },
  rowSize: 'small' as const,
};

it.each(['compact', 'legacy'] as const)(
  'сохраняет колонки Glide при новом литерале настроек фильтра в %s',
  (chipPresentation) => {
    const { result, rerender } = renderHook(
      ({ city }) =>
        useColumns({
          ...props,
          tablePopoverValue: useTablePopoverState(),
          tableConfig: {
            filtering: {
              state: [{ city }, vi.fn()],
              chipPresentation,
              clearedValue: { city },
              filtersInfo: { city: { label: 'Город', clearedValue: city } },
            },
          },
        }),
      { initialProps: { city: 'Москва' } },
    );
    const first = result.current.columns;
    rerender({ city: 'Казань' });
    expect(result.current.columns).toBe(first);
  },
);

it('перерисовывает заголовок при открытии и закрытии фильтра без пересборки колонок', () => {
  const updateCells = vi.fn();
  const dataEditorRef = { current: { updateCells } };
  const { result } = renderHook(() => {
    const tablePopoverValue = useTablePopoverState();
    const { columns } = useColumns({
      ...props,
      tableConfig: {},
      dataEditorRef,
      tablePopoverValue,
    });
    return { columns, tablePopoverValue };
  });
  const first = result.current.columns;

  act(() =>
    result.current.tablePopoverValue.open({
      contentType: 'filter',
      sourceKey: 'city',
    }),
  );
  expect(result.current.columns).toBe(first);
  expect(updateCells).toHaveBeenNthCalledWith(1, [{ cell: [0, -1] }]);

  act(() => result.current.tablePopoverValue.close());
  expect(result.current.columns).toBe(first);
  expect(updateCells).toHaveBeenNthCalledWith(2, [{ cell: [0, -1] }]);

  act(() =>
    result.current.tablePopoverValue.open({
      contentType: 'filter-chip',
      sourceKey: 'city',
    }),
  );
  expect(updateCells).toHaveBeenCalledTimes(2);
});
