import {
  chartCardAccentControl,
  chartCardControlNames,
  chartCardGlowControl,
  chartCardValueDigitsControl,
} from '@df-storybook/utils/chartCardControls';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import {
  type TrendCalendarData,
  TrendCard,
  type TrendCardAppearance,
  type TrendCardProps,
  trendCardSizes,
  type TrendForecastData,
} from '@ui-kit/components/Charts/ChartCards/TrendCard';
import { useState } from 'react';

import {
  LoadStatePreviews,
  previewSizes,
} from '../ChartCards/LoadStatePreviews';
import { loadStatesSourceDoc } from '../ChartCards/loadStatesSourceDoc';
import { showTemplateAction } from '../ChartCards/showTemplateAction';
import {
  baselineChangeDatasets,
  endLabelsDatasets,
  forecastDatasets,
  previousBaselineChangeValues,
  previousForecastDatasets,
  previousRangeScaleValues,
  rangeScaleDatasets,
  trendPairPeriodLabels,
  trendSamples,
} from './demo-data';
import {
  LoadStatesExample,
  type LoadStatesExampleOptions,
} from './examples/LoadStates';
// eslint-disable-next-line import/extensions -- Vite читает исходный TSX из файла через ?raw.
import loadStatesCode from './examples/LoadStates.tsx?raw';
import { type TrendReports, trendSource } from './trendSource';

const variantLabels: Record<TrendCardProps['variant'], string> = {
  pair: 'Сравнение двух рядов',
  ends: 'Подписи у концов линий',
  forecast: 'Прогноз пунктиром',
  scale: 'Шкала по данным',
  change: 'Изменение от начала года',
};

type TrendStoryArgs = Pick<
  TrendCardProps,
  | 'variant'
  | 'size'
  | 'cardRadius'
  | 'motion'
  | 'accent'
  | 'cardGlow'
  | 'valueDigits'
> &
  TrendCardAppearance & {
    pairDataset: keyof typeof trendSamples;
    endsDataset: keyof typeof endLabelsDatasets;
    forecastDataset: keyof typeof forecastDatasets;
    changeDataset: keyof typeof baselineChangeDatasets;
    scaleDataset: keyof typeof rangeScaleDatasets;
    forecastMonth?: number;
    changeMonth?: number;
    better?: 'up' | 'down';
    scaleMonth?: number;
    forecastMode?: 'trend' | 'provided';
  };

type Story = StoryObj<TrendStoryArgs>;

const variants: TrendStoryArgs['variant'][] = [
  'pair',
  'ends',
  'forecast',
  'scale',
  'change',
];

function dataControl(labels: Record<string, string>, name = 'Данные') {
  return {
    name,
    options: Object.keys(labels),
    control: { type: 'select' as const, labels },
  };
}

const datasetControls = {
  pairDataset: dataControl(
    { balances: 'Остатки на счетах', support: 'Обращения поддержки' },
    'Два ряда',
  ),
  endsDataset: dataControl(
    {
      original: 'Продажи по каналам',
      alternate: 'Платежи по каналам',
      external: 'Обращения по неделям',
    },
    'Ряды с подписями',
  ),
  forecastDataset: dataControl(
    {
      original: 'Продажи',
      alternate: 'Новые клиенты',
      provided: 'Обращения с внешним прогнозом',
    },
    'Факт, план и прогноз',
  ),
  changeDataset: dataControl(
    {
      original: 'Продажи',
      alternate: 'Объём переводов',
      operating: 'Операционный результат',
    },
    'Изменение с января',
  ),
  scaleDataset: dataControl(
    {
      original: 'Численность',
      alternate: 'Активные карты',
      resolutionRate: 'Доля решённых обращений',
    },
    'Шкала по данным',
  ),
};

const datasetArgs = Object.keys(datasetControls);
const appearanceArgs = [
  'cardRadius',
  'accent',
  'cardGlow',
  'curve',
  'stroke',
  'fill',
  'pointGlow',
  'ticks',
  'motion',
  'valueDigits',
];

