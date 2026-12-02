import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { PeriodPlanCard, type PeriodPlanData } from './index';

const data: PeriodPlanData = {
  title: 'Выручка',
  periodLabel: '2026',
  unit: 'млн ₽',
  targetPerPeriod: 100,
  currentPeriodId: 'feb',
  better: 'up',
  periods: [
    { id: 'jan', label: 'янв', fullLabel: 'Январь', actual: 87.5 },
    { id: 'feb', label: 'фев', fullLabel: 'Февраль', actual: 120 },
    { id: 'mar', label: 'мар', fullLabel: 'Март', actual: null },
  ],
};

const periodButton = (label: RegExp) =>
  screen.getByRole('button', { name: label });

describe('PeriodPlanCard', () => {
  it('показывает факт, план, отклонение и исполнение в подробной карточке', () => {
    render(<PeriodPlanCard data={data} size="l" />);

    expect(screen.getByRole('heading', { name: 'Выручка' })).toBeDefined();
    expect(screen.getByText('2026')).toBeDefined();
    const table = within(
      screen.getByRole('table', { name: 'Исполнение плана' }),
    );
    expect(table.getByRole('columnheader', { name: 'Февраль' })).toBeDefined();
    expect(
      table.getByRole('cell', { name: '120\u00a0млн\u00a0₽' }),
    ).toBeDefined();
    expect(
      table.getByRole('cell', { name: '100\u00a0млн\u00a0₽' }),
    ).toBeDefined();
    expect(
      table.getByRole('cell', { name: '+20\u00a0млн\u00a0₽' }),
    ).toBeDefined();
    expect(table.getByRole('cell', { name: '120%' })).toBeDefined();
  });

  it('при выборе будущего периода показывает плановое число и возвращает к текущему', () => {
    const onSelectedPeriodChange = vi.fn();
    render(
      <PeriodPlanCard
        data={data}
        size="l"
        onSelectedPeriodChange={onSelectedPeriodChange}
      />,
    );

    fireEvent.click(periodButton(/Март/u));

    expect(onSelectedPeriodChange).toHaveBeenLastCalledWith('mar');
    expect(screen.getByText('млн ₽, план')).toBeDefined();
    expect(screen.getByRole('cell', { name: 'ещё нет' })).toBeDefined();
    expect(screen.queryByRole('rowheader', { name: 'Отклонение' })).toBeNull();

    fireEvent.click(periodButton(/к\s+текущему периоду/u));

    expect(onSelectedPeriodChange).toHaveBeenLastCalledWith('feb');
    expect(screen.getByRole('columnheader', { name: 'Февраль' })).toBeDefined();
  });

  it('показывает periodLabel вместо подписи из данных', () => {
    const { rerender } = render(
      <PeriodPlanCard data={data} size="s" periodLabel="Отчётный год" />,
    );

    expect(screen.getByText('Отчётный год')).toBeDefined();
    expect(screen.queryByText('2026')).toBeNull();

    rerender(<PeriodPlanCard data={data} size="s" periodLabel="" />);
    expect(screen.queryByText('2026')).toBeNull();
  });

  it('сообщает новый id, а управляемый выбор меняет после обновления пропа', () => {
    const onSelectedPeriodChange = vi.fn();
    const props = { data, size: 'm', onSelectedPeriodChange } as const;
    const { rerender } = render(
      <PeriodPlanCard {...props} selectedPeriodId="jan" />,
    );

    expect(screen.getByText('87,5')).toBeDefined();
    fireEvent.click(periodButton(/Февраль/u));

    expect(onSelectedPeriodChange).toHaveBeenLastCalledWith('feb');
    expect(screen.getByText('87,5')).toBeDefined();

    rerender(<PeriodPlanCard {...props} selectedPeriodId="feb" />);

    expect(screen.getByText('120')).toBeDefined();
  });

  it('при смене значения в селекте сбрасывает внутренний выбор даже при совпадающем id', () => {
    const props = { data, size: 's', periodLabel: 'Отчётный год' } as const;
    const headerSelect = {
      label: 'Год',
      value: '2026',
      options: [
        { value: '2026', label: '2026' },
        { value: '2025', label: '2025' },
      ],
      onChange: vi.fn(),
    };
    const { rerender } = render(
      <PeriodPlanCard {...props} headerSelect={headerSelect} />,
    );

    expect(screen.getByRole('combobox')).toBeDefined();
    expect(screen.queryByText('Отчётный год')).toBeNull();
    fireEvent.click(periodButton(/Март/u));
    expect(screen.getByText('факта ещё нет')).toBeDefined();

    rerender(
      <PeriodPlanCard
        {...props}
        headerSelect={{ ...headerSelect, value: '2025' }}
      />,
    );

    expect(screen.queryByText('факта ещё нет')).toBeNull();
    expect(screen.getByText('Февраль')).toBeDefined();
  });

  it('по стрелке в компактной карточке сдвигает окно за видимый край', () => {
    const periods = Array.from({ length: 10 }, (_, index) => ({
      id: `${index + 1}`,
      label: `Период ${index + 1}`,
      actual: 10,
    }));
    const onSelectedPeriodChange = vi.fn();
    render(
      <PeriodPlanCard
        data={{ ...data, currentPeriodId: '5', periods }}
        size="s"
        onSelectedPeriodChange={onSelectedPeriodChange}
      />,
    );

    expect(screen.queryByRole('button', { name: /Период 4\b/u })).toBeNull();
    fireEvent.keyDown(periodButton(/Период 5\b/u), { key: 'ArrowLeft' });

    expect(onSelectedPeriodChange).toHaveBeenLastCalledWith('4');
    expect(periodButton(/Период 4\b/u)).toBeDefined();
  });

  it('вызывает действие по нажатию доступной кнопки', () => {
    const onClick = vi.fn();
    render(
      <PeriodPlanCard
        data={data}
        size="s"
        action={{ label: 'Открыть отчёт', onClick }}
      />,
    );

    fireEvent.click(periodButton(/Открыть отчёт/u));

    expect(onClick).toHaveBeenCalledOnce();
  });
});
