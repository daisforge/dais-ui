import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { fireEvent, render, screen } from '@testing-library/react';
import {
  AreaPlanCard,
  type AreaPlanCardInputProps,
  type GapAreaData,
} from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';
import areaStyles from '@ui-kit/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.module.css';
import {
  DonutCard,
  type DonutCardProps,
} from '@ui-kit/components/Charts/ChartCards/DonutCard';
import {
  KpiCard,
  type KpiCardProps,
} from '@ui-kit/components/Charts/ChartCards/KpiCard';
import kpiStyles from '@ui-kit/components/Charts/ChartCards/KpiCard/KpiCard.module.css';
import {
  PeriodPlanCard,
  type PeriodPlanCardInputProps,
} from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
import periodStyles from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.module.css';
import {
  ShareBarsCard,
  type ShareBarsCardProps,
} from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';
import { TreemapCard } from '@ui-kit/components/Charts/ChartCards/TreemapCard';
import {
  TrendCard,
  type TrendCardInputProps,
  type TrendForecastData,
} from '@ui-kit/components/Charts/ChartCards/TrendCard';
import trendStyles from '@ui-kit/components/Charts/ChartCards/TrendCard/TrendCard.module.css';
import {
  type ComponentRef,
  type ComponentType,
  createRef,
  type Ref,
} from 'react';
import { describe, expect, expectTypeOf, it, vi } from 'vitest';

import type { ChartCardBaseProps } from '../../model/cardBaseProps';
import type { ChartCardLoadState } from '../../model/cardLoadState';
import {
  compositionHeight,
  compositionWidths,
} from '../CompositionCard/constants';
import frameStyles from '../styles/ChartCardRoot.module.css';

// Пропсы, которые тест накладывает на готовую карточку поверх её собственных
type ReadyProps = Pick<
  ChartCardBaseProps,
  'className' | 'headerSelect' | 'loadState'
> & { ref?: Ref<HTMLElement> };

type PendingProps = {
  loadState: 'loading' | 'error';
  onRetry?: () => void;
};

const title = 'Выручка';
const periodData = {
  title,
  unit: '₽',
  targetPerPeriod: 80,
  currentPeriodId: '',
  periods: [],
};
const compositionData = { title, items: [] };

const cases = [
  {
    name: 'TrendCard',
    width: 510,
    height: 510,
    card: {
      css: 'TrendCard/TrendCard.module.css',
      className: trendStyles.card,
    },
    pending: (props: PendingProps) => (
      <TrendCard {...props} variant="pair" size="l" />
    ),
    ready: (props?: ReadyProps) => (
      <TrendCard
        variant="pair"
        size="l"
        data={{
          title,
          unit: '₽',
          points: [],
          series: [{ name: 'Текущий' }, { name: 'Прошлый' }],
        }}
        {...props}
      />
    ),
  },
  {
    name: 'AreaPlanCard',
    width: 510,
    height: 250,
    card: {
      css: 'AreaPlanCard/AreaPlanCard.module.css',
      className: areaStyles.card,
    },
    pending: (props: PendingProps) => (
      <AreaPlanCard {...props} variant="gap" size="m" />
    ),
    ready: (props?: ReadyProps) => (
      <AreaPlanCard
        variant="gap"
        size="m"
        data={{ title, unit: '₽', year: 2026, currentMonth: 1, periods: [] }}
        {...props}
      />
    ),
  },
  {
    name: 'PeriodPlanCard',
    width: 510,
    height: 510,
    card: {
      css: 'PeriodPlanCard/PeriodPlanCard.module.css',
      className: periodStyles.card,
    },
    pending: (props: PendingProps) => <PeriodPlanCard {...props} size="l" />,
    ready: (props?: ReadyProps) => (
      <PeriodPlanCard data={periodData} size="l" {...props} />
    ),
  },
  {
    name: 'DonutCard',
    width: 250,
    height: 250,
    pending: (props: PendingProps) => <DonutCard {...props} size="s" />,
    ready: (props?: ReadyProps) => (
      <DonutCard data={compositionData} size="s" {...props} />
    ),
  },
  {
    name: 'ShareBarsCard',
    width: 510,
    height: 250,
    pending: (props: PendingProps) => <ShareBarsCard {...props} size="m" />,
    ready: (props?: ReadyProps) => (
      <ShareBarsCard data={compositionData} size="m" {...props} />
    ),
  },
  {
    name: 'TreemapCard',
    width: 510,
    height: 250,
    pending: (props: PendingProps) => <TreemapCard {...props} />,
    ready: (props?: ReadyProps) => (
      <TreemapCard data={compositionData} {...props} />
    ),
  },
  {
    name: 'KpiCard XS',
    width: 250,
    height: 120,
    card: { css: 'KpiCard/KpiCard.module.css', className: kpiStyles.card },
    pending: (props: PendingProps) => <KpiCard {...props} size="xs" />,
    ready: (props?: ReadyProps) => (
      <KpiCard title={title} value={null} size="xs" {...props} />
    ),
  },
];

