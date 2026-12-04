import {
  chartCardAccentControl,
  chartCardControlNames,
  chartCardGlowControl,
  chartCardValueDigitsControl,
} from '@df-storybook/utils/chartCardControls';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import {
  KpiCard,
  type KpiCardProps,
  type KpiSize,
} from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { useState } from 'react';

import {
  LoadStatePreviews,
  previewSizes,
} from '../ChartCards/LoadStatePreviews';
import { loadStatesSourceDoc } from '../ChartCards/loadStatesSourceDoc';
import { showTemplateAction } from '../ChartCards/showTemplateAction';
import {
  getKpiDemos,
  type KpiDemoPeriod,
  type KpiKind,
  kpiPeriods,
} from './demo-data';
import {
  LoadStatesExample,
  type LoadStatesExampleOptions,
} from './examples/LoadStates';
// eslint-disable-next-line import/extensions -- Vite читает исходный TSX из файла через ?raw.
import loadStatesCode from './examples/LoadStates.tsx?raw';

const variants: KpiKind[] = ['number', 'delta', 'spark', 'progress'];
const sizes: KpiSize[] = ['xs', 's'];
const defaultActionOptions = { openDetails: true, showPeriodSelect: true };
const variantLabels: Record<KpiKind, string> = {
  number: 'Одно число',
  delta: 'Изменение показателя',
  spark: 'Показатель с мини-графиком',
  progress: 'Выполнение плана',
};

type KpiStoryArgs = Pick<
  KpiCardProps,
  | 'size'
  | 'cardRadius'
  | 'chartGlow'
  | 'cardGlow'
  | 'buttonGlow'
  | 'pointGlow'
  | 'fill'
  | 'sparkShape'
  | 'motion'
  | 'accent'
  | 'toneColor'
  | 'better'
  | 'width'
  | 'plan'
  | 'expected'
  | 'valueDigits'
> & {
  variant: KpiKind;
  dataset: 'original' | 'alternate';
  numberLayout?: 'plain' | 'big';
  comparisonLayout?: 'plain' | 'bars' | 'delta';
  valueOverride?: number;
  showValue: boolean;
  showExpected: boolean;
  openDetails: boolean;
  showPeriodSelect: boolean;
};

type Story = StoryObj<KpiStoryArgs>;

