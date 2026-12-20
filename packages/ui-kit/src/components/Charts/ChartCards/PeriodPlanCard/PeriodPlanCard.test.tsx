import { act, fireEvent, render, screen, within } from '@testing-library/react';
import {
  dataBlue,
  dataGreen,
  dataOrchid,
  dataRed,
  textNegative,
  textPositive,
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

// jsdom 29 отбрасывает box-shadow с color-mix(in oklab,var(…) 45%,transparent)
// в сжатом виде styled-components, хотя браузеры его применяют. Поэтому тень
// проверяется по тексту CSS-правил элемента, а не по getComputedStyle
const getCssRules = (element: Element) => {
  // Класс целиком: `.abc` не должен совпасть с `.abcd`
  const patterns = Array.from(
    element.classList,
    (name) =>
      new RegExp(`\\.${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`),
  );
  return Array.from(document.querySelectorAll('style'), (s) => s.textContent)
    .join('')
    .split('}')
    .filter((rule) => patterns.some((pattern) => pattern.test(rule)))
    .join('}');
};

const getTextColors = (element: Element) =>
  Array.from(document.styleSheets).flatMap((sheet) =>
    Array.from(sheet.cssRules).flatMap((rule) =>
      rule instanceof CSSStyleRule && element.matches(rule.selectorText)
        ? [rule.style.getPropertyValue('color').replace(/\s/gu, '')]
        : [],
    ),
  );

const getCompletionColors = () =>
  getTextColors(screen.getByText(/^100%\sплана$/u));

class ResizeObserverMock {
  observe = vi.fn();

  unobserve = vi.fn();

  disconnect = vi.fn();
}

describe('PeriodPlanCard', () => {
  it('сохраняет скругление и непрозрачность столбцов при передаче прежних настроек', () => {
    vi.stubGlobal('ResizeObserver', ResizeObserverMock);

    const bounds = vi
      .spyOn(Element.prototype, 'getBoundingClientRect')
      .mockReturnValue(new DOMRect(0, 0, 510, 240));

    try {
      const { container, rerender } = render(<PeriodPlanCard data={data} />);
      const unselectedBar = () =>
        container.querySelector('g[opacity="0.28"] .recharts-rectangle');
      const roundedPath = unselectedBar()?.getAttribute('d');
      expect(roundedPath).toBeTruthy();

      const appearance = { labels: false, radius: 0, muted: 0.8 };
      rerender(<PeriodPlanCard data={data} appearance={appearance} />);

      expect(unselectedBar()?.getAttribute('d')).toBe(roundedPath);
    } finally {
      bounds.mockRestore();
      vi.unstubAllGlobals();
    }
  });

  it.each([3, 18])(
    'ограничивает ширину столбцов и сохраняет всю полосу для выбора для %s периодов',
    (periodCount) => {
      vi.stubGlobal('ResizeObserver', ResizeObserverMock);
      const bounds = vi
        .spyOn(Element.prototype, 'getBoundingClientRect')
        .mockReturnValue(new DOMRect(0, 0, 510, 240));

      try {
        const onSelectedPeriodChange = vi.fn();
        const periods = [
          ...data.periods,
          ...Array.from(
            { length: periodCount - data.periods.length },
            (_, index) => ({
              id: String(index),
              label: String(index),
              actual: 110,
            }),
          ),
        ];
        const { container } = render(
          <PeriodPlanCard
            data={{ ...data, periods }}
            size="m"
            appearance={{ labels: true }}
            onSelectedPeriodChange={onSelectedPeriodChange}
          />,
        );
        const bars = Array.from(
          container.querySelectorAll('path.recharts-rectangle'),
        );
        const hitAreas = Array.from(
          container.querySelectorAll(
            'g[fill="transparent"][cursor="pointer"] > rect',
          ),
        );
        expect(bars).toHaveLength(periodCount);
        expect(hitAreas).toHaveLength(periodCount);
        const center = (element: Element) =>
          Number(element.getAttribute('x')) +
          Number(element.getAttribute('width')) / 2;

        bars.forEach((bar, index) => {
          const hit = hitAreas[index];
          if (!hit) throw new Error('Нет полосы выбора периода');
          const label = bar
            .closest('.recharts-bar-rectangle')
            ?.querySelector('text');
          const band = Number(hit.getAttribute('width'));
          expect(Number(bar.getAttribute('width'))).toBe(
            Math.min(32, Math.round(band * 0.64)),
          );
          expect(Math.abs(center(bar) - center(hit))).toBeLessThan(1);
          expect(
            Math.abs(Number(label?.getAttribute('x')) - center(hit)),
          ).toBeLessThan(1);
        });

        const january = hitAreas[0];
        if (!january) throw new Error('Нет полосы выбора января');
        fireEvent.click(january);
        expect(onSelectedPeriodChange).toHaveBeenLastCalledWith('jan');
        expect(periodButton(/Январь/u).getAttribute('aria-pressed')).toBe(
          'true',
        );
      } finally {
        bounds.mockRestore();
        vi.unstubAllGlobals();
      }
    },
  );

  it('показывает нейтральный цвет, когда отклонение округляется до нуля', () => {
    const report = {
      ...data,
      targetPerPeriod: 0.3,
      currentPeriodId: 'jan',
      periods: [{ id: 'jan', label: 'Январь', actual: 0.1 + 0.2 }],
    };
    render(<PeriodPlanCard data={report} better="down" valueDigits={2} />);
    expect(getComputedStyle(screen.getByRole('article')).width).toBe('250px');

    const colors = getCompletionColors();
    expect(colors).toContain(textSecondary.replace(/\s/gu, ''));
    expect(colors).not.toContain(textNegative.replace(/\s/gu, ''));
  });

  it.each(['up', 'down'] as const)(
    'окрашивает исполнение и акцент карточки в зелёный при точном выполнении плана для better=%s',
    (better) => {
      const report = {
        ...data,
        periods: [{ id: 'feb', label: 'Февраль', actual: 100 }],
      };
      const action = { label: 'Открыть отчёт', onClick: vi.fn() };
      const { rerender } = render(
        <PeriodPlanCard data={report} accent="orchid" action={action} />,
      );
      expect(getAccent()).toBe(dataOrchid.replace(/\s/gu, ''));
      expect(getCompletionColors()).toContain(
        textSecondary.replace(/\s/gu, ''),
      );

      rerender(
        <PeriodPlanCard
          data={report}
          better={better}
          accent="orchid"
          action={action}
        />,
      );
      expect(getAccent()).toBe(dataGreen.replace(/\s/gu, ''));
      expect(getCompletionColors()).toContain(textPositive.replace(/\s/gu, ''));
    },
  );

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
      screen.getByRole('cell', { name: /\u221212,500\sмлн\s₽/u }),
    ).toBeDefined();
    expect(screen.getByRole('cell', { name: '88%' })).toBeDefined();
    const january = periodButton(/^Январь · Факт 87,500\sмлн\s₽$/u);
    // Как браузер, jsdom 29 решает, виден ли фокус (:focus-visible), по
    // последнему событию ввода, в том числе из предыдущих тестов файла: после
    // событий мыши focus() считается фокусом мышью. Tab — переход с клавиатуры
    fireEvent.keyDown(document.body, { key: 'Tab' });
    act(() => january.focus());
    expect(screen.getByText('Январь · Факт 87,500 млн ₽')).toBeDefined();
  });

  it.each(['s', 'm', 'l'] as const)(
    'применяет цвет и тень кнопки действия по текущему периоду в размере %s',
    (size) => {
      const action = { label: 'Открыть отчёт', onClick: vi.fn() };
      const accent: ChartCardAccent = 'orchid';
      const props = { size, action, accent };
      const { rerender } = render(
        <PeriodPlanCard {...props} data={data} better="up" />,
      );
      const button = () => screen.getByRole('button', { name: action.label });
      expect(getAccent()).toBe(dataGreen.replace(/\s/g, ''));
      expect(getCssRules(button())).toMatch(
        /box-shadow:[^;}]*--period-plan-accent/,
      );

      fireEvent.click(periodButton(/Январь/u));
      expect(getAccent()).toBe(dataGreen.replace(/\s/g, ''));

      rerender(<PeriodPlanCard {...props} data={data} better="down" />);
      expect(getAccent()).toBe(dataRed.replace(/\s/g, ''));

      rerender(<PeriodPlanCard {...props} data={data} />);
      expect(getAccent()).toBe(dataOrchid.replace(/\s/g, ''));

      rerender(<PeriodPlanCard size={size} action={action} data={data} />);
      expect(getAccent()).toBe(dataBlue.replace(/\s/g, ''));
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

  it('в таблице L красит исполнение так же, как долю плана в S и M', () => {
    const { rerender } = render(
      <PeriodPlanCard data={data} size="l" better="up" />,
    );
    const completion = () =>
      within(screen.getByRole('cell', { name: '120%' })).getByText('120%');
    expect(getTextColors(completion())).toContain(
      textPositive.replace(/\s/gu, ''),
    );

    rerender(<PeriodPlanCard data={data} size="l" better="down" />);
    expect(getTextColors(completion())).toContain(
      textNegative.replace(/\s/gu, ''),
    );
  });

  it.each(['s', 'm', 'l'] as const)(
    'в размере %s начинает подпись периода с заглавной',
    (size) => {
      render(
        <PeriodPlanCard
          size={size}
          data={{
            ...data,
            periods: data.periods.map((period) => ({
              ...period,
              fullLabel: `${period.fullLabel?.toLowerCase()} 2026`,
            })),
          }}
        />,
      );

      expect(screen.getAllByText(/^Февраль\s2026$/u).length).toBeGreaterThan(0);
      expect(screen.queryByText(/^февраль/u)).toBeNull();
      expect(periodButton(/^Январь 2026 · Факт/u)).toBeDefined();
      if (size === 'l')
        expect(
          screen.getByRole('columnheader', { name: /^Февраль\s2026$/u }),
        ).toBeDefined();
    },
  );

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

  it('в размере S показывает shortTitle, а полный заголовок остаётся в подписи карточки', () => {
    const titled = {
      ...data,
      title: 'Выручка по направлениям',
      shortTitle: 'Выручка',
    };
    const { rerender } = render(<PeriodPlanCard data={titled} size="s" />);

    expect(screen.getByRole('heading', { level: 4 }).textContent).toBe(
      'Выручка',
    );
    expect(
      screen.getByRole('article', { name: 'Выручка по направлениям' }),
    ).toBeDefined();
    expect(
      screen.getByRole('heading', { level: 4 }).closest('[title]'),
    ).toBeNull();

    rerender(<PeriodPlanCard data={titled} size="m" />);
    expect(screen.getByRole('heading', { level: 4 }).textContent).toBe(
      'Выручка по\u00a0направлениям',
    );
  });

  it.each(['s', 'm', 'l'] as const)(
    'без периодов в размере %s показывает «Нет данных» вместо планового числа',
    (size) => {
      const onClick = vi.fn();
      render(
        <PeriodPlanCard
          data={{ ...data, periods: [] }}
          size={size}
          action={{ label: 'Открыть отчёт', onClick }}
        />,
      );

      expect(screen.getByRole('status').textContent).toBe('Нет данных');
      expect(screen.queryByText('100')).toBeNull();
      fireEvent.click(screen.getByRole('button', { name: 'Открыть отчёт' }));
      expect(onClick).toHaveBeenCalledOnce();
    },
  );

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