const meta: Meta<TrendStoryArgs & TrendCardProps> = {
  title: 'Графики/Аналитические шаблоны/Динамика (TrendCard)',
  component: TrendCard,
  tags: ['!autodocs'],
  args: {
    variant: 'pair',
    size: 's',
    pairDataset: 'balances',
    endsDataset: 'original',
    forecastDataset: 'original',
    changeDataset: 'original',
    scaleDataset: 'original',
    motion: true,
    cardGlow: 0.35,
  },
  argTypes: {
    ...datasetControls,
    variant: {
      name: 'Вариант',
      options: variants,
      control: { type: 'select', labels: variantLabels },
    },
    size: {
      name: 'Размер',
      options: trendCardSizes,
      control: { type: 'inline-radio', labels: { s: 'S', m: 'M', l: 'L' } },
    },
    cardRadius: {
      name: 'Скругление, px',
      control: { type: 'range', min: 0, max: 32, step: 1 },
    },
    accent: chartCardAccentControl,
    cardGlow: chartCardGlowControl,
    curve: dataControl({ straight: 'Прямая', smooth: 'Сглаженная' }, 'Линия'),
    stroke: {
      name: 'Толщина линии, px',
      control: { type: 'range', min: 1, max: 5, step: 0.5 },
    },
    fill: {
      name: 'Заливка под линией',
      description: 'Варианты forecast, change и scale.',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    pointGlow: {
      name: 'Свечение точки',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    ticks: dataControl(
      { skip: 'Прореженные', quarters: 'По кварталам' },
      'Подписи оси',
    ),
    motion: { name: 'Анимация', control: 'boolean' },
    valueDigits: chartCardValueDigitsControl,
    forecastMode: {
      ...dataControl(
        { trend: 'По тренду', provided: 'Из данных' },
        'Источник прогноза',
      ),
      description:
        'Внешние прогнозные значения есть в наборе «Обращения с внешним прогнозом».',
    },
    forecastMonth: {
      name: 'Текущий месяц прогноза',
      description:
        'Введите номер от 1 до 12. Пустое значение берётся из набора.',
      control: { type: 'number', min: 1, max: 12, step: 1 },
    },
    better: dataControl(
      { up: 'Выше — лучше', down: 'Ниже — лучше' },
      'Оценка изменения',
    ),
    changeMonth: {
      name: 'Конец окна сравнения с январём',
      description:
        'Введите номер от 1 до 12. По умолчанию используется последний месяц набора.',
      control: { type: 'number', min: 1, max: 12, step: 1 },
    },
    scaleMonth: {
      name: 'Конец окна шкалы',
      description:
        'Введите номер от 1 до 12. По умолчанию используется последний месяц набора.',
      control: { type: 'number', min: 1, max: 12, step: 1 },
    },
  },
};

export default meta;

function forecastReport(
  data: TrendForecastData,
  forecastMode: TrendForecastData['forecastMode'],
  currentMonth: number,
): TrendForecastData {
  if (forecastMode === 'provided')
    return { ...data, currentMonth, forecastMode };
  return {
    ...data,
    currentMonth,
    forecastMode,
    periods: data.periods.map(({ month, actual, plan }) => ({
      month,
      actual,
      plan,
    })),
  };
}

function getCardProps(
  args: TrendStoryArgs,
  variant = args.variant,
): TrendCardProps {
  const {
    size,
    cardRadius,
    motion,
    accent,
    cardGlow,
    valueDigits,
    curve,
    stroke,
    fill,
    pointGlow,
    ticks,
  } = args;
  const appearance = { curve, stroke, fill, pointGlow, ticks };
  const shared = {
    size,
    cardRadius,
    motion,
    accent,
    cardGlow,
    appearance,
    valueDigits,
  };

  switch (variant) {
    case 'ends':
      return { ...shared, variant, data: endLabelsDatasets[args.endsDataset] };
    case 'forecast': {
      const data = forecastDatasets[args.forecastDataset];
      return {
        ...shared,
        variant,
        data: forecastReport(
          data,
          args.forecastMode ?? data.forecastMode,
          args.forecastMonth ?? data.currentMonth,
        ),
      };
    }
    case 'change':
      return {
        ...shared,
        variant,
        data: baselineChangeDatasets[args.changeDataset],
        currentMonth: args.changeMonth,
        better: args.better,
      };
    case 'scale':
      return {
        ...shared,
        variant,
        data: rangeScaleDatasets[args.scaleDataset],
        currentMonth: args.scaleMonth,
      };
    default:
      return {
        ...shared,
        variant: 'pair',
        data: trendSamples[args.pairDataset],
      };
  }
}

function previousCalendarData(
  data: TrendCalendarData,
  values: readonly (number | null)[],
): TrendCalendarData {
  return {
    ...data,
    year: data.year - 1,
    months: values.map((value, index) => ({ month: index + 1, value })),
  };
}

function getCardReports(
  args: TrendStoryArgs,
  variant = args.variant,
): TrendReports {
  const props = getCardProps(args, variant);
  let currentLabel: string;
  let previousLabel: string;
  let previous: TrendCardProps;

  switch (props.variant) {
    case 'pair': {
      const { data } = props;
      const points = data.points.slice(0, Math.ceil(data.points.length / 2));
      currentLabel = trendPairPeriodLabels[args.pairDataset];
      previousLabel = `По ${points[points.length - 1]?.label}`;
      previous = { ...props, data: { ...data, points } };
      break;
    }
    case 'ends': {
      const { data } = props;
      const periods = data.periods.slice(0, Math.ceil(data.periods.length / 2));
      currentLabel = `${data.year}`;
      previousLabel = `До ${periods[periods.length - 1]}`;
      previous = {
        ...props,
        data: {
          ...data,
          periods,
          series: data.series.map((series) => ({
            ...series,
            values: series.values.slice(0, periods.length),
          })),
        },
      };
      break;
    }
    case 'forecast': {
      const { currentMonth, forecastMode } = props.data;
      previous = {
        ...props,
        data: forecastReport(
          previousForecastDatasets[args.forecastDataset],
          forecastMode,
          currentMonth,
        ),
      };
      currentLabel = String(props.data.year);
      previousLabel = String(previous.data.year);
      break;
    }
    default: {
      const values =
        props.variant === 'change'
          ? previousBaselineChangeValues[args.changeDataset]
          : previousRangeScaleValues[args.scaleDataset];
      previous = { ...props, data: previousCalendarData(props.data, values) };
      currentLabel = String(props.data.year);
      previousLabel = String(previous.data.year);
      break;
    }
  }

  return [
    { label: currentLabel, value: 'current', props },
    { label: previousLabel, value: 'previous', props: previous },
  ];
}

function getSizes(args: TrendStoryArgs) {
  return trendCardSizes.map((size) => ({
    label: size.toUpperCase(),
    reports: getCardReports({ ...args, size }),
  }));
}

function getVariants(args: TrendStoryArgs) {
  return variants.map((variant) => ({
    label: variantLabels[variant],
    reports: getCardReports(args, variant),
  }));
}

function TrendStoryCard({ reports }: { reports: TrendReports }) {
  const [period, setPeriod] = useState(reports[0].value);
  const report = reports.find(({ value }) => value === period) ?? reports[0];
  const options = reports.map(({ label, value }) => ({ label, value }));

  return (
    <TrendCard
      {...report.props}
      periodLabel={report.label}
      action={{ label: 'Подробнее', onClick: showTemplateAction }}
      headerSelect={{
        label: 'Период',
        value: report.value,
        options,
        onChange: setPeriod,
      }}
    />
  );
}

function TrendGallery({
  cards,
}: {
  cards: Array<{ label: string; reports: TrendReports }>;
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        gap: 10,
      }}
    >
      {cards.map(({ label, reports }) => (
        <div key={label} style={{ maxWidth: '100%' }}>
          <p>{label}</p>
          <TrendStoryCard key={reports[0].props.data.title} reports={reports} />
        </div>
      ))}
    </div>
  );
}

