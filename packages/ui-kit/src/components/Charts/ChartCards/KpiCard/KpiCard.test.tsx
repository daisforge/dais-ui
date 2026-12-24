import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { KpiCard } from './index';

describe('KpiCard', () => {
  it.each(['xs', 's'] as const)(
    'в размере %s показывает periodLabel и уступает место селекту',
    (size) => {
      const props = {
        title: 'Показатель',
        value: 10,
        periodLabel: 'За месяц',
        size,
      };
      const { rerender } = render(<KpiCard {...props} />);
      expect(screen.queryByRole('combobox')).toBeNull();
      expect(screen.getByText('За месяц').tagName).toBe('SPAN');

      rerender(<KpiCard {...props} periodLabel="За квартал" />);
      expect(screen.getByText('За квартал').tagName).toBe('SPAN');
      expect(screen.queryByText('За месяц')).toBeNull();

      rerender(<KpiCard {...props} periodLabel="" />);
      expect(screen.queryByText('За месяц')).toBeNull();

      rerender(
        <KpiCard
          {...props}
          periodLabel="За квартал"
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
    const onClick = vi.fn();
    render(
      <KpiCard
        size="xs"
        title="Показатель"
        value={10}
        periodLabel={periodLabel}
        action={{ label: 'Открыть показатель', onClick }}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Показатель' })).toBeDefined();
    expect(screen.getByText(periodLabel).closest('[title]')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Открыть показатель' }));
    expect(onClick).toHaveBeenCalledOnce();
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
        layout="bars"
      />,
    );

    expect(screen.getByText('Сейчас')).toBeDefined();
    expect(screen.getByText('База')).toBeDefined();
    expect(screen.getByText('100')).toBeDefined();
  });

  it.each([
    { value: 10, base: 20, zero: 0, ends: [109, 218] },
    { value: -10, base: -20, zero: 218, ends: [109, 0] },
    { value: -10, base: 30, zero: 54.5, ends: [0, 218] },
  ])(
    'рисует $value и $base по общей шкале от нуля',
    ({ value, base, zero, ends }) => {
      const { container } = render(
        <KpiCard
          title="Продажи"
          value={value}
          compare={{ base, label: 'к плану' }}
          layout="bars"
        />,
      );

      const bars = Array.from(
        container.querySelectorAll('.recharts-bar-rectangle path'),
      );
      expect(bars).toHaveLength(2);
      for (const [index, bar] of bars.entries()) {
        const path = bar.getAttribute('d');
        expect(path).toContain(`M ${zero},`);
        expect(path).toContain(`L ${ends[index]},`);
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

  it('показывает до двух знаков, применяет valueDigits к значению и дробному плану', () => {
    const props = { title: 'План', value: 80.125, plan: 100, expected: 0.75 };
    const { rerender } = render(<KpiCard {...props} />);
    expect(screen.getByText('80,13')).toBeDefined();
    rerender(<KpiCard {...props} valueDigits={3} />);
    expect(screen.getByText('80,125')).toBeDefined();
    // Целый план без нулей после запятой
    expect(screen.getByText(/из 100, по темпу 75%/u)).toBeDefined();
    expect(screen.getByText('80% плана')).toBeDefined();
    rerender(<KpiCard {...props} plan={100.5} valueDigits={2} />);
    expect(screen.getByText(/из 100,50, по темпу 75%/u)).toBeDefined();
  });

  it('в XS не повторяет долю плана, когда она совпадает с процентом', () => {
    const props = {
      size: 'xs' as const,
      title: 'Укомплектованность',
      unit: '%',
      value: 94.8,
      plan: 100,
      valueDigits: 1,
    };
    const { rerender } = render(<KpiCard {...props} />);
    expect(screen.getByText('из 100,0%')).toBeDefined();
    expect(screen.queryByText('95%')).toBeNull();

    rerender(<KpiCard {...props} unit="ПШЕ" value={128} plan={135} />);
    expect(screen.getByText('из 135 ПШЕ')).toBeDefined();
    expect(screen.getByText('95%')).toBeDefined();
  });

  it('в S ставит стрелку сравнения в единицу измерения', () => {
    render(
      <KpiCard
        title="Эффект"
        value={740}
        unit="млн ₽"
        compare={{ base: 650, label: 'к бюджету' }}
        better="up"
      />,
    );

    const unit = screen.getByText('млн ₽');
    expect(unit.querySelector('svg')).not.toBeNull();
  });

  it('форматирует базу и абсолютную разницу отдельно от относительной', () => {
    render(
      <KpiCard
        title="Доля"
        unit="%"
        value={12}
        compare={{ base: 9, label: 'к прошлой неделе' }}
        layout="bars"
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
      <KpiCard title="Тренд" value={2} series={series} />,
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
      />,
    );

    expect(curve()).toBe(original);
  });

  it.each([-10, 0, 10])(
    'рисует плоский мини-график для ряда из %s',
    (value) => {
      const series = ['янв', 'фев', 'мар'].map((label) => ({ label, value }));
      const { container } = render(
        <KpiCard title="Тренд" value={value} series={series} />,
      );

      const curve = container
        .querySelector('.recharts-area-curve')
        ?.getAttribute('d');
      expect(curve).toMatch(/^M[\d.]+,53C/u);
    },
  );

  it('кнопка действия использует переданное название и обработчик', () => {
    const onClick = vi.fn();
    render(
      <KpiCard
        title="План"
        value={80}
        periodLabel="Месяц"
        action={{ label: 'Открыть план', onClick }}
      />,
    );

    expect(screen.getByText('Месяц').tagName).toBe('SPAN');
    fireEvent.click(screen.getByRole('button', { name: 'Открыть план' }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
