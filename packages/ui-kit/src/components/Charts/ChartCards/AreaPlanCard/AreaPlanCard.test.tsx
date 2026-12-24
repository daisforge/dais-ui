import { fireEvent, render, screen } from '@testing-library/react';
import {
  dataBlue,
  dataBlueTransparentHover,
  dataGreen,
  dataGreenTransparentHover,
  dataOrchid,
  dataRed,
  dataRedTransparentHover,
} from '@ui-kit/tokens';
import { describe, expect, it, onTestFinished, vi } from 'vitest';

import { AreaPlanCard } from './AreaPlanCard';

const style = () => getComputedStyle(screen.getByRole('article'));
function expectAccent(token: string) {
  const accent = style().getPropertyValue('--area-accent');
  expect(accent.replace(/\s/g, '')).toBe(token.replace(/\s/g, ''));
}
/** Оценка статуса в M и L, атрибут data-tone у строки статуса. */
const statusTone = (text: string) =>
  screen
    .getByText(text, { selector: '.av-card-status' })
    .getAttribute('data-tone');
/** Крупное число вместе с единицей. */
const valueText = () =>
  screen.getByRole('article').querySelector('.av-card-value')?.textContent;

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
  expect(statusTone('ниже планового темпа')).toBeNull();
  rerender(<AreaPlanCard {...props} better="down" accent="orchid" />);
  expectAccent(dataGreen);
  expect(statusTone('ниже планового темпа')).toBe('positive');
  expect(valueText()).toBe('\u22120,125\u00a0млн\u00a0₽');
  expect(screen.getByText('накоплено 19,875 из 120,000')).toBeDefined();

  fireEvent.keyDown(screen.getByRole('slider'), { key: 'Home' });
  expectAccent(dataGreen);
  expect(statusTone('выше планового темпа')).toBe('negative');
  expect(valueText()).toBe('+0,250\u00a0млн\u00a0₽');

  rerender(<AreaPlanCard {...props} better="down" wholeDeviation />);
  expect(valueText()).toBe('0\u00a0млн\u00a0₽');
  expect(statusTone('идём по плану')).toBe('accent');
  expect(screen.getByText('накоплено 10,250 из 120,000')).toBeDefined();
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

  expect(statusTone('99% плана')).toBeNull();
  rerender(<AreaPlanCard {...props} better="down" />);
  expect(statusTone('99% плана')).toBe('positive');
  expect(valueText()).toBe('39,50%');
  expect(screen.getByText('\u22120,50 п.п. к плану')).toBeDefined();

  for (const better of ['up', 'down'] as const) {
    rerender(
      <AreaPlanCard
        {...props}
        better={better}
        data={{ ...props.data, periods: [{ month: 1, actual: 40, plan: 40 }] }}
      />,
    );
    expect(statusTone('100% плана')).toBe('positive');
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

    expect(valueText()).toBe('+10\u00a0п.п.');
    // В S накопленного итога в сводке нет, он остаётся в описании графика
    if (size === 's')
      expect(screen.queryByText('накоплено 50% из 80%')).toBeNull();
    else
      expect(screen.getByText('накоплено 50% из 80%').textContent).toBe(
        'накоплено 50%\u00a0из\u00a080%',
      );
    expect(screen.getByRole('slider').getAttribute('aria-valuetext')).toMatch(
      /накоплено 50%\sиз\s80%$/u,
    );
  },
);

it.each(['s', 'm'] as const)(
  'в размере %s показывает статус один раз и не держит в разметке скрытую сводку',
  (size) => {
    render(
      <AreaPlanCard
        variant="pace"
        size={size}
        better="up"
        data={{
          title: 'Темп годового плана',
          unit: 'шт.',
          year: 2027,
          currentMonth: 2,
          annualPlan: 312,
          periods: [20, 24].map((actual, index) => ({
            month: index + 1,
            actual,
          })),
        }}
      />,
    );

    const text = screen.getByRole('article').textContent ?? '';
    expect(text.match(/отстаём от\sплана/gu)).toHaveLength(1);
    expect(/Февраль\s2027/u.test(text)).toBe(size === 'm');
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

    expect(valueText()).toBe('50%');
    for (const difference of screen.getAllByText(`+${50 - plan} п.п. к плану`))
      expect(difference.textContent).toBe(
        `+${50 - plan}\u00a0п.п. к\u00a0плану`,
      );
    if (plan)
      expect(screen.getAllByText('125% плана').length).toBeGreaterThan(0);
    else expect(screen.queryAllByText(/% плана/u)).toHaveLength(0);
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

        unobserve = vi.fn();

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
        dataBlueTransparentHover,
        dataBlueTransparentHover,
      ]);
      expect(
        Array.from(areas, (area) => area.getAttribute('fill-opacity')),
      ).toEqual(['1', '1']);
    }
  },
);

