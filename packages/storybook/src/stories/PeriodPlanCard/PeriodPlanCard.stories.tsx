import {
  chartCardAccentControl,
  chartCardValueDigitsControl,
} from '@df-storybook/utils/chartCardControls';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
// eslint-disable-next-line import/no-extraneous-dependencies -- API превью входит в Storybook 8.
import { useArgs } from '@storybook/preview-api';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fireEvent, waitFor, within } from '@storybook/test';
import {
  initialPeriodPlanCardAppearance,
  PeriodPlanCard,
  type PeriodPlanCardProps,
  type PeriodPlanCardSize,
  periodPlanCardSizes,
} from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
import { type ReactNode, useState } from 'react';

import {
  LoadStatePreviews,
  previewSizes,
} from '../ChartCards/LoadStatePreviews';
import { loadStatesSourceDoc } from '../ChartCards/loadStatesSourceDoc';
import { showTemplateAction } from '../ChartCards/showTemplateAction';
import { rangesByScenario } from './data';
import {
  LoadStatesExample,
  type LoadStatesExampleOptions,
} from './examples/LoadStates';
// eslint-disable-next-line import/extensions -- Vite читает исходный TSX из файла через ?raw.
import loadStatesCode from './examples/LoadStates.tsx?raw';

const meta: Meta<typeof PeriodPlanCard> = {
  title: 'Графики/PeriodPlanCard',
  component: PeriodPlanCard,
  tags: ['!autodocs'],
};

export default meta;

type Story = StoryObj<typeof PeriodPlanCard>;
type Scenario = keyof typeof rangesByScenario;
type Selection = { rangeValue: string; periodId?: string };
const longTitle = 'Продажи корпоративным клиентам по долгосрочным договорам';

function PeriodPlanExample({
  scenario = 'sales',
  size = 'm',
  title,
  selection: controlledSelection,
  onSelectionChange,
  accent,
  valueDigits,
  appearance,
  tooltip,
  showAction = true,
  showRangeSelect = true,
}: Pick<
  PeriodPlanCardProps,
  'accent' | 'valueDigits' | 'appearance' | 'tooltip'
> & {
  scenario?: Scenario;
  size?: PeriodPlanCardSize;
  title?: string;
  selection?: Selection;
  onSelectionChange?: (selection: Selection) => void;
  showAction?: boolean;
  showRangeSelect?: boolean;
}) {
  const ranges = rangesByScenario[scenario];
  const [localSelection, setLocalSelection] = useState(controlledSelection);
  const selection = controlledSelection ?? localSelection;
  const setSelection = onSelectionChange ?? setLocalSelection;
  const range =
    ranges.find(({ value }) => value === selection?.rangeValue) ?? ranges[0];
  const data = title ? { ...range.data, title } : range.data;
  const period =
    data.periods.find(({ id }) => id === selection?.periodId) ??
    data.periods.find(({ id }) => id === data.currentPeriodId);
  const selectedPeriodId = period?.id ?? data.currentPeriodId;
  return (
    <PeriodPlanCard
      data={data}
      better="up"
      periodLabel={range.label}
      size={size}
      accent={accent}
      valueDigits={valueDigits}
      appearance={appearance}
      tooltip={tooltip}
      selectedPeriodId={selectedPeriodId}
      onSelectedPeriodChange={(periodId) =>
        setSelection({ rangeValue: range.value, periodId })
      }
      headerSelect={
        showRangeSelect
          ? {
              label: scenario === 'sales' ? 'Год продаж' : 'Неделя обращений',
              value: range.value,
              options: ranges.map(({ label, value }) => ({ label, value })),
              onChange: (rangeValue) => setSelection({ rangeValue }),
            }
          : undefined
      }
      action={
        showAction
          ? {
              label: `Действие шаблона «${data.title}»`,
              onClick: showTemplateAction,
            }
          : undefined
      }
    />
  );
}

function SizeExamples({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 16,
        alignItems: 'start',
      }}
    >
      {children}
    </div>
  );
}

