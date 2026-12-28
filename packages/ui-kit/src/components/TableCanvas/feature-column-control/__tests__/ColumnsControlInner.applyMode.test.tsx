import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import React, { useCallback, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useLastLvlColumnConfig } from '../../feature-columns-grouping/useLastLvlColumnConfig';
import {
  HeaderPanelContext,
  useHeaderDrag,
} from '../../feature-header-drag/useHeaderDrag';

// Кнопки вызывают те же обработчики скрытия и перестановки, что и список колонок.
vi.mock('../ColumnsList', () => ({
  ColumnsList: ({
    setHiddenCols,
    setPinnedCols,
    onColumnsReorder,
  }: {
    onColumnsReorder: (source: string, target: string) => void;
    setPinnedCols: React.Dispatch<React.SetStateAction<string[]>>;
    setHiddenCols: React.Dispatch<React.SetStateAction<string[]>>;
  }) => (
    <>
      <button type="button" onClick={() => setPinnedCols(['b'])}>
        закрепить b
      </button>
      <button type="button" onClick={() => onColumnsReorder('a', 'b')}>
        переставить a и b
      </button>
      <button
        type="button"
        onClick={() => setHiddenCols((prev) => [...prev, 'b'])}
      >
        скрыть b
      </button>
      <button
        type="button"
        onClick={() => setHiddenCols((prev) => [...prev, 'name_key', 'name'])}
      >
        скрыть пару name
      </button>
    </>
  ),
}));

// eslint-disable-next-line import-x/first
import type { KeyTextMap } from '../../feature-key-text/types';
// eslint-disable-next-line import-x/first
import { useColumnOrder } from '../../feature-reorder-columns/useReorderDragable';
// eslint-disable-next-line import-x/first
import { ColumnsControlInner } from '../ColumnsControlInner';
// eslint-disable-next-line import-x/first
import { ColumnsControlConfig } from '../types';
// eslint-disable-next-line import-x/first
import { useColumnsControl } from '../useColumnsControl';

afterEach(() => cleanup());

const noKeyText: KeyTextMap = new Map();
const columnConfig = [
  { key: 'a', name: 'A' },
  { key: 'b', name: 'B' },
  { key: 'c', name: 'C' },
];

/**
 * Обёртка с настоящим состоянием таблицы: так проверяется весь путь
 * «действие в панели → состояние таблицы → onConfirm».
 */
const Harness = ({
  config,
  applyHidden,
  drag = false,
  onMove,
  unmountOnClose = false,
  linkedColumns,
  columns = columnConfig,
}: {
  config: ColumnsControlConfig;
  columns?: typeof columnConfig;
  drag?: boolean;
  onMove?: () => void;
  unmountOnClose?: boolean;
  linkedColumns?: readonly (readonly string[])[];
  /** Сеттер скрытых решает, что записать, как стор с проверками. */
  applyHidden?: (prev: string[], next: string[]) => string[];
}) => {
  const [closed, setClosed] = useState(false);
  const [pinnedCols, setPinnedCols] = useState<string[]>([]);
  const { columnsOrder, setColumnsOrder, getResetColumnsOrder } =
    useColumnOrder({
      columnConfig: columns,
      tableConfigColumnsControl: config,
      reorderIsActive: true,
      selectingRowsIsActive: false,
      rowMarkersIsActive: false,
      rowErrorsIsActive: false,
      rowsGroupingIsActive: false,
      showRowInstruments: false,
      tableConfigKeyTextBoolean: false,
      keyText: 'text',
      colsWithKeyTextMap: noKeyText,
      pinnedCols,
    });
  const flat = useLastLvlColumnConfig(columns);
  const { panel } = useHeaderDrag({
    columns: flat.columnConfig,
    config: drag ? { linkedColumns, onMove } : undefined,
    order: columnsOrder,
    setOrder: setColumnsOrder,
    pairs: noKeyText,
    pinned: pinnedCols,
    loading: false,
  });
  const [hiddenCols, setHiddenColsState] = useState<string[]>([]);
  const setHiddenCols = useCallback<
    React.Dispatch<React.SetStateAction<string[]>>
  >(
    (action) =>
      setHiddenColsState((prev) => {
        const next = typeof action === 'function' ? action(prev) : action;
        return applyHidden ? applyHidden(prev, next) : next;
      }),
    [applyHidden],
  );

  return (
    <>
      <div data-testid="table-order">{columnsOrder.join(',')}</div>
      <div data-testid="table-hidden">{hiddenCols.join(',')}</div>
      {/* Изменение снаружи панели: так потребитель меняет hiddenState. */}
      <button
        type="button"
        onClick={() => setHiddenCols((prev) => [...prev, 'c'])}
      >
        скрыть c снаружи
      </button>
      <HeaderPanelContext.Provider value={panel}>
        {!closed && (
          <ColumnsControlInner
            opened
            onClose={() => {
              if (unmountOnClose) setClosed(true);
            }}
            columnsOrder={columnsOrder}
            getResetColumnsOrder={getResetColumnsOrder}
            setColumnsOrder={setColumnsOrder}
            pinnedCols={pinnedCols}
            setPinnedCols={setPinnedCols}
            hiddenCols={hiddenCols}
            setHiddenCols={setHiddenCols}
            columnConfig={columns}
            columnsControlConfig={config}
            colsWithKeyTextMap={new Map()}
            keyText="text"
            tableConfigKeyTextBoolean={false}
          />
        )}
      </HeaderPanelContext.Provider>
    </>
  );
};

