/**
 * Визуальные тесты общего слоя карточек графиков: скелетоны во всех размерах,
 * состояние ошибки, открытый выбор периода и подсказка обрезанного заголовка.
 *
 * Stories «Загрузка и ошибка» у карточек снимают по одному скелетону в одном
 * размере, а ошибку не снимают совсем: переключение — кнопкой. Здесь
 * скелетоны каждой карточки в остальных размерах и компоновках, без
 * заголовка и с ним, и ошибка в компактной и обычной раскладке, с кнопкой
 * «Обновить» и без неё.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AreaPlanCard } from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';
import { DonutCard } from '@ui-kit/components/Charts/ChartCards/DonutCard';
import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { PeriodPlanCard } from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
import { ShareBarsCard } from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';
import { TreemapCard } from '@ui-kit/components/Charts/ChartCards/TreemapCard';
import { TrendCard } from '@ui-kit/components/Charts/ChartCards/TrendCard';
import type { ReactNode } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { areaDemoData } from '../AreaPlanCard/data';
import { expenses, support } from '../DonutCard/compositionData';
import { rangesByScenario } from '../PeriodPlanCard/data';
import {
  baselineChangeDatasets,
  endLabelsDatasets,
  forecastDatasets,
  rangeScaleDatasets,
  trendSamples,
} from '../TrendCard/demo-data';

const meta: Meta = {
  title: 'Charts/Карточки/Визуальные тесты',
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

const retry = () => {};
const sales = rangesByScenario.sales[0].data;
const series = [
  { label: 'сен', value: 85 },
  { label: 'окт', value: 88 },
  { label: 'ноя', value: 92 },
];

type GalleryCard = { label: string; card: () => ReactNode };

function Gallery({ cards, gap = 16 }: { cards: GalleryCard[]; gap?: number }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        gap,
      }}
    >
      {cards.map(({ label, card }) => (
        <section key={label} aria-label={label}>
          <p style={{ margin: '0 0 4px' }}>{label}</p>
          {card()}
        </section>
      ))}
    </div>
  );
}

const loadingCards: GalleryCard[] = [
  {
    label: 'KpiCard XS, число',
    card: () => (
      <KpiCard size="xs" title="Плановая численность" loadState="loading" />
    ),
  },
  {
    label: 'KpiCard XS, мини-график',
    card: () => (
      <KpiCard
        size="xs"
        title="Расходы на ИТ"
        series={series}
        loadState="loading"
      />
    ),
  },
  {
    label: 'KpiCard XS, план',
    card: () => (
      <KpiCard
        size="xs"
        title="Подтверждённый эффект"
        plan={700}
        loadState="loading"
      />
    ),
  },
  {
    label: 'KpiCard S, без заголовка',
    card: () => <KpiCard loadState="loading" />,
  },
  {
    label: 'KpiCard S, мини-график',
    card: () => (
      <KpiCard title="Расходы на ИТ" series={series} loadState="loading" />
    ),
  },
  {
    label: 'KpiCard S, план',
    card: () => (
      <KpiCard title="Подтверждённый эффект" plan={700} loadState="loading" />
    ),
  },
  {
    label: 'KpiCard S, крупная разница',
    card: () => (
      <KpiCard
        title="Финансовый эффект"
        compare={{ base: 650, label: 'к БП 2026' }}
        layout="delta"
        loadState="loading"
      />
    ),
  },
  {
    label: 'TrendCard S, изменение',
    card: () => (
      <TrendCard
        variant="change"
        data={baselineChangeDatasets.original}
        loadState="loading"
      />
    ),
  },
  {
    label: 'TrendCard M, подписи у концов линий',
    card: () => (
      <TrendCard
        variant="ends"
        size="m"
        data={endLabelsDatasets.original}
        loadState="loading"
      />
    ),
  },
  {
    label: 'TrendCard M, шкала по данным',
    card: () => (
      <TrendCard
        variant="scale"
        size="m"
        data={rangeScaleDatasets.original}
        loadState="loading"
      />
    ),
  },
  {
    label: 'TrendCard L, прогноз',
    card: () => (
      <TrendCard
        variant="forecast"
        size="l"
        data={forecastDatasets.original}
        loadState="loading"
      />
    ),
  },
  {
    label: 'TrendCard L, пара рядов без данных',
    card: () => <TrendCard variant="pair" size="l" loadState="loading" />,
  },
  {
    label: 'AreaPlanCard S, факт и план',
    card: () => (
      <AreaPlanCard
        variant="gap"
        data={areaDemoData.ok.gap}
        loadState="loading"
      />
    ),
  },
  {
    label: 'AreaPlanCard M, вариант неизвестен',
    card: () => <AreaPlanCard size="m" loadState="loading" />,
  },
  {
    label: 'AreaPlanCard L, темп плана',
    card: () => (
      <AreaPlanCard
        variant="pace"
        size="l"
        data={areaDemoData.ok.pace}
        loadState="loading"
      />
    ),
  },
  {
    label: 'PeriodPlanCard S, без данных',
    card: () => <PeriodPlanCard loadState="loading" />,
  },
  {
    label: 'PeriodPlanCard M',
    card: () => <PeriodPlanCard size="m" data={sales} loadState="loading" />,
  },
  {
    label: 'PeriodPlanCard L, выбран будущий период',
    card: () => (
      <PeriodPlanCard
        size="l"
        data={sales}
        selectedPeriodId="2026-12"
        loadState="loading"
      />
    ),
  },
  {
    label: 'ShareBarsCard S',
    card: () => (
      <ShareBarsCard data={expenses} periodLabel="2026" loadState="loading" />
    ),
  },
  {
    label: 'ShareBarsCard M, без данных',
    card: () => <ShareBarsCard size="m" loadState="loading" />,
  },
  {
    label: 'DonutCard S, проценты у дуг',
    card: () => (
      <DonutCard data={expenses} periodLabel="2026" loadState="loading" />
    ),
  },
  {
    label: 'DonutCard S, список',
    card: () => (
      <DonutCard
        data={support}
        layout="list"
        periodLabel="Ноябрь"
        loadState="loading"
      />
    ),
  },
  {
    label: 'DonutCard M, проценты у дуг, без данных',
    card: () => <DonutCard size="m" loadState="loading" />,
  },
  {
    label: 'TreemapCard, без данных',
    card: () => <TreemapCard loadState="loading" />,
  },
];

export const Loading: Story = {
  name: 'Скелетоны во всех размерах',
  render: () => <Gallery cards={loadingCards} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findAllByRole('status')).toHaveLength(
      loadingCards.length,
    );
  },
};

const errorCards: GalleryCard[] = [
  {
    label: 'KpiCard XS, компактная ошибка',
    card: () => (
      <KpiCard
        size="xs"
        title="Плановая численность"
        loadState="error"
        onRetry={retry}
      />
    ),
  },
  {
    label: 'KpiCard S, без «Обновить»',
    card: () => <KpiCard title="Финансовый эффект" loadState="error" />,
  },
  {
    label: 'TrendCard S, компактная ошибка',
    card: () => (
      <TrendCard
        variant="pair"
        data={trendSamples.balances}
        periodLabel="Октябрь"
        loadState="error"
        onRetry={retry}
      />
    ),
  },
  {
    label: 'TrendCard L',
    card: () => (
      <TrendCard
        variant="forecast"
        size="l"
        data={forecastDatasets.original}
        loadState="error"
        onRetry={retry}
      />
    ),
  },
  {
    label: 'AreaPlanCard M',
    card: () => (
      <AreaPlanCard
        variant="gap"
        size="m"
        data={areaDemoData.ok.gap}
        loadState="error"
        onRetry={retry}
      />
    ),
  },
  {
    label: 'PeriodPlanCard S',
    card: () => (
      <PeriodPlanCard data={sales} loadState="error" onRetry={retry} />
    ),
  },
  {
    label: 'PeriodPlanCard L, без «Обновить»',
    card: () => <PeriodPlanCard size="l" data={sales} loadState="error" />,
  },
  {
    label: 'ShareBarsCard S',
    card: () => (
      <ShareBarsCard
        data={expenses}
        periodLabel="2026"
        loadState="error"
        onRetry={retry}
      />
    ),
  },
  {
    label: 'DonutCard M',
    card: () => (
      <DonutCard
        size="m"
        data={support}
        periodLabel="Ноябрь"
        loadState="error"
        onRetry={retry}
      />
    ),
  },
  {
    label: 'TreemapCard',
    card: () => (
      <TreemapCard
        data={expenses}
        periodLabel="2026"
        loadState="error"
        onRetry={retry}
      />
    ),
  },
];

export const Errors: Story = {
  name: 'Ошибка загрузки',
  render: () => <Gallery cards={errorCards} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findAllByRole('alert')).toHaveLength(
      errorCards.length,
    );
    await expect(
      canvas.getAllByRole('button', { name: 'Обновить' }),
    ).toHaveLength(errorCards.length - 2);
  },
};

const periodOptions = [
  { value: '2026-11', label: 'Ноябрь' },
  { value: '2026-10', label: 'Октябрь' },
  { value: '2026-h1', label: 'Первое полугодие 2026' },
];
const fullTitle = 'Полный заголовок: расходы на инфраструктуру и обслуживание';

export const Overlays: Story = {
  name: 'Открытый выбор периода и подсказка заголовка',
  parameters: { screenshot: { keepState: true, capture: 'page' } },
  render: () => (
    <Gallery
      // Раздвигает карточки, чтобы подсказка заголовка не легла на список периодов.
      gap={320}
      cards={[
        {
          label: 'KpiCard S, открыт выбор периода',
          card: () => (
            <KpiCard
              title="Финансовый эффект"
              subtitle="Ноябрь 2026"
              value={740}
              unit="млн ₽"
              compare={{ base: 650, label: 'к БП 2026' }}
              better="up"
              headerSelect={{
                label: 'Период показателя',
                value: '2026-11',
                options: periodOptions,
                onChange: () => {},
              }}
              action={{ label: 'Подробнее', onClick: () => {} }}
            />
          ),
        },
        {
          label: 'DonutCard S, подсказка обрезанного заголовка',
          card: () => (
            <DonutCard
              data={{
                ...expenses,
                shortTitle: undefined,
                title: 'Расходы на инфраструктуру и обслуживание серверов',
              }}
              periodLabel="2026"
              titleLines={1}
              titleTooltipProps={{ text: fullTitle }}
              action={{ label: 'Подробнее', onClick: () => {} }}
            />
          ),
        },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);

    await userEvent.click(
      canvas.getByRole('combobox', { name: 'Период показателя' }),
    );
    await waitFor(() =>
      expect(
        page.getByRole('treeitem', { name: 'Первое полугодие 2026' }),
      ).toBeVisible(),
    );

    await userEvent.hover(
      canvas.getByRole('heading', { name: /^Расходы\sна\sинфраструктуру/ }),
    );
    await waitFor(() => expect(page.getByText(fullTitle)).toBeVisible(), {
      timeout: 3000,
    });
    await expect(
      page.getByRole('treeitem', { name: 'Первое полугодие 2026' }),
    ).toBeVisible();
  },
};