function forVariant(
  key: keyof TrendStoryArgs,
  variant: TrendStoryArgs['variant'],
) {
  return {
    ...meta.argTypes?.[key],
    if: { arg: 'variant', eq: variant },
  };
}

const selectionControls = {
  pairDataset: forVariant('pairDataset', 'pair'),
  endsDataset: forVariant('endsDataset', 'ends'),
  forecastDataset: forVariant('forecastDataset', 'forecast'),
  changeDataset: forVariant('changeDataset', 'change'),
  scaleDataset: forVariant('scaleDataset', 'scale'),
  forecastMode: forVariant('forecastMode', 'forecast'),
  forecastMonth: forVariant('forecastMonth', 'forecast'),
  changeMonth: forVariant('changeMonth', 'change'),
  better: forVariant('better', 'change'),
  scaleMonth: forVariant('scaleMonth', 'scale'),
};

const sourceOptions = storySourceDoc({ type: 'dynamic' }, 'lastLevel');
const stateArgs = [
  'forecastMode',
  'forecastMonth',
  'changeMonth',
  'scaleMonth',
];

function cardStory(
  controlArgs: readonly string[],
  variant?: TrendStoryArgs['variant'],
): Story {
  return {
    ...(variant && { args: { variant } }),
    parameters: {
      controls: {
        include: chartCardControlNames(meta.argTypes, controlArgs),
      },
      docs: {
        source: {
          ...sourceOptions,
          transform: (_source: string, { args }: { args: TrendStoryArgs }) =>
            trendSource([{ reports: getCardReports(args, variant) }]),
        },
      },
    },
    render: (args) => {
      const reports = getCardReports(args, variant);
      return (
        <TrendStoryCard key={reports[0].props.data.title} reports={reports} />
      );
    },
  };
}

