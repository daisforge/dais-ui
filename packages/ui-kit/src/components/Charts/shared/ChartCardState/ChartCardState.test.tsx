import { fireEvent, render, screen } from '@testing-library/react';
import {
  AreaPlanCard,
  type AreaPlanCardInputProps,
  type GapAreaData,
} from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';
import {
  DonutCard,
  type DonutCardProps,
} from '@ui-kit/components/Charts/ChartCards/DonutCard';
import {
  KpiCard,
  type KpiCardProps,
} from '@ui-kit/components/Charts/ChartCards/KpiCard';
import {
  PeriodPlanCard,
  type PeriodPlanCardInputProps,
  type PeriodPlanCardProps,
} from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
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
import {
  cloneElement,
  type ComponentRef,
  type ComponentType,
  createRef,
} from 'react';
import { describe, expect, expectTypeOf, it, vi } from 'vitest';

import type { ChartCardLoadState } from '../../model/cardLoadState';

type PendingProps = {
  loadState: 'loading' | 'error';
  onRetry?: () => void;
  cardGlow?: number;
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
    pending: (props: PendingProps) => (
      <TrendCard {...props} variant="pair" size="l" cardRadius={12} />
    ),
    ready: (
      <TrendCard
        variant="pair"
        size="l"
        cardRadius={12}
        data={{
          title,
          unit: '₽',
          points: [],
          series: [{ name: 'Текущий' }, { name: 'Прошлый' }],
        }}
      />
    ),
  },
  {
    name: 'AreaPlanCard',
    width: 510,
    height: 250,
    pending: (props: PendingProps) => (
      <AreaPlanCard {...props} variant="gap" size="m" cardRadius={12} />
    ),
    ready: (
      <AreaPlanCard
        variant="gap"
        size="m"
        cardRadius={12}
        data={{ title, unit: '₽', year: 2026, currentMonth: 1, periods: [] }}
      />
    ),
  },
  {
    name: 'PeriodPlanCard',
    width: 510,
    height: 510,
    pending: (props: PendingProps) => (
      <PeriodPlanCard {...props} size="l" cardRadius={12} />
    ),
    ready: <PeriodPlanCard data={periodData} size="l" cardRadius={12} />,
  },
  {
    name: 'DonutCard',
    width: 250,
    height: 250,
    pending: (props: PendingProps) => (
      <DonutCard {...props} size="s" cardRadius={12} />
    ),
    ready: <DonutCard data={compositionData} size="s" cardRadius={12} />,
  },
  {
    name: 'ShareBarsCard',
    width: 510,
    height: 250,
    pending: (props: PendingProps) => (
      <ShareBarsCard {...props} size="m" cardRadius={12} />
    ),
    ready: <ShareBarsCard data={compositionData} size="m" cardRadius={12} />,
  },
  {
    name: 'TreemapCard',
    width: 510,
    height: 250,
    pending: (props: PendingProps) => (
      <TreemapCard {...props} cardRadius={12} />
    ),
    ready: <TreemapCard data={compositionData} cardRadius={12} />,
  },
  {
    name: 'KpiCard XS',
    width: 220,
    height: 120,
    pending: (props: PendingProps) => (
      <KpiCard {...props} size="xs" width={220} cardRadius={12} />
    ),
    ready: (
      <KpiCard
        title={title}
        value={null}
        size="xs"
        width={220}
        cardRadius={12}
      />
    ),
  },
];

function expectFrame(width: number, height: number) {
  const styles = getComputedStyle(screen.getByRole('article'));
  expect(styles.width).toBe(`${width}px`);
  expect(styles.height).toBe(`${height}px`);
  expect(styles.borderRadius).toBe('12px');
}

