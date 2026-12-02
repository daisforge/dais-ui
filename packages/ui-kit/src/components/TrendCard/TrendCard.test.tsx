import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import {
  type TrendCalendarData,
  TrendCard,
  type TrendCardProps,
  type TrendForecastData,
  type TrendPairData,
} from './index';

const pair: TrendPairData = {
  title: 'Обращения',
  unit: 'шт.',
  series: [{ name: 'Входящие' }, { name: 'Обработанные' }],
  points: [
    { id: 'monday', label: 'пн', values: [27, 0] },
    { id: 'tuesday', label: 'вт', values: [33, 6] },
    { id: 'wednesday', label: 'ср', values: [38, null] },
  ],
};

const forecast: TrendForecastData = {
  title: 'Внешний прогноз',
  year: 2027,
  unit: 'шт.',
  currentMonth: 8,
  forecastMode: 'provided',
  periods: [
    { month: 8, actual: 92, plan: 90 },
    { month: 9, forecast: 97, plan: 95 },
    { month: 10, plan: 100 },
    { month: 11, forecast: 108, plan: 0 },
    { month: 12, forecast: 113, plan: 115 },
  ],
};

const calendar: TrendCalendarData = {
  title: 'Время ответа',
  label: 'Время',
  unit: 'мс',
  year: 2026,
  months: [],
};

const yearOptions = [
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
];

describe('TrendCard', () => {
  it.each<TrendCardProps>([
    { variant: 'pair', data: { ...pair, points: [] }, size: 's' },
    { variant: 'forecast', data: forecast, size: 'm' },
    {
      variant: 'ends',
      data: { ...calendar, periods: [], series: [] },
      size: 'l',
    },
    { variant: 'change', data: calendar, size: 's' },
    { variant: 'scale', data: calendar, size: 'l' },
  ])(
    'подключает выбор периода и переход для $variant в размере $size',
    (props) => {
      const onClick = vi.fn();
      const label = 'Открыть отчёт';
      render(
        <TrendCard
          {...props}
          motion={false}
          action={{ label, onClick }}
          periodLabel="Отчётный год"
          headerSelect={{
            label: 'Год отчёта',
            value: '2026',
            options: yearOptions,
            onChange: vi.fn(),
          }}
        />,
      );

      expect(screen.getByRole('combobox')).toBeDefined();
      expect(screen.queryByTitle('Отчётный год')).toBeNull();
      const button = screen.getByRole('button', { name: label });
      expect(button.tagName).toBe('BUTTON');
      expect(button.getAttribute('type')).toBe('button');
      button.focus();
      expect(document.activeElement).toBe(button);
      fireEvent.click(button);
      expect(onClick).toHaveBeenCalledTimes(1);
      expect(onClick).toHaveBeenCalledWith();
    },
  );

  it('передаёт новый год из селекта в приложение', async () => {
    const onChange = vi.fn();
    render(
      <TrendCard
        variant="pair"
        data={{ ...pair, period: 'Старый период', points: [] }}
        headerSelect={{
          label: 'Год отчёта',
          value: '2026',
          options: yearOptions,
          onChange,
        }}
      />,
    );

    expect(screen.queryByText('Старый период')).toBeNull();
    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.click(await screen.findByText('2025'));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('2025');
  });

  it('по умолчанию показывает год как статичную подпись', () => {
    const { rerender } = render(<TrendCard variant="scale" data={calendar} />);

    const period = screen.getByTitle('2026');
    expect(period.textContent).toBe('2026');
    expect(period.querySelector('svg')).toBeNull();
    expect(screen.queryByRole('combobox')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();

    rerender(<TrendCard variant="scale" data={calendar} periodLabel="" />);
    expect(screen.queryByTitle('')).toBeNull();
    expect(screen.queryByTitle('2026')).toBeNull();
  });

  it('показывает последнее значение и переключает сводку между периодами с клавиатуры', () => {
    render(<TrendCard variant="pair" data={pair} size="l" />);

    expect(screen.getByText('38')).toBeDefined();
    expect(screen.getByText('Нет значения')).toBeDefined();
    fireEvent.keyDown(screen.getByRole('application', { name: 'Обращения' }), {
      key: 'ArrowLeft',
    });

    expect(screen.getByText('33')).toBeDefined();
    expect(screen.getByText('6')).toBeDefined();
    expect(screen.getByTitle(/Нулевая база/u)).toBeDefined();
  });

  it('различает пропуск внешнего прогноза и нулевой план', () => {
    render(<TrendCard variant="forecast" data={forecast} size="m" />);
    const plot = screen.getByRole('application', { name: 'Внешний прогноз' });

    expect(screen.getByText('92')).toBeDefined();
    fireEvent.keyDown(plot, { key: 'ArrowRight' });
    expect(screen.getByText('Сентябрь, прогноз')).toBeDefined();
    expect(screen.getByText('≈ 97')).toBeDefined();
    fireEvent.keyDown(plot, { key: 'ArrowRight' });
    expect(screen.getByText('Нет прогноза')).toBeDefined();
    fireEvent.keyDown(plot, { key: 'ArrowRight' });
    expect(screen.getByText('Нулевой план')).toBeDefined();
  });

  it('ограничивает выбор месяца отчётным окном шкалы', () => {
    render(
      <TrendCard
        variant="scale"
        size="m"
        currentMonth={2}
        data={{
          title: 'Время ответа',
          label: 'Время',
          unit: 'мс',
          year: 2026,
          months: [
            { month: 1, value: 10 },
            { month: 2, value: 9 },
            { month: 3, value: 33 },
          ],
        }}
      />,
    );

    const plot = screen.getByRole('application', { name: 'Время ответа' });
    fireEvent.keyDown(plot, { key: 'End' });
    expect(screen.getByText('Февраль 2026')).toBeDefined();
    fireEvent.keyDown(plot, { key: 'Home' });
    expect(screen.getByText('Январь 2026')).toBeDefined();
    expect(screen.getByText('Нет данных за декабрь')).toBeDefined();
  });
});