const pair = { keyKey: 'name_key', textKey: 'name' };
const pairMap: KeyTextMap = new Map([
  [pair.keyKey, pair],
  [pair.textKey, pair],
]);

/** Таблица с парой key/text и hiddenState потребителя, как в TableCanvas. */
const PairHarness = ({ config }: { config: ColumnsControlConfig }) => {
  const hiddenState = useState<string[]>([]);
  const { hiddenCols, setHiddenCols } = useColumnsControl({
    tableConfigColumnsControl: { ...config, hiddenState },
    tableConfigKeyTextBoolean: true,
    colsWithKeyTextMap: pairMap,
    columnsGroupingIsActive: false,
  });
  const [columnsOrder, setColumnsOrder] = useState(['a', 'name_key', 'name']);
  const [pinnedCols, setPinnedCols] = useState<string[]>([]);

  return (
    <>
      <div data-testid="state-hidden">{hiddenState[0].join(',')}</div>
      <ColumnsControlInner
        opened
        onClose={() => {}}
        columnsOrder={columnsOrder}
        getResetColumnsOrder={() => ['a', 'name_key', 'name']}
        setColumnsOrder={setColumnsOrder}
        pinnedCols={pinnedCols}
        setPinnedCols={setPinnedCols}
        hiddenCols={hiddenCols}
        setHiddenCols={setHiddenCols}
        columnConfig={columnConfig}
        columnsControlConfig={config}
        colsWithKeyTextMap={pairMap}
        keyText="keyText"
        tableConfigKeyTextBoolean
      />
    </>
  );
};

const baseConfig: ColumnsControlConfig = {
  enable: true,
  hiding: true,
  pinning: true,
  reorderingAside: true,
};

