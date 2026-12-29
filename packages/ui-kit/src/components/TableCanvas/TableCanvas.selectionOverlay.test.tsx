import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import type { GlideProps } from '@ui-kit/components/TableGlide';
import { type SetStateAction, useCallback, useState } from 'react';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  expectTypeOf,
  it,
  vi,
} from 'vitest';

import { EMPTY_SELECTION } from '../TableGlide/hooks/selection/gridSelection';
import {
  CANVAS_PORTAL_PRIORITY,
  dispatchCanvasPortalClick,
} from '../TableGlide/lib/canvas/utils/portalClickEvents';
import type {
  CellsSelectionConfig,
  ColumnConfig,
  GridSelection,
  GroupRow,
  TableConfig,
} from './index';
import { tableClassNames } from './styles';
import { TableCanvas } from './TableCanvas';

const firstSelection: GridSelection = {
  ...EMPTY_SELECTION,
  current: {
    cell: [0, 0],
    range: { x: 0, y: 0, width: 1, height: 1 },
    rangeStack: [],
  },
};
function rangeSelection(
  y: number,
  height: number,
  x = 0,
  rangeStack: NonNullable<GridSelection['current']>['rangeStack'] = [],
): GridSelection {
  return {
    ...EMPTY_SELECTION,
    current: {
      cell: [x, y],
      range: { x, y, width: 1, height },
      rangeStack,
    },
  };
}
const explicitSelection: GridSelection = {
  ...EMPTY_SELECTION,
  current: {
    cell: [0, 1],
    range: { x: 0, y: 1, width: 1, height: 1 },
    rangeStack: [],
  },
};

vi.mock('./widgets/control-block/ControlBlock.lazy', () => ({
  ControlBlockLazy: () => null,
}));

vi.mock('../TableGlide/styled', async (importOriginal) => {
  const { forwardRef } = await import('react');
  const Editor = forwardRef<HTMLDivElement, GlideProps>((props, _ref) => (
    <div className="gdg-table">
      <output aria-label="Активная ячейка">
        {JSON.stringify(props.gridSelection?.current?.cell ?? null)}
      </output>
      <output aria-label="Маркер заполнения">
        {String(!!props.fillHandle)}
      </output>
      <button
        type="button"
        onPointerDown={() =>
          props.onGridSelectionChange?.(rangeSelection(1, 1, 1))
        }
      >
        Выбрать ячейку A2
      </button>
      <output aria-label="Высота рамки">
        {props.gridSelection?.current?.range.height ?? 0}
      </output>
      {[
        'Выделить колонку',
        'Выделить вторую колонку',
        'Выделить третью колонку',
        'Выделить четвёртую колонку',
      ].map((title, index) => (
        <button
          key={title}
          type="button"
          onClick={(event) => {
            // У тестового редактора нет canvas. Для выбора по шапке нужны только модификаторы.
            props.onHeaderClicked?.(index, {
              ctrlKey: event.ctrlKey,
              shiftKey: event.shiftKey,
              metaKey: false,
            } as Parameters<NonNullable<GlideProps['onHeaderClicked']>>[1]);
          }}
        >
          {title}
        </button>
      ))}
      {[2, 3].map((height) => (
        <button
          key={height}
          type="button"
          onPointerDown={() =>
            props.onGridSelectionChange?.(
              rangeSelection(
                3,
                height,
                0,
                props.gridSelection?.current?.rangeStack,
              ),
            )
          }
        >
          Расширить выбор от строки 4 до {height + 3}
        </button>
      ))}
      {[0, 3].map((y) => (
        <button
          key={y}
          type="button"
          onPointerDown={(event) => {
            const previous = props.gridSelection?.current;
            const stack =
              event.ctrlKey && props.rangeSelect === 'multi-rect' && previous
                ? [...previous.rangeStack, previous.range]
                : [];
            props.onGridSelectionChange?.(rangeSelection(y, 1, 0, stack));
          }}
        >
          Выбрать строку {y + 1}
        </button>
      ))}
      <button
        type="button"
        onClick={() => props.onGridSelectionChange?.(firstSelection)}
      >
        Выделить первую ячейку
      </button>
      <button
        type="button"
        onClick={() => props.onGridSelectionChange?.(rangeSelection(0, 3))}
      >
        Выделить три строки
      </button>
      <button
        type="button"
        onClick={() => props.onGridSelectionChange?.(rangeSelection(2, 2))}
      >
        Захватить заглушку
      </button>
      <button
        type="button"
        onPointerDown={() => props.onGridSelectionChange?.(firstSelection)}
      >
        Подсветить первую строку
      </button>
    </div>
  ));
  Editor.displayName = 'TestEditor';

  return {
    ...(await importOriginal<typeof import('../TableGlide/styled')>()),
    StyledGlideDataEditor: Editor,
  };
});

const firstRow = { name: 'Первая строка' };
const rows = [firstRow, { name: 'Вторая строка' }];
type Row = (typeof rows)[number];
type Filters = { name?: string };
type Config = TableConfig<Row, unknown, string, Filters>;
type HighlightState = NonNullable<Config['highlightActiveRow']>['state'];
type HighlightOnChange = NonNullable<Config['highlightActiveRow']>['onChange'];

const columns: ColumnConfig<Row>[] = [
  {
    key: 'name',
    name: 'Название',
    width: 120,
    sortingType: 'stringSort',
    filtering: {
      component: 'input',
      keyInFilterState: 'name',
      valueInRow: (row) => row.name,
      filter: 'equal',
    },
  },
];

