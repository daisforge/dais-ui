import { renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { useTablePopoverState } from '../feature-overlays/hooks/useTablePopoverState';
import { useColumns } from './useColumns';

type Row = { city: string };

it('разрешает редактирование обычной строки и запрещает его для строки группы', () => {
  const props = {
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
    onUnpinColumn: vi.fn(),
    getColumnPinningDisabled: () => false,
    rowsRef: { current: [] },
    allRowsMapRef: { current: null },
    rowSize: 'small' as const,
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
