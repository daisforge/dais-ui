import { cleanup, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Combobox } from './index';

vi.mock('@ui-kit/icons', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@ui-kit/icons')>()),
  IconLockOutline: ({ size }: { size?: string }) => (
    <svg data-testid="lock-icon" data-size={size} />
  ),
}));

afterEach(cleanup);

const items = [
  { value: 'one', label: 'Первый' },
  { value: 'two', label: 'Второй' },
];

const customRight = <span data-testid="custom-right" />;

describe('Combobox: иконка замка', () => {
  it('при disabled показывает замок вместо стрелки и contentRight', () => {
    render(
      <Combobox
        items={items}
        label="Поле"
        contentRight={customRight}
        disabled
      />,
    );

    expect(screen.getByTestId('lock-icon')).toBeDefined();
    expect(screen.queryByTestId('custom-right')).toBeNull();
  });

  it('размер замка зависит от size, как у TextField', () => {
    render(<Combobox items={items} size="xs" disabled />);

    expect(screen.getByTestId('lock-icon').getAttribute('data-size')).toBe(
      'xs',
    );
  });

  it('без disabled замка нет, contentRight остаётся', () => {
    render(<Combobox items={items} contentRight={customRight} />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
    expect(screen.getByTestId('custom-right')).toBeDefined();
  });

  it('при readOnly замка нет, как у TextField', () => {
    render(<Combobox items={items} readOnly />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
  });

  it('пробрасывает ref на поле ввода', () => {
    const ref = createRef<HTMLInputElement>();

    render(<Combobox ref={ref} items={items} />);

    expect(ref.current).toBe(screen.getByRole('combobox'));
  });
});
