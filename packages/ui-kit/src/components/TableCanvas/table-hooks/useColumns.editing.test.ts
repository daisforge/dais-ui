import { renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { useTablePopoverState } from '../feature-overlays/hooks/useTablePopoverState';
import { useColumns } from './useColumns';

type Row = { city: string };

const row = { city: 'Москва', childRows: [], childGroups: [], groupKey: 'ru' };

it.each([
  ['без группировки', undefined, [], true],
  ['без выбранных колонок', 'tree', [], true],
  ['со слиянием', 'merged', ['country'], true],
  ['с деревом групп', 'tree', ['country'], false],
] as const)(
  'проверяет редактирование строки с полями группы %s',
  (_, view, keys, expected) => {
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
      dataEditorRef: { current: null },
    };
    const { result } = renderHook(() =>
      useColumns<Record<string, string>, string, Row>({
        ...props,
        tablePopoverValue: useTablePopoverState(),
        tableConfig: {
          rowsGrouping: view && {
            view,
            groupByState: [[...keys], vi.fn()],
            rowKeyGetter: (item) => item.city,
          },
        },
      }),
    );
    const editable = result.current.columns.find(
      (column) => column.key === 'city',
    )?.editable;
    if (typeof editable !== 'function') throw new Error('Нет функции editable');
    expect(editable({ city: 'Москва' })).toBe(true);
    expect(editable(row)).toBe(expected);
  },
);