it('у темпа не красит начало линии цветом другой стороны, у разрыва без сетки доводит пунктир до подписей оси', () => {
  vi.stubGlobal('matchMedia', () => ({
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn();

      unobserve = vi.fn();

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
      { month: 1, actual: 5, plan: 12 },
      { month: 2, actual: 15, plan: 12 },
      { month: 3, actual: 13, plan: 12 },
    ],
  };
  const { container, rerender } = render(
    <AreaPlanCard variant="pace" size="s" data={data} />,
  );
  const split = (id: string) =>
    Number(
      container
        .querySelector(`linearGradient[id$="-${id}"] stop:nth-child(2)`)
        ?.getAttribute('offset'),
    );
  // Отклонение сразу уходит вниз: у обводки граница цветов выше нуля
  expect(split('stroke')).toBeLessThan(split('fill'));

  rerender(<AreaPlanCard variant="gap" size="s" data={data} />);
  const plot = container.querySelector('clipPath[id^="recharts"] rect');
  const pointer = container.querySelector('line[stroke-dasharray="2 3"]');
  expect(Number(pointer?.getAttribute('y2'))).toBeGreaterThan(
    Number(plot?.getAttribute('y')) + Number(plot?.getAttribute('height')),
  );
});

it('в размере S показывает shortTitle, а полный заголовок остаётся в подписи карточки', () => {
  const data = {
    title: 'Расходы на обучение',
    shortTitle: 'Расходы',
    unit: 'шт.',
    year: 2026,
    currentMonth: 1,
    periods: [{ month: 1, actual: 10, plan: 12 }],
  };
  const { rerender } = render(
    <AreaPlanCard variant="gap" size="s" data={data} />,
  );

  expect(screen.getByRole('heading', { level: 4 }).textContent).toBe('Расходы');
  expect(
    screen.getByRole('article', { name: 'Расходы на обучение' }),
  ).toBeDefined();

  rerender(<AreaPlanCard variant="gap" size="m" data={data} />);
  expect(screen.getByRole('heading', { level: 4 }).textContent).toBe(
    'Расходы на\u00a0обучение',
  );
});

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

describe('график', () => {
  const months = [20, 24, 23, 26, 28];
  const mockChart = () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();

        unobserve = vi.fn();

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
  };
  const pace = {
    title: 'Темп годового плана',
    unit: 'шт.',
    year: 2027,
    currentMonth: 5,
    annualPlan: 312,
    periods: months.map((actual, index) => ({ month: index + 1, actual })),
  };

  it('у темпа ставит текущую точку над подписью месяца и подписывает линию «План»', () => {
    mockChart();
    const { container } = render(
      <AreaPlanCard variant="pace" size="l" better="up" data={pace} />,
    );

    const point = container.querySelector('circle[r="4.5"]');
    const may = screen.getByText('май', { selector: 'text' });
    expect(Number(point?.getAttribute('cx'))).toBeCloseTo(
      Number(may.getAttribute('x')),
    );
    expect(screen.getByText('План', { selector: 'text' })).toBeDefined();
    expect(screen.queryByText('По плану')).toBeNull();
  });

  it('у плана месяца показывает точкой одиночный факт между пропусками и красит заливки прозрачными токенами', () => {
    mockChart();
    const { container } = render(
      <AreaPlanCard
        variant="gap"
        size="m"
        better="up"
        data={{
          title: 'Обращения',
          unit: 'шт.',
          year: 2027,
          currentMonth: 4,
          periods: [
            { month: 1, actual: 20, plan: 22 },
            { month: 2, actual: 24, plan: 22 },
            { month: 3, actual: null, plan: 22 },
            { month: 4, actual: 23, plan: 22 },
          ],
        }}
      />,
    );

    fireEvent.keyDown(screen.getByRole('slider'), { key: 'Home' });
    expect(container.querySelectorAll('circle[r="3"]')).toHaveLength(1);
    expect(
      Array.from(container.querySelectorAll('.recharts-area-area'), (area) =>
        area.getAttribute('fill'),
      ),
    ).toEqual([dataGreenTransparentHover, dataRedTransparentHover]);
  });
});
