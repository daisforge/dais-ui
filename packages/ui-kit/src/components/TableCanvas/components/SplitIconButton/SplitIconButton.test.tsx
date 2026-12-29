import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { TableDropdownProps } from '../TableDropdown/types';
import { SplitIconButton } from './SplitIconButton';
import styles from './SplitIconButton.module.css';

// Дропдаун таблицы зависит от её контекстов; здесь нужен только onToggle
vi.mock('../TableDropdown/TableDropdown', () => ({
  TableDropdown: ({ children, onToggle }: TableDropdownProps) => (
    <div>
      <button type="button" onClick={() => onToggle?.(true)}>
        открыть
      </button>
      {children}
    </div>
  ),
}));

afterEach(cleanup);

describe('SplitIconButton: классы модуля и флип шеврона', () => {
  it('корень и слоты иконок получают классы модуля, data-атрибуты — с контейнера', () => {
    render(
      <SplitIconButton
        icon={<span>иконка</span>}
        domMetadata={{ 'data-testid': 'split' }}
      />,
    );
    const root = screen.getByTestId('split');
    expect(root.classList.contains(styles.root)).toBe(true);

    const slots = root.querySelectorAll<HTMLElement>(`.${styles.iconSlot}`);
    expect(slots).toHaveLength(2);
    const [iconSlot, chevronSlot] = Array.from(slots);
    expect(iconSlot?.hasAttribute('data-flippable')).toBe(false);
    expect(chevronSlot?.hasAttribute('data-flippable')).toBe(true);
    expect(chevronSlot?.hasAttribute('data-open')).toBe(false);
  });

  it('открытый дропдаун ставит data-open на шеврон', () => {
    render(
      <SplitIconButton
        icon={<span>иконка</span>}
        items={[{ value: 'a', label: 'Пункт' }]}
        domMetadata={{ 'data-testid': 'split' }}
      />,
    );
    fireEvent.click(screen.getByText('открыть'));

    const chevronSlot = screen
      .getByTestId('split')
      .querySelector('[data-flippable]');
    expect(chevronSlot?.hasAttribute('data-open')).toBe(true);
  });
});
