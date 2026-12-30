import { act, cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { TableCanvas } from '../../TableCanvas';

const glideProps = vi.hoisted(() => [] as Record<string, unknown>[]);

vi.mock('@ui-kit/components/TableGlide/TableGlide', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  TableGlide: (props: Record<string, unknown>) => {
    glideProps.push(props);
    return null;
  },
}));

type Row = { id: number; value: string };

const ROWS: Row[] = [{ id: 1, value: 'тест' }];
const COLUMNS = [{ key: 'value', name: 'Значение' }];

const table = (
  autoSizeColumnScope?: 'visible' | 'all',
  resizeEvents: {
    onColumnResizeStart?: () => void;
    onColumnResizeEnd?: () => void;
  } = {},
  autoSizeSelectedColumns?: boolean,
) => (
  <TableCanvas
    tableConfig={{
      autoSizeColumnScope,
      autoSizeSelectedColumns,
      className: undefined,
      columnSelect: 'none',
      minColumnWidth: 50,
      maxColumnWidth: 500,
      maxColumnAutoWidth: undefined,
      onVisibleRegionChanged: undefined,
      onHeaderClicked: undefined,
      onItemHovered: undefined,
      trapFocus: undefined,
      onColumnResize: undefined,
      onColumnResizeStart: resizeEvents.onColumnResizeStart,
      onColumnResizeEnd: resizeEvents.onColumnResizeEnd,
    }}
    columnConfig={COLUMNS}
    rows={ROWS}
  />
);

const renderTable = (scope?: 'visible' | 'all') => render(table(scope));

describe('tableConfig.autoSizeColumnScope', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'ResizeObserver',
      vi.fn(
        class {
          observe = vi.fn();
          unobserve = vi.fn();
          disconnect = vi.fn();
        },
      ),
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    glideProps.length = 0;
  });

  it('передаёт режим all в TableGlide', async () => {
    await act(async () => {
      renderTable('all');
    });

    expect(glideProps.at(-1)?.['autoSizeColumnScope']).toBe('all');
  });

  it('без настройки не задаёт область, чтобы Glide использовал default visible', () => {
    renderTable();

    expect(glideProps.at(-1)?.['autoSizeColumnScope']).toBeUndefined();
  });

  it('передаёт настройку массового автоподбора в TableGlide', () => {
    render(table(undefined, {}, true));
    expect(glideProps.at(-1)?.['autoSizeSelectedColumns']).toBe(true);
  });

  it('передаёт изменения области без перемонтирования таблицы', () => {
    const { rerender } = renderTable('visible');
    expect(glideProps.at(-1)?.['autoSizeColumnScope']).toBe('visible');
    rerender(table('all'));
    expect(glideProps.at(-1)?.['autoSizeColumnScope']).toBe('all');
    rerender(table('visible'));
    expect(glideProps.at(-1)?.['autoSizeColumnScope']).toBe('visible');
  });

  it('передаёт события начала и окончания ручного ресайза в TableGlide', () => {
    const onColumnResizeStart = vi.fn();
    const onColumnResizeEnd = vi.fn();
    render(table(undefined, { onColumnResizeStart, onColumnResizeEnd }));
    expect(glideProps.at(-1)?.['onColumnResizeStart']).toBe(
      onColumnResizeStart,
    );
    expect(glideProps.at(-1)?.['onColumnResizeEnd']).toBe(onColumnResizeEnd);
  });
});
