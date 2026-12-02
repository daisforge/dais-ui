import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import {
  TrendCard,
  type TrendCardSize,
  trendCardSizes,
} from '@ui-kit/components/TrendCard';

import {
  baselineChangeDatasets,
  endLabelsDatasets,
  forecastDatasets,
  rangeScaleDatasets,
  trendSamples,
} from './demo-data';

const meta: Meta<typeof TrendCard> = {
  title: 'Графики/Карточки/TrendCard',
  component: TrendCard,
  tags: ['!autodocs'],
};

export default meta;

type DemoArgs<Id extends string> = {
  dataset: Id;
  size: TrendCardSize;
};

const sizeControl = {
  name: 'Размер',
  options: trendCardSizes,
  control: {
    type: 'inline-radio' as const,
    labels: { s: 'S', m: 'M', l: 'L' },
  },
};

function dataControl<Id extends string>(labels: Record<Id, string>) {
  return {
    name: 'Данные',
    options: Object.keys(labels),
    control: { type: 'select' as const, labels },
  };
}

export const Pair: StoryObj<DemoArgs<keyof typeof trendSamples>> = {
  name: 'Сравнение двух рядов',
  ...storySourceDoc({ preCode: "import { TrendCard } from '@daisforge/ui';" }),
  args: { dataset: 'balances', size: 's' },
  argTypes: {
    size: sizeControl,
    dataset: dataControl({
      balances: 'Остатки на счетах',
      support: 'Обращения поддержки',
    }),
  },
  render: ({ dataset, size }) => (
    <TrendCard
      key={dataset}
      variant="pair"
      data={trendSamples[dataset]}
      size={size}
    />
  ),
};

export const EndLabels: StoryObj<DemoArgs<keyof typeof endLabelsDatasets>> = {
  name: 'Подписи у концов линий',
  ...storySourceDoc({ preCode: "import { TrendCard } from '@daisforge/ui';" }),
  args: { dataset: 'original', size: 's' },
  argTypes: {
    size: sizeControl,
    dataset: dataControl({
      original: 'Продажи по каналам',
      alternate: 'Платежи по каналам',
      external: 'Обращения по неделям',
    }),
  },
  render: ({ dataset, size }) => (
    <TrendCard
      key={dataset}
      variant="ends"
      data={endLabelsDatasets[dataset]}
      size={size}
    />
  ),
};

export const Forecast: StoryObj<DemoArgs<keyof typeof forecastDatasets>> = {
  name: 'Прогноз пунктиром',
  ...storySourceDoc({ preCode: "import { TrendCard } from '@daisforge/ui';" }),
  args: { dataset: 'original', size: 's' },
  argTypes: {
    size: sizeControl,
    dataset: dataControl({
      original: 'Продажи',
      alternate: 'Новые клиенты',
      provided: 'Внешний прогноз',
    }),
  },
  render: ({ dataset, size }) => (
    <TrendCard
      key={dataset}
      variant="forecast"
      data={forecastDatasets[dataset]}
      size={size}
    />
  ),
};

export const BaselineChange: StoryObj<
  DemoArgs<keyof typeof baselineChangeDatasets>
> = {
  name: 'Изменение от начала года',
  ...storySourceDoc({ preCode: "import { TrendCard } from '@daisforge/ui';" }),
  args: { dataset: 'original', size: 's' },
  argTypes: {
    size: sizeControl,
    dataset: dataControl({
      original: 'Продажи',
      alternate: 'Объём переводов',
      operating: 'Операционный результат',
    }),
  },
  render: ({ dataset, size }) => (
    <TrendCard
      key={dataset}
      variant="change"
      data={baselineChangeDatasets[dataset]}
      size={size}
      currentMonth={11}
    />
  ),
};

export const RangeScale: StoryObj<DemoArgs<keyof typeof rangeScaleDatasets>> = {
  name: 'Шкала по данным',
  ...storySourceDoc({ preCode: "import { TrendCard } from '@daisforge/ui';" }),
  args: { dataset: 'original', size: 's' },
  argTypes: {
    size: sizeControl,
    dataset: dataControl({
      original: 'Численность',
      alternate: 'Активные карты',
      responseTime: 'Время ответа',
    }),
  },
  render: ({ dataset, size }) => (
    <TrendCard
      key={dataset}
      variant="scale"
      data={rangeScaleDatasets[dataset]}
      size={size}
      currentMonth={11}
    />
  ),
};
