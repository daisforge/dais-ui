import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { KpiCard } from './index';

describe('KpiCard', () => {
  it.each(['xs', 's'] as const)(
    'в размере %s показывает periodLabel вместо period и уступает место селекту',
    (size) => {
      const props = {
        title: 'Показатель',
        value: 10,
        period: 'За месяц',
        size,
      };
      const { rerender } = render(<KpiCard {...props} />);
      expect(screen.queryByRole('combobox')).toBeNull();
      expect(screen.getByTitle('За месяц').tagName).toBe('SPAN');

      rerender(<KpiCard {...props} periodLabel="За квартал" />);
      expect(screen.getByTitle('За квартал').tagName).toBe('SPAN');
      expect(screen.queryByText('За месяц')).toBeNull();

      rerender(<KpiCard {...props} periodLabel="" />);
      expect(screen.queryByText('За месяц')).toBeNull();

      rerender(
        <KpiCard
          {...props}
          periodLabel="За квартал"
          onPeriodClick={vi.fn()}
          headerSelect={{
            label: 'Период данных',
            options: [
              { value: 'current', label: 'Текущий' },
              { value: 'previous', label: 'Предыдущий' },
            ],
            value: 'current',
            onChange: vi.fn(),
          }}
        />,
      );
      expect(screen.getByRole('combobox')).toBeDefined();
      expect(screen.queryByText('За квартал')).toBeNull();
      expect(screen.queryByText('За месяц')).toBeNull();
    },
  );

  it('сохраняет полную длинную подпись периода и кнопку открытия в XS', () => {
    const periodLabel = 'С января по декабрь отчётного года';
    const onOpen = vi.fn();
    render(
      <KpiCard
        size="xs"
        title="Показатель"
        value={10}
        periodLabel={periodLabel}
        onOpen={onOpen}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Показатель' })).toBeDefined();
    expect(screen.getByTitle(periodLabel).textContent).toBe(periodLabel);
    fireEvent.click(screen.getByRole('button', { name: 'Подробнее' }));
    expect(onOpen).toHaveBeenCalledOnce();
  });

  it('показывает абсолютное сравнение с нулевой базой', () => {
    render(
      <KpiCard
        size="xs"
        title="Обработано"
        value={12}
        unit="шт."
        compare={{ base: 0, label: 'к прошлой неделе' }}
      />,
    );

    expect(screen.getByText('+12 шт. к прошлой неделе')).toBeDefined();
    expect(screen.queryByText(/Infinity|∞/u)).toBeNull();
  });

  it.each(['xs', 's'] as const)(
    'в размере %s сохраняет знак изменения к отрицательной базе',
    (size) => {
      render(
        <KpiCard
          size={size}
          title="Показатель"
          unit="%"
          value={-50}
          compare={{ base: -100, label: 'к прошлой неделе' }}
          better="up"
        />,
      );

      expect(screen.getByText('+50,0%')).toBeDefined();
      expect(screen.getByText('+50 п.п. к прошлой неделе')).toBeDefined();
    },
  );

  it('показывает текущее и базовое значения в сравнении полосами', () => {
    render(
      <KpiCard
        title="Продажи"
        value={104}
        compare={{ base: 100, label: 'к плану' }}
        noChart="bars"
      />,
    );

    expect(screen.getByText('Сейчас')).toBeDefined();
    expect(screen.getByText('База')).toBeDefined();
    expect(screen.getByText('100')).toBeDefined();
  });

  it('показывает исполнение и плановый темп при наличии факта', () => {
    const { rerender } = render(
      <KpiCard title="План" value={80} plan={100} expected={0.75} />,
    );

    expect(screen.getByText('80% плана')).toBeDefined();
    expect(screen.getByText(/по темпу 75%/u)).toBeDefined();

    rerender(<KpiCard title="План" value={null} plan={100} expected={0.75} />);

    expect(screen.getByText('Нет данных')).toBeDefined();
    expect(screen.queryByText(/по темпу/u)).toBeNull();
  });

  it('показывает мини-график начиная с третьей точки', () => {
    const series = [
      { label: 'янв', value: 10 },
      { label: 'фев', value: 11 },
      { label: 'мар', value: 12 },
    ];
    const { rerender, container } = render(
      <KpiCard title="Расходы" value={11} series={series.slice(0, 2)} />,
    );

    expect(container.querySelector('.recharts-surface')).toBeNull();

    rerender(<KpiCard title="Расходы" value={12} series={series} />);

    expect(container.querySelector('.recharts-surface')).not.toBeNull();
  });

  it('передаёт нажатия кнопок вызывающему коду', () => {
    const onOpen = vi.fn();
    const onPeriodClick = vi.fn();
    render(
      <KpiCard
        title="План"
        value={80}
        period="Месяц"
        onOpen={onOpen}
        onPeriodClick={onPeriodClick}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Месяц' }));
    fireEvent.click(screen.getByRole('button', { name: 'Подробнее' }));

    expect(onPeriodClick).toHaveBeenCalledTimes(1);
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