const cardsDir = join(__dirname, '../../ChartCards');

// Размер карточки по её CSS-модулю: правила `.card`, `.card[data-slot='x']`
// и `.card:where([data-slot='x'], …)` в порядке файла
function cssCardSize(file: string, slot: string | undefined) {
  const css = readFileSync(join(cardsDir, file), 'utf8').replace(
    /\/\*[\s\S]*?\*\//g,
    '',
  );
  const size: Record<string, string> = {};
  const slotOnly = (list: string) =>
    list
      .split(',')
      .every((part) => /^\[data-slot='[a-z]+'\]$/.test(part.trim()));
  const applies = (selector: string) => {
    if (selector === '.card') return true;
    const match = /^\.card(?::where\((.+)\)|(\[[^\]]+\]))$/.exec(selector);
    const list = match?.[1] ?? match?.[2];
    return (
      list !== undefined &&
      slotOnly(list) &&
      list.includes(`[data-slot='${slot}']`)
    );
  };
  for (const [, selectors = '', body = ''] of css.matchAll(
    /([^{}]+)\{([^{}]*)\}/g,
  )) {
    // Запятые внутри :where() не разделяют селекторы
    if (!selectors.split(/,(?![^()]*\))/).some((s) => applies(s.trim())))
      continue;
    for (const [, prop = '', value = ''] of body.matchAll(
      /(?:^|;)\s*(width|height)\s*:\s*([^;]+)/g,
    ))
      size[prop] = value.trim();
  }
  return size;
}

// CSS-модули в jsdom не применяются: скругление рамки проверяется классом
// модуля (значение — тестом ChartCardRoot.styles.test), размер карточек
// состава — data-size, по которому CompositionCard.module.css ставит ширину
// из compositionWidths (сверка — CompositionCard.styles.test), размер
// остальных — классом карточки и data-slot по правилам её CSS-модуля.
function expectFrame(
  width: number,
  height: number,
  card?: { css: string; className: string | undefined },
) {
  const root = screen.getByRole('article');
  expect(root.classList.contains(frameStyles.root)).toBe(true);
  const size = root.dataset['size'];
  if (size === 's' || size === 'm') {
    expect(compositionWidths[size]).toBe(width);
    expect(compositionHeight).toBe(height);
    return;
  }
  if (!card?.className) throw new Error('Нет CSS-модуля карточки');
  expect(root.classList.contains(card.className)).toBe(true);
  expect(cssCardSize(card.css, root.dataset['slot'])).toEqual({
    width: `${width}px`,
    height: `${height}px`,
  });
}

