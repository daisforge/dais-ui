import { fireEvent, render, screen, within } from '@testing-library/react';
import { mutedPartColor } from '@ui-kit/components/Charts/model/composition/parts';
import { describe, expect, it, vi } from 'vitest';

import { ShareBarsCard } from './ShareBarsCard';
import { legendColumns } from './styled';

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
  it('показывает точность абсолютных значений и отклонения независимо от долей', () => {
    render(
      <ShareBarsCard data={data} size="m" shareDigits={1} valueDigits={3} />,
    );

    const category = screen.getByRole('button', {
      name: /Аренда, 30,0%, 30,000\sмлн\s₽/u,
    });
    expect(within(category).getByText('30,000')).toBeDefined();
    expect(screen.getByText('100,000')).toBeDefined();
    expect(screen.getByText('+30,000 млн ₽ к 2025')).toBeDefined();
  });

  it.each(['s', 'm'] as const)(
    'в размере %s разделяет долю категории и разницу процентного итога с базой',
    (size) => {
      render(
        <ShareBarsCard
          size={size}
          data={{
            ...data,
            unit: '%',
            previousTotal: 30,
            items: data.items.map((item) => ({
              ...item,
              value: item.value / 2,
            })),
          }}
        />,
      );

      expect(screen.getByText('+20 п.п. к 2025')).toBeDefined();
      const category = screen.getByRole('button', {
        name: 'Оплата труда, 60%, 30%',
      });
      if (size === 'm') {
        expect(within(category).getByText('60%')).toBeDefined();
        expect(within(category).getByText('30%')).toBeDefined();
      }
    },
  );

  it.each(['s', 'm'] as const)(
    'сохраняет переход на пустых данных в размере %s',
    (size) => {
      const onClick = vi.fn();
      const label = 'Открыть отчёт';
      const empty = { ...data, period: 'Декабрь 2026', items: [] };
      const { rerender } = render(<ShareBarsCard size={size} data={empty} />);

      const period = screen.getByText('Декабрь 2026');
      expect(period.closest('[title]')).toBeNull();
      expect(screen.getByRole('status').textContent).toBe('Нет данных');
      expect(screen.queryByText('0')).toBeNull();
      expect(period.querySelector('svg')).toBeNull();
      expect(screen.queryByRole('combobox')).toBeNull();
      expect(screen.queryByRole('button')).toBeNull();

      rerender(
        <ShareBarsCard size={size} data={empty} action={{ label, onClick }} />,
      );

      const button = screen.getByRole('button', { name: label });
      expect(button.tagName).toBe('BUTTON');
      expect(button.getAttribute('type')).toBe('button');
      fireEvent.click(button);
      expect(onClick).toHaveBeenCalledTimes(1);
    },
  );

  it('не меняет выбор при наведении на пункт легенды, повторный клик восстанавливает итог', () => {
    render(<ShareBarsCard data={data} initialSelection="first" />);

    const payroll = screen.getByRole('button', { name: /Оплата труда, 60%/ });
    const rent = screen.getByRole('button', { name: /Аренда, 30%/ });
    expect(payroll.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('60')).toBeDefined();
    fireEvent.mouseEnter(rent);
    expect(screen.getByText('60')).toBeDefined();
    expect(screen.queryByText('30')).toBeNull();
    fireEvent.mouseLeave(rent);
    expect(screen.getByText('60')).toBeDefined();
    fireEvent.click(payroll);
    expect(payroll.getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByText('100')).toBeDefined();
    expect(screen.getByText(/\+30.*к 2025/)).toBeDefined();
  });

  it('в размере M сохраняет общий итог при выборе строки', () => {
    render(<ShareBarsCard data={data} size="m" shareDigits={1} />);

    const rent = screen.getByRole('button', { name: /Аренда, 30,0%/ });
    fireEvent.mouseEnter(rent);
    expect(rent.getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByText('100')).toBeDefined();
    fireEvent.click(rent);
    expect(rent.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('100')).toBeDefined();
  });

  it('в S показывает все части в легенде: название слева, доля справа столбцом', () => {
    const { container } = render(<ShareBarsCard data={data} size="s" />);
    const legend = screen.getByRole('button', {
      name: /^Оплата труда,/,
    }).parentElement;
    if (!legend) throw new Error('нет легенды');

    expect(within(legend).getAllByRole('button')).toHaveLength(3);
    expect(
      getComputedStyle(legend).gridTemplateColumns.replace(/\s/gu, ''),
    ).toBe('repeat(1,minmax(0,1fr))');
    const share = within(legend).getByText('60%');
    expect(getComputedStyle(share).marginLeft).toBe('auto');
    expect(container.textContent).toContain('Оплата труда60%');
  });

  it('в S переходит на две колонки, когда все части не помещаются в одну', () => {
    // Высота 170 px остаётся под двухстрочным заголовком.
    expect(legendColumns(5, 170)).toBe(1);
    expect(legendColumns(6, 170)).toBe(2);
    // Полоса стоит вплотную к строке пояснения, поэтому шесть строк
    // помещаются в одну колонку уже при 186 px, а при 184 px ещё нет.
    expect(legendColumns(6, 184)).toBe(2);
    expect(legendColumns(6, 186)).toBe(1);
  });

  it('в M начинает итог вровень с первой строкой полос', () => {
    render(<ShareBarsCard data={data} size="m" />);
    const totals = screen.getByText('Всего').parentElement;
    if (!totals) throw new Error('нет итога');

    // Три строки по 28 px по центру графика высотой 186 px и подпись 18 px
    // по центру первой строки.
    expect(getComputedStyle(totals).paddingTop).toBe('56px');
  });

  it('приглушает невыбранные части так, что они остаются различимы', () => {
    const share = /(\d+)%/u.exec(mutedPartColor('red'));
    expect(Number(share?.[1])).toBeGreaterThanOrEqual(50);
  });

  it('заменяет подпись в шапке и не повторяет период в подписи итога', () => {
    const props = { data: { ...data, period: '2026' }, size: 'm' } as const;
    const { rerender } = render(
      <ShareBarsCard {...props} periodLabel="За декабрь" />,
    );

    expect(screen.getByText('За декабрь')).toBeDefined();
    expect(screen.queryByText('2026')).toBeNull();
    expect(screen.getByText('Всего')).toBeDefined();

    rerender(<ShareBarsCard {...props} periodLabel="" />);
    expect(screen.queryByText('2026')).toBeNull();
    expect(screen.getByText('Всего')).toBeDefined();
  });
});