function Table({
  records = rows,
  visibleColumns = columns,
  editing,
  numbered = false,
  infinityScroll,
  rowKeyGetter,
  page = 1,
  pagination = true,
  overlay = false,
  controlled = true,
  resetOnViewChange,
  onSet,
  onChange,
  highlightState,
  onHighlightChange,
  sorting,
  filtering,
}: {
  records?: Row[];
  visibleColumns?: ColumnConfig<Row>[];
  editing?: Config['editing'];
  numbered?: boolean;
  infinityScroll?: Config['infinityScroll'];
  rowKeyGetter?: (row: Row) => string;
  page?: number;
  pagination?: boolean;
  overlay?: boolean;
  controlled?: boolean;
  resetOnViewChange?: boolean;
  onSet: (selection: SetStateAction<GridSelection>) => void;
  onChange: (selection: GridSelection) => void;
  highlightState?: HighlightState;
  onHighlightChange?: HighlightOnChange;
  sorting?: Config['sorting'];
  filtering?: Config['filtering'];
}) {
  const [selection, setSelection] = useState(EMPTY_SELECTION);
  const setControlledSelection = useCallback(
    (next: SetStateAction<GridSelection>) => {
      onSet(next);
      setSelection(next);
    },
    [onSet],
  );
  return (
    <>
      <button type="button" onClick={() => setSelection(explicitSelection)}>
        Выделить вторую ячейку извне
      </button>
      <button
        type="button"
        onClick={() => setSelection({ ...EMPTY_SELECTION })}
      >
        Снять выделение извне
      </button>
      <TableCanvas
        rows={records}
        columnConfig={visibleColumns}
        tableConfig={{
          rowMarkers: numbered ? { startIndex: 1 } : undefined,
          editing,
          loadingOverlay: { mode: 'replace', active: overlay },
          infinityScroll,
          pagination: pagination
            ? { value: page, perPage: 10, count: 40 }
            : undefined,
          sorting,
          filtering,
          highlightActiveType: onHighlightChange ? 'row' : undefined,
          highlightActiveRow: onHighlightChange && {
            state: highlightState,
            onChange: onHighlightChange,
          },
          cellsSelection: {
            rowKeyGetter,
            ...(resetOnViewChange !== undefined && { resetOnViewChange }),
            state: controlled ? [selection, setControlledSelection] : undefined,
            onChange,
          },
        }}
      />
    </>
  );
}

