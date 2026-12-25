import { cleanup, render, screen } from '@testing-library/react';
import React, { type ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ContextMenu } from './ContextMenu';
import styles from './ContextMenu.module.css';

vi.mock('../../contexts', () => ({
  useContextMenu: () => ({
    isOpen: true,
    items: [{ value: 'copy', label: 'Копировать' }],
    position: { x: 120, y: 48.5, height: 32 },
    close: vi.fn(),
    onItemSelect: vi.fn(),
    open: vi.fn(),
    offset: undefined,
  }),
}));

// Dropdown здесь не нужен: проверяется разметка якоря и триггера
vi.mock('../../components/TableDropdown', () => ({
  TableDropdownWithCustomClickOutside: ({
    children,
  }: {
    children: ReactNode;
  }) => <div data-testid="dropdown">{children}</div>,
}));

afterEach(cleanup);

describe('ContextMenu', () => {
  it('ставит классы модуля и передаёт координаты переменными', () => {
    render(<ContextMenu />);
    const anchor = screen.getByTestId('table-context-menu');

    expect(anchor.classList.contains(styles.menuContainer)).toBe(true);
    expect(anchor.style.getPropertyValue('--table-context-menu-x')).toBe(
      '120px',
    );
    expect(anchor.style.getPropertyValue('--table-context-menu-y')).toBe(
      '48.5px',
    );
    // position и $-пропсы sc-версии в DOM не попадали
    expect(anchor.hasAttribute('position')).toBe(false);
    expect(
      anchor.getAttributeNames().filter((name) => name.includes('$')),
    ).toEqual([]);

    const portal = anchor.firstElementChild;
    if (!(portal instanceof HTMLElement)) throw new Error('нет портала меню');
    expect(portal.classList.contains(styles.menuPortal)).toBe(true);
    expect(portal.style.zIndex).toBe('1000');

    const trigger = screen.getByRole('button', { hidden: true });
    expect(trigger.classList.contains(styles.hiddenTrigger)).toBe(true);
    expect(
      trigger.style.getPropertyValue('--table-context-menu-trigger-height'),
    ).toBe('32px');
    expect(trigger.tabIndex).toBe(-1);
  });
});
