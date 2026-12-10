import { fireEvent, render, screen } from '@testing-library/react';
import { dataBlue, dataGreen, dataOrchid, dataRed } from '@ui-kit/tokens';
import { expect, it, onTestFinished, vi } from 'vitest';

import { AreaPlanCard } from './AreaPlanCard';

const style = () => getComputedStyle(screen.getByRole('article'));
function expectAccent(token: string) {
  const accent = style().getPropertyValue('--area-accent');
  expect(accent.replace(/\s/g, '')).toBe(token.replace(/\s/g, ''));
}

it('в pace оценивает траты ниже темпа как благоприятные и сохраняет знак отклонения', () => {
  const props = {
    variant: 'pace',
    size: 'm',
    valueDigits: 3,
    data: {
      title: 'Расходы',
      unit: 'млн ₽',
      year: 2026,
      currentMonth: 2,
      annualPlan: 120,
      periods: [
        { month: 1, actual: 10.25 },
        { month: 2, actual: 9.625 },
      ],
    },
  } as const;
  const { rerender } = render(<AreaPlanCard {...props} accent="orchid" />);

  expectAccent(dataOrchid);
  expect(
    screen
      .getByTitle('ниже планового темпа')
      .firstElementChild?.getAttribute('data-tone'),
  ).toBeNull();
  rerender(<AreaPlanCard {...props} better="down" accent="orchid" />);
  expectAccent(dataGreen);
  expect(
    screen
      .getByTitle('ниже планового темпа')
      .firstElementChild?.getAttribute('data-tone'),
  ).toBe('positive');
  expect(screen.getByTitle('-0,125 млн ₽')).toBeDefined();
  expect(screen.getByTitle('накоплено 19,875 из 120,000')).toBeDefined();

  fireEvent.keyDown(screen.getByRole('slider'), { key: 'Home' });
  expectAccent(dataGreen);
  expect(
    screen
      .getByTitle('выше планового темпа')
      .firstElementChild?.getAttribute('data-tone'),
  ).toBe('negative');
  expect(screen.getByTitle('+0,250 млн ₽')).toBeDefined();

  rerender(<AreaPlanCard {...props} better="down" wholeDeviation />);
  expect(screen.getByTitle('0 млн ₽')).toBeDefined();
  expect(
    screen
      .getByTitle('идём по плану')
      .firstElementChild?.getAttribute('data-tone'),
  ).toBe('accent');
  expect(screen.getByTitle('накоплено 10,250 из 120,000')).toBeDefined();
});

it('в gap меняет цвет отклонения для лимита и оставляет процент исполнения целым', () => {
  const props = {
    variant: 'gap',
    size: 'm',
    valueDigits: 2,
    data: {
      title: 'Расходы',
      unit: '%',
      year: 2026,
      currentMonth: 1,
      periods: [{ month: 1, actual: 39.5, plan: 40 }],
    },
  } as const;
  const { rerender } = render(<AreaPlanCard {...props} />);

  expect(
    screen.getByTitle('99% плана').firstElementChild?.getAttribute('data-tone'),
  ).toBeNull();
  rerender(<AreaPlanCard {...props} better="down" />);
  expect(
    screen.getByTitle('99% плана').firstElementChild?.getAttribute('data-tone'),
  ).toBe('positive');
  expect(screen.getByTitle('39,50%')).toBeDefined();
  expect(screen.getByTitle('-0,50 п.п. к плану')).toBeDefined();

  for (const better of ['up', 'down'] as const) {
    rerender(
      <AreaPlanCard
        {...props}
        better={better}
        data={{ ...props.data, periods: [{ month: 1, actual: 40, plan: 40 }] }}
      />,
    );
    expect(
      screen
        .getByTitle('100% плана')
        .firstElementChild?.getAttribute('data-tone'),
    ).toBe('positive');
    expectAccent(dataGreen);
  }
});

