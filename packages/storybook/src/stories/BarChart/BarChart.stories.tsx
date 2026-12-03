import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import {
  BarChart,
  type BarChartProps,
} from '@ui-kit/components/Charts/BaseCharts/BarChart';

const meta: Meta<typeof BarChart> = {
  title: 'Графики/Базовые/BarChart',
  component: BarChart,
  tags: ['!autodocs'],
  argTypes: {
    height: { control: 'number' },
    barRadius: { control: { type: 'number', min: 0 } },
    barWidth: { control: { type: 'number', min: 1 } },
    mutedOpacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
  },
};

export default meta;

type Story = StoryObj<typeof BarChart>;

type PlaygroundArgs = Omit<BarChartProps, 'tooltip'> & {
  tooltipShowDelay: number;
  tooltipAnimated: boolean;
};

const preCode = `import { BarChart } from '@daisforge/ui';`;

const playgroundArgs = {
  ariaLabel: 'Продажи за полугодие, млн ₽',
  data: [
    {
      id: 'jan',
      label: 'янв',
      fullLabel: 'Январь',
      values: { actual: 38, plan: 30 },
    },
    {
      id: 'feb',
      label: 'фев',
      fullLabel: 'Февраль',
      values: { actual: 46, plan: 32 },
    },
    {
      id: 'mar',
      label: 'мар',
      fullLabel: 'Март',
      values: { actual: 42, plan: 39 },
    },
    {
      id: 'apr',
      label: 'апр',
      fullLabel: 'Апрель',
      values: { actual: 58, plan: 36 },
    },
    {
      id: 'may',
      label: 'май',
      fullLabel: 'Май',
      values: { actual: 54, plan: 47 },
    },
    {
      id: 'jun',
      label: 'июн',
      fullLabel: 'Июнь',
      values: { actual: 71, plan: 50 },
    },
  ],
  series: [
    { key: 'actual', label: 'Факт', color: 'var(--data-blue)' },
    { key: 'plan', label: 'План', color: 'var(--data-yellow)' },
  ],
  currentId: 'jun',
  reference: { value: 65, label: 'Цель' },
  height: 280,
  barWidth: 28,
  barRadius: 6,
  showGrid: true,
  showYAxis: true,
  showValueLabels: true,
  showTooltip: true,
  tooltipShowDelay: 300,
  tooltipAnimated: true,
} satisfies PlaygroundArgs;

function getPlaygroundProps({
  tooltipShowDelay,
  tooltipAnimated,
  ...props
}: PlaygroundArgs): BarChartProps {
  return {
    ...props,
    tooltip: { showDelay: tooltipShowDelay, animated: tooltipAnimated },
  };
}

function playgroundSource(args: BarChartProps) {
  return `import { BarChart, type BarChartProps } from '@daisforge/ui/components/Charts/BaseCharts/BarChart';

const props: BarChartProps = ${JSON.stringify(args, null, 2)};

export function SalesChart() {
  return <BarChart {...props} />;
}`;
}

const playgroundArgTypes = {
  ariaLabel: { name: 'Доступное название', control: 'text' },
  data: { name: 'Категории и значения', control: 'object' },
  series: { name: 'Ряды и цвета', control: 'object' },
  reference: { name: 'Горизонтальный ориентир', control: 'object' },
  currentId: { name: 'Текущая категория', control: 'text' },
  height: {
    name: 'Высота графика, px',
    control: { type: 'number', min: 120 },
  },
  barWidth: {
    name: 'Ширина столбца, px',
    control: { type: 'number', min: 1 },
  },
  barRadius: {
    name: 'Скругление столбцов, px',
    control: { type: 'number', min: 0 },
  },
  showGrid: { name: 'Сетка', control: 'boolean' },
  showYAxis: { name: 'Ось Y', control: 'boolean' },
  showValueLabels: { name: 'Подписи значений', control: 'boolean' },
  showTooltip: { name: 'Подсказки', control: 'boolean' },
  tooltipShowDelay: {
    name: 'Задержка подсказки, мс',
    if: { arg: 'showTooltip' },
    control: { type: 'number', min: 0, step: 50 },
  },
  tooltipAnimated: {
    name: 'Плавное появление подсказки',
    if: { arg: 'showTooltip' },
    control: 'boolean',
  },
} satisfies NonNullable<StoryObj<PlaygroundArgs>['argTypes']>;

export const Playground = {
  name: 'Песочница',
  args: playgroundArgs,
  argTypes: playgroundArgTypes,
  parameters: {
    controls: {
      include: Object.values(playgroundArgTypes).map(({ name }) => name),
    },
    docs: {
      source: {
        type: 'dynamic',
        transform: (_source: string, context: { args: PlaygroundArgs }) =>
          playgroundSource(getPlaygroundProps(context.args)),
      },
    },
  },
  render: (args) => <BarChart {...getPlaygroundProps(args)} />,
} satisfies StoryObj<PlaygroundArgs>;

export const Basic: Story = {
  name: 'Базовый пример',
  ...storySourceDoc({ preCode, previewSource: 'shown' }),
  render: () => (
    <BarChart
      ariaLabel="Продажи за квартал"
      series={[{ key: 'sales', label: 'Продажи' }]}
      data={[
        {
          id: 'sep',
          label: 'сен',
          fullLabel: 'Сентябрь',
          values: { sales: 76 },
        },
        {
          id: 'oct',
          label: 'окт',
          fullLabel: 'Октябрь',
          values: { sales: 89 },
        },
        { id: 'nov', label: 'ноя', fullLabel: 'Ноябрь', values: { sales: 84 } },
      ]}
    />
  ),
};

function ConfigurableExample(args: Partial<BarChartProps>) {
  return (
    <BarChart
      ariaLabel="Отгрузки за четыре недели"
      series={[
        { key: 'online', label: 'Онлайн' },
        { key: 'retail', label: 'Розница' },
      ]}
      data={[
        { id: '1', label: '1 нед.', values: { online: 64, retail: 48 } },
        { id: '2', label: '2 нед.', values: { online: 78, retail: 52 } },
        { id: '3', label: '3 нед.', values: { online: 70, retail: 55 } },
        { id: '4', label: '4 нед.', values: { online: 83, retail: 61 } },
      ]}
      currentId="4"
      defaultSelectedId="4"
      reference={{ value: 75, label: 'План' }}
      height={280}
      barRadius={6}
      barWidth={24}
      mutedOpacity={0.45}
      showValueLabels
      showGrid
      showYAxis
      showTooltip
      {...args}
    />
  );
}

// Генератор метаданных читает вызов getFuncAsString без завершающей запятой.
// prettier-ignore
const configurableCode = `import { BarChart, type BarChartProps } from '@daisforge/ui';

${getFuncAsString(
  'packages/storybook/src/stories/BarChart/BarChart.stories.tsx',
  'ConfigurableExample'
)}`;

export const Configurable: Story = {
  name: 'Настройка диаграммы',
  ...storySourceDoc({ code: configurableCode, previewSource: 'shown' }),
  args: {
    height: 280,
    barRadius: 6,
    barWidth: 24,
    mutedOpacity: 0.45,
    showValueLabels: true,
    showGrid: true,
    showYAxis: true,
    showTooltip: true,
  },
  render: ConfigurableExample,
};
