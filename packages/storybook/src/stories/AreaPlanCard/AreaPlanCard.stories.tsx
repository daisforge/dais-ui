import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import {
  type AreaAppearance,
  AreaPlanCard,
  type AreaPlanCardProps,
  type AreaSize,
} from '@ui-kit/components/AreaPlanCard';
import { useState } from 'react';

import { showTemplateAction } from '../ChartCards/showTemplateAction';
import {
  areaDemoData,
  areaPreviousData,
  type AreaScenario,
  areaScenarios,
} from './data';

const meta: Meta<typeof AreaPlanCard> = {
  title: 'Графики/Аналитические шаблоны/Факт и план/Области (AreaPlanCard)',
  component: AreaPlanCard,
  tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj<typeof AreaPlanCard>;

const sizes = ['s', 'm', 'l'] as const satisfies readonly AreaSize[];
const variants = ['pace', 'gap'] as const;
const months = Array.from({ length: 12 }, (_, index) => index + 1);
const monthFormat = new Intl.DateTimeFormat('ru', { month: 'long' });

type PlaygroundArgs = AreaAppearance & {
  scenario: AreaScenario;
  variant: AreaPlanCardProps['variant'];
  size: AreaSize;
  currentMonth: 'dataset' | number;
  cardRadius: number;
  wholeDeviation: boolean;
  motion: boolean;
  showAction: boolean;
  showPeriodSelect: boolean;
};

const defaultArgs: PlaygroundArgs = {
  scenario: 'ok',
  variant: 'pace',
  size: 'm',
  currentMonth: 'dataset',
  cardRadius: 20,
  curve: 'smooth',
  stroke: 2,
  fill: 0.5,
  glow: 0.35,
  wholeDeviation: true,
  motion: true,
  showAction: true,
  showPeriodSelect: true,
};

function getCardProps({
  scenario,
  variant,
  size,
  currentMonth,
  cardRadius,
  curve,
  stroke,
  fill,
  glow,
  wholeDeviation,
  motion,
}: PlaygroundArgs): AreaPlanCardProps {
  const sample = areaDemoData[scenario];
  const selectedData = sample[variant];
  const month =
    currentMonth === 'dataset' ? selectedData.currentMonth : currentMonth;
  const options = {
    size,
    cardRadius,
    appearance: { curve, stroke, fill, glow },
    motion,
  };
  return variant === 'pace'
    ? {
        ...options,
        variant,
        data: { ...sample.pace, currentMonth: month },
        wholeDeviation,
      }
    : { ...options, variant, data: { ...sample.gap, currentMonth: month } };
}

type AreaCardPeriods = readonly [AreaPlanCardProps, AreaPlanCardProps];
type AreaStoryOptions = Pick<PlaygroundArgs, 'showAction' | 'showPeriodSelect'>;

function getCardPeriods(
  current: AreaPlanCardProps,
  scenario: AreaScenario,
  currentMonth: PlaygroundArgs['currentMonth'] = 'dataset',
): AreaCardPeriods {
  const previous = areaPreviousData[scenario];
  const changes = {
    title: current.data.title,
    ...(currentMonth === 'dataset' ? {} : { currentMonth }),
  };
  return [
    current,
    current.variant === 'pace'
      ? { ...current, data: { ...previous.pace, ...changes } }
      : { ...current, data: { ...previous.gap, ...changes } },
  ];
}

function AreaExample({
  periods,
  showAction = true,
  showPeriodSelect = true,
}: Partial<AreaStoryOptions> & { periods: AreaCardPeriods }) {
  const [year, setYear] = useState(String(periods[0].data.year));
  const props =
    (showPeriodSelect &&
      periods.find(({ data }) => String(data.year) === year)) ||
    periods[0];
  return (
    <AreaPlanCard
      {...props}
      periodLabel={String(props.data.year)}
      headerSelect={
        showPeriodSelect
          ? {
              label: 'Год отчёта',
              value: String(props.data.year),
              options: periods.map(({ data }) => ({
                value: String(data.year),
                label: String(data.year),
              })),
              onChange: setYear,
            }
          : undefined
      }
      action={
        showAction
          ? {
              label: `Действие шаблона «${props.data.title}»`,
              onClick: showTemplateAction,
            }
          : undefined
      }
    />
  );
}

function exampleSource(
  cards: readonly AreaCardPeriods[],
  {
    showAction = true,
    showPeriodSelect = true,
  }: Partial<AreaStoryOptions> = {},
) {
  const data = cards.map((periods) =>
    showPeriodSelect ? periods : [periods[0]],
  );
  return `import { AreaPlanCard, type AreaPlanCardProps } from '@daisforge/ui';${
    showPeriodSelect ? "\nimport { useState } from 'react';" : ''
  }

const cards: [AreaPlanCardProps, ...AreaPlanCardProps[]][] = ${JSON.stringify(
    data,
    null,
    2,
  )};

function AreaExample({ periods }: { periods: typeof cards[number] }) {${
    showPeriodSelect
      ? `
  const [year, setYear] = useState(String(periods[0].data.year));
  const props = periods.find(({ data }) => String(data.year) === year) ?? periods[0];`
      : '\n  const [props] = periods;'
  }
  return (
    <AreaPlanCard
      {...props}
      periodLabel={String(props.data.year)}${
        showPeriodSelect
          ? `
      headerSelect={{
        label: 'Год отчёта',
        value: String(props.data.year),
        options: periods.map(({ data }) => ({
          value: String(data.year),
          label: String(data.year),
        })),
        onChange: setYear,
      }}`
          : ''
      }${
    showAction
      ? `
      action={{
        label: 'Действие шаблона «' + props.data.title + '»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}`
      : ''
  }
    />
  );
}

export function AreaPlanExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'start' }}>
      {cards.map((periods) => (
        <AreaExample key={periods[0].variant + '-' + periods[0].size + '-' + periods[0].data.title} periods={periods} />
      ))}
    </div>
  );
}`;
}

const galleryStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 16,
  alignItems: 'start',
} as const;

const sizeCards = sizes.map((size) =>
  getCardPeriods(getCardProps({ ...defaultArgs, size }), defaultArgs.scenario),
);
const variantCards = [
  getCardPeriods(
    {
      variant: 'pace',
      size: 's',
      data: {
        ...areaDemoData.lag.pace,
        title:
          'Эффект от автоматизации корпоративных процессов к годовому плану',
      },
      wholeDeviation: true,
    },
    'lag',
  ),
  getCardPeriods(
    { variant: 'gap', size: 'm', data: areaDemoData.support.gap },
    'support',
  ),
  getCardPeriods(
    {
      variant: 'pace',
      size: 'm',
      data: {
        ...areaDemoData.support.pace,
        periods: areaDemoData.support.pace.periods.map((period) =>
          period.month === 9 ? { ...period, actual: null } : period,
        ),
      },
    },
    'support',
  ),
];

export const Playground: StoryObj<PlaygroundArgs> = {
  name: 'Песочница',
  args: defaultArgs,
  argTypes: {
    variant: {
      name: 'Вид сравнения',
      options: variants,
      control: {
        type: 'inline-radio',
        labels: { pace: 'Темп', gap: 'По месяцам' },
      },
    },
    scenario: {
      name: 'Данные',
      options: areaScenarios.map(([id]) => id),
      control: { type: 'select', labels: Object.fromEntries(areaScenarios) },
    },
    size: { name: 'Размер', options: sizes, control: 'inline-radio' },
    currentMonth: {
      name: 'Текущий месяц',
      options: ['dataset', ...months],
      control: {
        type: 'select',
        labels: {
          ...Object.fromEntries(
            months.map((month) => [
              month,
              monthFormat.format(new Date(2026, month - 1, 1)),
            ]),
          ),
          dataset: 'Из набора данных',
        },
      },
    },
    cardRadius: {
      name: 'Скругление карточки, px',
      control: { type: 'range', min: 8, max: 28, step: 1 },
    },
    curve: {
      name: 'Форма линии',
      options: ['smooth', 'straight'],
      control: {
        type: 'inline-radio',
        labels: { smooth: 'Плавная', straight: 'Прямая' },
      },
    },
    stroke: {
      name: 'Толщина линии, px',
      control: { type: 'range', min: 1, max: 5, step: 1 },
    },
    fill: {
      name: 'Непрозрачность области',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    glow: {
      name: 'Свечение карточки',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    motion: { name: 'Анимация', control: 'boolean' },
    wholeDeviation: {
      name: 'Округлять отклонение до целого',
      if: { arg: 'variant', eq: 'pace' },
      control: 'boolean',
    },
    showAction: { name: 'Кнопка действия', control: 'boolean' },
    showPeriodSelect: { name: 'Выбор года в шапке', control: 'boolean' },
  },
  parameters: {
    controls: {
      exclude: ['data', 'action', 'appearance', 'headerSelect', 'periodLabel'],
    },
    docs: {
      description: {
        story:
          'Сравните темп и помесячный разрыв на финансовых данных и обращениях поддержки.',
      },
      source: {
        type: 'dynamic',
        transform: (_source: string, context: { args: PlaygroundArgs }) =>
          exampleSource(
            [
              getCardPeriods(
                getCardProps(context.args),
                context.args.scenario,
                context.args.currentMonth,
              ),
            ],
            context.args,
          ),
      },
    },
  },
  render: (args) => (
    <AreaExample
      key={`${args.scenario}-${args.currentMonth}`}
      periods={getCardPeriods(
        getCardProps(args),
        args.scenario,
        args.currentMonth,
      )}
      showAction={args.showAction}
      showPeriodSelect={args.showPeriodSelect}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('slider', { name: 'Месяц графика' }),
    ).toHaveAttribute('aria-valuetext', 'Ноябрь');
    if (args.showPeriodSelect) {
      await expect(
        canvas.getByRole('combobox', { name: 'Год отчёта' }),
      ).toBeVisible();
    }
    if (args.showAction) {
      await expect(
        canvas.getByRole('button', { name: /Действие шаблона/ }),
      ).toBeVisible();
    }
  },
};

export const Sizes: Story = {
  name: 'Размеры',
  ...storySourceDoc({ code: exampleSource(sizeCards) }),
  render: () => (
    <div style={galleryStyle}>
      {sizeCards.map((periods) => (
        <AreaExample key={periods[0].size} periods={periods} />
      ))}
    </div>
  ),
};

export const Variants: Story = {
  name: 'Варианты',
  ...storySourceDoc({ code: exampleSource(variantCards) }),
  render: () => (
    <div style={galleryStyle}>
      {variantCards.map((periods) => (
        <AreaExample key={periods[0].data.title} periods={periods} />
      ))}
    </div>
  ),
};