const label = 'Активная ячейка';

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn();

      unobserve = vi.fn();

      disconnect = vi.fn();
    },
  );
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('Совместимость cellsSelection без resetOnViewChange', () => {
  const select = (name: string, modifiers: MouseEventInit) => {
    const button = screen.getByRole('button', { name });
    fireEvent(
      button,
      new MouseEvent('pointerdown', { bubbles: true, ...modifiers }),
    );
    fireEvent.pointerUp(button);
  };

  it('при смешанном выборе строк маркер заполнения не перехватывает нумерацию', () => {
    const onChange = vi.fn();
    render(
      <TableCanvas
        rows={Array.from({ length: 6 }, (_, i) => ({ name: String(i) }))}
        columnConfig={[
          {
            key: 'name',
            name: 'Название',
            width: 120,
            editingCell: { component: 'inputString' },
          },
        ]}
        tableConfig={{
          rowMarkers: { startIndex: 1 },
          cellsSelection: { mode: 'multi-range-cell', onChange },
          cellTransfer: { fillHandle: true },
          editing: {
            defaultEnabled: true,
            rowKeyGetter: (row) => row.name,
            onRowsChange: vi.fn(),
          },
        }}
      />,
    );

    const marker = screen.getByLabelText('Маркер заполнения');
    select('Выбрать ячейку A2', {});
    expect(marker.textContent).toBe('true');
    select('Выбрать строку 4', { ctrlKey: true });
    select('Расширить выбор от строки 4 до 6', { shiftKey: true });
    expect(onChange.mock.lastCall?.[0].current).toMatchObject({
      range: { x: 1, y: 3, width: 1, height: 3 },
      rangeStack: [{ x: 1, y: 1, width: 1, height: 1 }],
    });
    expect(marker.textContent).toBe('false');
    select('Выбрать ячейку A2', {});
    expect(marker.textContent).toBe('true');
  });

  it.each(['во время', 'после', 'без сброса'] as const)(
    'Shift без якоря после загрузки и внешний сброс (%s)',
    (when) => {
      const onChange = vi.fn();
      const onSet = vi.fn();
      const records = Array.from({ length: 6 }, (_, i) => ({
        name: String(i),
      }));
      const show = (visible: Row[], overlay = false) => (
        <Table
          numbered
          records={visible}
          overlay={overlay}
          resetOnViewChange={false}
          onChange={onChange}
          onSet={onSet}
        />
      );
      const { rerender } = render(show(records));
      select('Выбрать строку 1', {});
      select('Выбрать строку 4', { ctrlKey: true });
      select('Расширить выбор от строки 4 до 6', { shiftKey: true });
      const clipped = records.slice(0, 3);
      rerender(show(clipped));
      expect(onChange.mock.lastCall?.[0].rows.toArray()).toEqual([0]);
      onChange.mockClear();
      rerender(show(clipped, true));
      const reset = () =>
        fireEvent.click(
          screen.getByRole('button', { name: 'Снять выделение извне' }),
        );
      if (when === 'во время') reset();
      rerender(show(clipped));
      if (when === 'после') reset();
      expect(onChange).not.toHaveBeenCalled();
      select('Выбрать строку 1', { ctrlKey: true });
      expect(onChange.mock.lastCall?.[0].rows.toArray()).toEqual(
        when === 'без сброса' ? [] : [0],
      );
    },
  );

  it('после экрана загрузки Shift сужает диапазон поверх прежнего Ctrl-выбора', () => {
    const onChange = vi.fn();
    const onSet = vi.fn();
    const records = Array.from({ length: 6 }, (_, i) => ({ name: String(i) }));
    const show = (overlay: boolean) => (
      <Table
        numbered
        overlay={overlay}
        records={records}
        resetOnViewChange={false}
        onChange={onChange}
        onSet={onSet}
      />
    );
    const { rerender } = render(show(false));
    select('Выбрать строку 1', {});
    select('Выбрать строку 4', { ctrlKey: true });
    select('Расширить выбор от строки 4 до 6', { shiftKey: true });
    expect(onChange.mock.lastCall?.[0].rows.toArray()).toEqual([0, 3, 4, 5]);
    const calls = onChange.mock.calls.length;
    rerender(show(true));
    expect(screen.queryByLabelText(label)).toBeNull();
    rerender(show(false));
    expect(onChange).toHaveBeenCalledTimes(calls);
    select('Расширить выбор от строки 4 до 5', { shiftKey: true });
    expect(onChange.mock.lastCall?.[0].rows.toArray()).toEqual([0, 3, 4]);
  });

  it.each([true, false])(
    'сдвигает Ctrl-выбор вслед за столбцом ошибок до обрезки, controlled=%s',
    (controlled) => {
      const onChange = vi.fn();
      const all: ColumnConfig<Row>[] = ['a', 'b', 'c'].map((key) => ({
        key,
        name: key,
        width: 120,
      }));
      const show = (enabled: boolean, visibleColumns = all) => (
        <Table
          controlled={controlled}
          visibleColumns={visibleColumns}
          editing={{
            enabled,
            rowErrors: true,
            rowKeyGetter: (row) => row.name,
            onRowsChange: vi.fn(),
          }}
          onChange={onChange}
          onSet={vi.fn()}
        />
      );
      const { rerender } = render(show(true));
      const click = (name: string) =>
        fireEvent.click(screen.getByRole('button', { name }), {
          ctrlKey: true,
        });
      click('Выделить вторую колонку');
      click('Выделить четвёртую колонку');
      expect(onChange.mock.lastCall?.[0].columns.toArray()).toEqual([1, 3]);
      onChange.mockClear();
      rerender(show(false));
      rerender(show(false));
      expect(
        onChange.mock.calls.map(([value]) => value.columns.toArray()),
      ).toEqual([[0, 2]]);
      rerender(show(true));
      expect(
        onChange.mock.calls.map(([value]) => value.columns.toArray()),
      ).toEqual([
        [0, 2],
        [1, 3],
      ]);
      rerender(show(false, all.slice(0, 2)));
      expect(
        onChange.mock.calls.map(([value]) => value.columns.toArray()),
      ).toEqual([[0, 2], [1, 3], [0]]);
      click('Выделить колонку');
      expect(onChange).toHaveBeenLastCalledWith(EMPTY_SELECTION);

      // Shift продолжает выбор от последней нажатой шапки, даже если
      // это левая из двух выбранных колонок.
      rerender(show(true));
      click('Выделить четвёртую колонку');
      click('Выделить вторую колонку');
      rerender(show(false));
      fireEvent.click(
        screen.getByRole('button', { name: 'Выделить вторую колонку' }),
        { shiftKey: true },
      );
      expect(onChange.mock.lastCall?.[0].current.range).toMatchObject({
        x: 0,
        width: 2,
      });
    },
  );

  it.each([true, false])(
    'оставляет доступные Ctrl-колонки после скрытия, controlled=%s',
    (controlled) => {
      const onChange = vi.fn();
      const all: ColumnConfig<Row>[] = ['a', 'b', 'c'].map((key) => ({
        key,
        name: key,
        width: 120,
      }));
      const show = (visibleColumns: ColumnConfig<Row>[]) => (
        <Table
          controlled={controlled}
          visibleColumns={visibleColumns}
          onChange={onChange}
          onSet={vi.fn()}
        />
      );
      const { rerender } = render(show(all));
      const click = (third = false) =>
        fireEvent.click(
          screen.getByRole('button', {
            name: third ? 'Выделить третью колонку' : 'Выделить колонку',
          }),
          { ctrlKey: true },
        );
      click();
      click(true);
      expect(onChange.mock.lastCall?.[0].columns.toArray()).toEqual([0, 2]);
      onChange.mockClear();
      rerender(show(all.slice(0, 2)));
      rerender(show(all));
      expect(onChange).toHaveBeenCalledOnce();
      expect(onChange.mock.lastCall?.[0].columns.toArray()).toEqual([0]);
      click();
      expect(onChange).toHaveBeenLastCalledWith(EMPTY_SELECTION);
    },
  );

  it.each([true, false])(
    'оставляет доступные Ctrl-строки при сокращении данных, controlled=%s',
    (controlled) => {
      const onChange = vi.fn();
      const show = (records: Row[]) => (
        <Table
          numbered
          controlled={controlled}
          records={records}
          onChange={onChange}
          onSet={vi.fn()}
        />
      );
      const all = [...rows, ...rows];
      const { rerender } = render(show(all));
      const click = (n: number) => {
        fireEvent(
          screen.getByRole('button', { name: `Выбрать строку ${n}` }),
          new MouseEvent('pointerdown', {
            bubbles: true,
            ctrlKey: true,
            button: 0,
          }),
        );
        fireEvent.pointerUp(window);
      };
      click(4);
      click(1);
      expect(onChange.mock.lastCall?.[0].rows.toArray()).toEqual([0, 3]);
      onChange.mockClear();
      rerender(show(rows));
      rerender(show(all));
      expect(onChange).toHaveBeenCalledOnce();
      expect(onChange.mock.lastCall?.[0].rows.toArray()).toEqual([0]);
      click(1);
      expect(onChange).toHaveBeenLastCalledWith(EMPTY_SELECTION);
    },
  );

  it('позволяет читать и передавать конфиг без указания типа строки', () => {
    expectTypeOf<Config['cellsSelection']>().toExtend<
      CellsSelectionConfig | undefined
    >();
    expectTypeOf<CellsSelectionConfig>().toExtend<
      NonNullable<Config['cellsSelection']>
    >();
  });

  it.each([true, false])(
    'после фильтра обрезает только вышедшую за границы часть, controlled=%s',
    (controlled) => {
      const onSet = vi.fn();
      const onChange = vi.fn();
      const records = [...rows, { ...firstRow }, { name: 'Четвёртая строка' }];
      const show = (filtering?: Config['filtering']) => (
        <Table
          records={records}
          controlled={controlled}
          pagination={false}
          filtering={filtering}
          onSet={onSet}
          onChange={onChange}
        />
      );
      const { rerender } = render(show());
      fireEvent.click(
        screen.getByRole('button', { name: 'Выделить три строки' }),
      );
      expect(onChange).toHaveBeenLastCalledWith(rangeSelection(0, 3));
      onChange.mockClear();
      onSet.mockClear();
      const filter: Config['filtering'] = {
        state: [{ name: firstRow.name }, vi.fn()],
      };
      rerender(show(filter));
      rerender(show(filter));
      expect(screen.getByLabelText(label).textContent).toBe('[0,0]');
      expect(onChange.mock.calls).toEqual([[rangeSelection(0, 2)]]);
      expect(onSet.mock.calls).toEqual(
        controlled ? [[rangeSelection(0, 2)]] : [],
      );
    },
  );

  it.each([true, false])(
    'обновление тех же строк с заглушкой не сбрасывает диапазон, controlled=%s',
    (controlled) => {
      const onSet = vi.fn();
      const onChange = vi.fn();
      const records = [...rows, { name: 'Третья строка' }];
      const show = () => (
        <Table
          records={records.map((row) => ({ ...row }))}
          controlled={controlled}
          pagination={false}
          infinityScroll={{
            hasMore: true,
            isLoading: false,
            onTrigger: vi.fn(),
          }}
          onSet={onSet}
          onChange={onChange}
        />
      );
      const { rerender } = render(show());
      fireEvent.click(
        screen.getByRole('button', { name: 'Захватить заглушку' }),
      );
      rerender(show());
      expect(screen.getByLabelText(label).textContent).toBe('[0,2]');
      expect(onChange.mock.calls).toEqual([[rangeSelection(2, 2)]]);
      expect(onSet.mock.calls).toEqual(
        controlled ? [[rangeSelection(2, 2)]] : [],
      );
    },
  );
});

