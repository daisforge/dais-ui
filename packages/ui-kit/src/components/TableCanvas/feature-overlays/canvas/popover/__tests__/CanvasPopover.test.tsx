import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import React, { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { CanvasNodePopoverConfig } from '../../../../TableGlideInstance';
import { CanvasPopover } from '../components/CanvasPopover';
import { normalizePopoverConfig } from '../utils';

/**
 * CanvasPopover с настоящим PopoverBeta: тот сам ставит фокус. Проверяем, что
 * таблица с этим уживается. Esc проверяет canvas/core.
 */
describe('CanvasPopover на настоящем PopoverBeta', () => {
  afterEach(() => {
    cleanup();
    document.body.innerHTML = '';
  });

  const createTable = () => {
    const table = document.createElement('div');
    const cell = document.createElement('div');
    cell.tabIndex = -1;
    table.appendChild(cell);
    document.body.appendChild(table);
    return { table, cell };
  };

  const renderPopover = (
    table: HTMLElement,
    overrides: Partial<CanvasNodePopoverConfig> = {},
  ) => {
    const close = vi.fn();
    const config = normalizePopoverConfig({
      content: <button type="button">Внутри</button>,
      ...overrides,
    } as CanvasNodePopoverConfig);
    render(
      <CanvasPopover config={config} close={close} tableContainer={table} />,
    );
    return close;
  };

  it('фокус остаётся на ячейке таблицы после открытия', async () => {
    const { table, cell } = createTable();
    cell.focus();
    renderPopover(table);
    await screen.findByText('Внутри');
    expect(document.activeElement).toBe(cell);
  });

  // Popover закрывает таблица: убирает его из TablePopoverState.
  const ClosablePopover = ({ table }: { table: HTMLElement }) => {
    const [opened, setOpened] = useState(true);
    const config = normalizePopoverConfig({
      content: <button type="button">Внутри</button>,
    } as CanvasNodePopoverConfig);
    return opened ? (
      <CanvasPopover
        config={config}
        close={() => setOpened(false)}
        tableContainer={table}
      />
    ) : null;
  };

  /**
   * PopoverBeta ставит фокус на свой контейнер не сразу, а в следующем кадре.
   * Ждём этого, иначе он перехватит фокус уже после действий теста.
   */
  const renderSettledPopover = async (table: HTMLElement) => {
    let focused = false;
    const handleFocusIn = (event: FocusEvent) => {
      if ((event.target as Element).getAttribute('role') === 'dialog') {
        focused = true;
      }
    };
    document.addEventListener('focusin', handleFocusIn, true);
    render(<ClosablePopover table={table} />);
    await waitFor(() => expect(focused).toBe(true));
    document.removeEventListener('focusin', handleFocusIn, true);
    return screen.getByText('Внутри');
  };

  /**
   * Tab с последнего элемента Popover: браузер переводит фокус на следующий
   * фокусируемый элемент, у PopoverBeta это служебный элемент floating-ui.
   */
  const tabOut = (from: HTMLElement) => {
    fireEvent.keyDown(from, { key: 'Tab' });
    const guard = Array.from(
      document.querySelectorAll<HTMLElement>('[data-floating-ui-focus-guard]'),
    ).find(
      (item) =>
        from.compareDocumentPosition(item) & Node.DOCUMENT_POSITION_FOLLOWING,
    );
    if (!guard) throw new Error('PopoverBeta не отрисовал служебный элемент');
    guard.focus();
  };

  it('Tab с последнего элемента закрывает Popover и возвращает фокус на ячейку', async () => {
    const { table, cell } = createTable();
    cell.focus();
    const inner = await renderSettledPopover(table);
    fireEvent.pointerDown(inner);
    inner.focus();
    expect(document.activeElement).toBe(inner);

    tabOut(inner);

    await waitFor(() => expect(screen.queryByText('Внутри')).toBeNull());
    expect(document.activeElement).toBe(cell);
  });
});