describe('ColumnsControlInner: режим применения', () => {
  it.each(['confirm', 'instant'] as const)(
    'в режиме %s штатная кнопка сбрасывает сохранённый порядок к orderForReset',
    (applyMode) => {
      const onConfirm = vi.fn();
      const config = {
        ...baseConfig,
        applyMode,
        orderDefault: ['c', 'b', 'a'],
        orderForReset: ['b', 'a', 'c'],
        onConfirm,
      };
      render(<Harness config={config} />);
      const reset = screen.getByRole<HTMLButtonElement>('button', {
        name: 'Сбросить порядок',
      });
      expect(screen.getByTestId('table-order').textContent).toBe('c,b,a');
      expect(reset.disabled).toBe(false);
      fireEvent.click(reset);
      if (applyMode === 'confirm') {
        expect(screen.getByTestId('table-order').textContent).toBe('c,b,a');
        fireEvent.click(screen.getByRole('button', { name: 'Применить' }));
      }
      expect(screen.getByTestId('table-order').textContent).toBe('b,a,c');
      expect(reset.disabled).toBe(true);
      expect(onConfirm.mock.lastCall?.[0].order).toEqual(config.orderForReset);
    },
  );

  it.each(['confirm', 'instant'] as const)(
    'в режиме %s без orderForReset кнопка возвращает к orderDefault',
    (applyMode) => {
      render(
        <Harness
          config={{ ...baseConfig, applyMode, orderDefault: ['b', 'a', 'c'] }}
        />,
      );
      const reset = screen.getByRole<HTMLButtonElement>('button', {
        name: 'Сбросить порядок',
      });
      const applyChanges = () => {
        if (applyMode === 'confirm') {
          fireEvent.click(screen.getByRole('button', { name: 'Применить' }));
        }
      };

      expect(screen.getByTestId('table-order').textContent).toBe('b,a,c');
      expect(reset.disabled).toBe(true);

      fireEvent.click(screen.getByText('переставить a и b'));
      applyChanges();
      expect(screen.getByTestId('table-order').textContent).toBe('a,b,c');
      expect(reset.disabled).toBe(false);

      fireEvent.click(reset);
      applyChanges();
      expect(screen.getByTestId('table-order').textContent).toBe('b,a,c');
      expect(reset.disabled).toBe(true);
    },
  );

  it('внешний сброс очищает черновик confirm при внутреннем порядке', () => {
    const onConfirm = vi.fn();
    render(<Harness config={{ ...baseConfig, onConfirm }} />);
    const apply = screen.getByRole('button', { name: 'Применить' });
    fireEvent.click(apply);
    const { setColumnsOrder } = onConfirm.mock.calls[0]?.[1] ?? {};

    fireEvent.click(screen.getByText('переставить a и b'));
    const reset = screen.getByRole<HTMLButtonElement>('button', {
      name: 'Сбросить порядок',
    });
    expect(reset.disabled).toBe(false);
    act(() => setColumnsOrder(['a', 'b', 'c']));
    expect(reset.disabled).toBe(true);
    fireEvent.click(apply);
    expect(onConfirm.mock.lastCall?.[0].order).toEqual(['a', 'b', 'c']);
  });

  it.each(['instant', 'confirm'] as const)(
    'в режиме %s сброс учитывает новый порядок конфига в открытой панели',
    (applyMode) => {
      const config = { ...baseConfig, applyMode };
      const { rerender } = render(<Harness config={config} />);
      const reset = screen.getByRole<HTMLButtonElement>('button', {
        name: 'Сбросить порядок',
      });
      expect(reset.disabled).toBe(true);

      rerender(
        <Harness config={config} columns={[...columnConfig].reverse()} />,
      );
      expect(screen.getByTestId('table-order').textContent).toBe('a,b,c');
      expect(reset.disabled).toBe(false);
      fireEvent.click(reset);
      if (applyMode === 'confirm')
        fireEvent.click(screen.getByRole('button', { name: 'Применить' }));
      expect(screen.getByTestId('table-order').textContent).toBe('c,b,a');
      expect(reset.disabled).toBe(true);
    },
  );

  it('сохранённый сеттер onConfirm меняет порядок добавленной колонки', () => {
    const onConfirm = vi.fn();
    const config = { ...baseConfig, onConfirm };
    const { rerender } = render(
      <Harness config={config} columns={columnConfig.slice(0, 2)} />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Применить' }));
    const { setColumnsOrder } = onConfirm.mock.calls[0]?.[1] ?? {};

    rerender(<Harness config={config} />);
    act(() => setColumnsOrder(['c', 'b', 'a']));
    expect(screen.getByTestId('table-order').textContent).toBe('c,b,a');
  });

  it('в режиме confirm изменение попадает в таблицу только по кнопке «Применить»', () => {
    const onConfirm = vi.fn();
    render(<Harness config={{ ...baseConfig, onConfirm }} />);

    fireEvent.click(screen.getByText('скрыть b'));
    expect(screen.getByTestId('table-hidden').textContent).toBe('');
    expect(onConfirm).not.toHaveBeenCalled();

    fireEvent.click(screen.getByText('Применить'));
    expect(screen.getByTestId('table-hidden').textContent).toBe('b');
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onConfirm.mock.calls[0]?.[0]).toMatchObject({
      hidden: ['b'],
      changed: { hidden: 'hidden' },
    });
  });

  it('в режиме instant кнопок нет, а изменение сразу уходит в таблицу и в onConfirm', () => {
    const onConfirm = vi.fn();
    render(
      <Harness config={{ ...baseConfig, applyMode: 'instant', onConfirm }} />,
    );

    expect(screen.queryByText('Применить')).toBeNull();
    expect(screen.queryByText('Отменить')).toBeNull();

    fireEvent.click(screen.getByText('скрыть b'));
    expect(screen.getByTestId('table-hidden').textContent).toBe('b');
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onConfirm.mock.calls[0]?.[0]).toEqual({
      order: ['a', 'b', 'c'],
      pinned: [],
      hidden: ['b'],
      changed: { hidden: 'hidden' },
    });
  });

  it('в режиме instant изменение снаружи панели не вызывает onConfirm', () => {
    const onConfirm = vi.fn();
    render(
      <Harness config={{ ...baseConfig, applyMode: 'instant', onConfirm }} />,
    );

    fireEvent.click(screen.getByText('скрыть c снаружи'));
    expect(screen.getByTestId('table-hidden').textContent).toBe('c');
    expect(onConfirm).not.toHaveBeenCalled();

    // После внешнего изменения действие в панели по-прежнему доходит до onConfirm.
    fireEvent.click(screen.getByText('скрыть b'));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onConfirm.mock.calls[0]?.[0]).toMatchObject({
      hidden: ['c', 'b'],
      changed: { hidden: 'hidden' },
    });
  });

  it('в режиме instant отказ сеттера не даёт ложный onConfirm на следующее внешнее изменение', () => {
    const onConfirm = vi.fn();
    render(
      <Harness
        config={{ ...baseConfig, applyMode: 'instant', onConfirm }}
        applyHidden={(prev, next) => (next.includes('b') ? prev : next)}
      />,
    );

    fireEvent.click(screen.getByText('скрыть b'));
    expect(screen.getByTestId('table-hidden').textContent).toBe('');
    expect(onConfirm).not.toHaveBeenCalled();

    fireEvent.click(screen.getByText('скрыть c снаружи'));
    expect(screen.getByTestId('table-hidden').textContent).toBe('c');
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('в режиме instant onConfirm не приходит, если сеттер записал не то, что просила панель', () => {
    const onConfirm = vi.fn();
    render(
      <Harness
        config={{ ...baseConfig, applyMode: 'instant', onConfirm }}
        applyHidden={(_prev, next) => next.filter((key) => key !== 'name_key')}
      />,
    );

    fireEvent.click(screen.getByText('скрыть пару name'));
    expect(screen.getByTestId('table-hidden').textContent).toBe('name');
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('в режиме instant скрытие пары key/text через hiddenState вызывает onConfirm', () => {
    const onConfirm = vi.fn();
    render(
      <PairHarness
        config={{ ...baseConfig, applyMode: 'instant', onConfirm }}
      />,
    );

    fireEvent.click(screen.getByText('скрыть пару name'));
    expect(screen.getByTestId('state-hidden').textContent).toBe('name');
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onConfirm.mock.calls[0]?.[0]).toMatchObject({
      hidden: ['name_key', 'name'],
      changed: { hidden: 'hidden' },
    });
  });

  it('в режиме instant без onConfirm изменение всё равно применяется', () => {
    render(<Harness config={{ ...baseConfig, applyMode: 'instant' }} />);

    fireEvent.click(screen.getByText('скрыть b'));
    expect(screen.getByTestId('table-hidden').textContent).toBe('b');
  });
});

it('применяет перенос, сделанный до закрепления цели в том же черновике', () => {
  const onConfirm = vi.fn();
  render(
    <Harness
      drag
      config={{ ...baseConfig, applyMode: 'confirm', onConfirm }}
    />,
  );
  fireEvent.click(screen.getByText('переставить a и b'));
  fireEvent.click(screen.getByText('закрепить b'));
  fireEvent.click(screen.getByText('Применить'));
  expect(onConfirm.mock.lastCall?.[0]).toMatchObject({
    order: ['b', 'a', 'c'],
    pinned: ['b'],
  });
});

it.each([
  ['instant', true],
  ['instant', false],
  ['confirm', true],
  ['confirm', false],
] as const)(
  'в режиме %s сообщает onMove только о применённом порядке (откат через onConfirm: %s)',
  (applyMode, rollback) => {
    const onMove = vi.fn();
    render(
      <Harness
        drag
        onMove={onMove}
        unmountOnClose
        config={{
          ...baseConfig,
          applyMode,
          onConfirm: (_, { setColumnsOrder }) => {
            if (rollback) setColumnsOrder(['a', 'b', 'c']);
          },
        }}
      />,
    );
    fireEvent.click(screen.getByText('переставить a и b'));
    if (applyMode === 'confirm') {
      expect(onMove).not.toHaveBeenCalled();
      fireEvent.click(screen.getByText('Применить'));
    }
    expect(screen.getByTestId('table-order').textContent).toBe(
      rollback ? 'a,b,c' : 'b,a,c',
    );
    expect(onMove).toHaveBeenCalledTimes(rollback ? 0 : 1);
    if (!rollback)
      expect(onMove.mock.lastCall?.[0]).toMatchObject({
        origin: 'sidebar',
        previousOrder: ['a', 'b', 'c'],
        nextOrder: ['b', 'a', 'c'],
      });
  },
);

it.each([false, true])(
  'не подтверждает закрепление части новой связки в черновике (перестановка %s)',
  (reorder) => {
    const onConfirm = vi.fn();
    const config: ColumnsControlConfig = {
      ...baseConfig,
      applyMode: 'confirm',
      onConfirm,
    };
    const { rerender } = render(<Harness drag config={config} />);
    if (reorder) fireEvent.click(screen.getByText('переставить a и b'));
    fireEvent.click(screen.getByText('закрепить b'));
    rerender(<Harness drag config={config} linkedColumns={[['b', 'c']]} />);
    fireEvent.click(screen.getByText('Применить'));
    expect(onConfirm).not.toHaveBeenCalled();
    expect(screen.getByTestId('table-order').textContent).toBe('a,b,c');
  },
);
