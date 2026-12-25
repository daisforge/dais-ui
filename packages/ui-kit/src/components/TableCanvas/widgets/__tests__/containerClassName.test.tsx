import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { TableCanvas } from '../../TableCanvas';
import type { TableConfig } from '../../types';

vi.mock('@ui-kit/components/TableGlide/TableGlide', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  TableGlide: () => null,
}));

vi.stubGlobal(
  'ResizeObserver',
  // Vitest 4+ вызывает реализацию мока через new, поэтому нужен класс, а не стрелочная функция
  vi.fn(
    class {
      observe = vi.fn();

      unobserve = vi.fn();

      disconnect = vi.fn();
    },
  ),
);

type Row = { id: number; task: string };

const ROWS: Row[] = [{ id: 1, task: 'a' }];

const renderTable = (
  tableConfig: TableConfig<Row, unknown, number, Record<string, unknown>>,
) => {
  const { container } = render(
    <TableCanvas
      tableConfig={tableConfig}
      columnConfig={[{ key: 'task', name: 'Задача' }]}
      rows={ROWS}
    />,
  );
  const root = container.querySelector<HTMLElement>('.rdg-container-all');
  if (!root) throw new Error('контейнер таблицы не отрисован');
  return root;
};

describe('tableConfig.containerClassName', () => {
  afterEach(cleanup);

  it('добавляет класс корню, на который ложатся containerStyle и containerCss', () => {
    const root = renderTable({
      containerClassName: 'my-table',
      containerStyle: { height: '300px' },
      containerCss: { cursor: 'wait' },
    });

    expect(root.classList).toContain('my-table');
    expect(root.classList).toContain('rows-view-container-all');
    expect(root.style.height).toBe('300px');
    // Устаревший containerCss продолжает работать на том же элементе
    expect(getComputedStyle(root).cursor).toBe('wait');
  });

  it('без containerClassName оставляет прежний набор классов', () => {
    const root = renderTable({});

    // Остальные классы — сгенерированные styled-components и CSS-модулем
    expect(
      Array.from(root.classList).filter((name) =>
        name.endsWith('container-all'),
      ),
    ).toEqual(['rdg-container-all', 'rows-view-container-all']);
    expect(root.classList).not.toContain('undefined');
  });
});
