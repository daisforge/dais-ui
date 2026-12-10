import { render } from '@testing-library/react';
import type { DropdownProps } from '@ui-kit/components/Dropdown';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { TableDropdown } from './TableDropdown';

const { renderDropdown } = vi.hoisted(() => ({
  renderDropdown: vi.fn<(props: DropdownProps) => void>(),
}));
vi.mock('@ui-kit/components/Dropdown', async () => {
  const { forwardRef } = await import('react');
  return {
    Dropdown: forwardRef<HTMLButtonElement, DropdownProps>((props, ref) => {
      renderDropdown(props);
      return (
        <button type="button" ref={ref}>
          Список
        </button>
      );
    }),
  };
});
vi.mock('../../contexts', () => ({
  useHeaderContext: () => ({ rowSize: 'small' }),
  useRefTableGlobalContainerContext: () => undefined,
}));

describe('TableDropdown', () => {
  it('применяет размер строки по умолчанию и отдаёт приоритет явным пропсам', () => {
    const { rerender } = render(<TableDropdown items={[]} />);
    const props = () => renderDropdown.mock.lastCall?.[0];
    expect(props()).toMatchObject({
      size: 'xs',
      variant: 'tight',
      listWidth: 'calc-size(max-content, clamp(120px, size, 300px))',
    });

    rerender(
      <TableDropdown items={[]} size="m" variant="normal" listWidth={600} />,
    );
    expect(props()).toMatchObject({
      size: 'm',
      variant: 'normal',
      listWidth: '600px',
    });

    rerender(<TableDropdown items={[]} listWidth="24rem" />);
    expect(props()?.listWidth).toBe('24rem');
  });
});
