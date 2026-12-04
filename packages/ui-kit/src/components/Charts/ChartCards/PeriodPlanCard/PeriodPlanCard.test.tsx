import { act, fireEvent, render, screen, within } from '@testing-library/react';
import {
  dataBlue,
  dataOrchid,
  textNegative,
  textSecondary,
} from '@ui-kit/tokens';
import { describe, expect, it, vi } from 'vitest';

import {
  type ChartCardAccent,
  PeriodPlanCard,
  type PeriodPlanData,
} from './index';

const data: PeriodPlanData = {
  title: 'Выручка',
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

const getAccent = () =>
  getComputedStyle(screen.getByRole('article'))
    .getPropertyValue('--period-plan-accent')
    .replace(/\s/g, '');

describe('PeriodPlanCard', () => {
  it('сохраняет скругление и непрозрачность столбцов при передаче прежних настроек', () => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();

        disconnect = vi.fn();
      },
    );

    const bounds = vi
      .spyOn(Element.prototype, 'getBoundingClientRect')
      .mockReturnValue(new DOMRect(0, 0, 510, 240));

    try {
      const { container, rerender } = render(<PeriodPlanCard data={data} />);
      const unselectedBar = () =>
        container.querySelector('g[opacity="0.28"] .recharts-rectangle');
      const roundedPath = unselectedBar()?.getAttribute('d');
      expect(roundedPath).toBeTruthy();

      const appearance = { bandFill: 64, radius: 0, muted: 0.8 };
      rerender(<PeriodPlanCard data={data} appearance={appearance} />);

      expect(unselectedBar()?.getAttribute('d')).toBe(roundedPath);
    } finally {
      bounds.mockRestore();
      vi.unstubAllGlobals();
    }
  });

  it('показывает нейтральный цвет, когда отклонение округляется до нуля', () => {
    const report = {
      ...data,
      better: 'down' as const,
      targetPerPeriod: 0.3,
      currentPeriodId: 'jan',
      periods: [{ id: 'jan', label: 'Январь', actual: 0.1 + 0.2 }],
    };
    render(<PeriodPlanCard data={report} valueDigits={2} />);
    expect(getComputedStyle(screen.getByRole('article')).width).toBe('250px');

    const completion = screen.getByText(/^100%\sплана$/u);
    const colors = Array.from(document.styleSheets).flatMap((sheet) =>
      Array.from(sheet.cssRules).flatMap((rule) =>
        rule instanceof CSSStyleRule && completion.matches(rule.selectorText)
          ? [rule.style.getPropertyValue('color').replace(/\s/gu, '')]
          : [],
      ),
    );
    expect(colors).toContain(textSecondary.replace(/\s/gu, ''));
    expect(colors).not.toContain(textNegative.replace(/\s/gu, ''));
  });

  it('показывает точность значений в таблице и при выборе столбца с клавиатуры', () => {
    render(
      <PeriodPlanCard
        data={data}
        size="l"
        selectedPeriodId="jan"
        valueDigits={3}
        tooltip={{ showDelay: 0, animated: false }}
      />,
    );

    expect(screen.getByRole('cell', { name: /87,500\sмлн\s₽/u })).toBeDefined();
    expect(
      screen.getByRole('cell', { name: /100,000\sмлн\s₽/u }),
    ).toBeDefined();
    expect(
      screen.getByRole('cell', { name: /-12,500\sмлн\s₽/u }),
    ).toBeDefined();
    expect(screen.getByRole('cell', { name: '88%' })).toBeDefined();
    const january = periodButton(/^Январь · Факт 87,500\sмлн\s₽$/u);
    act(() => january.focus());
    expect(screen.getByText('Январь · Факт 87,500 млн ₽')).toBeDefined();
  });

  it.each(['s', 'm', 'l'] as const)(
    'применяет цвет и тень кнопки действия в размере %s',
    (size) => {
      const action = { label: 'Открыть отчёт', onClick: vi.fn() };
      const accent: ChartCardAccent = 'orchid';
      const { rerender } = render(
        <PeriodPlanCard data={data} size={size} action={action} />,
      );
      const button = () => screen.getByRole('button', { name: action.label });
      expect(getAccent()).toBe(dataBlue.replace(/\s/g, ''));
      expect(getComputedStyle(button()).boxShadow).not.toContain(
        '--period-plan-accent',
      );

      rerender(
        <PeriodPlanCard
          data={data}
          size={size}
          action={action}
          accent={accent}
        />,
      );
      expect(getAccent()).toBe(dataOrchid.replace(/\s/g, ''));
      expect(getComputedStyle(button()).boxShadow).toContain(
        '--period-plan-accent',
      );
      fireEvent.click(button());
      expect(action.onClick).toHaveBeenCalledOnce();
    },
  );

  it.each(['loading', 'error'] as const)(
    'сохраняет акцент в состоянии %s',
    (loadState) => {
      render(
        <PeriodPlanCard
          loadState={loadState}
          size="m"
          accent="orchid"
          action={{ label: 'Открыть отчёт', onClick: vi.fn() }}
        />,
      );
      expect(getAccent()).toBe(dataOrchid.replace(/\s/g, ''));
      expect(
        screen.queryByRole('button', { name: 'Открыть отчёт' }),
      ).toBeNull();
    },
  );

  it.each(['s', 'm', 'l'] as const)(
    'при процентном показателе в размере %s сохраняет долю плана, а разницу показывает в п.п.',
    (size) => {
      render(
        <PeriodPlanCard
          size={size}
          data={{
            ...data,
            unit: '%',
            targetPerPeriod: 40,
            periods: [{ id: 'feb', label: 'фев', actual: 50 }],
          }}
        />,
      );

      if (size === 'l') {
        expect(screen.getByRole('cell', { name: '50%' })).toBeDefined();
        expect(screen.getByRole('cell', { name: '40%' })).toBeDefined();
        expect(
          screen.getByRole('cell', { name: '+10\u00a0п.п.' }),
        ).toBeDefined();
        expect(screen.getByRole('cell', { name: '125%' })).toBeDefined();
      } else {
        expect(screen.getByText('125% плана')).toBeDefined();
        if (size === 'm')
          expect(screen.getByText('+10 п.п. к плану')).toBeDefined();
      }
    },
  );

  it('показывает факт, план, отклонение и исполнение в подробной карточке', () => {
    render(<PeriodPlanCard data={data} size="l" periodLabel="2026" />);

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

  it('в компактной карточке при нулевом плане показывает абсолютное отклонение вместо доли', () => {
    render(
      <PeriodPlanCard
        size="s"
        data={{
          ...data,
          unit: '%',
          targetPerPeriod: 0,
          periods: [{ id: 'feb', label: 'фев', actual: 10 }],
        }}
      />,
    );

    expect(screen.getByText('+10 п.п. к плану').textContent).toBe(
      '+10\u00a0п.п. к\u00a0плану',
    );
    expect(screen.queryByText(/% плана/u)).toBeNull();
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

  it('настраивает показ с клавиатуры и сохраняет выбор периода без подсказки', () => {
    vi.useFakeTimers();
    try {
      const onSelectedPeriodChange = vi.fn();
      const props = { data, size: 'm', onSelectedPeriodChange } as const;
      const { rerender } = render(
        <PeriodPlanCard {...props} tooltip={{ showDelay: 100 }} />,
      );
      const febReadout = 'Февраль · Факт 120 млн ₽';
      const marReadout = 'Март · План 100 млн ₽';
      const feb = periodButton(/^Февраль · Факт 120\sмлн\s₽$/u);
      const mar = periodButton(/^Март · План 100\sмлн\s₽$/u);

      act(() => feb.focus());
      act(() => vi.advanceTimersByTime(60));
      expect(screen.queryByText(febReadout)).toBeNull();
      fireEvent.keyDown(feb, { key: 'ArrowRight' });
      expect(document.activeElement).toBe(mar);
      expect(onSelectedPeriodChange).toHaveBeenLastCalledWith('mar');
      act(() => vi.advanceTimersByTime(40));
      expect(screen.queryByText(febReadout)).toBeNull();
      expect(screen.queryByText(marReadout)).toBeNull();
      act(() => vi.advanceTimersByTime(60));
      expect(screen.getByText(marReadout)).toBeDefined();

      fireEvent.keyDown(mar, { key: 'ArrowLeft' });
      act(() => feb.blur());
      act(() => vi.advanceTimersByTime(100));
      expect(screen.queryByText(febReadout)).toBeNull();

      act(() => feb.focus());
      rerender(<PeriodPlanCard {...props} tooltip={false} />);
      act(() => vi.advanceTimersByTime(100));
      expect(screen.queryByText(febReadout)).toBeNull();
      fireEvent.keyDown(feb, { key: 'ArrowRight' });
      expect(mar.getAttribute('aria-pressed')).toBe('true');
      expect(screen.queryByText(marReadout)).toBeNull();
      expect(screen.getByRole('heading', { name: 'Выручка' })).toBeDefined();

      rerender(<PeriodPlanCard {...props} />);
      expect(screen.queryByText(marReadout)).toBeNull();
      fireEvent.keyDown(mar, { key: 'ArrowLeft' });
      act(() => vi.advanceTimersByTime(299));
      expect(screen.queryByText(febReadout)).toBeNull();
      act(() => vi.advanceTimersByTime(1));
      expect(screen.getByText(febReadout)).toBeDefined();

      rerender(
        <PeriodPlanCard
          {...props}
          tooltip={{ showDelay: 0, animated: false }}
        />,
      );
      fireEvent.keyDown(feb, { key: 'ArrowRight' });
      expect(screen.getByText(marReadout)).toBeDefined();
    } finally {
      vi.useRealTimers();
    }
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
