import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ShareBarsCard } from './ShareBarsCard';

const data = {
  title: 'Расходы по статьям',
  unit: 'млн ₽',
  previousTotal: 70,
  comparisonLabel: 'к 2025',
  items: [
    { id: 'a', name: 'Оплата труда', value: 60 },
    { id: 'b', name: 'Аренда', value: 30 },
    { id: 'c', name: 'Связь', value: 10 },
  ],
};

describe('ShareBarsCard', () => {
  it('после наведения возвращает закреплённую категорию, повторный клик восстанавливает итог', () => {
    render(<ShareBarsCard data={data} initialSelection="first" />);

    const payroll = screen.getByRole('button', { name: /Оплата труда, 60%/ });
    const rent = screen.getByRole('button', { name: /Аренда, 30%/ });
    expect(payroll.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('60')).toBeDefined();
    fireEvent.mouseEnter(rent);
    expect(screen.getByText('30')).toBeDefined();
    fireEvent.mouseLeave(rent);
    expect(screen.getByText('60')).toBeDefined();
    fireEvent.click(payroll);
    expect(payroll.getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByText('100')).toBeDefined();
    expect(screen.getByText(/\+30.*к 2025/)).toBeDefined();
  });

  it('в размере M сохраняет общий итог при выборе строки', () => {
    render(<ShareBarsCard data={data} size="m" digits={1} />);

    const rent = screen.getByRole('button', { name: /Аренда, 30,0%/ });
    fireEvent.click(rent);
    expect(rent.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('100')).toBeDefined();
  });
});