describe('Состояния аналитических карточек', () => {
  it.each(cases)(
    '$name регулирует интенсивность фона во всех состояниях',
    ({ name, pending, ready }) => {
      const glow = () =>
        getComputedStyle(screen.getByRole('article')).getPropertyValue(
          '--chart-card-glow',
        );
      const { rerender } = render(ready);
      expect(glow()).toBe(
        name === 'KpiCard XS' || name === 'PeriodPlanCard' ? '0%' : '9%',
      );

      rerender(cloneElement(ready, { cardGlow: 1 }));
      expect(glow()).toBe('26%');
      rerender(cloneElement(ready, { cardGlow: 0 }));
      expect(glow()).toBe('0%');

      rerender(pending({ loadState: 'loading', cardGlow: 0 }));
      expect(glow()).toBe('0%');
      rerender(pending({ loadState: 'error', cardGlow: 0.5 }));
      expect(glow()).toBe('13%');
    },
  );

  it.each(cases)(
    '$name принимает загрузку и ошибку без данных и сохраняет габариты',
    ({ width, height, pending, ready }) => {
      const onRetry = vi.fn();
      const { rerender, container } = render(
        pending({ loadState: 'loading', onRetry }),
      );

      expect(screen.getByRole('status').textContent).toBe('Загрузка данных');
      expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
      expect(screen.queryByRole('button')).toBeNull();
      expectFrame(width, height);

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
      expectFrame(width, height);

      rerender(ready);
      expect(screen.getByRole('heading', { name: title })).toBeDefined();
      expect(screen.queryByRole('alert')).toBeNull();
      expect(screen.queryByRole('button', { name: 'Обновить' })).toBeNull();
      expect(container.querySelector('[aria-busy="true"]')).toBeNull();
      expectFrame(width, height);

      rerender(pending({ loadState: 'loading' }));
      expect(screen.getByRole('status').textContent).toBe('Загрузка данных');
      expect(screen.queryByRole('heading', { name: title })).toBeNull();
    },
  );

  it('сохраняет ref и класс на корневой карточке в каждом состоянии', () => {
    const ref = createRef<HTMLElement>();
    const props = { ref, className: 'report-card' };
    const { rerender } = render(<DonutCard {...props} loadState="loading" />);

    expect(ref.current).toBe(screen.getByRole('article'));
    expect(ref.current?.classList.contains('report-card')).toBe(true);

    rerender(<DonutCard {...props} loadState="error" />);
    expect(ref.current).toBe(screen.getByRole('article'));
    expect(ref.current?.classList.contains('report-card')).toBe(true);

    rerender(<DonutCard {...props} data={compositionData} />);
    expect(ref.current).toBe(screen.getByRole('article', { name: title }));
    expect(ref.current?.classList.contains('report-card')).toBe(true);
  });

  it('при обновлении оставляет готовые данные у вызывающего кода до снятия загрузки', () => {
    const renderCard = (loadState: ChartCardLoadState) => {
      const props: PeriodPlanCardProps = {
        data: periodData,
        size: 's',
        loadState,
      };
      return <PeriodPlanCard {...props} />;
    };
    const { rerender } = render(renderCard('ready'));
    expect(screen.getByRole('heading', { name: title })).toBeDefined();

    rerender(renderCard('loading'));
    expect(screen.queryByRole('heading', { name: title })).toBeNull();
    expect(screen.getByRole('status').textContent).toBe('Загрузка данных');

    rerender(renderCard('ready'));
    expect(screen.getByRole('heading', { name: title })).toBeDefined();
  });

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
    expect(placeholder(container, 'header-period')).not.toBeNull();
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
    expect(placeholder(container, 'plot')).not.toBeNull();
    expect(placeholder(container, 'summary')).not.toBeNull();
    expect(placeholder(container, 'header-period')).toBeNull();
    expect(placeholder(container, 'action')).toBeNull();

    rerender(
      <AreaPlanCard
        size="s"
        variant="gap"
        loadState="loading"
        action={action}
      />,
    );
    expect(placeholder(container, 'header-period')).not.toBeNull();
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
      <TrendCard size="s" variant="ends" loadState="loading" data={data} />,
    );
    expect(placeholder(container, 'end-labels')?.children).toHaveLength(4);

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
    (noChart) => {
      const { container } = render(
        <KpiCard
          loadState="loading"
          noChart={noChart}
          compare={{ base: 100, label: 'Сравнение' }}
          subtitle="Показатель"
          note="Подпись"
          onOpen={vi.fn()}
        />,
      );
      expect(placeholder(container, 'value')).not.toBeNull();
      expect(Boolean(placeholder(container, 'compare-bars'))).toBe(
        noChart === 'bars',
      );
      expect(Boolean(placeholder(container, 'delta'))).toBe(
        noChart === 'delta',
      );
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