it.each(['s', 'm', 'l'] as const)(
  'в pace размера %s показывает дельту в п.п., а накопленный факт и план в процентах',
  (size) => {
    render(
      <AreaPlanCard
        variant="pace"
        size={size}
        data={{
          title: 'Выполнение',
          unit: '%',
          year: 2026,
          currentMonth: 6,
          annualPlan: 80,
          periods: [10, 10, 10, 10, 5, 5].map((actual, index) => ({
            month: index + 1,
            actual,
          })),
        }}
      />,
    );

    expect(screen.getByTitle('+10 п.п.').title).toBe('+10\u00a0п.п.');
    expect(screen.getByTitle('накоплено 50% из 80%').title).toBe(
      'накоплено 50% из\u00a080%',
    );
  },
);

it.each([40, 0])(
  'в gap с планом %s разделяет абсолютную разницу и исполнение',
  (plan) => {
    render(
      <AreaPlanCard
        variant="gap"
        size="m"
        data={{
          title: 'Выполнение',
          unit: '%',
          year: 2026,
          currentMonth: 1,
          periods: [{ month: 1, actual: 50, plan }],
        }}
      />,
    );

    expect(screen.getByTitle('50%')).toBeDefined();
    expect(screen.getByTitle(`+${50 - plan} п.п. к плану`).title).toBe(
      `+${50 - plan}\u00a0п.п. к\u00a0плану`,
    );
    if (plan) expect(screen.getByTitle('125% плана')).toBeDefined();
    else expect(screen.queryByTitle(/% плана/u)).toBeNull();
  },
);

it('использует синий акцент по умолчанию и сохраняет выбранный акцент при загрузке и ошибке', () => {
  const data = {
    title: 'Выпуск продукции',
    unit: 'шт.',
    year: 2026,
    currentMonth: 1,
    periods: [{ month: 1, actual: 10, plan: 12 }],
  };
  const props = { variant: 'gap', data } as const;
  const { rerender } = render(<AreaPlanCard {...props} />);

  expectAccent(dataBlue);
  expect(style().width).toBe('250px');
  expect(style().getPropertyValue('--chart-card-glow')).toBe('9%');

  const removedProps = { cardRadius: 0, cardGlow: 0 };
  const radius = style().borderRadius;
  rerender(<AreaPlanCard {...props} {...removedProps} accent="orchid" />);
  expectAccent(dataOrchid);
  rerender(<AreaPlanCard {...props} better="up" accent="orchid" />);
  expectAccent(dataRed);
  expect(style().getPropertyValue('--chart-card-glow')).toBe('9%');
  expect(style().borderRadius).toBe(radius);

  for (const loadState of ['loading', 'error'] as const) {
    rerender(
      <AreaPlanCard
        size="s"
        loadState={loadState}
        accent="orchid"
        {...removedProps}
      />,
    );
    expectAccent(dataOrchid);
    expect(style().getPropertyValue('--chart-card-glow')).toBe('9%');
    expect(style().borderRadius).toBe(radius);
  }
});

