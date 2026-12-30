import { type GridSelection } from '@daisforge/glide-data-grid';
import { act, cleanup, render, screen } from '@testing-library/react';
import React, { useRef, useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { EMPTY_SELECTION } from '../hooks/selection/gridSelection';
import { TableGlide } from '../TableGlide';
import type { SelectionSnapshot } from '../hooks/selection/selectionViewTypes';
import type { GlideProps } from '../types';

const captured = vi.hoisted(() => ({
  editor: undefined as GlideProps | undefined,
  focus: vi.fn(),
  renderSelection: vi.fn(
    (selection?: GridSelection) => selection?.current?.cell,
  ),
}));

vi.mock('../styled', async (original) => {
  const { forwardRef, useImperativeHandle } = await import('react');
  const Editor = forwardRef<{ focus: () => void }, GlideProps>((props, ref) => {
    useImperativeHandle(ref, () => ({ focus: captured.focus }), []);
    captured.editor = props;
    captured.renderSelection(props.gridSelection);
    return (
      <div
        data-testid="editor"
        data-regions={props.highlightRegions?.length ?? 0}
      >
        {JSON.stringify(props.gridSelection?.current?.cell ?? null)}
      </div>
    );
  });
  Editor.displayName = 'TestEditor';
  return {
    ...(await original<typeof import('../styled')>()),
    StyledGlideDataEditor: Editor,
  };
});

const rows = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }];
const columns = [
  { id: 'a', title: 'А', width: 100 },
  { id: 'b', title: 'Б', width: 100 },
];
const withService = [
  { id: 'errors', title: '', width: 32, isServiceColumn: true },
  ...columns,
];
const initial: GridSelection = {
  ...EMPTY_SELECTION,
  current: {
    cell: [0, 1],
    range: { x: 0, y: 1, width: 1, height: 2 },
    rangeStack: [{ x: 1, y: 0, width: 1, height: 1 }],
  },
};
const rowKey = (row: (typeof rows)[number]) => row.id;

function Table({
  page = 1,
  controlled = true,
  resetOnViewChange = true,
  revision,
  mounted = true,
  loading = false,
  sorted = false,
  service = false,
  sync,
  external,
  initialSelection = initial,
  focusOnStateChange,
  emit,
}: {
  page?: number;
  controlled?: boolean;
  resetOnViewChange?: boolean;
  revision?: number;
  external?: GridSelection;
  initialSelection?: GridSelection;
  focusOnStateChange?: boolean;
  emit?: (selection: GridSelection) => void;
  mounted?: boolean;
  loading?: boolean;
  sorted?: boolean;
  service?: boolean;
  sync: (value: GridSelection) => void;
}) {
  const history = useRef<SelectionSnapshot<(typeof rows)[number]>>();
  const [selection, setSelection] = useState(initialSelection);
  const records = sorted ? [...rows].reverse() : rows;
  return mounted ? (
    <TableGlide
      rows={records}
      columns={service ? withService : columns}
      gridSelection={controlled ? external ?? selection : undefined}
      onGridSelectionChange={setSelection}
      onSelectionSync={sync}
      onSelectionEmit={emit}
      focusOnStateChange={focusOnStateChange}
      cellsSelectionMode="multi-range-cell"
      outlineEachRange
      selectionView={{
        history,
        criteria: {},
        page,
        resetOnViewChange,
        revision,
        loading,
        rows: loading ? [] : records,
        rowKey,
      }}
    />
  ) : null;
}

