import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { AreaPlanCard } from './AreaPlanCard';

it('при смене набора данных сохраняет селект и сбрасывает выбранный месяц', () => {
  const data = {
    title: 'Отклонение',
    unit: 'шт.',
    year: 2026,
    currentMonth: 2,
    periods: [
      { month: 1, actual: 10, plan: 12 },
      { month: 2, actual: 15, plan: 12 },
    ],
  };
  const options = [2026, 2025].map((year) => ({
    value: String(year),
    label: String(year),
  }));
  const headerSelect = {
    label: 'Выбрать период',
    value: '2026',
    options,
    onChange: vi.fn(),
  };
  const props = { variant: 'gap', size: 's', motion: false, data } as const;
  const { rerender } = render(
    <AreaPlanCard {...props} periodLabel="Отчётный год" />,
  );
  expect(screen.getByText('Отчётный год').tagName).toBe('SPAN');
  expect(screen.queryByRole('combobox')).toBeNull();

  rerender(<AreaPlanCard {...props} periodLabel="" />);
  expect(screen.queryByTitle('')).toBeNull();
  expect(screen.queryByText('2026')).toBeNull();

  rerender(
    <AreaPlanCard
      {...props}
      periodLabel="Отчётный год"
      headerSelect={headerSelect}
    />,
  );
  expect(screen.queryByText('Отчётный год')).toBeNull();

  const select = screen.getByRole('combobox');
  fireEvent.keyDown(screen.getByRole('slider'), { key: 'Home' });
  expect(screen.getByRole('slider').getAttribute('aria-valuenow')).toBe('1');
  rerender(
    <AreaPlanCard
      {...props}
      headerSelect={{ ...headerSelect, value: '2025' }}
    />,
  );
  expect(screen.getByRole('combobox')).toBe(select);
  expect(screen.getByRole('slider').getAttribute('aria-valuenow')).toBe('2');
  fireEvent.keyDown(screen.getByRole('slider'), { key: 'Home' });
  rerender(
    <AreaPlanCard
      {...props}
      data={{ ...data, year: 2025 }}
      headerSelect={{ ...headerSelect, value: '2025' }}
    />,
  );
  expect(screen.getByRole('combobox')).toBe(select);
  expect(screen.getByRole('slider').getAttribute('aria-valuenow')).toBe('2');
});
