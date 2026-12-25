import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import type { DropdownProps } from '@ui-kit/components/Dropdown';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { getTableDropdownConfig } from '../../styles/dropdown-sizes';
import { SizedTableDropdown } from './SizedTableDropdown';
import styles from './TableDropdown.module.css';

const { renderDropdown } = vi.hoisted(() => ({
  renderDropdown: vi.fn<(props: DropdownProps) => void>(),
}));
// Атом заменён корнем, который получает className, как настоящий Dropdown
vi.mock('@ui-kit/components/Dropdown', async () => {
  const { forwardRef } = await import('react');
  return {
    Dropdown: forwardRef<HTMLDivElement, DropdownProps>((props, ref) => {
      renderDropdown(props);
      return (
        <div ref={ref} data-testid="dropdown" className={props.className} />
      );
    }),
  };
});
vi.mock('../../contexts', () => ({
  useHeaderContext: () => ({ rowSize: 'small' }),
}));

afterEach(cleanup);

describe('SizedTableDropdown: классы модуля и устаревший $css', () => {
  it('класс модуля рядом с className, модификатор S — только для размера s', () => {
    const { rerender } = render(
      <SizedTableDropdown items={[]} className="custom" />,
    );
    const root = screen.getByTestId('dropdown');
    expect(root.classList.contains(styles.dropdown)).toBe(true);
    expect(root.classList.contains('custom')).toBe(true);
    // rowSize small → размер xs
    expect(root.classList.contains(styles.sizeS)).toBe(false);

    rerender(<SizedTableDropdown items={[]} size="s" />);
    expect(root.classList.contains(styles.sizeS)).toBe(true);
  });

  it('$css применяется к корню и не уходит в атом', () => {
    render(<SizedTableDropdown items={[]} $css={{ cursor: 'wait' }} />);

    expect(getComputedStyle(screen.getByTestId('dropdown')).cursor).toBe(
      'wait',
    );
    expect(renderDropdown.mock.lastCall?.[0]).not.toHaveProperty('$css');
  });

  it('стрелка подменю S в модуле совпадает с iconWidth размера medium', () => {
    const source = readFileSync(
      join(import.meta.dirname, 'TableDropdown.module.css'),
      'utf8',
    );
    expect(getTableDropdownConfig('medium', 's').size).toBe('s');
    expect(source).toContain(
      `--plasma-dropdown-item-disclosure-icon-size: ${getTableDropdownConfig('medium', 's').iconWidth}px;`,
    );
  });
});
