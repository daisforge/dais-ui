import { fireEvent, render, screen } from '@testing-library/react';
import { dataBlue } from '@ui-kit/tokens';
import { describe, expect, it, vi } from 'vitest';

import { TreemapCard } from './TreemapCard';

const data = {
  title: 'Расходы',
  unit: '₽',
  period: 'за январь',
  previousTotal: 80,
  comparisonLabel: 'к декабрю',
  items: [
    { id: 'travel', name: 'Поездки', value: 10 },
    { id: 'rent', name: 'Аренда', value: 40 },
    { id: 'rent', name: 'Аренда', value: 20 },
    { id: 'training', name: 'Обучение', value: 30 },
    { id: 'other', name: 'Пропущенное значение', value: 0 },
  ],
};

describe('TreemapCard', () => {
  it('назначает пяти видимым категориям разные цвета и сохраняет заданный цвет', () => {
    const items = [50, 40, 30, 20, 10].map((value, index) => ({
      id: String(index),
      name: `Категория ${index}`,
      value,
      color: index === 4 ? dataBlue : undefined,
    }));
    render(<TreemapCard data={{ ...data, items }} />);
    const colors = screen
      .getAllByRole('button', { name: /^Категория /u })
      .map((part) =>
        getComputedStyle(part).getPropertyValue('--treemap-tile-color').trim(),
      );
    expect(colors).toHaveLength(5);
    expect(new Set(colors).size).toBe(5);
    const custom = screen.getByRole('button', { name: /^Категория 4,/u });
    expect(
      getComputedStyle(custom).getPropertyValue('--treemap-tile-color').trim(),
    ).toBe(dataBlue.replace(/\s/gu, ''));
  });

  it('показывает точность итога, разницы и выбранной категории независимо от долей', () => {
    render(<TreemapCard data={data} shareDigits={1} valueDigits={3} />);

    expect(screen.getByText('100,000')).toBeDefined();
    expect(screen.getByText('+20,000 ₽ к декабрю')).toBeDefined();
    fireEvent.click(
      screen.getByRole('button', { name: /Аренда, 60,0%, 60,000\s₽/u }),
    );
    expect(screen.getByText('60,000')).toBeDefined();
    expect(screen.getByText('из 100,000 ₽')).toBeDefined();
  });

  it('показывает итог, складывает одинаковые категории и группирует малые доли', () => {
    render(<TreemapCard data={data} maxParts={2} shareDigits={1} />);

    expect(screen.getByText('Всего за январь')).toBeDefined();
    expect(screen.getByText(/\+20.*к декабрю/)).toBeDefined();
    expect(screen.getByRole('button', { name: /Аренда, 60,0%/ })).toBeDefined();
    expect(screen.getByRole('button', { name: /Прочее, 40,0%/ })).toBeDefined();
    expect(screen.queryByRole('button', { name: /Поездки/ })).toBeNull();
    expect(screen.getByRole('article', { name: 'Расходы' })).toBeDefined();
  });

  it('возвращает закреплённую категорию после наведения и снимает закрепление', () => {
    render(<TreemapCard data={data} initialSelection="first" />);

    const rent = screen.getByRole('button', { name: /Аренда, 60%/ });
    const training = screen.getByRole('button', { name: /Обучение, 30%/ });
    expect(rent.getAttribute('aria-pressed')).toBe('true');
    fireEvent.mouseEnter(training);
    expect(screen.getByText('30')).toBeDefined();
    fireEvent.mouseLeave(training);
    expect(screen.getByText('60')).toBeDefined();

    fireEvent.click(rent);
    expect(rent.getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByText('Всего за январь')).toBeDefined();
  });

  it('учитывает выбранный период и позволяет явно скрыть его в итоге', () => {
    const headerSelect = {
      label: 'Период данных',
      value: 'feb',
      options: [{ value: 'feb', label: 'за февраль' }],
      onChange: vi.fn(),
    };
    const onClick = vi.fn();
    const { rerender } = render(
      <TreemapCard
        data={data}
        headerSelect={headerSelect}
        action={{ label: 'Подробнее', onClick }}
      />,
    );

    expect(screen.getByText('Всего за февраль')).toBeDefined();
    fireEvent.click(screen.getByRole('button', { name: 'Подробнее' }));
    expect(onClick).toHaveBeenCalledOnce();

    rerender(
      <TreemapCard
        data={data}
        headerSelect={headerSelect}
        periodLabel="за I квартал"
      />,
    );
    expect(screen.getByText('Всего за I квартал')).toBeDefined();

    rerender(<TreemapCard data={{ ...data, items: [] }} periodLabel="" />);
    expect(screen.getByRole('status').textContent).toBe('Нет данных');
    expect(screen.getByText('Всего')).toBeDefined();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