async function checkSizeLayouts(canvasElement: HTMLElement, title: string) {
  const cards = await within(canvasElement).findAllByRole('article', {
    name: title,
  });
  await expect(cards).toHaveLength(periodPlanCardSizes.length);
  await waitFor(async () => {
    const layouts = cards.map((card) => {
      const plot = card.querySelector('.recharts-surface');
      const bars = card.querySelectorAll('.recharts-bar-rectangle path');
      const action = within(card).getByRole('button', {
        name: /Действие шаблона/,
      });
      const bounds = card.getBoundingClientRect();
      const button = action.getBoundingClientRect();
      const heading = within(card)
        .getByRole('heading', { level: 4 })
        .getBoundingClientRect();
      const select = within(card).getByRole('combobox').getBoundingClientRect();
      const header = card.querySelector('header')?.getBoundingClientRect();

      return {
        plot: (plot?.getBoundingClientRect().height ?? 0) > 64,
        bars: bars.length > 1,
        action: button.bottom <= bounds.bottom && button.right <= bounds.right,
        header:
          header != null &&
          Math.abs(select.top - header.top) < 2 &&
          Math.abs(select.right - header.right) < 2 &&
          heading.right <= select.left,
      };
    });
    await expect(layouts).toEqual(
      cards.map(() => ({ plot: true, bars: true, action: true, header: true })),
    );
  });
}

// В S под числом всегда место под две строки подписи: когда выбран
// не текущий месяц и появляется «к текущему», число и график стоят на месте.
async function checkCompactSummary(canvasElement: HTMLElement, title: string) {
  // Карточки идут в порядке размеров, S первая.
  const card = (
    await within(canvasElement).findAllByRole('article', { name: title })
  )[periodPlanCardSizes.indexOf('s')];
  await expect(card).toBeDefined();
  if (!card) return;
  const view = within(card);
  const layout = () => ({
    chart: card.querySelector('.recharts-surface')?.getBoundingClientRect()
      .height,
    value: view.getByText(/^млн/).getBoundingClientRect().top,
  });
  const current = layout();

  fireEvent.click(view.getByRole('button', { name: /^Октябрь 2026/ }));
  const back = await view.findByRole('button', { name: /к.текущему/ });
  await expect(layout()).toEqual(current);

  fireEvent.click(back);
  await expect(
    await view.findByRole('button', { name: /^Ноябрь 2026/, pressed: true }),
  ).toBeVisible();
}

type PeriodArg = `period-${string}`;

type PlaygroundArgs = typeof initialPeriodPlanCardAppearance & {
  rangeValue: string;
  size: PeriodPlanCardSize;
  showAction: boolean;
  showRangeSelect: boolean;
  showDataTooltip: boolean;
  tooltipShowDelay: number;
  tooltipAnimated: boolean;
} & Partial<Record<PeriodArg, string>> &
  Partial<PeriodPlanCardProps>;

function periodArg(rangeValue: string): PeriodArg {
  return `period-${rangeValue}`;
}

const demoRanges = [...rangesByScenario.sales, ...rangesByScenario.support];
const defaultPeriods = Object.fromEntries(
  demoRanges.map(({ value, data }) => [periodArg(value), data.currentPeriodId]),
);

// В Controls список вариантов статичен. Для каждого диапазона показываем его селект.
const periodControls = Object.fromEntries(
  demoRanges.map(({ value, data }) => [
    periodArg(value),
    {
      name: 'Выбранный период',
      if: { arg: 'rangeValue', eq: value },
      options: data.periods.map(({ id }) => id),
      control: {
        type: 'select',
        labels: Object.fromEntries(
          data.periods.map(({ id, fullLabel, label }) => [
            id,
            fullLabel ?? label,
          ]),
        ),
      },
    },
  ]),
);

const defaultArgs: PlaygroundArgs = {
  rangeValue: rangesByScenario.sales[0].value,
  size: 'm',
  ...defaultPeriods,
  showAction: true,
  showRangeSelect: true,
  showDataTooltip: true,
  tooltipShowDelay: 300,
  tooltipAnimated: true,
  ...initialPeriodPlanCardAppearance,
};

function getScenario(rangeValue: string): Scenario {
  return rangesByScenario.support.some(({ value }) => value === rangeValue)
    ? 'support'
    : 'sales';
}

function getAppearance({ labels }: PlaygroundArgs) {
  return { labels };
}

function getTooltip({
  showDataTooltip,
  tooltipShowDelay,
  tooltipAnimated,
}: PlaygroundArgs): PeriodPlanCardProps['tooltip'] {
  return showDataTooltip
    ? { showDelay: tooltipShowDelay, animated: tooltipAnimated }
    : false;
}

