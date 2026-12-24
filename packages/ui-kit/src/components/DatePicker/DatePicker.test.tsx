import { cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { DatePicker, DatePickerRange } from './index';

// Иконки календаря и замка подменяются метками, чтобы проверить, что
// отрисовалось справа.
vi.mock('@salutejs/plasma-icons', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@salutejs/plasma-icons')>()),
  IconLockOutline: ({ size }: { size?: string }) => (
    <svg data-testid="lock-icon" data-size={size} />
  ),
  IconCalendarOutline: () => <svg data-testid="calendar-icon" />,
}));

afterEach(cleanup);

const customRight = <span data-testid="custom-right" />;

describe('DatePicker: иконка замка', () => {
  it('при disabled показывает замок вместо календаря', () => {
    render(<DatePicker disabled />);

    expect(screen.getByTestId('lock-icon')).toBeDefined();
    expect(screen.queryByTestId('calendar-icon')).toBeNull();
  });

  it('размер замка зависит от size, как у TextField', () => {
    render(<DatePicker size="xs" disabled />);

    expect(screen.getByTestId('lock-icon').getAttribute('data-size')).toBe(
      'xs',
    );
  });

  it('без disabled показывает календарь', () => {
    render(<DatePicker />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
    expect(screen.getByTestId('calendar-icon')).toBeDefined();
  });

  it('при readOnly замка нет, календарь остаётся', () => {
    render(<DatePicker readOnly />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
    expect(screen.getByTestId('calendar-icon')).toBeDefined();
  });
});

describe('DatePicker: contentLeft', () => {
  it('отображает contentLeft', () => {
    render(<DatePicker contentLeft={<span data-testid="custom-left" />} />);

    expect(screen.getByTestId('custom-left')).toBeDefined();
  });
});

describe('DatePickerRange: иконка замка', () => {
  it('при disabled показывает замок вместо contentRight', () => {
    render(<DatePickerRange contentRight={customRight} disabled />);

    expect(screen.getAllByTestId('lock-icon')).toHaveLength(1);
    expect(screen.queryByTestId('custom-right')).toBeNull();
  });

  it('при disabled заменяет замком secondTextfieldContentRight', () => {
    render(
      <DatePickerRange secondTextfieldContentRight={customRight} disabled />,
    );

    expect(screen.getByTestId('lock-icon')).toBeDefined();
    expect(screen.queryByTestId('custom-right')).toBeNull();
  });

  it('без disabled замка нет, contentRight остаётся', () => {
    render(<DatePickerRange contentRight={customRight} />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
    expect(screen.getByTestId('custom-right')).toBeDefined();
  });

  it('при readOnly замка нет, как у TextField', () => {
    render(<DatePickerRange readOnly />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
  });
});
