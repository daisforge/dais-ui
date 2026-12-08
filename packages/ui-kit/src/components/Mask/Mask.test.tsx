import { cleanup, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Mask } from './index';

vi.mock('@ui-kit/icons', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@ui-kit/icons')>()),
  IconLockOutline: ({ size }: { size?: string }) => (
    <svg data-testid="lock-icon" data-size={size} />
  ),
}));

afterEach(cleanup);

const customRight = <span data-testid="custom-right" />;

describe('Mask: иконка замка', () => {
  it('при disabled показывает замок вместо contentRight', () => {
    render(<Mask mask="99:99" contentRight={customRight} disabled />);

    expect(screen.getByTestId('lock-icon')).toBeDefined();
    expect(screen.queryByTestId('custom-right')).toBeNull();
  });

  it('размер замка зависит от size, как у TextField', () => {
    render(<Mask mask="99:99" size="xs" disabled />);

    expect(screen.getByTestId('lock-icon').getAttribute('data-size')).toBe(
      'xs',
    );
  });

  it('без disabled замка нет, contentRight остаётся', () => {
    render(<Mask mask="99:99" contentRight={customRight} />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
    expect(screen.getByTestId('custom-right')).toBeDefined();
  });

  it('при readOnly замка нет, как у TextField', () => {
    render(<Mask mask="99:99" readOnly />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
  });

  it('пробрасывает ref на поле ввода', () => {
    const ref = createRef<HTMLInputElement>();

    render(<Mask ref={ref} mask="99:99" />);

    expect(ref.current).toBe(screen.getByRole('textbox'));
  });
});