describe('Состояния аналитических карточек', () => {
  it.each(cases)(
    '$name сохраняет штатное свечение при смене состояния',
    ({ name, pending, ready }) => {
      const expectedGlow =
        name === 'KpiCard XS' || name === 'PeriodPlanCard' ? '0%' : '9%';
      const glow = () =>
        getComputedStyle(screen.getByRole('article')).getPropertyValue(
          '--chart-card-glow',
        );

      const { rerender } = render(ready());
      expect(glow()).toBe(expectedGlow);
      rerender(pending({ loadState: 'loading' }));
      expect(glow()).toBe(expectedGlow);
      rerender(pending({ loadState: 'error' }));
      expect(glow()).toBe(expectedGlow);
    },
  );

  it.each(cases)(
    '$name принимает загрузку и ошибку без данных и сохраняет габариты',
    ({ width, height, card, pending, ready }) => {
      const onRetry = vi.fn();
      const { rerender, container } = render(
        pending({ loadState: 'loading', onRetry }),
      );

      expect(screen.getByRole('status').textContent).toBe('Загрузка данных');
      expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
      expect(screen.queryByRole('button')).toBeNull();
      expectFrame(width, height, card);

      rerender(pending({ loadState: 'error' }));
      expect(screen.getByRole('alert').textContent).toBe(
        'Не удалось загрузить',
      );
      expect(
        screen.getByText('Проверьте соединение и повторите'),
      ).toBeDefined();
      expect(screen.queryByRole('status')).toBeNull();
      expect(screen.queryByRole('button')).toBeNull();
      expect(container.querySelector('[aria-busy="true"]')).toBeNull();

      rerender(pending({ loadState: 'error', onRetry }));
      expect(onRetry).not.toHaveBeenCalled();
      const retry = screen.getByRole('button', { name: 'Обновить' });
      expect(retry.getAttribute('type')).toBe('button');
      fireEvent.click(retry);
      expect(onRetry).toHaveBeenCalledOnce();
      expect(onRetry).toHaveBeenCalledWith();
      expectFrame(width, height, card);

      rerender(ready());
      expect(screen.getByRole('heading', { name: title })).toBeDefined();
      expect(screen.queryByRole('alert')).toBeNull();
      expect(screen.queryByRole('button', { name: 'Обновить' })).toBeNull();
      expect(container.querySelector('[aria-busy="true"]')).toBeNull();
      expectFrame(width, height, card);

      rerender(pending({ loadState: 'loading' }));
      expect(screen.getByRole('status').textContent).toBe('Загрузка данных');
      expect(screen.queryByRole('heading', { name: title })).toBeNull();
    },
  );

  it.each(cases)(
    '$name сохраняет шапку и фокус при смене состояния',
    ({ ready }) => {
      const ref = createRef<HTMLElement>();
      const headerSelect = {
        label: 'Период',
        value: 'jan',
        options: [
          { value: 'jan', label: 'Январь' },
          { value: 'feb', label: 'Февраль' },
        ],
        onChange: vi.fn(),
      };
      const card = (loadState: ChartCardLoadState) =>
        ready({
          ref,
          className: 'report-card',
          headerSelect,
          loadState,
        });
      const { rerender } = render(card('ready'));
      const root = screen.getByRole('article');
      const titleNode = screen.getByRole('heading', { name: title });
      const select = screen.getByRole('combobox');
      select.focus();
      expect(document.activeElement).toBe(select);
      for (const state of ['loading', 'error', 'ready'] as const) {
        rerender(card(state));
        expect(ref.current).toBe(root);
        expect(root.classList.contains('report-card')).toBe(true);
        expect(screen.getByRole('heading', { name: title })).toBe(titleNode);
        expect(screen.getByRole('combobox')).toBe(select);
        expect(document.activeElement).toBe(select);
      }
    },
  );

  it('сохраняет обязательность данных и связь данных с вариантом', () => {
    expectTypeOf<{
      size: 's';
      loadState: 'ready';
    }>().not.toMatchTypeOf<PeriodPlanCardInputProps>();
    expectTypeOf<{ size: 's' }>().not.toMatchTypeOf<PeriodPlanCardInputProps>();
    expectTypeOf<{
      size: 's';
      loadState: 'error';
    }>().toMatchTypeOf<PeriodPlanCardInputProps>();
    expectTypeOf<{
      variant: 'pair';
      loadState: 'loading';
      data: TrendForecastData;
    }>().not.toMatchTypeOf<TrendCardInputProps>();
    expectTypeOf<{
      size: 'm';
      loadState: 'loading';
    }>().toMatchTypeOf<TrendCardInputProps>();
    expectTypeOf<{
      size: 'l';
      loadState: 'error';
    }>().toMatchTypeOf<AreaPlanCardInputProps>();
    expectTypeOf<{
      size: 'm';
      data: TrendForecastData;
    }>().not.toMatchTypeOf<TrendCardInputProps>();
    expectTypeOf<{
      size: 'l';
      data: GapAreaData;
      loadState: 'ready';
    }>().not.toMatchTypeOf<AreaPlanCardInputProps>();
  });

  it('сохраняет совместимость компонентов с типами готовых карточек и ref', () => {
    expectTypeOf(DonutCard).toMatchTypeOf<ComponentType<DonutCardProps>>();
    expectTypeOf(ShareBarsCard).toMatchTypeOf<
      ComponentType<ShareBarsCardProps>
    >();
    expectTypeOf(KpiCard).toMatchTypeOf<ComponentType<KpiCardProps>>();
    expectTypeOf<ComponentRef<typeof DonutCard>>().toEqualTypeOf<HTMLElement>();
    expectTypeOf<
      ComponentRef<typeof ShareBarsCard>
    >().toEqualTypeOf<HTMLElement>();
    expectTypeOf<ComponentRef<typeof KpiCard>>().toEqualTypeOf<HTMLElement>();
  });
});

