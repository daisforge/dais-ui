import { cleanup, render, screen } from '@testing-library/react';
import type { Ref } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { TableCanvas } from './TableCanvas';

vi.mock('./widgets', () => ({
  ControlBlockLazy: () => null,
  TableOrCardsUI: ({
    containerProps: { refTableGlobalContainer },
  }: {
    containerProps: { refTableGlobalContainer: Ref<HTMLDivElement> };
  }) => <div data-testid="clipboard-container" ref={refTableGlobalContainer} />,
}));

const rows = [{ name: 'Первая строка' }];
const columns = [{ key: 'name', name: 'Название', width: 120 }];
const tableConfig = { isLoading: true };

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('TableCanvas во время загрузки', () => {
  it('сохраняет подписки буфера обмена при повторном рендере', () => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();

        disconnect = vi.fn();
      },
    );
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    const table = () => (
      <TableCanvas
        rows={rows}
        columnConfig={columns}
        tableConfig={tableConfig}
      />
    );
    const { rerender, unmount } = render(table());
    const container = screen.getByTestId('clipboard-container');
    const add = vi.spyOn(container, 'addEventListener');
    const remove = vi.spyOn(container, 'removeEventListener');

    rerender(table());

    for (const event of ['keydown', 'paste']) {
      expect(remove).not.toHaveBeenCalledWith(event, expect.any(Function));
      expect(add).not.toHaveBeenCalledWith(event, expect.any(Function));
    }

    unmount();
    for (const event of ['keydown', 'paste']) {
      expect(remove).toHaveBeenCalledWith(event, expect.any(Function));
    }
  });
});
