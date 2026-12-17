import {
  chartCardAccentControl,
  chartCardValueDigitsControl,
} from '@df-storybook/utils/chartCardControls';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  AreaPlanCard,
  type AreaPlanCardProps,
  type AreaPlanCardSize,
  areaPlanCardSizes,
} from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import {
  LoadStatePreviews,
  previewSizes,
} from '../ChartCards/LoadStatePreviews';
import { loadStatesSourceDoc } from '../ChartCards/loadStatesSourceDoc';
import { showTemplateAction } from '../ChartCards/showTemplateAction';
import {
  areaDemoData,
  areaPreviousData,
  type AreaScenario,
  areaScenarios,
} from './data';
import {
  LoadStatesExample,
  type LoadStatesExampleOptions,
} from './examples/LoadStates';
import loadStatesCode from './examples/LoadStates.tsx?raw';

const meta: Meta<typeof AreaPlanCard> = {
  title: 'Графики/AreaPlanCard',
  component: AreaPlanCard,
  tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj<typeof AreaPlanCard>;

const variants = ['pace', 'gap'] as const;
const months = Array.from({ length: 12 }, (_, index) => index + 1);
const monthFormat = new Intl.DateTimeFormat('ru', { month: 'long' });

type PlaygroundArgs = {
  scenario: AreaScenario;
  variant: AreaPlanCardProps['variant'];
  size: AreaPlanCardSize;
  accent?: AreaPlanCardProps['accent'];
  valueDigits?: number;
  better?: AreaPlanCardProps['better'];
  currentMonth: 'dataset' | number;
  wholeDeviation: boolean;
  showAction: boolean;
  showPeriodSelect: boolean;
};

const defaultArgs: PlaygroundArgs = {
  scenario: 'ok',
  variant: 'pace',
  size: 'm',
  currentMonth: 'dataset',
  wholeDeviation: true,
  showAction: true,
  showPeriodSelect: true,
};

function getCardProps({
  scenario,
  variant,
  size,
  accent,
  currentMonth,
  valueDigits,
  better,
  wholeDeviation,
}: PlaygroundArgs): AreaPlanCardProps {
  const sample = areaDemoData[scenario];
  const selectedData = sample[variant];
  const month =
    currentMonth === 'dataset' ? selectedData.currentMonth : currentMonth;
  const options = {
    size,
    accent,
    valueDigits,
    better: better ?? (scenario === 'budget' ? 'down' : undefined),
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

const sizeCards = areaPlanCardSizes.map((size) =>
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
    size: {
      name: 'Размер',
      options: areaPlanCardSizes,
      control: 'inline-radio',
    },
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
    accent: chartCardAccentControl,
    valueDigits: chartCardValueDigitsControl,
    better: {
      name: 'Благоприятное направление',
      options: ['up', 'down'],
      control: {
        type: 'inline-radio',
        labels: { up: 'Выше плана', down: 'Ниже плана' },
      },
      description:
        'В примере расходов по умолчанию благоприятен результат ниже лимита.',
    },
    wholeDeviation: {
      name: 'Округлять отклонение до целого',
      description: 'Имеет приоритет над точностью значения отклонения.',
      if: { arg: 'variant', eq: 'pace' },
      control: 'boolean',
    },
    showAction: { name: 'Кнопка действия', control: 'boolean' },
    showPeriodSelect: { name: 'Выбор года в шапке', control: 'boolean' },
  },
  parameters: {
    controls: {
      exclude: ['data', 'action', 'headerSelect', 'periodLabel'],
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
    const month = canvas.getByRole('slider', { name: 'Месяц графика' });
    await expect(month.getAttribute('aria-valuetext')).toMatch(
      /^Ноябрь, \+10\sмлн\s₽, выше планового темпа, накоплено 652 из\s700$/u,
    );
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
  parameters: {
    docs: {
      source: storySourceDoc({ code: exampleSource(sizeCards) }, 'lastLevel'),
    },
    // Галерея одновременно анимирует несколько графиков Recharts: программный
    // рендерер стенда отрисовывает кадры JS-анимации секундами, и захват
    // расходует на ожидание большую часть бюджета.
    screenshot: { reducedMotion: true },
  },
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
  parameters: {
    docs: {
      source: storySourceDoc(
        { code: exampleSource(variantCards) },
        'lastLevel',
      ),
    },
    // Галерея одновременно анимирует несколько графиков Recharts: программный
    // рендерер стенда отрисовывает кадры JS-анимации секундами, и захват
    // расходует на ожидание большую часть бюджета.
    screenshot: { reducedMotion: true },
  },
  render: () => (
    <div style={galleryStyle}>
      {variantCards.map((periods) => (
        <AreaExample key={periods[0].data.title} periods={periods} />
      ))}
    </div>
  ),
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
            { label: 'Факт и план по месяцам', props: { variant: 'gap' } },
            { label: 'Темп годового плана', props: { variant: 'pace' } },
            {
              label: 'Вариант станет известен после загрузки',
              props: { variant: 'unknown' },
            },
          ],
        },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    if (process.env.STORYBOOK_SCREENSHOT_TEST !== '1') return;

    const canvas = within(canvasElement);
    const options = within(canvasElement.ownerDocument.body);
    const variant = canvas.getByRole('combobox', { name: 'Вариант' });
    const show = (name: string) =>
      userEvent.click(canvas.getByRole('button', { name }));

    await userEvent.click(variant);
    await userEvent.click(
      options.getByRole('treeitem', { name: 'Темп годового плана' }),
    );
    await expect(variant).toHaveTextContent('Темп годового плана');

    await show('Показать данные');
    await expect(canvas.getByText('накоплено 95 из 360')).toBeVisible();
    await show('Показать ошибку');
    await expect(canvas.getByRole('alert')).toBeVisible();
    await expect(variant).toHaveTextContent('Темп годового плана');

    await userEvent.click(variant);
    await userEvent.click(
      options.getByRole('treeitem', { name: 'Факт и план по месяцам' }),
    );
    await show('Показать загрузку');
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Загрузка данных',
    );
  },
};