it.each(['pace', 'gap'] as const)(
  'в %s сохраняет толщину и заливку при передаче удалённых настроек',
  (variant) => {
    vi.stubGlobal('matchMedia', () => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();

        disconnect = vi.fn();
      },
    );
    const bounds = vi
      .spyOn(Element.prototype, 'getBoundingClientRect')
      .mockReturnValue(new DOMRect(0, 0, 640, 240));
    onTestFinished(() => {
      bounds.mockRestore();
      vi.unstubAllGlobals();
    });
    const data = {
      title: 'Выпуск продукции',
      unit: 'шт.',
      year: 2026,
      currentMonth: 3,
      annualPlan: 120,
      periods: [
        { month: 1, actual: 10, plan: 12 },
        { month: 2, actual: 15, plan: 12 },
        { month: 3, actual: 13, plan: 12 },
      ],
    };
    const appearance = { curve: 'straight', stroke: 5, fill: 0 } as const;

    const options = { data, appearance, motion: false };
    render(
      variant === 'pace' ? (
        <AreaPlanCard variant="pace" {...options} />
      ) : (
        <AreaPlanCard variant="gap" {...options} />
      ),
    );

    const card = screen.getByRole('article');
    const factLine = card.querySelector(
      variant === 'pace'
        ? '.recharts-area-curve[stroke-width="2"]'
        : '.recharts-line-curve[stroke-width="2"]',
    );
    expect(factLine?.getAttribute('d')).toContain('C');
    expect(card.querySelector('circle[r="4.5"]')?.getAttribute('fill')).toBe(
      dataBlue,
    );
    expect(card.querySelector('feGaussianBlur')).not.toBeNull();
    const areas = card.querySelectorAll('.recharts-area-area');
    if (variant === 'pace') {
      expect(areas).toHaveLength(1);
      // querySelectorAll в jsdom 29 не находит элементы, если SVG-тег в camelCase
      // стоит слева от комбинатора ('linearGradient stop'); querySelector ниже
      // с таким селектором работает
      expect(
        Array.from(card.querySelectorAll('linearGradient'), (gradient) =>
          Array.from(gradient.querySelectorAll('stop'), (stop) =>
            stop.getAttribute('stop-color'),
          ),
        ).flat(),
      ).toEqual(Array(8).fill(dataBlue));
      expect(
        card.querySelector('linearGradient stop[stop-opacity="0.24"]'),
      ).not.toBeNull();
    } else {
      expect(Array.from(areas, (area) => area.getAttribute('fill'))).toEqual([
        dataBlue,
        dataBlue,
      ]);
      expect(
        Array.from(areas, (area) => area.getAttribute('fill-opacity')),
      ).toEqual(['0.3', '0.26']);
    }
  },
);

it('при смене набора данных сохраняет селект и сбрасывает выбранный месяц', () => {
  const data = {
    title: 'Отклонение',
    unit: 'шт.',
    year: 2026,
    currentMonth: 2,
    periods: [
      { month: 1, actual: 10, plan: 12 },
      { month: 2, actual: 15, plan: 12 },
    ],
  };
  const options = [2026, 2025].map((year) => ({
    value: String(year),
    label: String(year),
  }));
  const headerSelect = {
    label: 'Выбрать период',
    value: '2026',
    options,
    onChange: vi.fn(),
  };
  const props = { variant: 'gap', size: 's', data } as const;
  const { rerender } = render(
    <AreaPlanCard {...props} periodLabel="Отчётный год" />,
  );
  expect(screen.getByText('Отчётный год').tagName).toBe('SPAN');
  expect(screen.queryByRole('combobox')).toBeNull();

  rerender(<AreaPlanCard {...props} periodLabel="" />);
  expect(screen.queryByTitle('')).toBeNull();
  expect(screen.queryByText('2026')).toBeNull();

  rerender(
    <AreaPlanCard
      {...props}
      periodLabel="Отчётный год"
      headerSelect={headerSelect}
    />,
  );
  expect(screen.queryByText('Отчётный год')).toBeNull();

  const select = screen.getByRole('combobox');
  const slider = screen.getByRole('slider');
  expect(slider.getAttribute('aria-valuetext')).toMatch(
    /^Февраль, 15\sшт\., 125% плана/u,
  );
  fireEvent.keyDown(slider, { key: 'Home' });
  expect(slider.getAttribute('aria-valuenow')).toBe('1');
  expect(slider.getAttribute('aria-valuetext')).toMatch(
    /^Январь, 10\sшт\., 83% плана/u,
  );
  rerender(
    <AreaPlanCard
      {...props}
      headerSelect={{ ...headerSelect, value: '2025' }}
    />,
  );
  expect(screen.getByRole('combobox')).toBe(select);
  expect(screen.getByRole('slider').getAttribute('aria-valuenow')).toBe('2');
  fireEvent.keyDown(screen.getByRole('slider'), { key: 'Home' });
  rerender(
    <AreaPlanCard
      {...props}
      data={{ ...data, year: 2025 }}
      headerSelect={{ ...headerSelect, value: '2025' }}
    />,
  );
  expect(screen.getByRole('combobox')).toBe(select);
  expect(screen.getByRole('slider').getAttribute('aria-valuenow')).toBe('2');
});
