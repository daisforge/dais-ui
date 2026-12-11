import { renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { useTablePopoverState } from '../feature-overlays/hooks/useTablePopoverState';
import type { ColumnConfig } from '../types';
import { useColumns } from './useColumns';

type Row = { city: string };
const columnConfig: ColumnConfig<Row>[] = [{ key: 'city', name: 'Город' }];

it.each(['compact', 'legacy'] as const)(
  'сохраняет колонки Glide при новом литерале настроек фильтра в %s',
  (chipPresentation) => {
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
      onUnpinColumn: vi.fn(),
      getColumnPinningDisabled: () => false,
      rowsRef: { current: [] },
      allRowsMapRef: { current: null },
      rowSize: 'small' as const,
    };
    const { result, rerender } = renderHook(
      function useTestColumns({ city }) {
        return useColumns({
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
        });
      },
      { initialProps: { city: 'Москва' } },
    );
    const first = result.current.columns;
    rerender({ city: 'Казань' });
    expect(result.current.columns).toBe(first);
  },
);
