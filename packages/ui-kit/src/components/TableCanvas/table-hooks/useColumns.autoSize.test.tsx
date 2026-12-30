import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { SKELETON_ROW_KEY } from '../feature-infinity-scroll';
import { useTablePopoverState } from '../feature-overlays/hooks/useTablePopoverState';
import type { ColumnConfig } from '../types';
import { useColumns } from './useColumns';

type Row = { name: string; indent: number };

const renderColumns = (columnConfig: ColumnConfig<Row>[]) =>
  renderHook(() =>
    useColumns({
      columnConfig,
      tableConfig: {},
      selectingRowsIsActive: false,
      isLoadingTable: false,
      pinnedCols: [],
      hiddenCols: [],
      reorderIsActive: false,
      reorderInHeaderIsActive: false,
      showRowInstruments: false,
      keyText: 'text',
      tableConfigKeyTextBoolean: false,
      colsWithKeyTextMap: new Map(),
      editModeEnabled: false,
      tablePopoverValue: useTablePopoverState(),
      onUnpinColumn: vi.fn(),
      getColumnPinningDisabled: () => false,
      rowsRef: { current: [] },
      allRowsMapRef: { current: null },
      rowSize: 'small',
    }),
  );

describe('useColumns — адаптация измерения служебных строк', () => {
  it.each([
    { [SKELETON_ROW_KEY]: true },
    { groupKey: 'group', childRows: [], childGroups: [] },
  ])(
    'не передаёт служебную строку в пользовательские функции: %o',
    (serviceRow) => {
      const getAutoSizeCellText = vi.fn((row: Row) => row.name.toUpperCase());
      const getAutoSizeCellExtraWidth = vi.fn((row: Row) => row.indent);
      const { result } = renderColumns([
        {
          key: 'name',
          name: 'Имя',
          getAutoSizeCellText,
          getAutoSizeCellExtraWidth,
        },
      ]);
      const column = result.current.columns[0];
      if (!column) throw new Error('Не создана колонка');
      // Внутренние строки адаптера имеют более широкий тип, чем публичные Row.
      const row = serviceRow as unknown as Row;
      expect(column.getAutoSizeCellText?.(row)).toBe('');
      expect(column.getAutoSizeCellExtraWidth?.(row)).toBe(0);
      expect(getAutoSizeCellText).not.toHaveBeenCalled();
      expect(getAutoSizeCellExtraWidth).not.toHaveBeenCalled();
      const dataRow = { name: 'Строка', indent: 24 };
      expect(column.getAutoSizeCellText?.(dataRow)).toBe('СТРОКА');
      expect(column.getAutoSizeCellExtraWidth?.(dataRow)).toBe(24);
      expect(getAutoSizeCellText).toHaveBeenCalledWith(dataRow);
      expect(getAutoSizeCellExtraWidth).toHaveBeenCalledWith(dataRow);
    },
  );

  it('исключает скелетон без пользовательских функций и сохраняет обычный путь для данных', () => {
    const { result } = renderColumns([{ key: 'name', name: 'Имя' }]);
    const column = result.current.columns[0];
    if (!column) throw new Error('Не создана колонка');
    expect(
      column.getAutoSizeCellText?.({
        [SKELETON_ROW_KEY]: true,
      } as unknown as Row),
    ).toBe('');
    expect(
      column.getAutoSizeCellText?.({ name: 'Строка', indent: 0 }),
    ).toBeUndefined();
  });
});