const meta: Meta<KpiStoryArgs & KpiCardProps> = {
  title: 'Графики/Аналитические шаблоны/Показатели KPI (KpiCard)',
  component: KpiCard,
  tags: ['!autodocs'],
  args: {
    variant: 'number',
    dataset: 'original',
    size: 's',
    numberLayout: 'plain',
    comparisonLayout: 'plain',
    sparkShape: 'line',
    showValue: true,
    showExpected: true,
    ...defaultActionOptions,
  },
  argTypes: {
    variant: {
      name: 'Вариант',
      options: variants,
      control: { type: 'select', labels: variantLabels },
    },
    dataset: {
      name: 'Данные',
      options: ['original', 'alternate'],
      control: {
        type: 'inline-radio',
        labels: {
          original: 'Финансы и численность',
          alternate: 'ИТ и поддержка',
        },
      },
    },
    size: {
      name: 'Размер',
      options: sizes,
      control: { type: 'inline-radio', labels: { xs: 'XS', s: 'S' } },
    },
    numberLayout: {
      name: 'Число в S',
      options: ['plain', 'big'],
      control: {
        type: 'inline-radio',
        labels: { plain: 'Обычное', big: 'Крупное' },
      },
    },
    comparisonLayout: {
      name: 'Сравнение в S',
      options: ['plain', 'bars', 'delta'],
      control: {
        type: 'inline-radio',
        labels: {
          plain: 'Изменение в подписи',
          bars: 'Две полосы',
          delta: 'Крупная разница',
        },
      },
    },
    sparkShape: {
      name: 'Мини-график в XS',
      options: ['line', 'dots', 'columns'],
      control: {
        type: 'inline-radio',
        labels: { line: 'Линия', dots: 'Точки', columns: 'Столбики' },
      },
    },
    better: {
      name: 'Благоприятное изменение',
      options: ['up', 'down'],
      control: {
        type: 'inline-radio',
        labels: { up: 'Рост', down: 'Снижение' },
      },
    },
    showValue: { name: 'Есть значение', control: 'boolean' },
    valueOverride: {
      name: 'Значение показателя',
      description: 'Пустое поле оставляет значение из выбранного набора.',
      control: 'number',
      if: { arg: 'showValue', truthy: true },
    },
    plan: {
      name: 'Плановое значение',
      description: 'Пустое поле оставляет план из выбранного набора.',
      control: { type: 'number', min: 1 },
    },
    showExpected: { name: 'Отметка планового темпа', control: 'boolean' },
    expected: {
      name: 'Плановый темп',
      description:
        'Доля плана на отчётную дату от 0 до 1. Учитывается, когда включена отметка планового темпа. Пустое поле оставляет долю из выбранного набора.',
      control: { type: 'number', min: 0, max: 1, step: 0.01 },
    },
    width: {
      name: 'Ширина, px',
      control: { type: 'range', min: 220, max: 400, step: 10 },
    },
    cardRadius: {
      name: 'Скругление, px',
      control: { type: 'range', min: 0, max: 32, step: 1 },
    },
    accent: chartCardAccentControl,
    toneColor: { name: 'Акцент по результату', control: 'boolean' },
    cardGlow: chartCardGlowControl,
    chartGlow: {
      name: 'Свечение графика',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    buttonGlow: {
      name: 'Свечение кнопки в S',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    pointGlow: {
      name: 'Свечение точки в S',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    fill: {
      name: 'Заливка под линией',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    motion: { name: 'Анимация', control: 'boolean' },
    valueDigits: chartCardValueDigitsControl,
    openDetails: { name: 'Действие «Подробнее»', control: 'boolean' },
    showPeriodSelect: {
      name: 'Выбор периода в шапке',
      control: 'boolean',
    },
  },
};

export default meta;

function getCardProps(
  args: KpiStoryArgs,
  variant = args.variant,
  period?: KpiDemoPeriod,
): KpiCardProps {
  const demo = getKpiDemos(variant, period)[args.dataset];
  const {
    size,
    cardRadius,
    width,
    chartGlow,
    cardGlow,
    buttonGlow,
    pointGlow,
    fill,
    sparkShape,
    accent,
    toneColor,
    motion,
  } = args;
  const props: KpiCardProps = {
    ...demo,
    size,
    value: args.showValue ? args.valueOverride ?? demo.value : null,
    valueDigits: args.valueDigits ?? demo.valueDigits,
    cardRadius,
    width,
    chartGlow,
    cardGlow,
    buttonGlow,
    accent: accent ?? demo.accent,
    toneColor: toneColor ?? demo.toneColor,
    motion,
  };

  switch (variant) {
    case 'delta':
      return {
        ...props,
        noChart: args.comparisonLayout,
        better: args.better ?? demo.better,
      };
    case 'spark':
      return {
        ...props,
        sparkShape,
        fill,
        pointGlow,
      };
    case 'progress':
      return {
        ...props,
        plan: args.plan ?? demo.plan,
        expected: args.showExpected
          ? args.expected ?? demo.expected
          : undefined,
      };
    default:
      return { ...props, noChart: args.numberLayout };
  }
}

function getCardPeriods(args: KpiStoryArgs, variant = args.variant) {
  function getPeriod(value: KpiDemoPeriod) {
    return {
      value,
      label: kpiPeriods[value],
      props: getCardProps(args, variant, value),
    };
  }
  return [getPeriod('2026-11'), getPeriod('2026-10')] as const;
}

function getSizes(args: KpiStoryArgs) {
  return sizes.map((size) => getCardPeriods({ ...args, size }));
}

function getVariants(args: KpiStoryArgs) {
  return variants.map((variant) => getCardPeriods(args, variant));
}

type KpiCardPeriods = ReturnType<typeof getCardPeriods>;
type KpiStoryOptions = Pick<KpiStoryArgs, 'openDetails' | 'showPeriodSelect'>;
type KpiGalleryProps = KpiStoryOptions & {
  cards: KpiCardPeriods[];
  labels?: string[];
};

function KpiExample({
  periods,
  openDetails,
  showPeriodSelect,
}: KpiStoryOptions & { periods: KpiCardPeriods }) {
  const [value, setValue] = useState<string>(periods[0].value);
  const selection =
    (showPeriodSelect && periods.find((period) => period.value === value)) ||
    periods[0];
  return (
    <KpiCard
      {...selection.props}
      headerSelect={
        showPeriodSelect
          ? {
              label: 'Период показателя',
              value: selection.value,
              options: periods.map(({ label, value }) => ({ label, value })),
              onChange: setValue,
            }
          : undefined
      }
      action={
        openDetails
          ? { label: 'Подробнее', onClick: showTemplateAction }
          : undefined
      }
    />
  );
}

function getSource({
  cards,
  labels,
  openDetails,
  showPeriodSelect,
}: KpiGalleryProps) {
  const data = cards.map((periods, index) => ({
    label: labels?.[index],
    periods: showPeriodSelect ? periods : [periods[0]],
  }));
  return `import { KpiCard, type KpiCardProps } from '@daisforge/ui';${
    showPeriodSelect ? "\nimport { useState } from 'react';" : ''
  }

type Period = { value: string; label: string; props: KpiCardProps };
const cards: { label?: string; periods: [Period, ...Period[]] }[] = ${JSON.stringify(
    data,
    null,
    2,
  )};

function KpiExample({ periods }: { periods: typeof cards[number]['periods'] }) {${
    showPeriodSelect
      ? `
  const [value, setValue] = useState(periods[0].value);
  const selection = periods.find((period) => period.value === value) ?? periods[0];`
      : '\n  const [selection] = periods;'
  }
  return (
    <KpiCard
      {...selection.props}${
        showPeriodSelect
          ? `
      headerSelect={{
        label: 'Период показателя',
        value: selection.value,
        options: periods.map(({ label, value }) => ({ label, value })),
        onChange: setValue,
      }}`
          : ''
      }${
    openDetails
      ? "\n      action={{ label: 'Подробнее', onClick: () => window.alert('Нажата стрелка шаблона') }}"
      : ''
  }
    />
  );
}

export function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 10 }}>
      {cards.map(({ label, periods }) => (
        <div key={periods[0].props.title + periods[0].props.size} style={{ maxWidth: '100%' }}>
          {label && <p>{label}</p>}
          <KpiExample periods={periods} />
        </div>
      ))}
    </div>
  );
}`;
}

function KpiGallery({
  cards,
  labels,
  openDetails,
  showPeriodSelect,
}: KpiGalleryProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        gap: 10,
      }}
    >
      {cards.map((periods, index) => (
        <div
          key={periods[0].props.title + periods[0].props.size}
          style={{ maxWidth: '100%' }}
        >
          {labels?.[index] && <p>{labels[index]}</p>}
          <KpiExample
            periods={periods}
            openDetails={openDetails}
            showPeriodSelect={showPeriodSelect}
          />
        </div>
      ))}
    </div>
  );
}

function forVariant(key: keyof KpiStoryArgs, variant: KpiKind) {
  return {
    ...meta.argTypes?.[key],
    if: { arg: 'variant', eq: variant },
  };
}

const selectionControls = {
  numberLayout: forVariant('numberLayout', 'number'),
  comparisonLayout: forVariant('comparisonLayout', 'delta'),
  sparkShape: forVariant('sparkShape', 'spark'),
  fill: forVariant('fill', 'spark'),
  pointGlow: forVariant('pointGlow', 'spark'),
  better: forVariant('better', 'delta'),
  plan: forVariant('plan', 'progress'),
  showExpected: forVariant('showExpected', 'progress'),
  expected: forVariant('expected', 'progress'),
};

const sourceOptions = storySourceDoc({ type: 'dynamic' }, 'lastLevel');
const visualArgs = [
  'width',
  'cardRadius',
  'accent',
  'toneColor',
  'chartGlow',
  'cardGlow',
  'buttonGlow',
  'motion',
];
const layoutArgs = [
  'numberLayout',
  'comparisonLayout',
  'sparkShape',
  'fill',
  'pointGlow',
];
const actionArgs = ['openDetails', 'showPeriodSelect'];
const sizeLabels = ['XS', 'S'];
const galleryVariantLabels = variants.map((variant) => variantLabels[variant]);

function cardStory(controlArgs: readonly string[], variant?: KpiKind): Story {
  return {
    parameters: {
      controls: {
        include: chartCardControlNames(meta.argTypes, controlArgs),
      },
      docs: {
        source: {
          ...sourceOptions,
          transform: (_source: string, { args }: { args: KpiStoryArgs }) =>
            getSource({ ...args, cards: [getCardPeriods(args, variant)] }),
        },
      },
    },
    render: (args) => (
      <KpiGallery {...args} cards={[getCardPeriods(args, variant)]} />
    ),
  };
}

const valueArgs = ['showValue', 'valueOverride', 'valueDigits'];

function variantStory(variant: KpiKind, variantArgs: readonly string[]): Story {
  const { original, alternate } = getKpiDemos(variant);
  return {
    ...cardStory(
      [
        'dataset',
        'size',
        ...visualArgs,
        ...valueArgs,
        ...variantArgs,
        ...actionArgs,
      ],
      variant,
    ),
    args: { ...defaultActionOptions, variant },
    argTypes: {
      dataset: {
        ...meta.argTypes?.dataset,
        control: {
          type: 'inline-radio',
          labels: { original: original.title, alternate: alternate.title },
        },
      },
    },
  };
}

export const Value: Story = {
  name: 'Одно число',
  ...variantStory('number', ['numberLayout']),
};

export const Delta: Story = {
  name: 'Изменение показателя',
  ...variantStory('delta', ['comparisonLayout', 'better']),
};

export const Spark: Story = {
  name: 'Показатель с мини-графиком',
  ...variantStory('spark', ['sparkShape', 'fill', 'pointGlow']),
};

export const Progress: Story = {
  name: 'Выполнение плана',
  ...variantStory('progress', ['plan', 'showExpected', 'expected']),
};

export const Playground: Story = {
  name: 'Песочница',
  args: { cardGlow: 0.35 },
  ...cardStory([
    'variant',
    'dataset',
    'size',
    ...visualArgs,
    ...layoutArgs,
    ...valueArgs,
    'better',
    'plan',
    'showExpected',
    'expected',
    ...actionArgs,
  ]),
  argTypes: selectionControls,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    if (args.showPeriodSelect) {
      await expect(
        canvas.getByRole('combobox', { name: 'Период показателя' }),
      ).toBeVisible();
    }
    if (args.openDetails) {
      await expect(
        canvas.getByRole('button', { name: 'Подробнее' }),
      ).toBeVisible();
    }
  },
};

