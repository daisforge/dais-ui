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

  it.each([
    { value: 10, base: 20, zero: 0, ends: [100, 200] },
    { value: -10, base: -20, zero: 200, ends: [100, 0] },
    { value: -10, base: 30, zero: 50, ends: [0, 200] },
  ])(
    'рисует $value и $base по общей шкале от нуля',
    ({ value, base, zero, ends }) => {
      const { container } = render(
        <KpiCard
          title="Продажи"
          value={value}
          compare={{ base, label: 'к плану' }}
          noChart="bars"
          width={232}
        />,
      );

      const bars = Array.from(
        container.querySelectorAll('.recharts-bar-rectangle path'),
      );
      expect(bars).toHaveLength(2);
      for (const [index, bar] of bars.entries()) {
        const path = bar.getAttribute('d');
        expect(path).toMatch(new RegExp(`^M ${zero},`));
        expect(path).toMatch(new RegExp(`L ${ends[index]},`));
      }
    },
  );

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

  it('применяет valueDigits к значению и плану с приоритетом над digits', () => {
    const props = { title: 'План', value: 80.125, plan: 100, expected: 0.75 };
    const { rerender } = render(<KpiCard {...props} />);
    expect(screen.getByText('80')).toBeDefined();

    rerender(<KpiCard {...props} digits={1} />);
    expect(screen.getByText('80,1')).toBeDefined();

    rerender(<KpiCard {...props} digits={1} valueDigits={3} />);
    expect(screen.getByText('80,125')).toBeDefined();
    expect(screen.getByText(/из 100,000, по темпу 75%/u)).toBeDefined();
    expect(screen.getByText('80% плана')).toBeDefined();
  });

  it('форматирует базу и абсолютную разницу отдельно от относительной', () => {
    render(
      <KpiCard
        title="Доля"
        unit="%"
        value={12}
        compare={{ base: 9, label: 'к прошлой неделе' }}
        noChart="bars"
        valueDigits={2}
      />,
    );

    expect(screen.getByText('9,00%')).toBeDefined();
    expect(screen.getByText('+3,00 п.п. к прошлой неделе')).toBeDefined();
    expect(screen.getByText('+33,3%')).toBeDefined();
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

  it('сохраняет геометрию мини-графика при смене масштаба значений', () => {
    const series = [
      { label: 'янв', value: -1 },
      { label: 'фев', value: 1 },
      { label: 'мар', value: 2 },
    ];
    const { rerender, container } = render(
      <KpiCard title="Тренд" value={2} series={series} glow={0} />,
    );
    const curve = () =>
      container
        .querySelector('.recharts-area-curve')
        ?.getAttribute('d')
        ?.replace(/\d+(?:\.\d+)?/gu, (coordinate) =>
          Number(coordinate).toFixed(2),
        );
    const original = curve();
    expect(original).toMatch(/^M/u);

    rerender(
      <KpiCard
        title="Тренд"
        value={200}
        series={series.map((point) => ({ ...point, value: point.value * 100 }))}
        glow={0}
      />,
    );

    expect(curve()).toBe(original);
  });

  it.each([-10, 0, 10])(
    'рисует плоский мини-график для ряда из %s',
    (value) => {
      const series = ['янв', 'фев', 'мар'].map((label) => ({ label, value }));
      const { container } = render(
        <KpiCard title="Тренд" value={value} series={series} glow={0} />,
      );

      const curve = container
        .querySelector('.recharts-area-curve')
        ?.getAttribute('d');
      expect(curve).toMatch(/^M[\d.]+,53C/u);
    },
  );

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
