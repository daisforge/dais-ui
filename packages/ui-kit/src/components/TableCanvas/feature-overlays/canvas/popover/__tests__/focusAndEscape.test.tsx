import { cleanup, render, renderHook, screen } from '@testing-library/react';
import React, { useRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { usePopoverFocusGuard } from '../hooks/usePopoverFocusGuard';

/** Разметка как у PopoverBeta: фокусируемый контейнер floating-ui и содержимое внутри. */
const createPopoverDom = () => {
  const container = document.createElement('div');
  container.setAttribute('data-floating-ui-focusable', '');
  container.setAttribute('role', 'dialog');
  container.tabIndex = 0;
  const content = document.createElement('div');
  const button = document.createElement('button');
  const text = document.createElement('span');
  content.append(text, button);
  container.appendChild(content);
  document.body.appendChild(container);
  return { container, content, button, text };
};

const createTable = () => {
  const table = document.createElement('div');
  const cell = document.createElement('td');
  cell.tabIndex = -1;
  const editor = document.createElement('input');
  table.append(cell, editor);
  document.body.appendChild(table);
  return { table, cell, editor };
};

describe('usePopoverFocusGuard: фокус остаётся в таблице', () => {
  afterEach(() => {
    cleanup();
    document.body.innerHTML = '';
  });

  it('фокус на контейнере при открытии возвращается на ячейку', () => {
    const { cell } = createTable();
    const popover = createPopoverDom();
    cell.focus();
    renderHook(() => usePopoverFocusGuard({ current: popover.content }));
    popover.container.focus();
    expect(document.activeElement).toBe(cell);
  });

  it('после нажатия внутри поповера фокус на контейнере не перехватывается', () => {
    const { cell } = createTable();
    const popover = createPopoverDom();
    cell.focus();
    renderHook(() => usePopoverFocusGuard({ current: popover.content }));
    popover.text.dispatchEvent(
      new MouseEvent('pointerdown', { bubbles: true }),
    );
    popover.container.focus();
    expect(document.activeElement).toBe(popover.container);
  });

  it('перехват работает один раз: дальше фокус ведёт пользователь', () => {
    const { cell } = createTable();
    const popover = createPopoverDom();
    cell.focus();
    renderHook(() => usePopoverFocusGuard({ current: popover.content }));
    popover.container.focus();
    expect(document.activeElement).toBe(cell);
    popover.container.focus();
    expect(document.activeElement).toBe(popover.container);
  });

  it('фокус на элементе внутри (autoFocus, Tab) не перехватывается', () => {
    const { cell } = createTable();
    const popover = createPopoverDom();
    cell.focus();
    renderHook(() => usePopoverFocusGuard({ current: popover.content }));
    popover.button.focus();
    expect(document.activeElement).toBe(popover.button);
  });

  it('закрытие с фокусом внутри возвращает фокус на ячейку', () => {
    // Содержимое Popover рисует и удаляет React, как в таблице: иначе React
    // сам вернул бы фокус на кнопку, оставшуюся в документе.
    const GuardedPopover = () => {
      const ref = useRef<HTMLDivElement>(null);
      usePopoverFocusGuard(ref);
      return (
        // Разметка floating-ui: контейнер Popover фокусируемый.
        // eslint-disable-next-line jsx-a11y-x/no-noninteractive-tabindex
        <div data-floating-ui-focusable="" role="dialog" tabIndex={0}>
          <div ref={ref}>
            <button type="button">Закрыть</button>
          </div>
        </div>
      );
    };
    const { cell } = createTable();
    cell.focus();
    const { rerender } = render(<GuardedPopover />);
    screen.getByText('Закрыть').focus();
    rerender(<span />);
    expect(document.activeElement).toBe(cell);
  });
});

describe('usePopoverFocusGuard: закрытие после ухода фокуса по Tab', () => {
  afterEach(() => {
    cleanup();
    document.body.innerHTML = '';
  });

  const GuardedPopover = () => {
    const ref = useRef<HTMLDivElement>(null);
    usePopoverFocusGuard(ref);
    return (
      // Разметка floating-ui: контейнер Popover фокусируемый.
      // eslint-disable-next-line jsx-a11y-x/no-noninteractive-tabindex
      <div data-floating-ui-focusable="" role="dialog" tabIndex={0}>
        <div ref={ref}>
          <button type="button">Первая</button>
          <button type="button">Последняя</button>
        </div>
      </div>
    );
  };

  const pressTab = (target: Element) =>
    target.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }),
    );

  /** Элемент страницы за таблицей: на него PopoverBeta переводит фокус по Tab. */
  const createNextControl = () => {
    const next = document.createElement('button');
    document.body.appendChild(next);
    return next;
  };

  const setup = () => {
    const { cell } = createTable();
    const next = createNextControl();
    cell.focus();
    const { rerender } = render(<GuardedPopover />);
    return { cell, next, close: () => rerender(<span />) };
  };

  it('Tab увёл фокус на элемент за таблицей: фокус возвращается на ячейку', async () => {
    const { cell, next, close } = setup();
    const last = screen.getByText('Последняя');
    last.focus();
    pressTab(last);
    next.focus();
    close();
    // React после коммита возвращает фокус на оставшийся в документе элемент,
    // поэтому хук повторяет возврат в микрозадаче.
    await Promise.resolve();
    expect(document.activeElement).toBe(cell);
  });

  it('Tab увёл фокус в никуда: фокус возвращается на ячейку', () => {
    const { cell, close } = setup();
    const last = screen.getByText('Последняя');
    last.focus();
    pressTab(last);
    last.blur();
    close();
    expect(document.activeElement).toBe(cell);
  });

  it('Tab между элементами Popover, затем фокус увели мышью: фокус не забираем', async () => {
    const { next, close } = setup();
    const first = screen.getByText('Первая');
    first.focus();
    pressTab(first);
    screen.getByText('Последняя').focus();
    next.focus();
    close();
    await Promise.resolve();
    expect(document.activeElement).toBe(next);
  });

  it('после Tab пользователь нажал на другой элемент страницы: фокус не забираем', async () => {
    const { next, close } = setup();
    const last = screen.getByText('Последняя');
    last.focus();
    pressTab(last);
    next.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }));
    next.focus();
    close();
    await Promise.resolve();
    expect(document.activeElement).toBe(next);
  });

  it('после Tab нажата другая клавиша вне Popover: фокус не забираем', async () => {
    const { next, close } = setup();
    const last = screen.getByText('Последняя');
    last.focus();
    pressTab(last);
    next.focus();
    next.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }),
    );
    close();
    await Promise.resolve();
    expect(document.activeElement).toBe(next);
  });

  it('Tab нажат в таблице, а не в Popover: фокус не забираем', async () => {
    const { cell, next, close } = setup();
    pressTab(cell);
    next.focus();
    close();
    await Promise.resolve();
    expect(document.activeElement).toBe(next);
  });
});