export const Sizes: Story = {
  name: 'Размеры',
  argTypes: selectionControls,
  parameters: {
    controls: {
      include: chartCardControlNames(meta.argTypes, [
        'variant',
        'dataset',
        ...layoutArgs,
        ...actionArgs,
      ]),
    },
    docs: {
      source: {
        ...sourceOptions,
        transform: (_source: string, { args }: { args: KpiStoryArgs }) =>
          getSource({ ...args, cards: getSizes(args), labels: sizeLabels }),
      },
    },
  },
  render: (args) => (
    <KpiGallery {...args} cards={getSizes(args)} labels={sizeLabels} />
  ),
};

export const Variants: Story = {
  name: 'Варианты',
  parameters: {
    controls: {
      include: chartCardControlNames(meta.argTypes, [
        'dataset',
        'size',
        ...layoutArgs,
        'plan',
        'showExpected',
        'expected',
        ...actionArgs,
      ]),
    },
    docs: {
      source: {
        ...sourceOptions,
        transform: (_source: string, { args }: { args: KpiStoryArgs }) =>
          getSource({
            ...args,
            cards: getVariants(args),
            labels: galleryVariantLabels,
          }),
      },
    },
  },
  render: (args) => (
    <KpiGallery
      {...args}
      cards={getVariants(args)}
      labels={galleryVariantLabels}
    />
  ),
};

export const LoadStates: Story = {
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => (
    <LoadStatePreviews<LoadStatesExampleOptions>
      example={LoadStatesExample}
      controls={[
        previewSizes(['s', 'xs']),
        {
          label: 'Содержимое',
          options: [
            { label: 'Сравнение с базой', props: { layout: 'comparison' } },
            { label: 'Одно число', props: { layout: 'number' } },
            { label: 'Мини-график', props: { layout: 'sparkline' } },
            { label: 'Выполнение плана', props: { layout: 'plan' } },
          ],
        },
      ]}
    />
  ),
};
