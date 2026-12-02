import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { DonutCard } from './DonutCard';

const data = {
  title: 'Расходы по статьям',
  shortTitle: 'Расходы',
  unit: 'млн ₽',
  items: [
    { id: 'a', name: 'Связь', value: 10 },
    { id: 'b', name: 'Аренда', value: 50 },
    { id: 'c', name: 'Поездки', value: 10 },
    { id: 'b', name: 'Аренда', value: 30 },
    { id: 'd', name: 'Учёба', value: -1 },
  ],
};

describe('DonutCard', () => {
  it('подписывает категории для клавиатуры и объединяет малые доли', () => {
    render(<DonutCard data={data} maxParts={2} />);

    expect(screen.getByRole('article', { name: 'Расходы' })).toBeDefined();
    expect(screen.getAllByRole('button')).toHaveLength(2);
    expect(
      screen.getByRole('button', { name: /Прочее, 20%, 20/ }),
    ).toBeDefined();
    const category = screen.getByRole('button', { name: /Аренда, 80%, 80/ });
    expect(category.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(category);
    expect(category.getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(category);
    expect(category.getAttribute('aria-pressed')).toBe('false');
  });

  it('показывает в кольце выбранное значение в списке размера M', () => {
    render(<DonutCard data={data} layout="list" size="m" />);

    expect(screen.getByText('100')).toBeDefined();
    fireEvent.click(screen.getByRole('button', { name: /Аренда, 80%/ }));
    expect(screen.queryByText('100')).toBeNull();
    expect(screen.getAllByText('80')).toHaveLength(2);
  });
});
