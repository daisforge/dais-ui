import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type {
  RowInstrumentsColumnConfig,
  RowInstrumentsConfig,
} from '../../feature-row-instruments/types';
import { useRowInstruments } from '../useRowInstruments';

type Row = { id: string };

describe('Колонка инструментов строки', () => {
  it('при переходе к панели отключает колонку и сохраняет её состояние', () => {
    const column = {
      defaultOpened: true,
      getRowDropdownConfig: () => ({ items: [] }),
    };
    type Config = RowInstrumentsColumnConfig<Row> | RowInstrumentsConfig<Row>;
    const { result, rerender } = renderHook((config: Config = column) =>
      useRowInstruments(config),
    );
    expect(result.current.showRowInstruments).toBe(true);

    const actions = { renderActions: () => null };
    rerender(actions);
    expect(result.current.overlay).toBe(actions);
    expect(result.current.showRowInstruments).toBe(false);
    expect(result.current.getRowDropdownConfig).toBeNull();

    rerender({
      mode: 'hover',
      getRowDropdownConfig: column.getRowDropdownConfig,
    });
    expect(result.current.overlay?.getRowDropdownConfig).toBe(
      column.getRowDropdownConfig,
    );
    expect(result.current.showRowInstruments).toBe(false);

    rerender(column);
    expect(result.current.overlay).toBeUndefined();
    expect(result.current.showRowInstruments).toBe(true);
  });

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
