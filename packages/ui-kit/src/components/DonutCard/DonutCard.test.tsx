import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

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
  it.each([
    { size: 's', layout: 'caps' },
    { size: 's', layout: 'list' },
    { size: 'm', layout: 'caps' },
    { size: 'm', layout: 'list' },
  ] as const)(
    'активирует стрелку в размере $size с компоновкой $layout',
    (props) => {
      const onClick = vi.fn();
      const label = 'Открыть отчёт';
      render(<DonutCard {...props} data={data} action={{ label, onClick }} />);

      const button = screen.getByRole('button', { name: label });
      expect(button.tagName).toBe('BUTTON');
      expect(button.getAttribute('type')).toBe('button');
      fireEvent.click(button);
      expect(onClick).toHaveBeenCalledTimes(1);
    },
  );

  it('показывает статичный период без шеврона и скрывает стрелку на пустых данных', () => {
    render(
      <DonutCard
        data={{ ...data, period: 'Декабрь 2026', items: [] }}
        action={{ label: 'Открыть отчёт', onClick: vi.fn() }}
      />,
    );

    const period = screen.getByTitle('Декабрь 2026');
    expect(period.textContent).toBe('Декабрь 2026');
    expect(period.querySelector('svg')).toBeNull();
    expect(screen.queryByRole('combobox')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByRole('status').textContent).toBe(
      'Нет данных для отображения',
    );
  });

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