const lineArgs = [
  'size',
  'cardRadius',
  'curve',
  'stroke',
  'motion',
  'valueDigits',
];
const calendarLineArgs = [...lineArgs, 'fill', 'pointGlow', 'ticks'];

export const Pair: Story = {
  name: 'Сравнение двух рядов',
  ...cardStory(['pairDataset', ...lineArgs, 'pointGlow'], 'pair'),
};

export const Ends: Story = {
  name: 'Подписи у концов линий',
  ...cardStory(['endsDataset', ...lineArgs, 'ticks'], 'ends'),
};

export const Forecast: Story = {
  name: 'Прогноз пунктиром',
  ...cardStory(
    ['forecastDataset', ...calendarLineArgs, 'forecastMode', 'forecastMonth'],
    'forecast',
  ),
};

export const Scale: Story = {
  name: 'Шкала по данным',
  ...cardStory(['scaleDataset', ...calendarLineArgs, 'scaleMonth'], 'scale'),
};

export const Change: Story = {
  name: 'Изменение от начала года',
  ...cardStory(
    ['changeDataset', ...calendarLineArgs, 'changeMonth', 'better'],
    'change',
  ),
};

export const Playground: Story = {
  name: 'Песочница',
  ...cardStory([
    'variant',
    'size',
    ...datasetArgs,
    ...appearanceArgs,
    ...stateArgs,
  ]),
  argTypes: selectionControls,
};

export const Sizes: Story = {
  name: 'Размеры',
  argTypes: selectionControls,
  parameters: {
    controls: {
      include: chartCardControlNames(meta.argTypes, [
        'variant',
        ...datasetArgs,
      ]),
    },
    docs: {
      source: {
        ...sourceOptions,
        transform: (_source: string, { args }: { args: TrendStoryArgs }) =>
          trendSource(getSizes(args)),
      },
    },
  },
  render: (args) => <TrendGallery cards={getSizes(args)} />,
};

export const Variants: Story = {
  name: 'Варианты',
  parameters: {
    controls: {
      include: chartCardControlNames(meta.argTypes, [
        'size',
        ...datasetArgs,
        ...stateArgs,
      ]),
    },
    docs: {
      source: {
        ...sourceOptions,
        transform: (_source: string, { args }: { args: TrendStoryArgs }) =>
          trendSource(getVariants(args)),
      },
    },
  },
  render: (args) => <TrendGallery cards={getVariants(args)} />,
};

export const LoadStates: Story = {
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => (
    <LoadStatePreviews<LoadStatesExampleOptions>
      example={LoadStatesExample}
      controls={[
        previewSizes(['m', 's', 'l']),
        {
          label: 'Вариант',
          options: [
            ...(['pair', 'ends', 'forecast', 'change', 'scale'] as const).map(
              (variant) => ({
                label: variantLabels[variant],
                props: { variant },
              }),
            ),
            {
              label: 'Вариант станет известен после загрузки',
              props: { variant: 'unknown' },
            },
          ],
        },
      ]}
    />
  ),
};