describe('TableGlide при смене представления', () => {
  beforeEach(() => {
    captured.focus.mockClear();
    captured.renderSelection.mockClear();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it.each([true, false])(
    'при отключённом сбросе сохраняет диапазоны на другой странице, controlled=%s',
    (controlled) => {
      const sync = vi.fn();
      const emit = vi.fn();
      const show = (
        props: Partial<React.ComponentProps<typeof Table>> = {},
      ) => (
        <Table
          controlled={controlled}
          resetOnViewChange={false}
          sync={sync}
          emit={emit}
          {...props}
        />
      );
      const { rerender } = render(show());
      if (!controlled)
        act(() => captured.editor?.onGridSelectionChange?.(initial));
      expect(captured.editor?.gridSelection).toEqual(initial);
      emit.mockClear();

      rerender(show({ page: 2, revision: 1, loading: true }));
      expect(captured.editor?.gridSelection).toEqual(EMPTY_SELECTION);
      rerender(show({ page: 2, revision: 1, sorted: true }));
      expect(captured.editor?.gridSelection).toEqual(initial);
      expect(emit).not.toHaveBeenCalled();

      rerender(
        show({ page: 2, revision: 1, sorted: true, resetOnViewChange: true }),
      );
      expect(captured.editor?.gridSelection).toEqual(initial);
      expect(emit).not.toHaveBeenCalled();
    },
  );

  it('без state не синхронизирует пустое выделение при первом монтировании', () => {
    const sync = vi.fn();
    const table = render(<Table controlled={false} sync={sync} />);
    expect(sync).not.toHaveBeenCalled();
    act(() => captured.editor?.onGridSelectionChange?.(initial));
    table.rerender(<Table controlled={false} sync={sync} mounted={false} />);
    table.rerender(<Table controlled={false} sync={sync} />);
    expect(sync.mock.calls).toEqual([[EMPTY_SELECTION]]);
  });

  it('при отключённом сбросе проверяет границы после ухода служебной колонки', () => {
    const sync = vi.fn();
    const emit = vi.fn();
    const edgeSelection: GridSelection = {
      ...EMPTY_SELECTION,
      current: {
        cell: [2, 0],
        range: { x: 2, y: 0, width: 1, height: 1 },
        rangeStack: [],
      },
    };
    const show = (service: boolean) => (
      <Table
        sync={sync}
        emit={emit}
        service={service}
        initialSelection={edgeSelection}
        resetOnViewChange={false}
      />
    );
    const { rerender } = render(show(true));
    expect(captured.editor?.gridSelection?.current?.cell).toEqual([2, 0]);
    captured.renderSelection.mockClear();
    rerender(show(false));
    expect(
      captured.renderSelection.mock.results.map(({ value }) => value),
    ).not.toContainEqual([2, 0]);
    expect(captured.editor?.gridSelection?.current?.cell).toEqual([1, 0]);
    expect(emit).toHaveBeenCalledOnce();
    expect(emit.mock.calls[0]?.[0].current?.cell).toEqual([1, 0]);
  });

  it('при отключённом сбросе принимает явный внешний выбор для нового запроса', () => {
    const sync = vi.fn();
    const emit = vi.fn();
    const target: GridSelection = {
      ...EMPTY_SELECTION,
      current: {
        cell: [1, 0],
        range: { x: 1, y: 0, width: 1, height: 1 },
        rangeStack: [],
      },
    };
    const { rerender } = render(
      <Table sync={sync} emit={emit} resetOnViewChange={false} />,
    );
    rerender(
      <Table
        sync={sync}
        emit={emit}
        resetOnViewChange={false}
        page={2}
        external={target}
      />,
    );
    expect(captured.editor?.gridSelection).toEqual(target);
    expect(emit).not.toHaveBeenCalled();
  });

  it('возврат строк и новый объект с тем же внешним выбором не перехватывают фокус', () => {
    const sync = vi.fn();
    const table = render(<Table sync={sync} external={initial} />);
    expect(captured.focus).toHaveBeenCalledOnce();
    captured.focus.mockClear();
    captured.renderSelection.mockClear();
    table.rerender(<Table sync={sync} external={initial} loading />);
    table.rerender(<Table sync={sync} external={initial} />);
    table.rerender(<Table sync={sync} external={{ ...initial }} />);
    expect(captured.focus).not.toHaveBeenCalled();
    expect(screen.getByTestId('editor').textContent).toBe('[0,1]');
  });

  it.each([
    { row: 1, focusOnStateChange: true },
    { row: 1, focusOnStateChange: false },
    { row: 10, focusOnStateChange: true },
  ])(
    'проверяет внешний выбор после первой загрузки, строка $row, фокус $focusOnStateChange',
    ({ row, focusOnStateChange }) => {
      const sync = vi.fn();
      const emit = vi.fn();
      const external: GridSelection = {
        ...EMPTY_SELECTION,
        current: {
          cell: [0, row],
          range: { x: 0, y: row, width: 1, height: 1 },
          rangeStack: [],
        },
      };
      const table = render(
        <Table
          sync={sync}
          emit={emit}
          initialSelection={external}
          loading
          focusOnStateChange={focusOnStateChange}
        />,
      );
      expect(screen.getByTestId('editor').textContent).toBe('null');
      expect(captured.focus).not.toHaveBeenCalled();
      table.rerender(
        <Table
          sync={sync}
          emit={emit}
          initialSelection={external}
          focusOnStateChange={focusOnStateChange}
        />,
      );
      const valid = row < rows.length;
      expect(screen.getByTestId('editor').textContent).toBe(
        valid ? '[0,1]' : 'null',
      );
      expect(emit.mock.calls).toEqual(valid ? [] : [[EMPTY_SELECTION]]);
      expect(captured.focus).toHaveBeenCalledTimes(
        valid && focusOnStateChange ? 1 : 0,
      );
    },
  );

  it.each([true, false])(
    'относит выбор до первой загрузки к своему запросу, приложение выбрало для новой страницы: %s',
    (externalChange) => {
      const sync = vi.fn();
      const emit = vi.fn();
      const external: GridSelection | undefined = externalChange
        ? {
            ...EMPTY_SELECTION,
            current: {
              cell: [1, 0],
              range: { x: 1, y: 0, width: 1, height: 1 },
              rangeStack: [],
            },
          }
        : undefined;
      const table = render(<Table sync={sync} emit={emit} loading />);
      table.rerender(
        <Table sync={sync} emit={emit} page={2} loading external={external} />,
      );
      table.rerender(
        <Table sync={sync} emit={emit} page={2} external={external} />,
      );
      expect(screen.getByTestId('editor').textContent).toBe(
        externalChange ? '[1,0]' : 'null',
      );
      expect(emit.mock.calls).toEqual(
        externalChange ? [] : [[EMPTY_SELECTION]],
      );
    },
  );

  it('принимает выбор для нового запроса до прихода повторной загрузки', () => {
    const sync = vi.fn();
    const emit = vi.fn();
    const external: GridSelection = {
      ...EMPTY_SELECTION,
      current: {
        cell: [1, 0],
        range: { x: 1, y: 0, width: 1, height: 1 },
        rangeStack: [],
      },
    };
    const table = render(<Table sync={sync} emit={emit} />);
    table.rerender(<Table sync={sync} emit={emit} page={2} loading />);
    expect(emit.mock.calls).toEqual([[EMPTY_SELECTION]]);
    expect(screen.getByTestId('editor').textContent).toBe('null');

    emit.mockClear();
    table.rerender(
      <Table sync={sync} emit={emit} page={2} loading external={external} />,
    );
    table.rerender(
      <Table sync={sync} emit={emit} page={2} sorted external={external} />,
    );
    expect(screen.getByTestId('editor').textContent).toBe('[1,0]');
    expect(emit).not.toHaveBeenCalled();
  });

  it('клик по скелетону не меняет выбор, заданный из приложения', () => {
    const sync = vi.fn();
    const emit = vi.fn();
    const table = render(
      <Table sync={sync} emit={emit} loading external={EMPTY_SELECTION} />,
    );
    act(() => captured.editor!.onGridSelectionChange!(initial));
    expect(emit).not.toHaveBeenCalled();
    table.rerender(
      <Table sync={sync} emit={emit} loading external={initial} />,
    );
    expect(screen.getByTestId('editor').textContent).toBe('null');
    table.rerender(<Table sync={sync} emit={emit} external={initial} />);
    expect(screen.getByTestId('editor').textContent).toBe('[0,1]');
    expect(emit).not.toHaveBeenCalled();
  });

  it('после замены грида оверлеем очищает выделение и адрес вставки на другой странице', () => {
    const sync = vi.fn();
    const emit = vi.fn();
    const table = render(<Table sync={sync} emit={emit} />);
    expect(screen.getByTestId('editor').textContent).toBe('[0,1]');
    table.rerender(<Table sync={sync} emit={emit} mounted={false} page={2} />);
    table.rerender(<Table sync={sync} emit={emit} page={2} />);
    expect(screen.getByTestId('editor').textContent).toBe('null');
    expect(emit.mock.calls).toEqual([[EMPTY_SELECTION]]);
    table.rerender(<Table sync={sync} emit={emit} page={2} />);
    expect(emit.mock.calls).toEqual([[EMPTY_SELECTION]]);
  });

  it('при возврате грида принимает внешний выбор в новых координатах со служебной колонкой', () => {
    const sync = vi.fn();
    const table = render(<Table sync={sync} />);
    table.rerender(<Table sync={sync} mounted={false} />);
    const target: GridSelection = {
      ...EMPTY_SELECTION,
      current: {
        cell: [2, 0],
        range: { x: 2, y: 0, width: 1, height: 1 },
        rangeStack: [],
      },
    };
    const emit = vi.fn();
    table.rerender(<Table sync={sync} external={target} emit={emit} service />);
    expect(emit).not.toHaveBeenCalled();
    expect(screen.getByTestId('editor').textContent).toBe('[2,0]');
    expect(sync).toHaveBeenLastCalledWith(target);
  });

  it('сохраняет клик в controlled-таблице, которая пересоздаёт строки без ключа на каждом рендере', () => {
    function ControlledTable() {
      const [selection, setSelection] = useState(EMPTY_SELECTION);
      const history = useRef<SelectionSnapshot<(typeof rows)[number]>>();
      const records = rows.map((row) => ({ ...row }));
      return (
        <TableGlide
          rows={records}
          columns={columns}
          gridSelection={selection}
          onGridSelectionChange={setSelection}
          selectionView={{
            history,
            rows: records,
            loading: false,
            resetOnViewChange: true,
            criteria: {},
          }}
        />
      );
    }
    render(<ControlledTable />);
    act(() => captured.editor!.onGridSelectionChange!(initial));
    expect(screen.getByTestId('editor').textContent).toBe('[0,1]');
  });

  it.each(['Command', 'Ctrl', 'Shift'] as const)(
    'не включает массовый автоподбор для столбцов, выбранных с %s, без настройки',
    (modifier) => {
      render(<TableGlide rows={rows} columns={columns} />);
      for (const index of [0, 1]) {
        act(() =>
          captured.editor?.onHeaderClicked?.(index, {
            shiftKey: modifier === 'Shift' && index === 1,
            ctrlKey: modifier === 'Ctrl',
            metaKey: modifier === 'Command',
          } as never),
        );
      }
      expect(captured.editor?.gridSelection?.columns.length).toBe(0);
      expect(captured.editor?.autoSizeColumnSelection).toBeUndefined();
    },
  );

  it('передаёт выбранные столбцы для массового автоподбора при включённой настройке', () => {
    render(<TableGlide rows={rows} columns={columns} autoSizeSelectedColumns />);
    for (const index of [0, 1]) {
      act(() => captured.editor?.onHeaderClicked?.(index, { shiftKey: index === 1 } as never));
    }
    expect(captured.editor?.autoSizeColumnSelection).toEqual([0, 1]);
  });

  it('исключает не изменяемые столбцы из массового автоподбора', () => {
    const resizableColumns = columns.map((column, index) =>
      index === 1 ? { ...column, resizable: false } : column,
    );
    render(
      <TableGlide
        rows={rows}
        columns={resizableColumns}
        autoSizeSelectedColumns
      />,
    );
    for (const index of [0, 1]) {
      act(() =>
        captured.editor?.onHeaderClicked?.(index, { shiftKey: index === 1 } as never),
      );
    }
    expect(captured.editor?.autoSizeColumnSelection).toEqual([0]);
  });

  it('выделение ячеек на всю высоту не включает массовый автоподбор', () => {
    render(
      <TableGlide
        rows={rows}
        columns={columns}
        gridSelection={{
          ...EMPTY_SELECTION,
          current: {
            cell: [0, 0],
            range: { x: 0, y: 0, width: 2, height: rows.length },
            rangeStack: [],
          },
        }}
      />,
    );
    expect(captured.editor?.autoSizeColumnSelection).toBeUndefined();
  });

  it('скрывает выбранные колонки у потребителя на время загрузки и возвращает их после ответа', () => {
    const notify = vi.fn();
    const show = (loading: boolean) => (
      <TableGlide
        rows={rows}
        columns={columns}
        onColumnSelectionChange={notify}
        selectionView={{
          rows,
          loading,
          resetOnViewChange: true,
          rowKey,
          criteria: {},
          history,
        }}
      />
    );
    const history = { current: undefined };
    const table = render(show(false));
    act(() =>
      captured.editor!.onHeaderClicked!(0, {
        shiftKey: false,
        ctrlKey: false,
        metaKey: false,
      } as never),
    );
    expect(notify).toHaveBeenLastCalledWith(['a']);
    table.rerender(show(true));
    expect(notify).toHaveBeenLastCalledWith([]);
    table.rerender(show(false));
    expect(notify).toHaveBeenLastCalledWith(['a']);
  });

  it('не передаёт запись из редактора в строку, занявшую её место после сортировки', () => {
    const edited = vi.fn();
    const history = { current: undefined };
    const show = (records: typeof rows) => (
      <TableGlide
        rows={records}
        columns={columns}
        provideEditor={() => undefined}
        onCellsEdited={edited}
        selectionView={{
          rows: records,
          loading: false,
          resetOnViewChange: true,
          rowKey,
          criteria: {},
          history,
        }}
      />
    );
    const table = render(show(rows));
    const cell = { location: [0, 1] } as never;
    act(() => {
      captured.editor!.provideEditor!(cell);
    });
    table.rerender(show([...rows].reverse()));
    expect(
      captured.editor!.onCellsEdited!([{ location: [0, 1], value: cell }]),
    ).toBe(true);
    expect(edited).not.toHaveBeenCalled();
    act(() => {
      captured.editor!.onFinishedEditing!(undefined, [0, 0]);
      captured.editor!.provideEditor!(cell);
    });
    captured.editor!.onCellsEdited!([{ location: [0, 1], value: cell }]);
    expect(edited).toHaveBeenCalledTimes(1);
  });

  it('после сброса продукт может выделить запись в новых координатах', () => {
    const sync = vi.fn();
    const emit = vi.fn();
    const table = render(<Table sync={sync} emit={emit} />);
    table.rerender(<Table sync={sync} emit={emit} loading service />);
    expect(screen.getByTestId('editor').textContent).toBe('null');
    expect(screen.getByTestId('editor').dataset['regions']).toBe('0');
    table.rerender(<Table sync={sync} emit={emit} sorted service />);
    expect(screen.getByTestId('editor').textContent).toBe('null');
    expect(emit).toHaveBeenCalledTimes(1);
    expect(emit).toHaveBeenLastCalledWith(EMPTY_SELECTION);
    const target: GridSelection = {
      ...EMPTY_SELECTION,
      current: {
        cell: [1, 2],
        range: { x: 1, y: 2, width: 1, height: 1 },
        rangeStack: [],
      },
    };
    table.rerender(
      <Table sync={sync} emit={emit} sorted service external={target} />,
    );
    expect(screen.getByTestId('editor').textContent).toBe('[1,2]');
    expect(sync).toHaveBeenLastCalledWith(target);
    expect(emit).toHaveBeenCalledTimes(1);
  });
});
