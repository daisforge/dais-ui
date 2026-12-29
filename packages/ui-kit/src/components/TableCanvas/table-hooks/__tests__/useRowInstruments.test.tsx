import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type {
  RowInstrumentsColumnConfig,
  RowInstrumentsConfig,
} from '../../feature-row-instruments/types';
import type { TableConfig } from '../../types/table-config.type';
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

    const actions = { getRowInstrument: () => null };
    rerender(actions);
    expect(result.current.overlay).toBe(actions);
    expect(result.current.showRowInstruments).toBe(false);
    expect(result.current.getRowDropdownConfig).toBeNull();

    const menu = { getRowInstrument: () => ({ items: [] }) };
    rerender(menu);
    expect(result.current.overlay).toBe(menu);
    expect(result.current.showRowInstruments).toBe(false);

    rerender(column);
    expect(result.current.overlay).toBeUndefined();
    expect(result.current.showRowInstruments).toBe(true);
  });

  it('выключает панель без добавления колонки и передаёт переключение приложению', () => {
    const update = vi.fn();
    const config: RowInstrumentsConfig<Row> = {
      enabled: [false, update],
      getRowInstrument: () => null,
    };
    const { result } = renderHook(() => useRowInstruments(config));
    expect(result.current.overlay).toBeUndefined();
    expect(result.current.showRowInstruments).toBe(false);
    result.current.setEnabled?.(true);
    expect(update).toHaveBeenCalledWith(true);
  });

  it('принимает конфигурацию старой колонки из переменной TableConfig', () => {
    const legacy = {
      keyText: true,
      rowInstruments: {
        defaultOpened: true,
        getRowDropdownConfig: () => ({ items: [] }),
      },
    };
    const config: TableConfig<Row, unknown, string, Row> = legacy;
    const { result } = renderHook(() =>
      useRowInstruments(config.rowInstruments),
    );
    expect(result.current.showRowInstruments).toBe(true);
    expect(result.current.overlay).toBeUndefined();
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
