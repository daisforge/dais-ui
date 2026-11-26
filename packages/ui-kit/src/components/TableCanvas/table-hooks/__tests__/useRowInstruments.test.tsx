import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { RowInstrumentsColumnConfig } from '../../feature-row-instruments/types';
import { useRowInstruments } from '../useRowInstruments';

type Row = { id: string };

describe('Колонка инструментов строки', () => {
  it('не показана без конфигурации и закрыта по умолчанию', () => {
    const getRowDropdownConfig = () => ({ items: [] });
    const { result, rerender } = renderHook(
      (config?: RowInstrumentsColumnConfig<Row>) => useRowInstruments(config),
      { initialProps: undefined },
    );

    expect(result.current.showRowInstruments).toBe(false);
    expect(result.current.getRowDropdownConfig).toBeNull();

    rerender({ getRowDropdownConfig });

    expect(result.current.showRowInstruments).toBe(false);
    expect(result.current.getRowDropdownConfig).toBe(getRowDropdownConfig);
  });

  it('сохраняет открытие колонки через внешний стейт без mode', () => {
    const onOpenedChange = vi.fn();
    const config: RowInstrumentsColumnConfig<Row> = {
      getRowDropdownConfig: () => ({ items: [] }),
      openedState: [true, onOpenedChange],
    };
    const { result } = renderHook(() => useRowInstruments(config));

    expect(result.current.showRowInstruments).toBe(true);
    result.current.setShowRowInstruments(false);
    expect(onOpenedChange).toHaveBeenCalledWith(false);
  });
});
