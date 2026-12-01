import { cleanup, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Select } from './index';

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

describe('Select: иконка замка', () => {
  it('при disabled показывает замок вместо стрелки и contentRight', () => {
    render(
      <Select items={items} label="Поле" contentRight={customRight} disabled />,
    );

    expect(screen.getByTestId('lock-icon')).toBeDefined();
    expect(screen.queryByTestId('custom-right')).toBeNull();
  });

  it('размер замка зависит от size, как у TextField', () => {
    render(<Select items={items} size="xs" disabled />);

    expect(screen.getByTestId('lock-icon').getAttribute('data-size')).toBe(
      'xs',
    );
  });

  it('без disabled замка нет, contentRight остаётся', () => {
    render(<Select items={items} contentRight={customRight} />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
    expect(screen.getByTestId('custom-right')).toBeDefined();
  });

  it('при readOnly замка нет, как у TextField', () => {
    render(<Select items={items} readOnly />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
  });

  it('в режиме button-like замка нет: у кнопки нет правого слота', () => {
    render(<Select items={items} target="button-like" label="Поле" disabled />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
    expect(screen.getByRole('combobox')).toHaveProperty('disabled', true);
  });

  it('пробрасывает ref', () => {
    const ref = createRef<HTMLButtonElement>();

    render(<Select ref={ref} items={items} target="button-like" />);

    expect(ref.current).toBe(screen.getByRole('combobox'));
  });
});
