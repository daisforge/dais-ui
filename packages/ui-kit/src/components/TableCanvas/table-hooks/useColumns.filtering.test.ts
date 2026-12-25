import { renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { useTablePopoverState } from '../feature-overlays/hooks/useTablePopoverState';
import type { ColumnConfig } from '../types';
import { useColumns } from './useColumns';

type Row = { city: string };
const columnConfig: ColumnConfig<Row>[] = [{ key: 'city', name: 'Город' }];

const createProps = () => ({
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
  onUnpinColumn: vi.fn(),
  getColumnPinningDisabled: () => false,
  rowsRef: { current: [] },
  allRowsMapRef: { current: null },
  rowSize: 'small' as const,
});

it.each(['compact', 'legacy'] as const)(
  'сохраняет колонки Glide при новом литерале настроек фильтра в %s',
  (chipPresentation) => {
    const props = createProps();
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

it('разрешает редактирование обычной строки и запрещает его для строки группы', () => {
  const props = {
    ...createProps(),
    columnConfig: [
      {
        key: 'city',
        name: 'Город',
        editingCell: { component: 'inputString' as const },
      },
    ],
    editModeEnabled: true,
  };
  const { result } = renderHook(() =>
    useColumns<Record<string, string>, string, Row>({
      ...props,
      tablePopoverValue: useTablePopoverState(),
      tableConfig: {},
    }),
  );
  const editable = result.current.columns.find(
    (column) => column.key === 'city',
  )?.editable;
  if (typeof editable !== 'function') throw new Error('Нет функции editable');
  expect(editable({ city: 'Москва' })).toBe(true);
  expect(
    editable({
      city: '',
      childRows: [],
      childGroups: [],
      groupKey: 'group',
    } as Row),
  ).toBe(false);
});
