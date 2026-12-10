import { fireEvent, render, screen } from '@testing-library/react';
import {
  dataArctic,
  dataBlue,
  dataBlueMild,
  dataFuchsiaMinor,
  dataGray,
  dataMalachiteMinor,
  dataOrchid,
  dataSpring,
} from '@ui-kit/tokens';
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
  it('красит категории по убыванию доли и сохраняет цвета при смене периода', () => {
    const items = [40, 20, 60, 30, 50, 10].map((value, index) => ({
      id: String(index),
      name: `Категория ${index}`,
      value,
    }));
    const colorOf = (name: string) => {
      const part = screen.getByRole('button', {
        name: new RegExp(`^${name},`),
      });
      return getComputedStyle(part)
        .getPropertyValue('--treemap-tile-color')
        .replace(/\s/gu, '');
    };
    const colorsOf = (names: string[]) => names.map(colorOf);
    const normalizeColors = (colors: string[]) =>
      colors.map((color) => color.replace(/\s/gu, ''));
    const { rerender } = render(
      <TreemapCard data={{ ...data, items }} maxParts={6} />,
    );

    const names = [2, 4, 0, 3, 1, 5].map((id) => `Категория ${id}`);
    const firstColors = normalizeColors([
      dataBlue,
      dataOrchid,
      dataFuchsiaMinor,
      dataSpring,
      dataArctic,
      dataBlueMild,
    ]);
    expect(colorsOf(names)).toEqual(firstColors);

    rerender(<TreemapCard loadState="loading" maxParts={6} />);
    const nextItems = [
      { id: 'new', name: 'Новая категория', value: 205 },
      ...items.map((item, index) => ({
        ...item,
        value: [70, 100, 90, 10, 80, 20][index] ?? 0,
      })),
    ];
    rerender(
      <TreemapCard
        data={{ ...data, period: 'за февраль', items: nextItems }}
        maxParts={6}
      />,
    );

    expect(
      colorsOf([
        'Новая категория',
        'Категория 1',
        'Категория 2',
        'Категория 4',
        'Категория 0',
        'Прочее',
      ]),
    ).toEqual(
      normalizeColors([
        dataMalachiteMinor,
        dataArctic,
        dataBlue,
        dataOrchid,
        dataFuchsiaMinor,
        dataGray,
      ]),
    );
    expect(screen.queryByRole('button', { name: /^Категория 5,/u })).toBeNull();

    rerender(<TreemapCard data={{ ...data, items }} maxParts={6} />);
    expect(colorsOf(names)).toEqual(firstColors);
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

    expect(screen.getByText('Всего')).toBeDefined();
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
    expect(screen.getByText('Всего')).toBeDefined();
  });

  it('не повторяет период из шапки в подписи итога', () => {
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

    expect(screen.getByText('Всего')).toBeDefined();
    expect(screen.queryByText(/Всего за/u)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Подробнее' }));
    expect(onClick).toHaveBeenCalledOnce();

    rerender(
      <TreemapCard
        data={data}
        headerSelect={headerSelect}
        periodLabel="за I квартал"
      />,
    );
    expect(screen.getByText('Всего')).toBeDefined();
    expect(screen.queryByText(/Всего за/u)).toBeNull();

    rerender(<TreemapCard data={{ ...data, items: [] }} periodLabel="" />);
    expect(screen.getByRole('status').textContent).toBe('Нет данных');
    // Пустое состояние без нулевого итога.
    expect(screen.queryByText('Всего')).toBeNull();
    expect(screen.queryByText('0')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
