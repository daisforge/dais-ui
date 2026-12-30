import type { GridColumn } from '@daisforge/glide-data-grid';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import React, { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { TableGlide } from '../TableGlide';
import type { TableGlideProps } from '../types';

type EditorProps = {
  className?: string;
  columns?: GridColumn[];
  onColumnResize?: (
    column: GridColumn,
    newSize: number,
    columnIndex: number,
    newSizeWithGrow: number,
  ) => void;
  onColumnResizeStart?: (
    column: GridColumn,
    newSize: number,
    columnIndex: number,
    newSizeWithGrow: number,
  ) => void;
  onColumnResizeEnd?: (
    column: GridColumn,
    newSize: number,
    columnIndex: number,
    newSizeWithGrow: number,
  ) => void;
  autoSizeColumnScope?: 'visible' | 'all';
  // TableGlide преобразует публичный boolean-проп в список индексов
  // выбранных колонок для внутреннего DataEditor.
  autoSizeColumnSelection?: number[];
};

vi.mock('../styled', async (importOriginal) => {
  const { forwardRef } = await import('react');
  const MockDataEditor = forwardRef<HTMLDivElement, EditorProps>(
    (props, _ref) => (
      <div className={props.className} data-testid="data-editor">
        <output data-testid="auto-size-column-scope">
          {props.autoSizeColumnScope}
        </output>
        <output data-testid="column-widths">
          {props.columns
            ?.map((column) => ('width' in column ? column.width : undefined))
            .join(',')}
        </output>
        {props.columns?.map((column, columnIndex) => (
          <React.Fragment key={column.id}>
            <button
              type="button"
              aria-label={`начать изменение колонки ${column.id}`}
              onClick={() =>
                props.onColumnResizeStart?.(
                  column,
                  'width' in column ? column.width : 100,
                  columnIndex,
                  'width' in column ? column.width : 100,
                )
              }
            />
            <button
              type="button"
              aria-label={`начать изменение колонки ${column.id} с другим индексом`}
              onClick={() =>
                props.onColumnResizeStart?.(
                  column,
                  'width' in column ? column.width : 100,
                  columnIndex + 1,
                  'width' in column ? column.width : 100,
                )
              }
            />
            <button
              type="button"
              aria-label={`начать изменение колонки ${column.id} с grow`}
              onClick={() => {
                const width = 'width' in column ? column.width : 100;
                props.onColumnResizeStart?.(
                  column,
                  width,
                  columnIndex,
                  width + 30,
                );
              }}
            />
            {[150, 160, 220].map((width) => (
              <button
                key={width}
                type="button"
                aria-label={`изменить колонку ${column.id} на ${width}px`}
                onClick={() =>
                  props.onColumnResize?.(column, width, columnIndex, width)
                }
              />
            ))}
            {columnIndex === 0 && (
              <button
                type="button"
                aria-label="изменить выбранные колонки одним событием"
                onClick={() => {
                  props.onColumnResize?.(column, 150, 0, 150);
                  const second = props.columns?.[1];
                  if (second) {
                    const isFixedWidth =
                      'minWidth' in second &&
                      second.minWidth !== undefined &&
                      second.minWidth === second.maxWidth;
                    const width =
                      isFixedWidth && 'width' in second ? second.width : 160;
                    props.onColumnResize?.(second, width, 1, width);
                  }
                  const third = props.columns?.[2];
                  if (third) props.onColumnResize?.(third, 170, 2, 170);
                }}
              />
            )}
            {columnIndex === 0 && (
              <button
                type="button"
                aria-label="асинхронно подобрать выбранные колонки"
                onClick={async () => {
                  props.onColumnResize?.(column, 150, 0, 150);
                  await Promise.resolve();
                  const second = props.columns?.[1];
                  if (second) props.onColumnResize?.(second, 160, 1, 160);
                  await Promise.resolve();
                  const third = props.columns?.[2];
                  if (third) props.onColumnResize?.(third, 170, 2, 170);
                }}
              />
            )}
            <button
              type="button"
              aria-label={`завершить изменение колонки ${column.id}`}
              onClick={() =>
                props.onColumnResizeEnd?.(
                  column,
                  'width' in column ? column.width : 100,
                  columnIndex,
                  'width' in column ? column.width : 100,
                )
              }
            />
          </React.Fragment>
        ))}
      </div>
    ),
  );
  MockDataEditor.displayName = 'MockDataEditor';

  return {
    ...(await importOriginal<typeof import('../styled')>()),
    StyledGlideDataEditor: MockDataEditor,
  };
});

type Row = Record<string, unknown>;
type Column = TableGlideProps<Row, unknown>['columns'][number];

const createColumns = (): Column[] =>
  [
    { id: 'a', title: 'A', width: 100 },
    { id: 'b', title: 'B', width: 100 },
    { id: 'c', title: 'C', width: 100 },
  ] as Column[];

function ControlledTableWithSelectedColumns() {
  const [columns, setColumns] = useState(createColumns);
  const selectedColumnIndexes = [0, 1, 2];

  const handleColumnResize: NonNullable<
    TableGlideProps<Row, unknown>['onColumnResize']
  > = (_column, width) => {
    // Имитируем массовый resize потребителя: обновляются все выбранные колонки.
    setColumns((current) =>
      current.map((column, index) =>
        selectedColumnIndexes.includes(index) ? { ...column, width } : column,
      ),
    );
  };

  return (
    <TableGlide
      columns={columns}
      rows={[]}
      autoSizeColumnScope="all"
      autoSizeSelectedColumns
      onColumnResize={handleColumnResize}
      resizableColumn
    />
  );
}

function ControlledTableWithFixedSelectedColumn({
  onResize,
}: {
  onResize: NonNullable<TableGlideProps<Row, unknown>['onColumnResize']>;
}) {
  const [columns, setColumns] = useState(() =>
    createColumns().map((column) =>
      column.id === 'b' ? { ...column, minWidth: 100, maxWidth: 100 } : column,
    ),
  );

  const handleColumnResize: NonNullable<
    TableGlideProps<Row, unknown>['onColumnResize']
  > = (resizedColumn, width, columnIndex, newSizeWithGrow) => {
    onResize(resizedColumn, width, columnIndex, newSizeWithGrow);
    setColumns((current) =>
      current.map((column) =>
        column.id === resizedColumn.id ? { ...column, width } : column,
      ),
    );
  };

  return (
    <TableGlide
      columns={columns}
      rows={[]}
      autoSizeColumnScope="all"
      autoSizeSelectedColumns
      onColumnResize={handleColumnResize}
      resizableColumn
    />
  );
}

function ControlledTableWithWidthLimit() {
  const [columns, setColumns] = useState(createColumns);

  const handleColumnResize: NonNullable<
    TableGlideProps<Row, unknown>['onColumnResize']
  > = (resizedColumn, width) => {
    if (resizedColumn.id !== 'a') return;

    // Имитируем потребителя, который ограничивает ширину колонки сверху.
    setColumns((current) =>
      current.map((column) =>
        column.id === 'a' ? { ...column, width: Math.min(width, 150) } : column,
      ),
    );
  };

  return (
    <TableGlide
      columns={columns}
      rows={[]}
      onColumnResize={handleColumnResize}
      resizableColumn
    />
  );
}

function ControlledTableWithAsyncAutoSize() {
  const [columns, setColumns] = useState(createColumns);

  return (
    <TableGlide
      columns={columns}
      rows={[]}
      autoSizeColumnScope="all"
      autoSizeSelectedColumns
      onColumnResize={(column, width) =>
        setColumns((current) =>
          current.map((item) =>
            item.id === column.id ? { ...item, width } : item,
          ),
        )
      }
    />
  );
}

function ControlledTableWithAutoSize() {
  const [columns, setColumns] = useState(createColumns);
  return (
    <TableGlide
      columns={columns}
      rows={[]}
      autoSizeColumnScope="all"
      onColumnResize={(resized, width) =>
        setColumns((current) =>
          current.map((column) =>
            column.id === resized.id ? { ...column, width } : column,
          ),
        )
      }
      resizableColumn
    />
  );
}

describe('TableGlide — обновление ширины выбранных колонок', () => {
  it('передаёт текущую ширину в Start при двух drag без обновления props', () => {
    const onStart = vi.fn();
    render(
      <TableGlide
        columns={createColumns()}
        rows={[]}
        resizableColumn
        onColumnResizeStart={onStart}
      />,
    );
    for (const width of [150, 220]) {
      fireEvent.click(
        screen.getByRole('button', { name: 'начать изменение колонки a' }),
      );
      fireEvent.click(
        screen.getByRole('button', {
          name: `изменить колонку a на ${width}px`,
        }),
      );
      fireEvent.click(
        screen.getByRole('button', { name: 'завершить изменение колонки a' }),
      );
    }
    expect(onStart.mock.calls.map((call) => [call[1], call[3]])).toEqual([
      [100, 100],
      [150, 150],
    ]);
  });

  it('не вызывает End без предшествующего resize, если Glide не вызвал Start', () => {
    const onEnd = vi.fn();
    render(
      <TableGlide
        columns={createColumns()}
        rows={[]}
        resizableColumn
        onColumnResizeEnd={onEnd}
      />,
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'завершить изменение колонки c' }),
    );
    expect(onEnd).not.toHaveBeenCalled();
    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку c на 150px' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'завершить изменение колонки c' }),
    );
    expect(onEnd).toHaveBeenCalledOnce();
    fireEvent.click(
      screen.getByRole('button', { name: 'завершить изменение колонки c' }),
    );
    expect(onEnd).toHaveBeenCalledOnce();
  });

  it('сохраняет отдельный аргумент grow и исходную колонку события Start', () => {
    const onStart = vi.fn();
    const columns = createColumns();
    render(
      <TableGlide
        columns={columns}
        rows={[]}
        resizableColumn
        onColumnResizeStart={onStart}
      />,
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'начать изменение колонки a с grow' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку a на 150px' }),
    );
    expect(onStart).toHaveBeenCalledWith(columns[0], 100, 0, 130);
  });

  it('не принимает результат прошлого автоподбора за движение в новом клике без Start', () => {
    const onEnd = vi.fn();
    render(
      <TableGlide
        columns={createColumns()}
        rows={[]}
        resizableColumn
        onColumnResizeEnd={onEnd}
      />,
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку c на 150px' }),
    );
    fireEvent.pointerDown(screen.getByTestId('data-editor'), { button: 0 });
    fireEvent.click(
      screen.getByRole('button', { name: 'завершить изменение колонки c' }),
    );
    expect(onEnd).not.toHaveBeenCalled();
  });

  it('не вызывает resize и не сохраняет локальную ширину фиксированной колонки', () => {
    const onResize = vi.fn();
    const columns = createColumns().map((column) =>
      column.id === 'a' ? { ...column, minWidth: 100, maxWidth: 100 } : column,
    );
    render(
      <TableGlide
        columns={columns}
        rows={[]}
        resizableColumn
        onColumnResize={onResize}
      />,
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку a на 150px' }),
    );
    expect(onResize).not.toHaveBeenCalled();
    expect(screen.getByTestId('column-widths').textContent).toBe('100,100,100');
  });

  it('пропускает фиксированную колонку при массовом автоподборе выбранных', () => {
    const onResize = vi.fn();
    render(<ControlledTableWithFixedSelectedColumn onResize={onResize} />);
    fireEvent.click(
      screen.getByRole('button', {
        name: 'изменить выбранные колонки одним событием',
      }),
    );

    expect(onResize).toHaveBeenCalledTimes(2);
    expect(onResize).not.toHaveBeenCalledWith(
      expect.objectContaining({ id: 'b' }),
      100,
      1,
      100,
    );
    expect(screen.getByTestId('column-widths').textContent).toBe('150,100,170');
  });

  beforeEach(() => {
    // jsdom не рисует canvas; тест проверяет связь callback и обновлённых props.
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('сохраняет обе ширины при обновлении props между результатами автоподбора', () => {
    render(<ControlledTableWithAutoSize />);
    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку a на 150px' }),
    );
    expect(screen.getByTestId('column-widths').textContent).toBe('150,100,100');
    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку b на 160px' }),
    );
    expect(screen.getByTestId('column-widths').textContent).toBe('150,160,100');
  });

  it('передаёт область автоподбора в Glide DataEditor', () => {
    render(
      <TableGlide
        columns={createColumns()}
        rows={[]}
        autoSizeColumnScope="all"
      />,
    );

    expect(screen.getByTestId('auto-size-column-scope').textContent).toBe(
      'all',
    );
  });

  it('после повторного resize отображает последние ширины всего выбранного набора', () => {
    render(<ControlledTableWithSelectedColumns />);

    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку a на 150px' }),
    );
    expect(screen.getByTestId('column-widths').textContent).toBe('150,150,150');

    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку b на 220px' }),
    );
    expect(screen.getByTestId('column-widths').textContent).toBe('220,220,220');
  });

  it('сохраняет управляемые ширины при массовом автоподборе в режиме all', () => {
    render(<ControlledTableWithSelectedColumns />);
    fireEvent.click(
      screen.getByRole('button', {
        name: 'изменить выбранные колонки одним событием',
      }),
    );
    expect(screen.getByTestId('column-widths').textContent).toBe('170,170,170');
  });

  it('обрабатывает последовательные асинхронные результаты автоподбора', async () => {
    expect(() => {
      render(<ControlledTableWithAsyncAutoSize />);
    }).not.toThrow();

    await act(async () => {
      fireEvent.click(
        screen.getByRole('button', {
          name: 'асинхронно подобрать выбранные колонки',
        }),
      );
    });

    expect(screen.getByTestId('column-widths').textContent).toBe('150,160,170');
  });

  it('сохраняет разные результаты автоподбора после завершённого перетаскивания', async () => {
    render(<ControlledTableWithAutoSize />);
    for (const name of [
      'начать изменение колонки a',
      'изменить колонку a на 220px',
      'завершить изменение колонки a',
      'начать изменение колонки a',
      'завершить изменение колонки a',
      'начать изменение колонки a',
      'завершить изменение колонки a',
    ]) {
      fireEvent.click(screen.getByRole('button', { name }));
    }
    expect(screen.getByTestId('column-widths').textContent).toBe('220,100,100');
    await act(async () => {
      fireEvent.click(
        screen.getByRole('button', {
          name: 'асинхронно подобрать выбранные колонки',
        }),
      );
    });
    expect(screen.getByTestId('column-widths').textContent).toBe('150,160,170');
  });

  it('сохраняет локальную ширину после скрытия и повторного показа колонки', () => {
    const columns = createColumns();
    const { rerender } = render(
      <TableGlide columns={columns} rows={[]} resizableColumn />,
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку a на 150px' }),
    );
    expect(screen.getByTestId('column-widths').textContent).toBe('150,100,100');

    rerender(
      <TableGlide columns={columns.slice(1)} rows={[]} resizableColumn />,
    );
    expect(screen.getByTestId('column-widths').textContent).toBe('100,100');

    rerender(<TableGlide columns={columns} rows={[]} resizableColumn />);
    expect(screen.getByTestId('column-widths').textContent).toBe('150,100,100');
  });

  it('находит исходную ширину по id, если индекс колонки не совпал', () => {
    const columns = createColumns().map((column) =>
      column.id === 'b' ? { ...column, width: 120 } : column,
    );
    render(<TableGlide columns={columns} rows={[]} resizableColumn />);

    fireEvent.click(
      screen.getByRole('button', {
        name: 'начать изменение колонки a с другим индексом',
      }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку a на 150px' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'завершить изменение колонки a' }),
    );

    expect(screen.getByTestId('column-widths').textContent).toBe('150,120,100');
  });

  it('после окончания resize показывает ширину, ограниченную потребителем', () => {
    render(<ControlledTableWithWidthLimit />);

    fireEvent.click(
      screen.getByRole('button', { name: 'начать изменение колонки a' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку a на 160px' }),
    );
    expect(screen.getByTestId('column-widths').textContent).toBe('160,100,100');

    fireEvent.click(
      screen.getByRole('button', { name: 'завершить изменение колонки a' }),
    );
    expect(screen.getByTestId('column-widths').textContent).toBe('150,100,100');
  });

  it('не применяет промежуточные props до окончания drag', () => {
    const initialColumns = createColumns();
    const { rerender } = render(
      <TableGlide columns={initialColumns} rows={[]} resizableColumn />,
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'начать изменение колонки a' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку a на 160px' }),
    );

    rerender(
      <TableGlide
        columns={initialColumns.map((column, index) =>
          index === 0 ? { ...column, width: 140 } : column,
        )}
        rows={[]}
        resizableColumn
      />,
    );
    expect(screen.getByTestId('column-widths').textContent).toBe('160,100,100');

    fireEvent.click(
      screen.getByRole('button', { name: 'завершить изменение колонки a' }),
    );
    expect(screen.getByTestId('column-widths').textContent).toBe('140,100,100');
  });

  it('сохраняет внешние callbacks начала и конца изменения ширины', () => {
    const columns = createColumns();
    const onResizeStart = vi.fn();
    const onResizeEnd = vi.fn();

    render(
      <TableGlide
        columns={columns}
        rows={[]}
        onColumnResizeStart={onResizeStart}
        onColumnResizeEnd={onResizeEnd}
        resizableColumn
      />,
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'начать изменение колонки a' }),
    );
    expect(onResizeStart).not.toHaveBeenCalled();
    fireEvent.click(
      screen.getByRole('button', { name: 'завершить изменение колонки a' }),
    );
    expect(onResizeEnd).not.toHaveBeenCalled();
    fireEvent.click(
      screen.getByRole('button', { name: 'начать изменение колонки a' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'изменить колонку a на 150px' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'завершить изменение колонки a' }),
    );

    expect(onResizeStart).toHaveBeenCalledOnce();
    expect(onResizeEnd).toHaveBeenCalledOnce();
  });
});