describe('Сортировка с заменой грида оверлеем', () => {
  function setup(controlled: boolean, pagination = false) {
    const onSet = vi.fn();
    const onChange = vi.fn();
    const show = (overlay: boolean, sorted: boolean, records = rows) => (
      <Table
        resetOnViewChange
        controlled={controlled}
        pagination={pagination}
        records={records}
        rowKeyGetter={(row) => row.name}
        overlay={overlay}
        sorting={{
          manualSorting: true,
          state: [
            sorted ? [{ columnKey: 'name', direction: 'DESC' }] : [],
            vi.fn(),
          ],
        }}
        onSet={onSet}
        onChange={onChange}
      />
    );
    const { rerender } = render(show(false, false));
    const clickHeader = (ctrlKey = false) =>
      fireEvent.click(
        screen.getByRole('button', { name: 'Выделить колонку' }),
        { ctrlKey },
      );
    const selectColumn = (ctrlKey = false) => {
      clickHeader(ctrlKey);
      if (ctrlKey)
        expect(onChange.mock.calls[0]?.[0].columns.toArray()).toEqual([0]);
      else
        expect(onChange).toHaveBeenLastCalledWith(
          rangeSelection(0, rows.length),
        );
      onSet.mockClear();
      onChange.mockClear();
    };
    return { show, rerender, selectColumn, clickHeader, onChange, onSet };
  }

  it.each([true, false])(
    'сохраняет выбор по шапке при двух сортировках тех же записей, controlled=%s',
    (controlled) => {
      const { show, rerender, selectColumn, onSet, onChange } =
        setup(controlled);
      selectColumn();
      rerender(show(true, true, []));
      expect(screen.queryByLabelText(label)).toBeNull();
      expect(onChange).not.toHaveBeenCalled();
      rerender(
        show(
          false,
          true,
          [...rows].reverse().map((row) => ({ ...row })),
        ),
      );
      expect(screen.getByLabelText('Высота рамки').textContent).toBe('2');
      rerender(show(true, true));
      rerender(show(false, false));
      expect(screen.getByLabelText('Высота рамки').textContent).toBe('2');
      expect(onChange).not.toHaveBeenCalled();
      expect(onSet).not.toHaveBeenCalled();
    },
  );

  it.each([true, false])(
    'снимает выбор один раз после ответа с другим ключом, controlled=%s',
    (controlled) => {
      const { show, rerender, selectColumn, onSet, onChange } =
        setup(controlled);
      selectColumn();
      rerender(show(true, true));
      expect(onChange).not.toHaveBeenCalled();
      const changed = [firstRow, { name: 'Другая запись' }];
      rerender(show(false, true, changed));
      rerender(show(false, true, changed));
      expect(screen.getByLabelText(label).textContent).toBe('null');
      expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
      expect(onSet.mock.calls).toEqual(controlled ? [[EMPTY_SELECTION]] : []);
    },
  );

  it.each([true, false])(
    'сохраняет колонку, если оверлей открылся после сортировки, controlled=%s',
    (controlled) => {
      const { show, rerender, selectColumn, onSet, onChange } =
        setup(controlled);
      selectColumn();
      rerender(show(false, true));
      rerender(show(true, true));
      rerender(show(false, true, [...rows].reverse()));
      expect(screen.getByLabelText('Высота рамки').textContent).toBe('2');
      expect(onChange).not.toHaveBeenCalled();
      expect(onSet).not.toHaveBeenCalled();
    },
  );

  it('при позднем оверлее проверяет ключи после ответа', () => {
    const { show, rerender, selectColumn, onChange } = setup(false);
    selectColumn();
    rerender(show(false, true));
    rerender(show(true, true));
    expect(onChange).not.toHaveBeenCalled();
    rerender(show(false, true, [firstRow, { name: 'Новая строка' }]));
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
  });

  it('сохраняет Ctrl-выбор при возврате к исходной сортировке под оверлеем', () => {
    const { show, rerender, selectColumn, clickHeader, onChange } =
      setup(false);
    selectColumn(true);
    rerender(show(true, true));
    rerender(show(true, false));
    rerender(show(false, false));
    expect(onChange).not.toHaveBeenCalled();
    clickHeader(true);
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
  });

  it('восстанавливает Ctrl-выбор без повторного события', () => {
    const { show, rerender, selectColumn, clickHeader, onChange } = setup(true);
    selectColumn(true);
    rerender(show(true, true));
    rerender(show(false, true, [...rows].reverse()));
    expect(onChange).not.toHaveBeenCalled();
    clickHeader(true);
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
  });

  it('при пагинации сразу снимает выбор по шапке', () => {
    const { show, rerender, selectColumn, onChange } = setup(true, true);
    selectColumn();
    rerender(show(true, true));
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
    rerender(show(false, true));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('сбрасывает обычный диапазон на всю высоту уже при запросе сортировки', () => {
    const { show, rerender, onChange } = setup(false);
    const records = [...rows, { name: 'Третья строка' }];
    rerender(show(false, false, records));
    fireEvent.click(
      screen.getByRole('button', { name: 'Выделить три строки' }),
    );
    expect(onChange).toHaveBeenLastCalledWith(rangeSelection(0, 3));
    onChange.mockClear();
    rerender(show(true, true, records));
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
    rerender(show(false, true, [...records].reverse()));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('сохраняет новый выбор приложения, заданный под оверлеем', () => {
    const { show, rerender, selectColumn, onChange } = setup(true);
    selectColumn();
    rerender(show(true, true));
    fireEvent.click(
      screen.getByRole('button', { name: 'Выделить вторую ячейку извне' }),
    );
    rerender(show(false, true, [...rows].reverse()));
    expect(screen.getByLabelText(label).textContent).toBe('[0,1]');
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('Выделение TableCanvas с заменяющим оверлеем', () => {
  it('подсветку, заданную под оверлеем, применяет к новому результату', () => {
    const onHighlightChange = vi.fn();
    const setIndex = vi.fn();
    const show = (overlay: boolean, index: number, records: Row[]) => (
      <Table
        resetOnViewChange
        records={records}
        rowKeyGetter={(row) => row.name}
        overlay={overlay}
        highlightState={[index, setIndex]}
        onHighlightChange={onHighlightChange}
        onSet={vi.fn()}
        onChange={vi.fn()}
      />
    );
    const { rerender } = render(show(false, 0, rows));
    rerender(show(true, 1, rows));
    rerender(show(false, 1, [...rows].reverse()));
    expect(setIndex).not.toHaveBeenCalled();
    expect(onHighlightChange).not.toHaveBeenCalled();
  });

  it.each([true, false])(
    'после сдвига записи передаёт новый индекс и саму запись, оверлей=%s',
    (overlay) => {
      const onHighlightChange = vi.fn();
      const setIndex = vi.fn();
      const show = (records: Row[], hidden = false) => (
        <Table
          resetOnViewChange
          records={records}
          rowKeyGetter={(row) => row.name}
          overlay={hidden}
          highlightState={[0, setIndex]}
          onHighlightChange={onHighlightChange}
          onSet={vi.fn()}
          onChange={vi.fn()}
        />
      );
      const { rerender } = render(show(rows));
      if (overlay) rerender(show(rows, true));
      const updated = { ...firstRow };
      rerender(show([{ name: 'Новая строка' }, updated]));
      expect(setIndex.mock.calls).toEqual([[1]]);
      expect(onHighlightChange.mock.calls).toEqual([
        [{ index: 1, row: updated }],
      ]);
    },
  );

  it.each([true, false])(
    'один раз сообщает о сбросе при смене страницы под оверлеем, controlled=%s',
    (controlled) => {
      const onSet = vi.fn();
      const onChange = vi.fn();
      const show = (overlay = false, page = 1) => (
        <Table
          resetOnViewChange
          overlay={overlay}
          page={page}
          controlled={controlled}
          onSet={onSet}
          onChange={onChange}
        />
      );
      const { rerender } = render(show());
      fireEvent.click(
        screen.getByRole('button', { name: 'Выделить первую ячейку' }),
      );
      expect(screen.getByLabelText(label).textContent).toBe('[0,0]');
      onSet.mockClear();
      onChange.mockClear();

      rerender(show(true));
      expect(screen.queryByLabelText(label)).toBeNull();
      expect(screen.getByText('Загрузка таблицы')).toBeTruthy();
      expect(onChange).not.toHaveBeenCalled();
      rerender(show(true, 2));
      expect(screen.queryByLabelText(label)).toBeNull();
      expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
      expect(onSet.mock.calls).toEqual(controlled ? [[EMPTY_SELECTION]] : []);

      rerender(show(false, 3));
      expect(screen.getByLabelText(label).textContent).toBe('null');
      rerender(show(false, 3));
      expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
      expect(onSet.mock.calls).toEqual(controlled ? [[EMPTY_SELECTION]] : []);
    },
  );

  it('при закрытии восстанавливает внешний выбор, заданный после смены страницы под оверлеем', () => {
    const onSet = vi.fn();
    const onChange = vi.fn();
    const show = (overlay = false, page = 1) => (
      <Table
        resetOnViewChange
        overlay={overlay}
        page={page}
        onSet={onSet}
        onChange={onChange}
      />
    );
    const { rerender } = render(show());
    fireEvent.click(
      screen.getByRole('button', { name: 'Выделить первую ячейку' }),
    );
    expect(screen.getByLabelText(label).textContent).toBe('[0,0]');
    rerender(show(true));
    rerender(show(true, 2));
    expect(screen.queryByLabelText(label)).toBeNull();
    onSet.mockClear();
    onChange.mockClear();

    fireEvent.click(
      screen.getByRole('button', { name: 'Выделить вторую ячейку извне' }),
    );
    rerender(show(false, 2));
    expect(screen.getByLabelText(label).textContent).toBe('[0,1]');
    rerender(show(false, 2));
    expect(onSet).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('сбрасывает внешний выбор ровно один раз при новой странице одновременно с закрытием', () => {
    const onSet = vi.fn();
    const onChange = vi.fn();
    const show = (overlay = false, page = 1) => (
      <Table
        resetOnViewChange
        overlay={overlay}
        page={page}
        onSet={onSet}
        onChange={onChange}
      />
    );
    const { rerender } = render(show());
    rerender(show(true));
    fireEvent.click(
      screen.getByRole('button', { name: 'Выделить вторую ячейку извне' }),
    );
    expect(screen.queryByLabelText(label)).toBeNull();
    expect(onSet).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();

    rerender(show(false, 2));
    expect(screen.getByLabelText(label).textContent).toBe('null');
    expect(onSet.mock.calls).toEqual([[EMPTY_SELECTION]]);
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
    rerender(show(false, 2));
    expect(onSet.mock.calls).toEqual([[EMPTY_SELECTION]]);
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
  });

  it('сообщает об одном сбросе неконтролируемого выбора, если страница изменилась при закрытии', () => {
    const onSet = vi.fn();
    const onChange = vi.fn();
    const show = (overlay = false, page = 1) => (
      <Table
        resetOnViewChange
        controlled={false}
        overlay={overlay}
        page={page}
        onSet={onSet}
        onChange={onChange}
      />
    );
    const { rerender } = render(show());
    fireEvent.click(
      screen.getByRole('button', { name: 'Выделить первую ячейку' }),
    );
    expect(screen.getByLabelText(label).textContent).toBe('[0,0]');
    onChange.mockClear();

    rerender(show(true));
    expect(screen.queryByLabelText(label)).toBeNull();
    expect(onChange).not.toHaveBeenCalled();

    rerender(show(false, 2));
    expect(screen.getByLabelText(label).textContent).toBe('null');
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
    rerender(show(false, 2));
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
    expect(onSet).not.toHaveBeenCalled();
  });

  it.each([false, true])(
    'сохраняет внешний выбор и подсветку без сброса при смене страницы под оверлеем, задан под оверлеем=%s',
    (setWhileHidden) => {
      const onSet = vi.fn();
      const onChange = vi.fn();
      const onHighlightSet = vi.fn();
      const onHighlightChange = vi.fn();
      const show = (overlay = false, page = 1) => (
        <Table
          resetOnViewChange={false}
          overlay={overlay}
          page={page}
          onSet={onSet}
          onChange={onChange}
          highlightState={[0, onHighlightSet]}
          onHighlightChange={onHighlightChange}
        />
      );
      const { rerender } = render(show());
      fireEvent.click(
        screen.getByRole('button', { name: 'Выделить первую ячейку' }),
      );
      expect(screen.getByLabelText(label).textContent).toBe('[0,0]');
      onSet.mockClear();
      onChange.mockClear();

      rerender(show(true, 2));
      expect(screen.queryByLabelText(label)).toBeNull();
      if (setWhileHidden) {
        fireEvent.click(
          screen.getByRole('button', { name: 'Выделить вторую ячейку извне' }),
        );
      }
      rerender(show(false, 3));

      expect(screen.getByLabelText(label).textContent).toBe(
        setWhileHidden ? '[0,1]' : '[0,0]',
      );
      expect(onSet).not.toHaveBeenCalled();
      expect(onChange).not.toHaveBeenCalled();
      expect(onHighlightSet).not.toHaveBeenCalled();
      expect(onHighlightChange).not.toHaveBeenCalled();
    },
  );
});

describe('Подсветка строки TableCanvas с заменяющим оверлеем', () => {
  it.each([
    { title: 'под оверлеем', closeWithNewPage: false },
    { title: 'при закрытии оверлея', closeWithNewPage: true },
  ])(
    'один раз сообщает о сбросе неконтролируемой подсветки $title',
    ({ closeWithNewPage }) => {
      const onHighlightChange = vi.fn();
      const onSet = vi.fn();
      const onChange = vi.fn();
      const show = (overlay = false, page = 1) => (
        <Table
          resetOnViewChange
          controlled={false}
          overlay={overlay}
          page={page}
          onSet={onSet}
          onChange={onChange}
          onHighlightChange={onHighlightChange}
        />
      );
      const { rerender } = render(show());
      fireEvent(
        screen.getByRole('button', { name: 'Подсветить первую строку' }),
        new MouseEvent('pointerdown', { bubbles: true, button: 0 }),
      );
      expect(onHighlightChange.mock.calls).toEqual([
        [{ index: 0, row: firstRow }],
      ]);
      onHighlightChange.mockClear();

      rerender(show(true));
      expect(onHighlightChange).not.toHaveBeenCalled();
      rerender(show(!closeWithNewPage, 2));
      expect(onHighlightChange.mock.calls).toEqual([
        [{ index: undefined, row: undefined }],
      ]);

      rerender(show(!closeWithNewPage, 2));
      rerender(show(!closeWithNewPage, 3));
      rerender(show(false, 4));
      expect(onHighlightChange.mock.calls).toEqual([
        [{ index: undefined, row: undefined }],
      ]);
    },
  );

  it('не сообщает о сбросе, если строка не была подсвечена', () => {
    const onHighlightChange = vi.fn();
    const onSet = vi.fn();
    const onChange = vi.fn();
    const show = (overlay = false, page = 1) => (
      <Table
        resetOnViewChange
        overlay={overlay}
        page={page}
        onSet={onSet}
        onChange={onChange}
        onHighlightChange={onHighlightChange}
      />
    );
    const { rerender } = render(show());
    rerender(show(true, 2));
    rerender(show(false, 3));
    expect(onHighlightChange).not.toHaveBeenCalled();
  });

  it('один раз запрашивает сброс controlled-подсветки, пока значение удерживает потребитель', () => {
    const onHighlightSet = vi.fn();
    const onHighlightChange = vi.fn();
    const onSet = vi.fn();
    const onChange = vi.fn();
    const show = (overlay = false, page = 1) => (
      <Table
        resetOnViewChange
        overlay={overlay}
        page={page}
        onSet={onSet}
        onChange={onChange}
        highlightState={[0, onHighlightSet]}
        onHighlightChange={onHighlightChange}
      />
    );
    const { rerender } = render(show());
    rerender(show(true, 2));
    expect(onHighlightSet.mock.calls).toEqual([[undefined]]);
    expect(onHighlightChange.mock.calls).toEqual([
      [{ index: undefined, row: undefined }],
    ]);

    rerender(show(true, 3));
    rerender(show(false, 4));
    expect(onHighlightSet.mock.calls).toEqual([[undefined]]);
    expect(onHighlightChange.mock.calls).toEqual([
      [{ index: undefined, row: undefined }],
    ]);
  });

  it('не сообщает о сбросе неконтролируемого выбора и подсветки при закрытии оверлея с отключённым сбросом', () => {
    const onHighlightChange = vi.fn();
    const onSet = vi.fn();
    const onChange = vi.fn();
    const show = (overlay = false, page = 1) => (
      <Table
        resetOnViewChange={false}
        controlled={false}
        overlay={overlay}
        page={page}
        onSet={onSet}
        onChange={onChange}
        onHighlightChange={onHighlightChange}
      />
    );
    const { rerender } = render(show());
    fireEvent(
      screen.getByRole('button', { name: 'Подсветить первую строку' }),
      new MouseEvent('pointerdown', { bubbles: true, button: 0 }),
    );
    expect(onHighlightChange.mock.calls).toEqual([
      [{ index: 0, row: firstRow }],
    ]);
    expect(screen.getByLabelText(label).textContent).toBe('[0,0]');
    onHighlightChange.mockClear();
    onChange.mockClear();

    rerender(show(true, 2));
    rerender(show(false, 3));
    expect(screen.getByLabelText(label).textContent).toBe('null');
    expect(onHighlightChange).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
    expect(onSet).not.toHaveBeenCalled();
  });
});

describe('Выделение TableCanvas без заменяющего оверлея', () => {
  const criteriaChanges: [
    string,
    Pick<Config, 'sorting' | 'filtering'> & { page?: number },
  ][] = [
    [
      'сортировки',
      {
        sorting: {
          state: [[{ columnKey: 'name', direction: 'DESC' }], vi.fn()],
        },
      },
    ],
    ['фильтра', { filtering: { state: [{ name: firstRow.name }, vi.fn()] } }],
    ['страницы', { page: 2 }],
  ];

  const cases = criteriaChanges.flatMap(([criterion, criteria]) =>
    [
      { resetOnViewChange: true, resets: true },
      { resetOnViewChange: false, resets: false },
      { resetOnViewChange: undefined, resets: false },
    ].map((mode) => ({ criterion, criteria, ...mode })),
  );

  it.each(cases)(
    'обрабатывает смену $criterion, resetOnViewChange=$resetOnViewChange',
    ({ criteria, resetOnViewChange, resets }) => {
      const onSet = vi.fn();
      const onChange = vi.fn();
      const show = (props: typeof criteria = {}) => (
        <Table
          controlled={false}
          pagination={criteria.page !== undefined}
          resetOnViewChange={resetOnViewChange}
          onSet={onSet}
          onChange={onChange}
          {...props}
        />
      );
      const { rerender } = render(show());
      fireEvent.click(
        screen.getByRole('button', { name: 'Выделить первую ячейку' }),
      );
      expect(screen.getByLabelText(label).textContent).toBe('[0,0]');
      onChange.mockClear();

      rerender(show(criteria));
      expect(screen.getByLabelText(label).textContent).toBe(
        resets ? 'null' : '[0,0]',
      );
      expect(onChange.mock.calls).toEqual(resets ? [[EMPTY_SELECTION]] : []);
      rerender(show(criteria));
      expect(onChange.mock.calls).toEqual(resets ? [[EMPTY_SELECTION]] : []);
      expect(onSet).not.toHaveBeenCalled();
    },
  );
});

async function openRowOverlay(
  container: HTMLElement,
  row: unknown,
  kind: string,
) {
  const onOpen = vi.fn();
  const onClose = vi.fn();
  const detail = {
    x: 10,
    y: 10,
    width: 20,
    height: 20,
    originId: 'action',
    priority: CANVAS_PORTAL_PRIORITY.NODE,
    tooltipContext: { column: { id: 'name' }, rowInd: 0, row },
    ...(kind === 'Popover'
      ? { popoverFromNode: { content: 'Действие', onOpen, onClose } }
      : {
          dropdownFromNode: {
            items: [{ value: 1, label: 'Действие' }],
            onOpen,
            onClose,
          },
        }),
  };
  const target = container.querySelector(`.${tableClassNames.tableContainer}`);
  await waitFor(() => {
    act(() => dispatchCanvasPortalClick(detail, target));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
  return onClose;
}

describe('Ключ строки Popover и Dropdown в TableCanvas', () => {
  it.each([
    { kind: 'Popover', fallback: false },
    { kind: 'Popover', fallback: true },
    { kind: 'Dropdown', fallback: false },
    { kind: 'Dropdown', fallback: true },
  ])(
    '$kind использует прежнее сравнение строк при заданном cellsSelection.rowKeyGetter, fallback=$fallback',
    async ({ kind, fallback }) => {
      const row = { id: 1, name: 'Первая строка' };
      const cellsRowKey = (item: typeof row) => item.name;
      const overlayRowKey = (item: typeof row) => item.id;
      const show = (item: typeof row) => (
        <TableCanvas
          rows={[item]}
          columnConfig={[{ key: 'name', name: 'Название', width: 120 }]}
          tableConfig={{
            cellsSelection: { rowKeyGetter: cellsRowKey },
            mergeCells: fallback ? { rowKeyGetter: overlayRowKey } : undefined,
          }}
        />
      );
      const { rerender, container } = render(show(row));
      const onClose = await openRowOverlay(container, row, kind);

      rerender(show({ id: 1, name: fallback ? 'Новое название' : row.name }));
      expect(onClose).toHaveBeenCalledTimes(fallback ? 0 : 1);
      rerender(show({ id: 2, name: 'Другая строка' }));
      expect(onClose).toHaveBeenCalledTimes(1);
    },
  );

  it('сравнивает групповые строки, не вызывая ключ редактирования на служебных данных', async () => {
    const row = { identity: { id: 1 }, name: 'Первая группа' };
    const getEditingKey = vi.fn((item: typeof row) => item.identity.id);
    const groupRowReplaceTo = vi.fn((group: GroupRow<typeof row>) => group);
    const groupByState: [string[], () => void] = [['name'], vi.fn()];
    const show = (name: string) => (
      <TableCanvas
        rows={[{ ...row, name }]}
        columnConfig={[{ key: 'name', name: 'Название', width: 120 }]}
        tableConfig={{
          rowsGrouping: {
            groupByState,
            rowKeyGetter: (item) => item.identity.id,
            groupRowReplaceTo,
          },
          editing: { rowKeyGetter: getEditingKey, onRowsChange: undefined },
          cellsSelection: { rowKeyGetter: (item) => item.identity.id },
        }}
      />
    );
    const { rerender, container } = render(show(row.name));
    const group = groupRowReplaceTo.mock.lastCall?.[0];
    expect(group).toBeDefined();
    const onClose = await openRowOverlay(container, group, 'Popover');
    getEditingKey.mockClear();

    rerender(show(row.name));
    expect(onClose).not.toHaveBeenCalled();
    rerender(show('Другая группа'));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(getEditingKey).not.toHaveBeenCalled();
  });
});
