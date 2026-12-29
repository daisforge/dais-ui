import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { act, fireEvent, render, screen } from '@testing-library/react';
import frameStyles from '@ui-kit/components/Charts/shared/styles/ChartCardRoot.module.css';
import {
  dataArctic,
  dataBlue,
  dataGreen,
  dataOrchid,
  dataRed,
  textAccent,
  textTertiaryActive,
} from '@ui-kit/tokens';
import { describe, expect, expectTypeOf, it, onTestFinished, vi } from 'vitest';

import {
  type ChartCardAccent,
  type TrendCalendarData,
  TrendCard,
  type TrendCardProps,
  type TrendForecastData,
  type TrendPairData,
} from './index';
import styles from './TrendCard.module.css';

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

// Акцент приходит переменной в style корня, её читают стили модуля
const getAccent = () =>
  screen
    .getByRole('article')
    .style.getPropertyValue('--trend-accent')
    .replace(/\s/g, '');

// CSS-модули в jsdom не применяются: вид проверяется классами и переменными
// на элементах, а значения — правилом в исходнике модуля
const moduleCss = readFileSync(
  join(__dirname, 'TrendCard.module.css'),
  'utf8',
).replace(/\/\*[\s\S]*?\*\//g, '');
const cssRule = (selector: string) => {
  // Правило с начала строки: `.corner {` не совпадёт с `.sideArea > .corner {`
  const start = moduleCss.indexOf(`\n${selector} {`);
  if (start < 0) throw new Error(`В TrendCard.module.css нет ${selector}`);
  return moduleCss
    .slice(start, moduleCss.indexOf('}', start))
    .replace(/\s+/g, ' ');
};

function mockChartBounds(width = 640, height = 240) {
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
    .mockReturnValue(new DOMRect(0, 0, width, height));
  onTestFinished(() => {
    bounds.mockRestore();
    vi.unstubAllGlobals();
  });
}

describe('TrendCard', () => {
  it('оценивает рост расходов как неблагоприятный и озвучивает значение месяца', () => {
    const data = {
      ...calendar,
      title: 'Расходы',
      unit: 'млн ₽',
      months: [
        { month: 1, value: 100 },
        { month: 2, value: 120 },
      ],
    };
    const { rerender } = render(
      <TrendCard variant="change" data={data} size="m" />,
    );
    const plot = screen.getByRole('slider', { name: 'Расходы' });
    expect(getAccent()).toBe(dataBlue.replace(/\s/g, ''));
    expect(
      screen.getByText(/\+20 млн ₽ к январю/u).dataset['tone'],
    ).toBeUndefined();
    rerender(
      <TrendCard
        variant="change"
        data={data}
        size="m"
        better="down"
        accent="orchid"
      />,
    );
    expect(getAccent()).toBe(dataRed.replace(/\s/g, ''));
    fireEvent.keyDown(plot, { key: 'Home' });
    expect(plot.getAttribute('aria-valuetext')).toMatch(/Январь, 100\sмлн\s₽/u);
    expect(getAccent()).toBe(dataRed.replace(/\s/g, ''));
    fireEvent.keyDown(plot, { key: 'ArrowRight' });
    expect(plot.getAttribute('aria-valuenow')).toBe('2');
    expect(plot.getAttribute('aria-valuetext')).toMatch(
      /Февраль, 120\sмлн\s₽, \+20\sмлн\s₽ к январю/u,
    );
  });

  it('в прогнозе использует факт текущего месяца для акцента при выборе других месяцев', () => {
    const { rerender } = render(
      <TrendCard variant="forecast" size="m" data={forecast} accent="orchid" />,
    );
    expect(getAccent()).toBe(dataOrchid.replace(/\s/g, ''));
    expect(screen.getByText('102% плана').dataset['tone']).toBeUndefined();

    rerender(
      <TrendCard
        variant="forecast"
        size="m"
        data={forecast}
        better="down"
        accent="orchid"
      />,
    );
    expect(getAccent()).toBe(dataRed.replace(/\s/g, ''));
    expect(screen.getByText('102% плана').dataset['tone']).toBe('negative');
    expect(screen.getByText('\u22122').dataset['tone']).toBe('positive');

    fireEvent.keyDown(screen.getByRole('slider'), { key: 'End' });
    expect(screen.getByText('98% плана').dataset['tone']).toBe('positive');
    expect(getAccent()).toBe(dataRed.replace(/\s/g, ''));

    for (const better of ['up', 'down'] as const) {
      rerender(
        <TrendCard
          variant="forecast"
          size="m"
          data={{
            ...forecast,
            year: forecast.year + 1,
            periods: [{ month: 8, actual: 90, plan: 90 }],
          }}
          better={better}
        />,
      );
      expect(getAccent()).toBe(dataGreen.replace(/\s/g, ''));
      expect(screen.getByText('100% плана').dataset['tone']).toBe('positive');
    }
  });

  it('в прогнозе не оценивает цветом отклонение от плана, которое после округления равно нулю', () => {
    const nearPlan: TrendForecastData = {
      ...forecast,
      periods: [{ month: 8, actual: 89.7, plan: 90 }],
    };
    const { rerender } = render(
      <TrendCard
        variant="forecast"
        size="m"
        data={nearPlan}
        better="up"
        valueDigits={0}
        accent="orchid"
      />,
    );
    expect(getAccent()).toBe(dataOrchid.replace(/\s/g, ''));
    expect(screen.getByText('100% плана').dataset['tone']).toBeUndefined();

    // С двумя знаками то же отклонение видно, и оно оценивается.
    rerender(
      <TrendCard
        variant="forecast"
        size="m"
        data={nearPlan}
        better="up"
        valueDigits={2}
        accent="orchid"
      />,
    );
    expect(getAccent()).toBe(dataRed.replace(/\s/g, ''));
    expect(screen.getByText('100% плана').dataset['tone']).toBe('negative');
  });

  it('в паре оценивает рост по better, сохраняя цвет семейства для кнопки', () => {
    const { rerender } = render(
      <TrendCard variant="pair" size="l" data={pair} accent="orchid" />,
    );
    expect(screen.getByText(/^\+11\sшт\.$/u).dataset['tone']).toBeUndefined();
    rerender(
      <TrendCard
        variant="pair"
        size="l"
        data={pair}
        better="down"
        accent="orchid"
      />,
    );
    expect(screen.getByText(/^\+11\sшт\.$/u).dataset['tone']).toBe('negative');
    expect(getAccent()).toBe(dataOrchid.replace(/\s/g, ''));
  });

  const calendarWithValues = {
    ...calendar,
    months: [
      { month: 1, value: 10 },
      { month: 2, value: 12 },
    ],
  };

  it.each<{ props: TrendCardProps; width: number; filled: boolean }>([
    { props: { variant: 'pair', data: pair }, width: 2, filled: false },
    {
      props: {
        variant: 'ends',
        data: {
          ...calendar,
          periods: ['янв', 'фев'],
          series: [{ id: 'report', label: 'Отчёт', values: [40, 50] }],
        },
      },
      width: 2.125,
      filled: false,
    },
    {
      props: {
        variant: 'forecast',
        data: {
          ...forecast,
          periods: [{ month: 7, actual: 89 }, ...forecast.periods],
        },
      },
      width: 2.5,
      filled: true,
    },
    {
      props: { variant: 'change', data: calendarWithValues },
      width: 2.5,
      filled: true,
    },
    {
      props: { variant: 'scale', data: calendarWithValues },
      width: 2.5,
      filled: true,
    },
  ])(
    'в $props.variant использует стандартное оформление даже при передаче удалённых пропсов',
    ({ props, width, filled }) => {
      mockChartBounds();
      const { rerender } = render(<TrendCard {...props} />);
      const card = screen.getByRole('article');
      const removedProps = {
        cardRadius: 0,
        cardGlow: 0,
        appearance: { curve: 'straight', pointGlow: 0, stroke: 5, fill: 0 },
        motion: false,
      };

      rerender(<TrendCard {...props} {...removedProps} />);

      // Скругление задаёт класс рамки, удалённые пропсы не дают инлайн-стиля
      expect(card.classList.contains(frameStyles.root)).toBe(true);
      expect(card.style.borderRadius).toBe('');
      expect(card.style.getPropertyValue('--chart-card-glow')).toBe('9%');
      expect(
        card.querySelector(`.recharts-line-curve[stroke-width="${width}"]`),
      ).not.toBeNull();
      expect(Boolean(card.querySelector('.recharts-area-area'))).toBe(filled);
    },
  );

  it.each(['s', 'm', 'l'] as const)(
    'в change размера %s не красит начало растущей линии цветом спада и доводит пунктир до подписей оси',
    (size) => {
      mockChartBounds();
      const { container } = render(
        <TrendCard
          variant="change"
          size={size}
          data={{
            ...calendar,
            months: [
              { month: 1, value: 10 },
              { month: 2, value: 12 },
            ],
          }}
        />,
      );
      const baseline = Array.from(container.querySelectorAll('line')).find(
        (line) =>
          !line.getAttribute('stroke-dasharray') &&
          line.getAttribute('y1') === line.getAttribute('y2'),
      );
      const split = container.querySelector(
        'linearGradient[id$="-baseline-line"]',
      );
      const baselineY = Number(baseline?.getAttribute('y1'));
      // Граница цветов ниже базовой линии: нижняя половина обводки у первой точки тоже цвета роста
      expect(Number(split?.getAttribute('y1')) + 0.5).toBeGreaterThan(
        baselineY,
      );

      const plot = container.querySelector('clipPath rect');
      const pointer = container.querySelector('line[stroke-dasharray="2 3"]');
      expect(Number(pointer?.getAttribute('y2'))).toBeGreaterThan(
        Number(plot?.getAttribute('y')) + Number(plot?.getAttribute('height')),
      );
    },
  );

  it('требует режима provided для готового прогноза', () => {
    type ForecastWithValue = {
      title: string;
      year: number;
      unit: string;
      currentMonth: number;
      periods: readonly { month: number; forecast: number }[];
    };
    expectTypeOf<ForecastWithValue>().not.toMatchTypeOf<TrendForecastData>();
    expectTypeOf<
      ForecastWithValue & { forecastMode: 'trend' }
    >().not.toMatchTypeOf<TrendForecastData>();
    expectTypeOf<
      ForecastWithValue & { forecastMode: 'provided' }
    >().toMatchTypeOf<TrendForecastData>();
  });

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
    'подключает выбор периода и переход с заданным акцентом для $variant в размере $size',
    (props) => {
      const onClick = vi.fn();
      const label = 'Открыть отчёт';
      const accent: ChartCardAccent = 'orchid';
      render(
        <TrendCard
          {...props}
          action={{ label, onClick }}
          accent={accent}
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
      expect(screen.queryByText('Отчётный год')).toBeNull();
      const button = screen.getByRole('button', { name: label });
      expect(getAccent()).toBe(dataOrchid.replace(/\s/g, ''));
      expect(button.classList.contains(styles.corner)).toBe(true);
      expect(cssRule('.corner')).toMatch(/box-shadow:[^;}]*--trend-accent/);
      expect(button.tagName).toBe('BUTTON');
      expect(button.getAttribute('type')).toBe('button');
      button.focus();
      expect(document.activeElement).toBe(button);
      fireEvent.click(button);
      expect(onClick).toHaveBeenCalledTimes(1);
      expect(onClick).toHaveBeenCalledWith();
    },
  );

  it('сохраняет прежние акценты без пропа и применяет выбранный при загрузке и ошибке', () => {
    const changeData = {
      ...calendar,
      months: [
        { month: 1, value: 100 },
        { month: 2, value: 50 },
      ],
    };
    const { rerender } = render(
      <TrendCard variant="change" data={changeData} />,
    );
    expect(getAccent()).toBe(dataBlue.replace(/\s/g, ''));

    rerender(<TrendCard variant="pair" data={pair} />);
    expect(getAccent()).toBe(dataBlue.replace(/\s/g, ''));

    rerender(<TrendCard loadState="loading" accent="orchid" />);
    expect(getAccent()).toBe(dataOrchid.replace(/\s/g, ''));
    rerender(<TrendCard variant="change" loadState="error" accent="orchid" />);
    expect(getAccent()).toBe(dataOrchid.replace(/\s/g, ''));
  });

  it('передаёт новый год из селекта в приложение', async () => {
    const onChange = vi.fn();
    render(
      <TrendCard
        variant="pair"
        data={{ ...pair, points: [] }}
        periodLabel="Старый период"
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

    const period = screen.getByText('2026');
    expect(period.closest('[title]')).toBeNull();
    expect(period.querySelector('svg')).toBeNull();
    expect(screen.queryByRole('combobox')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();

    rerender(<TrendCard variant="scale" data={calendar} periodLabel="" />);
    expect(screen.queryByText('2026')).toBeNull();
  });

  it('показывает последнее значение и переключает сводку между периодами с клавиатуры', () => {
    render(<TrendCard variant="pair" data={pair} size="l" />);

    // В L крупно изменение с первого периода, как в S и M
    expect(screen.getByText('+40,7%')).toBeDefined();
    expect(screen.getByText('Нет значения')).toBeDefined();
    fireEvent.keyDown(screen.getByRole('slider', { name: 'Обращения' }), {
      key: 'ArrowLeft',
    });

    expect(screen.getByText('+22,2%')).toBeDefined();
    expect(screen.getByText('+6')).toBeDefined();
    expect(screen.getByText(/Нулевая база/u)).toBeDefined();
  });

  it('различает пропуск внешнего прогноза и нулевой план', () => {
    render(<TrendCard variant="forecast" data={forecast} size="m" />);
    const plot = screen.getByRole('slider', { name: 'Внешний прогноз' });

    expect(screen.getByText('92')).toBeDefined();
    fireEvent.keyDown(plot, { key: 'ArrowRight' });
    expect(screen.getByText('Сентябрь 2027, прогноз')).toBeDefined();
    expect(screen.getByText('≈ 97')).toBeDefined();
    fireEvent.keyDown(plot, { key: 'ArrowRight' });
    expect(screen.getByText('Нет прогноза')).toBeDefined();
    fireEvent.keyDown(plot, { key: 'ArrowRight' });
    expect(screen.getByText('Нулевой план')).toBeDefined();
  });

  it.each(['s', 'm', 'l'] as const)(
    'в паре размера %s сравнивает с модулем отрицательной базы и показывает разницу с нулём в п.п.',
    (size) => {
      render(
        <TrendCard
          variant="pair"
          size={size}
          data={{
            ...pair,
            unit: '%',
            points: [
              { id: 'base', label: 'пн', values: [-100, 0] },
              { id: 'current', label: 'вт', values: [-50, 10] },
            ],
          }}
        />,
      );

      const [first, second] = Array.from(
        document.querySelectorAll('.trend-pair-series'),
        (item) => item.textContent,
      );
      expect(first).toMatch(/\+50%/u);
      expect(first).toContain('+50\u00a0п.п.');
      expect(second).toMatch(/\+10\sп\.п\.Нулевая база/u);
    },
  );

  it.each([40, 0])(
    'в варианте ends показывает разницу процентных значений при базе %s',
    (base) => {
      render(
        <TrendCard
          variant="ends"
          data={{
            ...calendar,
            unit: '%',
            periods: ['янв', 'фев'],
            series: [{ id: 'report', label: 'Отчёт', values: [base, 50] }],
          }}
        />,
      );

      const difference = screen.getByText(/п\.п\./u);
      expect(difference.textContent).toContain(
        base ? '+25% · +10\u00a0п.п.' : '+50\u00a0п.п.',
      );
      if (!base) expect(difference.textContent).not.toContain('%');
    },
  );

  it.each(['s', 'm', 'l'] as const)(
    'в change размера %s подписывает абсолютное изменение процентных значений',
    (size) => {
      render(
        <TrendCard
          variant="change"
          size={size}
          data={{
            ...calendar,
            unit: '%',
            months: [
              { month: 1, value: -100 },
              { month: 2, value: -50 },
            ],
          }}
        />,
      );

      expect(screen.getByText(/\+50 п\.п\. к январю/u)).toBeDefined();
      if (size !== 's') expect(screen.getByText(/рост 50%/u)).toBeDefined();
    },
  );

  it('в шкале подписывает отклонения за месяц и с начала года в п.п.', () => {
    render(
      <TrendCard
        variant="scale"
        size="m"
        data={{
          ...calendar,
          unit: '%',
          months: [
            { month: 1, value: 30 },
            { month: 2, value: 40 },
            { month: 3, value: 50 },
          ],
        }}
      />,
    );

    expect(screen.getByText('+10 п.п. за месяц')).toBeDefined();
    expect(screen.getByText('+20 п.п. с января')).toBeDefined();
  });

  it('различает исполнение плана и абсолютную дельту в текущем месяце и на конец года', () => {
    render(
      <TrendCard
        variant="forecast"
        size="m"
        data={{
          ...forecast,
          unit: '%',
          periods: [
            { month: 8, actual: 50, plan: 40 },
            { month: 12, forecast: 55, plan: 60 },
          ],
        }}
      />,
    );

    expect(screen.getByText('125% плана')).toBeDefined();
    expect(screen.getByText('+10 п.п. к плану')).toBeDefined();
    expect(screen.getByText('\u22125 п.п.')).toBeDefined();
    expect(screen.getByText(/прогноз 55%, план 60%/u)).toBeDefined();
  });

  it('в паре использует заданную точность для значения и разницы', () => {
    const props = {
      variant: 'pair',
      size: 'l',
      data: {
        ...pair,
        points: [
          { id: 'base', label: 'пн', values: [10, 4] },
          { id: 'current', label: 'вт', values: [12.125, 6] },
        ],
      },
    } satisfies TrendCardProps;
    const { rerender } = render(<TrendCard {...props} />);
    // Знаков у изменений обоих рядов поровну: «+50,0%» рядом с «+21,3%»
    expect(screen.getByText('+21,3%')).toBeDefined();
    expect(screen.getByText('+50,0%')).toBeDefined();
    expect(screen.getByText(/^\+2,1\sшт\.$/u)).toBeDefined();
    expect(screen.getByText(/^\+2,0\sшт\.$/u)).toBeDefined();

    rerender(<TrendCard {...props} valueDigits={3} />);
    expect(screen.getByText(/^\+2,125\sшт\.$/u)).toBeDefined();
    expect(screen.getByText(/^\+2,000\sшт\.$/u)).toBeDefined();
  });

  it('в ends задаёт точность суммы и разницы в процентных пунктах', () => {
    render(
      <TrendCard
        variant="ends"
        valueDigits={3}
        data={{
          ...calendar,
          unit: '%',
          periods: ['янв', 'фев'],
          series: [{ id: 'report', label: 'Отчёт', values: [40, 50] }],
        }}
      />,
    );

    expect(screen.getByText('50,000%')).toBeDefined();
    expect(screen.getByText('+25% · +10,000 п.п.')).toBeDefined();
  });

  it('в ends закрепляет цвет за рядом при перестановке, добавляя пятый цвет палитры', () => {
    mockChartBounds();
    const series = Array.from({ length: 5 }, (_, i) => ({
      id: String(i),
      label: `Ряд ${i + 1}`,
      values: [i * 10, i * 10 + 3],
    }));
    const data = { ...calendar, periods: ['янв', 'фев'], series };
    const { rerender } = render(
      <TrendCard variant="ends" size="l" data={data} />,
    );
    const colorOf = (name: string) =>
      screen
        .getByRole('button', { name: new RegExp(name, 'u') })
        .querySelector('circle[r="3"], circle[r="3.5"]')
        ?.getAttribute('fill');

    expect(colorOf('Ряд 1')).toBe(dataBlue);
    expect(colorOf('Ряд 5')).toBe(dataArctic);
    const difference = screen.getByText('+15%');
    expect(difference.dataset['tone']).toBeUndefined();

    rerender(
      <TrendCard
        variant="ends"
        size="l"
        better="down"
        data={{ ...data, series: [...series].reverse() }}
      />,
    );

    expect(colorOf('Ряд 1')).toBe(dataBlue);
    expect(colorOf('Ряд 5')).toBe(dataArctic);
    expect(screen.getByText('+15%').dataset['tone']).toBe('negative');
    expect(getAccent()).toBe(dataBlue.replace(/\s/g, ''));
  });

  it('в ends сохраняет заданную точность в подписи линии', () => {
    mockChartBounds();

    render(
      <TrendCard
        variant="ends"
        size="m"
        valueDigits={3}
        data={{
          ...calendar,
          periods: ['янв', 'фев'],
          series: [{ id: 'report', label: 'Отчёт', values: [40, 50] }],
        }}
      />,
    );

    const label = screen.getByRole('button', { name: 'Отчёт · 50,000 · фев' });
    expect(label.textContent).toContain('50,000');
  });

  it('в прогнозе задаёт точность факта, плана и отклонений', () => {
    render(
      <TrendCard
        variant="forecast"
        size="m"
        valueDigits={2}
        data={{
          ...forecast,
          unit: '%',
          periods: [
            { month: 8, actual: 50, plan: 40 },
            { month: 12, forecast: 55, plan: 60 },
          ],
        }}
      />,
    );

    expect(screen.getByText('50,00%')).toBeDefined();
    expect(screen.getByText('125% плана')).toBeDefined();
    expect(screen.getByText('+10,00 п.п. к плану')).toBeDefined();
    expect(screen.getByText('\u22125,00 п.п.')).toBeDefined();
    expect(screen.getByText(/прогноз 55,00%, план 60,00%/u)).toBeDefined();
  });

  it.each([
    { variant: 'change', comparison: '+3,125 п.п. к январю' },
    { variant: 'scale', comparison: '+3,125 п.п. за месяц' },
  ] as const)(
    'в $variant задаёт точность значения и сравнения',
    ({ variant, comparison }) => {
      render(
        <TrendCard
          variant={variant}
          size="m"
          valueDigits={3}
          data={{
            ...calendar,
            unit: '%',
            months: [
              { month: 1, value: 40 },
              { month: 2, value: 43.125 },
            ],
          }}
        />,
      );

      expect(screen.getByText('43,125%')).toBeDefined();
      expect(screen.getByText(comparison)).toBeDefined();
    },
  );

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

    const plot = screen.getByRole('slider', { name: 'Время ответа' });
    fireEvent.keyDown(plot, { key: 'End' });
    expect(screen.getByText('Февраль 2026')).toBeDefined();
    fireEvent.keyDown(plot, { key: 'Home' });
    expect(screen.getByText('Январь 2026')).toBeDefined();
    expect(screen.getByText('Нет данных за декабрь')).toBeDefined();
  });

  it.each([
    {
      variant: 'ends',
      data: {
        ...calendar,
        periods: ['янв', 'фев'],
        series: [{ id: 'report', label: 'Отчёт', values: [40, 50] }],
      },
    },
    { variant: 'change', data: calendarWithValues },
    { variant: 'scale', data: calendarWithValues },
    {
      variant: 'forecast',
      data: {
        ...forecast,
        year: 2026,
        currentMonth: 2,
        periods: [
          { month: 1, actual: 10, plan: 10 },
          { month: 2, actual: 12, plan: 11 },
        ],
      },
    },
  ] as TrendCardProps[])(
    'в $variant подписывает над числом месяц с годом',
    (props) => {
      const { rerender } = render(<TrendCard {...props} size="m" />);
      expect(screen.getByText('Февраль 2026')).toBeDefined();

      rerender(<TrendCard {...props} size="s" />);
      // В S месяц открывает строку под числом
      if (props.variant !== 'ends')
        expect(screen.getByText(/^Февраль 2026 ·/u)).toBeDefined();
    },
  );

  it('в ends не выдаёт сумму рядов за месяц за итог с начала года', () => {
    render(
      <TrendCard
        variant="ends"
        size="m"
        data={{
          ...calendar,
          periods: ['янв', 'фев'],
          series: [
            { id: 'a', label: 'Первый', values: [40, 50] },
            { id: 'b', label: 'Второй', values: [10, 20] },
          ],
        }}
      />,
    );

    expect(screen.getByText('Февраль 2026')).toBeDefined();
    expect(screen.queryByText(/Январь – февраль/u)).toBeNull();
    expect(screen.queryByText(/Февраль, /u)).toBeNull();
    expect(screen.getByText('70')).toBeDefined();
    // Чья это сумма, говорит строка под числом
    expect(screen.getByRole('article').textContent).toContain(
      '70мсИтого · +40%',
    );
  });

  it('в паре подписывает период над числом с большой буквы', () => {
    const { rerender } = render(<TrendCard variant="pair" data={pair} />);
    expect(screen.getByText(/^Ср, изменение с\sпн$/u)).toBeDefined();

    rerender(
      <TrendCard
        variant="pair"
        data={{
          ...pair,
          points: [
            { id: 'april', label: 'апр', values: [1, 2] },
            { id: 'may', label: 'май', values: [2, 3] },
          ],
        }}
      />,
    );
    expect(screen.getByText(/^Май, изменение с\sапреля$/u)).toBeDefined();
  });

  it('в паре с годом в данных подписывает месяц и дату с годом, как остальные варианты', () => {
    const months = [
      { id: 'january', label: 'янв', values: [1, 2] },
      { id: 'may', label: 'май', values: [2, 3] },
    ] as const;
    const { rerender } = render(
      <TrendCard
        variant="pair"
        data={{ ...pair, year: 2027, points: months }}
      />,
    );
    expect(screen.getByText(/^Май 2027, изменение с\sянваря$/u)).toBeDefined();

    rerender(
      <TrendCard
        variant="pair"
        data={{
          ...pair,
          year: 2026,
          points: [
            { id: 'a', label: '1\u00a0окт', values: [1, 2] },
            { id: 'b', label: '31\u00a0окт', values: [2, 3] },
          ],
        }}
      />,
    );
    expect(
      screen.getByText(/^31\sокт 2026, изменение с\s1\sокт 2026$/u),
    ).toBeDefined();

    // Период не из месяцев остаётся как в данных
    rerender(<TrendCard variant="pair" data={{ ...pair, year: 2026 }} />);
    expect(screen.getByText(/^Ср, изменение с\sпн$/u)).toBeDefined();
  });

  it.each(['s', 'm', 'l'] as const)(
    'в паре %s период и база одной строкой над обоими рядами, под числами только разница',
    (size) => {
      const { container } = render(
        <TrendCard
          variant="pair"
          size={size}
          data={{
            ...pair,
            year: 2027,
            points: [
              { id: 'january', label: 'янв', values: [10, 20] },
              { id: 'may', label: 'май', values: [12, 21] },
            ],
          }}
        />,
      );
      const heads = container.querySelectorAll('.trend-pair-readout-head');
      expect(heads).toHaveLength(1);
      expect(heads[0]?.textContent).toMatch(
        /^Май\s2027,\sизменение\sс\sянваря$/u,
      );
      expect(
        Array.from(
          container.querySelectorAll('.trend-pair-detail'),
          (item) => item.textContent,
        ),
      ).toEqual([
        expect.stringMatching(/^\+2\sшт\.$/u),
        expect.stringMatching(/^\+1\sшт\.$/u),
      ]);
    },
  );

  it('в паре на первой точке над числом только период: база совпадает с ним', () => {
    const { container } = render(
      <TrendCard
        variant="pair"
        size="m"
        data={{
          ...pair,
          year: 2027,
          points: [{ id: 'january', label: 'янв', values: [10, 20] }],
        }}
      />,
    );
    expect(
      container.querySelector('.trend-pair-readout-head')?.textContent,
    ).toMatch(/^Январь\s2027$/u);
  });

  it('в change размера s подписывает изменение к январю с единицей, как в M и L', () => {
    render(
      <TrendCard
        variant="change"
        size="s"
        data={{
          ...calendar,
          unit: 'ПШЕ',
          months: [
            { month: 1, value: 114 },
            { month: 5, value: 128 },
          ],
        }}
      />,
    );

    expect(screen.getByText(/^\+14\sПШЕ к\sянварю$/u)).toBeDefined();
  });

  it('в ends размера s подписывает каждую линию и не рисует точек на концах линий', () => {
    // Высота графика S в карточке с заголовком в две строки
    mockChartBounds(250, 112);
    const series = [32, 30, 27, 24, 15].map((value, i) => ({
      id: String(i),
      label: `Ряд ${i + 1}`,
      values: [value - 4, value],
    }));
    const { container } = render(
      <TrendCard
        variant="ends"
        size="s"
        data={{ ...calendar, periods: ['янв', 'фев'], series }}
      />,
    );

    expect(container.querySelectorAll('.series-end-label')).toHaveLength(5);
    expect(container.querySelector('.series-end-point')).toBeNull();
    expect(container.querySelector('circle[r="3.5"]')).toBeNull();
  });

  it('в ends снимает выделение вторым кликом по подписи с фокусом', () => {
    mockChartBounds(250, 112);
    render(
      <TrendCard
        variant="ends"
        data={{
          ...calendar,
          periods: ['янв', 'фев'],
          series: [
            { id: 'a', label: 'Чат', values: [28, 32] },
            { id: 'b', label: 'Телефон', values: [14, 15] },
          ],
        }}
      />,
    );

    const label = screen.getByRole('button', { name: /^Чат · /u });
    const labels = [
      label,
      screen.getByRole('button', { name: /^Телефон · /u }),
    ];
    const dotColors = () =>
      labels.map((item) =>
        item.querySelector('circle[r="3"]')?.getAttribute('fill'),
      );
    const initial = dotColors();
    expect(initial).toEqual([expect.any(String), expect.any(String)]);
    fireEvent.mouseEnter(label);
    expect(dotColors()).toEqual(initial);

    // У настоящего клика фокус устанавливается между mousedown и click.
    fireEvent.mouseDown(label);
    act(() => label.focus());
    fireEvent.mouseUp(label);
    fireEvent.click(label);
    expect(dotColors()).not.toEqual(initial);
    expect(document.activeElement).toBe(label);

    fireEvent.click(label);
    expect(dotColors()).toEqual(initial);
    expect(screen.getByText(/^Итого · /u)).toBeDefined();

    fireEvent.keyDown(label, { key: 'Enter' });
    expect(dotColors()).not.toEqual(initial);
    fireEvent.keyDown(label, { key: ' ' });
    expect(dotColors()).toEqual(initial);
  });

  it('в ends размера m переносит длинное название на вторую строку, а не обрезает', () => {
    mockChartBounds(320, 190);
    const { container } = render(
      <TrendCard
        variant="ends"
        size="m"
        data={{
          ...calendar,
          periods: ['янв', 'фев'],
          series: [
            { id: 'a', label: 'Поддержка', values: [28, 32] },
            {
              id: 'b',
              label: 'Мобильный кабинет для бизнеса и частных клиентов',
              values: [14, 15],
            },
          ],
        }}
      />,
    );

    const labels = Array.from(
      container.querySelectorAll('.series-end-label foreignObject'),
      (label) => Number(label.getAttribute('height')),
    );
    expect(labels).toEqual([16, 32]);
  });

  it('до шести месяцев подписывает на оси месяцы, а не кварталы', () => {
    mockChartBounds(200, 112);
    const { container } = render(
      <TrendCard
        variant="ends"
        size="s"
        data={{
          ...calendar,
          periods: ['янв', 'фев', 'мар', 'апр', 'май'],
          series: [{ id: 'a', label: 'Ряд', values: [1, 2, 3, 4, 5] }],
        }}
      />,
    );

    const axis = Array.from(
      container.querySelectorAll('text'),
      (text) => text.textContent,
    ).join(' ');
    expect(axis).toContain('янв');
    expect(axis).not.toContain('кв.');
  });

  it('подписи будущих месяцев на оси бледнее прошлых, но темнее textTertiary', () => {
    mockChartBounds();
    render(<TrendCard variant="forecast" size="l" data={forecast} />);

    expect(screen.getByText('дек').getAttribute('fill')).toBe(
      textTertiaryActive,
    );
  });

  it('у подписи оси длиннее графика подсказка ДС, а не системная', () => {
    mockChartBounds();
    const long = 'Очень длинная подпись периода '.repeat(4).trim();
    const { container } = render(
      <TrendCard
        variant="ends"
        size="m"
        data={{
          ...calendar,
          periods: [long],
          series: [{ id: 'a', label: 'Ряд', values: [1] }],
        }}
      />,
    );

    // Пустой title у самого svg ставит Recharts, подсказки в нём нет
    const titles = Array.from(
      container.querySelectorAll('title'),
      (title) => title.textContent,
    );
    expect(titles.filter(Boolean)).toEqual([]);
    const foreignObject = Array.from(
      container.querySelectorAll('foreignObject'),
    ).find((node) => node.textContent === long);
    const tick = foreignObject?.querySelector('span');
    if (!tick) throw new Error('В графике нет обрезанной подписи оси');
    expect(tick.classList.contains(styles.tickText)).toBe(true);
    expect(tick.style.getPropertyValue('--trend-tick-color')).toBe(textAccent);
    expect(cssRule('.tickText')).toContain('color: var(--trend-tick-color)');
    expect(tick.dataset['bold']).toBe('true');
    expect(cssRule('.tickText:where([data-bold])')).toContain(
      'font-weight: 600',
    );
  });

  it('в паре свечения выбранных точек лежат под самими точками', () => {
    mockChartBounds();
    const { container } = render(
      <TrendCard
        variant="pair"
        data={{
          ...pair,
          points: [
            { id: 'a', label: 'пн', values: [10, 9] },
            { id: 'b', label: 'вт', values: [12, 11.8] },
          ],
        }}
      />,
    );

    // querySelectorAll отдаёт элементы в порядке документа: позже — значит выше
    const circles = Array.from(container.querySelectorAll('circle'));
    const halos = circles.filter((circle) => circle.hasAttribute('filter'));
    const dots = circles.filter((circle) => circle.getAttribute('r') === '4.5');
    expect(halos).toHaveLength(2);
    expect(dots).toHaveLength(2);
    const lastHalo = Math.max(...halos.map((halo) => circles.indexOf(halo)));
    const firstDot = Math.min(...dots.map((dot) => circles.indexOf(dot)));
    expect(lastHalo).toBeLessThan(firstDot);
  });

  it('в шкале заливка доходит до нижней линии сетки, а не до края графика', () => {
    mockChartBounds();
    const { container } = render(
      <TrendCard variant="scale" size="l" data={calendarWithValues} />,
    );

    const lines = Array.from(
      container.querySelectorAll('.recharts-reference-line line'),
      (line) => Number(line.getAttribute('y1')),
    );
    const area = container
      .querySelector('.recharts-area-area')
      ?.getAttribute('d')
      ?.match(/-?\d+(\.\d+)?/gu)
      ?.map(Number);
    const ys = area?.filter((_, index) => index % 2 === 1) ?? [];
    expect(Math.max(...ys)).toBeCloseTo(Math.max(...lines), 1);
  });

  it.each(['m', 'l'] as const)(
    'в %s шкалы главное число того же кегля, что у остальных вариантов, процент слитно',
    (size) => {
      const data = { ...calendarWithValues, unit: '%' };
      const { rerender } = render(
        <TrendCard variant="scale" size={size} data={data} />,
      );
      const fontSize = () => {
        const value = screen.getByText('12%');
        expect(value.classList.contains(styles.value)).toBe(true);
        return value.style.getPropertyValue('--trend-value-size');
      };
      const scale = fontSize();
      expect(scale).toBe('40px');

      rerender(<TrendCard variant="change" size={size} data={data} />);
      expect(fontSize()).toBe(scale);
    },
  );
});