function placeholder(container: HTMLElement, part: string) {
  return container.querySelector(`[data-chart-placeholder="${part}"]`);
}

const action = { label: 'Открыть отчёт', onClick: vi.fn() };

const retainedParts = {
  title,
  items: [
    { id: 'a', name: 'Первая', value: 10 },
    { id: 'a', name: 'Дубликат', value: 20 },
    { id: 'b', name: 'Вторая', value: 5 },
    { id: 'c', name: 'Без значения', value: NaN },
    { id: 'd', name: 'Отрицательное значение', value: -7 },
  ],
};

describe('Компоновка скелетонов карточек', () => {
  it('показывает в кольцевой карточке только области выбранной компоновки', () => {
    const { container, rerender } = render(<DonutCard loadState="loading" />);
    expect(placeholder(container, 'ring')).not.toBeNull();
    expect(placeholder(container, 'ring-total')?.children).toHaveLength(1);
    expect(placeholder(container, 'legend')).toBeNull();
    expect(placeholder(container, 'total')).toBeNull();
    expect(placeholder(container, 'action')).toBeNull();

    rerender(<DonutCard loadState="loading" layout="list" action={action} />);
    expect(placeholder(container, 'ring')?.nextElementSibling).toBe(
      placeholder(container, 'total'),
    );
    expect(placeholder(container, 'legend')).not.toBeNull();
    expect(placeholder(container, 'ring-total')).toBeNull();
    expect(placeholder(container, 'total')?.children).toHaveLength(1);
    expect(placeholder(container, 'action')).toBeNull();

    rerender(
      <DonutCard
        size="m"
        loadState="loading"
        data={retainedParts}
        periodLabel="Январь"
      />,
    );
    expect(placeholder(container, 'ring')?.nextElementSibling).toBe(
      placeholder(container, 'legend'),
    );
    expect(placeholder(container, 'legend')?.children).toHaveLength(2);
    expect(
      placeholder(container, 'legend')?.firstElementChild?.children,
    ).toHaveLength(1);
    expect(screen.getByText('Январь')).toBeDefined();
    expect(placeholder(container, 'total')).toBeNull();

    rerender(
      <DonutCard
        size="m"
        layout="list"
        maxParts={3}
        loadState="loading"
        data={compositionData}
      />,
    );
    expect(placeholder(container, 'ring')?.nextElementSibling).toBe(
      placeholder(container, 'legend'),
    );
    expect(placeholder(container, 'legend')?.children).toHaveLength(3);
    expect(
      placeholder(container, 'legend')?.firstElementChild?.children,
    ).toHaveLength(1);
  });

  it('размещает полосы долей слева от итога в M и под итогом в S', () => {
    const { container, rerender } = render(
      <ShareBarsCard loadState="loading" />,
    );
    expect(placeholder(container, 'share-strip')).not.toBeNull();
    expect(placeholder(container, 'legend')).not.toBeNull();
    expect(
      placeholder(container, 'legend')?.firstElementChild?.children,
    ).toHaveLength(1);
    expect(placeholder(container, 'comparison')).toBeNull();

    rerender(<ShareBarsCard loadState="loading" initialSelection="first" />);
    expect(placeholder(container, 'comparison')).toBeNull();

    rerender(
      <ShareBarsCard
        size="m"
        loadState="loading"
        data={{ ...retainedParts, previousTotal: 12 }}
      />,
    );
    expect(placeholder(container, 'share-bars')?.nextElementSibling).toBe(
      placeholder(container, 'total'),
    );
    expect(placeholder(container, 'share-bars')?.children).toHaveLength(2);
    expect(
      placeholder(container, 'share-bars')?.firstElementChild?.children,
    ).toHaveLength(1);
    expect(placeholder(container, 'total')?.children).toHaveLength(1);
    expect(placeholder(container, 'comparison')).toBeNull();
    expect(placeholder(container, 'legend')).toBeNull();
  });

  it('сохраняет шапку, график и сводку площади при загрузке без варианта', () => {
    const { container, rerender } = render(
      <AreaPlanCard size="m" loadState="loading" periodLabel="" />,
    );
    expect(placeholder(container, 'title')).not.toBeNull();
    expect(placeholder(container, 'plot')).not.toBeNull();
    expect(placeholder(container, 'summary')).not.toBeNull();
    expect(placeholder(container, 'header-period')).toBeNull();
    expect(placeholder(container, 'action')).toBeNull();

    rerender(
      <AreaPlanCard
        size="s"
        variant="gap"
        loadState="loading"
        periodLabel="Январь"
        action={action}
      />,
    );
    expect(screen.getByText('Январь')).toBeDefined();
    expect(placeholder(container, 'action')).toBeNull();
    expect(placeholder(container, 'summary')?.children).toHaveLength(1);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('рисует таблицу только в L и учитывает выбранный период и нулевой план', () => {
    const data = {
      ...periodData,
      targetPerPeriod: 0,
      currentPeriodId: 'current',
      periods: [
        { id: 'current', label: 'Янв', actual: 10 },
        { id: 'future', label: 'Фев', actual: null },
      ],
    };
    const { container, rerender } = render(
      <PeriodPlanCard size="s" loadState="loading" />,
    );
    expect(placeholder(container, 'plan-legend')).not.toBeNull();
    expect(placeholder(container, 'details')).toBeNull();

    rerender(<PeriodPlanCard size="m" loadState="loading" />);
    expect(placeholder(container, 'plan-legend')).toBeNull();
    expect(placeholder(container, 'details')).toBeNull();

    rerender(
      <PeriodPlanCard
        size="l"
        loadState="loading"
        data={data}
        selectedPeriodId="future"
      />,
    );
    expect(placeholder(container, 'details')?.children).toHaveLength(3);
    expect(
      placeholder(container, 'details')?.firstElementChild?.children,
    ).toHaveLength(1);
    expect(placeholder(container, 'summary')?.children).toHaveLength(1);

    rerender(
      <PeriodPlanCard
        size="l"
        loadState="loading"
        data={data}
        selectedPeriodId="missing"
      />,
    );
    expect(placeholder(container, 'details')?.children).toHaveLength(4);
  });

  it.each(['pair', 'ends', 'forecast', 'change', 'scale'] as const)(
    'показывает график и сводку для TrendCard %s',
    (variant) => {
      const { container, rerender } = render(
        <TrendCard size="m" loadState="loading" variant={variant} />,
      );
      expect(placeholder(container, 'plot')).not.toBeNull();
      expect(placeholder(container, 'summary')).not.toBeNull();
      expect(Boolean(placeholder(container, 'series'))).toBe(
        variant === 'pair',
      );
      expect(Boolean(placeholder(container, 'end-labels'))).toBe(
        variant === 'ends',
      );
      expect(Boolean(placeholder(container, 'forecast-detail'))).toBe(
        variant === 'forecast',
      );
      expect(placeholder(container, 'summary')?.children).toHaveLength(
        variant === 'forecast' ? 2 : 1,
      );

      rerender(<TrendCard size="l" loadState="loading" />);
      expect(placeholder(container, 'series')?.children).toHaveLength(2);
      expect(
        placeholder(container, 'series')?.firstElementChild?.children,
      ).toHaveLength(0);
    },
  );

  it('показывает итог прогноза только при наличии значения за декабрь', () => {
    const data: TrendForecastData = {
      title,
      unit: '₽',
      year: 2026,
      currentMonth: 10,
      forecastMode: 'provided',
      periods: [{ month: 11, forecast: 20 }],
    };
    const forecast = (nextData: TrendForecastData) => (
      <TrendCard
        size="m"
        variant="forecast"
        loadState="loading"
        data={nextData}
      />
    );
    const { container, rerender } = render(forecast(data));
    expect(placeholder(container, 'forecast-detail')).toBeNull();

    rerender(forecast({ ...data, periods: [{ month: 12, forecast: 21 }] }));
    expect(placeholder(container, 'forecast-detail')).not.toBeNull();

    rerender(
      forecast({
        ...data,
        currentMonth: 12,
        periods: [{ month: 12, forecast: 21 }],
      }),
    );
    expect(placeholder(container, 'forecast-detail')).toBeNull();
  });

  it('ограничивает подписи рядов доступной высотой и пропускает пустые ряды', () => {
    const data = {
      title,
      unit: '₽',
      year: 2026,
      periods: ['Январь'],
      series: Array.from({ length: 8 }, (_, index) => ({
        id: `row-${index}`,
        label: `Ряд ${index}`,
        values: index < 6 ? [index + 1] : [null, 100],
      })),
    };
    const { container, rerender } = render(
      <TrendCard
        size="s"
        variant="ends"
        loadState="loading"
        data={{
          ...data,
          series: data.series.map((row, index) => ({
            ...row,
            values: [index],
          })),
        }}
      />,
    );
    // Подписи в S могут опускаться ниже графика, помещается шесть строк
    expect(placeholder(container, 'end-labels')?.children).toHaveLength(6);

    rerender(
      <TrendCard size="l" variant="ends" loadState="loading" data={data} />,
    );
    expect(placeholder(container, 'end-labels')?.children).toHaveLength(6);

    rerender(
      <TrendCard
        size="l"
        variant="ends"
        loadState="loading"
        data={{ ...data, series: data.series.slice(6) }}
      />,
    );
    expect(placeholder(container, 'end-labels')).toBeNull();
  });

  it.each(['plain', 'big', 'bars', 'delta'] as const)(
    'поддерживает компоновку KPI %s без графика',
    (layout) => {
      const { container } = render(
        <KpiCard
          loadState="loading"
          layout={layout}
          compare={{ base: 100, label: 'Сравнение' }}
          subtitle="Показатель"
          note="Подпись"
          action={action}
        />,
      );
      expect(placeholder(container, 'value')).not.toBeNull();
      expect(Boolean(placeholder(container, 'compare-bars'))).toBe(
        layout === 'bars',
      );
      expect(Boolean(placeholder(container, 'delta'))).toBe(layout === 'delta');
      expect(placeholder(container, 'spark')).toBeNull();
      expect(placeholder(container, 'plan')).toBeNull();
      expect(placeholder(container, 'action')).toBeNull();
      expect(placeholder(container, 'footer')).toBeNull();
      expect(placeholder(container, 'subtitle')).toBeNull();
    },
  );

  it('в XS KPI переносит мини-график в сводку, а план под сводку', () => {
    const series = [
      { label: 'Янв', value: 1 },
      { label: 'Фев', value: 2 },
      { label: 'Мар', value: 3 },
    ];
    const { container, rerender } = render(
      <KpiCard size="xs" loadState="loading" series={series} />,
    );
    expect(placeholder(container, 'spark')?.parentElement).toBe(
      placeholder(container, 'summary'),
    );
    expect(placeholder(container, 'caption')).toBeNull();

    rerender(
      <KpiCard
        size="xs"
        loadState="loading"
        series={series}
        plan={20}
        subtitle="Цель"
      />,
    );
    expect(placeholder(container, 'spark')).toBeNull();
    expect(placeholder(container, 'summary')?.nextElementSibling).toBe(
      placeholder(container, 'plan'),
    );
    expect(placeholder(container, 'caption')).toBeNull();
    expect(placeholder(container, 'footer')).toBeNull();
    expect(placeholder(container, 'summary')?.children).toHaveLength(1);
  });
});