function exampleSource(
  args: PlaygroundArgs,
  {
    sizes = [args.size],
    title,
    name = 'PeriodPlanExample',
    includePreamble = true,
  }: {
    sizes?: readonly PeriodPlanCardSize[];
    title?: string;
    name?: string;
    includePreamble?: boolean;
  } = {},
) {
  const { rangeValue, accent, valueDigits, showAction, showRangeSelect } = args;
  const scenario = getScenario(rangeValue);
  const availableRanges = rangesByScenario[scenario];
  const range =
    availableRanges.find(({ value }) => value === rangeValue) ??
    availableRanges[0];
  const ranges = showRangeSelect ? availableRanges : [range];
  const selectedPeriodId =
    args[periodArg(range.value)] ?? range.data.currentPeriodId;
  const rangeLabel = scenario === 'sales' ? 'Год продаж' : 'Неделя обращений';
  const data = ranges.map((item) =>
    title ? { ...item, data: { ...item.data, title } } : item,
  );
  const isGallery = sizes.length > 1;
  const props = `data={data}
      better="up"
      periodLabel={range.label}${
        accent
          ? `
      accent=${JSON.stringify(accent)}`
          : ''
      }${
    valueDigits === undefined
      ? ''
      : `
      valueDigits={${valueDigits}}`
  }
      appearance={${JSON.stringify(getAppearance(args))}}
      tooltip={${JSON.stringify(getTooltip(args))}}
      selectedPeriodId={selectedPeriodId}
      onSelectedPeriodChange={(periodId) => setSelection({ rangeValue: range.value, periodId })}${
        showRangeSelect
          ? `
      headerSelect={{
        label: ${JSON.stringify(rangeLabel)},
        value: range.value,
        options: ranges.map(({ label, value }) => ({ label, value })),
        onChange: (rangeValue) => setSelection({ rangeValue }),
      }}`
          : ''
      }${
    showAction
      ? `
      action={{
        label: 'Действие шаблона «' + data.title + '»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}`
      : ''
  }`;
  const preamble = `import { PeriodPlanCard, type PeriodPlanData${
    isGallery ? ', type PeriodPlanCardSize' : ''
  } } from '@daisforge/ui';
import { useState } from 'react';

`;
  const rangesCode = JSON.stringify(data, null, 2).replace(/\n/g, '\n  ');
  const declaration = isGallery
    ? `function ${name}Card({ size }: { size: PeriodPlanCardSize })`
    : `export function ${name}()`;
  const gallery = isGallery
    ? `

export function ${name}() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'start' }}>
      {(${JSON.stringify(sizes)} as const).map((size) => (
        <${name}Card key={size} size={size} />
      ))}
    </div>
  );
}`
    : '';
  return `${includePreamble ? preamble : ''}${declaration} {
  const ranges: { value: string; label: string; data: PeriodPlanData }[] = ${rangesCode};
  const [selection, setSelection] = useState<{ rangeValue: string; periodId?: string }>({
    rangeValue: ${JSON.stringify(range.value)},
    periodId: ${JSON.stringify(selectedPeriodId)},
  });
  const range = ranges.find(({ value }) => value === selection.rangeValue) ?? ranges[0]!;
  const { data } = range;
  const selectedPeriodId = selection.periodId ?? data.currentPeriodId;

  return (
    <PeriodPlanCard
      size=${isGallery ? '{size}' : JSON.stringify(sizes[0])}
      ${props}
    />
  );
}${gallery}`;
}

export const Playground: StoryObj<PlaygroundArgs> = {
  name: 'Песочница',
  parameters: {
    docs: {
      description: {
        story:
          'Выберите данные, диапазон и период. Выбор на графике и в Controls синхронизирован.',
      },
      source: {
        type: 'dynamic',
        transform: (_source: string, context: { args: PlaygroundArgs }) =>
          exampleSource(context.args),
      },
    },
  },
  args: defaultArgs,
  argTypes: {
    data: { table: { disable: true } },
    size: {
      name: 'Размер',
      options: periodPlanCardSizes,
      control: 'inline-radio',
    },
    headerSelect: { table: { disable: true } },
    periodLabel: { table: { disable: true } },
    action: { table: { disable: true } },
    appearance: { table: { disable: true } },
    tooltip: { table: { disable: true } },
    selectedPeriodId: { table: { disable: true } },
    onSelectedPeriodChange: { table: { disable: true } },
    rangeValue: {
      name: 'Набор данных',
      options: demoRanges.map(({ value }) => value),
      control: {
        type: 'select',
        labels: Object.fromEntries(
          demoRanges.map(({ value, label, data }) => [
            value,
            `${data.title} · ${label}`,
          ]),
        ),
      },
    },
    ...periodControls,
    showAction: { name: 'Кнопка действия', control: 'boolean' },
    showRangeSelect: { name: 'Переключатель диапазона', control: 'boolean' },
    accent: chartCardAccentControl,
    valueDigits: chartCardValueDigitsControl,
    labels: { name: 'Значения над столбцами', control: 'boolean' },
    showDataTooltip: { name: 'Подсказки над столбцами', control: 'boolean' },
    tooltipShowDelay: {
      name: 'Задержка подсказки, мс',
      if: { arg: 'showDataTooltip' },
      control: { type: 'number', min: 0, step: 50 },
    },
    tooltipAnimated: {
      name: 'Плавное появление подсказки',
      if: { arg: 'showDataTooltip' },
      control: 'boolean',
    },
  },
  render: function Render() {
    const [args, updateArgs] = useArgs<PlaygroundArgs>();
    const {
      rangeValue,
      accent,
      valueDigits,
      size,
      showAction,
      showRangeSelect,
    } = args;

    return (
      <PeriodPlanExample
        size={size}
        scenario={getScenario(rangeValue)}
        selection={{ rangeValue, periodId: args[periodArg(rangeValue)] }}
        onSelectionChange={({ rangeValue: nextRange, periodId }) =>
          updateArgs({
            rangeValue: nextRange,
            [periodArg(nextRange)]:
              periodId ?? defaultPeriods[periodArg(nextRange)],
          })
        }
        accent={accent}
        valueDigits={valueDigits}
        appearance={getAppearance(args)}
        tooltip={getTooltip(args)}
        showAction={showAction}
        showRangeSelect={showRangeSelect}
      />
    );
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByRole('button', {
        name: /^Ноябрь 2026/,
        pressed: true,
      }),
    ).toHaveAccessibleName(/84/);
    await expect(canvas.queryByRole('tree')).not.toBeInTheDocument();
    if (args.showAction) {
      await expect(
        canvas.getByRole('button', { name: /Действие шаблона/ }),
      ).toBeVisible();
    }
  },
};

export const Sizes: Story = {
  name: 'Размеры',
  ...storySourceDoc({
    code: exampleSource(defaultArgs, { sizes: periodPlanCardSizes }),
  }),
  render: () => (
    <SizeExamples>
      {periodPlanCardSizes.map((size) => (
        <PeriodPlanExample key={size} size={size} />
      ))}
    </SizeExamples>
  ),
  play: async ({ canvasElement }) => {
    await checkSizeLayouts(canvasElement, 'Продажи');
    await checkCompactSummary(canvasElement, 'Продажи');
  },
};

export const Variants: Story = {
  name: 'Варианты',
  ...storySourceDoc({
    code: [
      exampleSource(defaultArgs, {
        sizes: periodPlanCardSizes,
        title: longTitle,
        name: 'LongTitleExample',
      }),
      exampleSource(
        {
          ...defaultArgs,
          size: 's',
          rangeValue: rangesByScenario.support[0].value,
        },
        {
          name: 'SupportExample',
          includePreamble: false,
        },
      ),
    ].join('\n\n'),
  }),
  render: () => (
    <SizeExamples>
      {periodPlanCardSizes.map((size) => (
        <PeriodPlanExample key={size} size={size} title={longTitle} />
      ))}
      <PeriodPlanExample scenario="support" size="s" />
    </SizeExamples>
  ),
  play: async ({ canvasElement }) => {
    await checkSizeLayouts(canvasElement, longTitle);
    await expect(
      within(canvasElement).getByRole('article', {
        name: 'Обработано обращений',
      }),
    ).toBeVisible();
  },
};

export const LoadStates: Story = {
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => (
    <LoadStatePreviews<LoadStatesExampleOptions>
      example={LoadStatesExample}
      controls={[previewSizes(['m', 's', 'l'])]}
    />
  ),
};
