import { chartCardControlNames } from '@df-storybook/utils/chartCardControls';
import { chartCardElement } from '@df-storybook/utils/chartCardSource';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import {
  KpiCard,
  type KpiCardProps,
  type KpiSize,
} from '@ui-kit/components/KpiCard';
import { useId, useRef, useState } from 'react';

import { getKpiDemos, type KpiKind } from './demo-data';

const variants: KpiKind[] = ['number', 'delta', 'spark', 'progress'];
const sizes: KpiSize[] = ['xs', 's'];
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
  | 'glow'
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
> & {
  variant: KpiKind;
  dataset: 'original' | 'alternate';
  numberLayout?: 'plain' | 'big';
  comparisonLayout?: 'plain' | 'bars' | 'delta';
  valueOverride?: number;
  showValue: boolean;
  showExpected: boolean;
  openDetails: boolean;
  openPeriod: boolean;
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
    openDetails: true,
    openPeriod: false,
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
    accent: {
      name: 'Акцент',
      options: [
        'blue',
        'electric-blue',
        'malachite',
        'arctic',
        'green',
        'spring',
        'yellow',
        'orange',
        'red',
        'pink',
        'fuchsia',
        'orchid',
        'gray',
      ],
      control: 'select',
    },
    toneColor: { name: 'Акцент по результату', control: 'boolean' },
    glow: {
      name: 'Свечение карточки',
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
    openDetails: { name: 'Действие «Подробнее»', control: 'boolean' },
    openPeriod: {
      name: 'Действие при нажатии на период в S',
      control: 'boolean',
    },
  },
};

export default meta;

function getCardProps(
  args: KpiStoryArgs,
  variant = args.variant,
): KpiCardProps {
  const demo = getKpiDemos(variant)[args.dataset];
  const {
    size,
    cardRadius,
    width,
    glow,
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
    cardRadius,
    width,
    glow,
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

function getSizes(args: KpiStoryArgs) {
  return sizes.map((size) => getCardProps({ ...args, size }));
}

function getVariants(args: KpiStoryArgs) {
  return variants.map((variant) => getCardProps(args, variant));
}

type KpiStoryActions = Pick<KpiStoryArgs, 'openDetails' | 'openPeriod'>;

function reportDescription({ subtitle, value, unit }: KpiCardProps) {
  const valueLabel =
    value == null
      ? 'Нет данных'
      : [String(value), unit].filter(Boolean).join(' ');
  return [subtitle, valueLabel].filter(Boolean).join(' · ');
}

function getSource(
  cards: KpiCardProps[],
  { openDetails, openPeriod }: KpiStoryActions,
) {
  const hasActions =
    openDetails || (openPeriod && cards.some((card) => card.size === 's'));
  const elements = cards.map((props) => {
    const expressions: Record<string, string> = {};
    if (openDetails) {
      expressions.onOpen = `() => openReport(${JSON.stringify(
        props.title,
      )}, ${JSON.stringify(reportDescription(props))})`;
    }
    if (openPeriod && props.size === 's') {
      expressions.onPeriodClick = `() => openReport(${JSON.stringify(
        props.title,
      )}, ${JSON.stringify(props.period ?? '')})`;
    }
    return chartCardElement('KpiCard', props, expressions);
  });
  const body = elements.join('\n').replace(/^/gm, '      ');
  return [
    "import { KpiCard } from '@daisforge/ui';",
    ...(hasActions ? ["import { useId, useRef, useState } from 'react';"] : []),
    '',
    'export function Example() {',
    ...(hasActions
      ? [
          '  const dialog = useRef<HTMLDialogElement>(null);',
          '  const titleId = useId();',
          '  const [report, setReport] = useState({ title: "", description: "" });',
          '',
          '  function openReport(title: string, description: string) {',
          '    setReport({ title, description });',
          '    dialog.current?.showModal();',
          '  }',
          '',
        ]
      : []),
    '  return (',
    '    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 10 }}>',
    body,
    ...(hasActions
      ? [
          '      <dialog ref={dialog} aria-labelledby={titleId}>',
          '        <h2 id={titleId}>{report.title}</h2>',
          '        <p>{report.description}</p>',
          '        <form method="dialog"><button type="submit">Закрыть отчёт</button></form>',
          '      </dialog>',
        ]
      : []),
    '    </div>',
    '  );',
    '}',
  ].join('\n');
}

function KpiGallery({
  cards,
  openDetails,
  openPeriod,
  labels,
}: KpiStoryActions & { cards: KpiCardProps[]; labels?: string[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [report, setReport] = useState({ title: '', description: '' });

  function openReport(title: string, description: string) {
    setReport({ title, description });
    dialog.current?.showModal();
  }

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        gap: 10,
      }}
    >
      {cards.map((props, index) => (
        <div key={props.title + props.size} style={{ maxWidth: '100%' }}>
          {labels?.[index] && <p>{labels[index]}</p>}
          <KpiCard
            {...props}
            onOpen={
              openDetails
                ? () => openReport(props.title, reportDescription(props))
                : undefined
            }
            onPeriodClick={
              openPeriod && props.size === 's'
                ? () => openReport(props.title, props.period ?? '')
                : undefined
            }
          />
        </div>
      ))}
      <dialog ref={dialog} aria-labelledby={titleId}>
        <h2 id={titleId}>{report.title}</h2>
        <p>{report.description}</p>
        <form method="dialog">
          <button type="submit">Закрыть отчёт</button>
        </form>
      </dialog>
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
  'glow',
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
const actionArgs = ['openDetails', 'openPeriod'];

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
            getSource([getCardProps(args, variant)], args),
        },
      },
    },
    render: (args) => (
      <KpiGallery {...args} cards={[getCardProps(args, variant)]} />
    ),
  };
}

const valueArgs = ['showValue', 'valueOverride'];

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
    args: { variant },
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
          getSource(getSizes(args), args),
      },
    },
  },
  render: (args) => (
    <KpiGallery {...args} cards={getSizes(args)} labels={['XS', 'S']} />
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
          getSource(getVariants(args), args),
      },
    },
  },
  render: (args) => (
    <KpiGallery
      {...args}
      cards={getVariants(args)}
      labels={variants.map((variant) => variantLabels[variant])}
    />
  ),
};
