import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import {
  LineChart,
  type LineChartProps,
} from '@ui-kit/components/Charts/BaseCharts/LineChart';

const meta: Meta<typeof LineChart> = {
  title: 'Графики/Базовые/LineChart',
  component: LineChart,
  tags: ['!autodocs'],
  argTypes: {
    data: { control: 'object' },
    series: { control: 'object' },
    size: { control: 'inline-radio', options: ['s', 'm', 'l'] },
    height: { control: { type: 'number', min: 100 } },
    curve: {
      control: 'select',
      options: ['linear', 'monotone', 'step', 'natural'],
    },
    strokeWidth: { control: { type: 'number', min: 0 } },
    showDots: { control: 'boolean' },
    connectNulls: { control: 'boolean' },
    showGrid: { control: 'boolean' },
    showXAxis: { control: 'boolean' },
    showYAxis: { control: 'boolean' },
    showTooltip: { control: 'boolean' },
    showLegend: { control: 'boolean' },
    motion: { control: 'boolean' },
    gridDirection: {
      control: 'select',
      options: ['soft', 'horizontal', 'vertical', 'both'],
    },
    yAxisSide: { control: 'inline-radio', options: ['left', 'right'] },
    legendPosition: { control: 'inline-radio', options: ['top', 'bottom'] },
    animationDuration: { control: { type: 'number', min: 0 } },
  },
};

export default meta;

type Story = StoryObj<typeof LineChart>;

const preCode = `import { LineChart } from '@daisforge/ui/components/Charts/BaseCharts/LineChart';`;

export const Basic: Story = {
  name: 'Базовый пример',
  ...storySourceDoc({ preCode, previewSource: 'shown' }),
  render: () => (
    <LineChart
      ariaLabel="Динамика заявок"
      series={[{ key: 'applications', label: 'Заявки' }]}
      data={[
        {
          id: 'jan',
          label: 'янв',
          fullLabel: 'Январь',
          values: { applications: 26 },
        },
        {
          id: 'feb',
          label: 'фев',
          fullLabel: 'Февраль',
          values: { applications: 34 },
        },
        {
          id: 'mar',
          label: 'мар',
          fullLabel: 'Март',
          values: { applications: 30 },
        },
        {
          id: 'apr',
          label: 'апр',
          fullLabel: 'Апрель',
          values: { applications: 52 },
        },
        {
          id: 'may',
          label: 'май',
          fullLabel: 'Май',
          values: { applications: 48 },
        },
        {
          id: 'jun',
          label: 'июн',
          fullLabel: 'Июнь',
          values: { applications: 62 },
        },
      ]}
    />
  ),
};

function getConfigurableArgs(): LineChartProps {
  return {
    ariaLabel: 'Динамика заявок по месяцам',
    size: 'm',
    curve: 'monotone',
    strokeWidth: 3,
    showDots: false,
    connectNulls: false,
    showGrid: true,
    gridDirection: 'soft',
    showXAxis: true,
    showYAxis: true,
    yAxisSide: 'left',
    showTooltip: true,
    showLegend: true,
    legendPosition: 'bottom',
    motion: true,
    animationDuration: 450,
    series: [
      { key: 'actual', label: 'Факт', showDots: true },
      { key: 'plan', label: 'План', dash: '4 4', curve: 'linear' },
    ],
    data: [
      {
        id: 'jan',
        label: 'янв',
        fullLabel: 'Январь',
        values: { actual: 28, plan: 30 },
      },
      {
        id: 'feb',
        label: 'фев',
        fullLabel: 'Февраль',
        values: { actual: 39, plan: 38 },
      },
      {
        id: 'mar',
        label: 'мар',
        fullLabel: 'Март',
        values: { actual: null, plan: 43 },
      },
      {
        id: 'apr',
        label: 'апр',
        fullLabel: 'Апрель',
        values: { actual: 49, plan: 46 },
      },
      {
        id: 'may',
        label: 'май',
        fullLabel: 'Май',
        values: { actual: 46, plan: 52 },
      },
      {
        id: 'jun',
        label: 'июн',
        fullLabel: 'Июнь',
        values: { actual: 60, plan: 54 },
      },
    ],
  };
}

// Генератор исходников примеров читает вызов без завершающей запятой.
// prettier-ignore
const configurableCode = `import { LineChart, type LineChartProps } from '@daisforge/ui/components/Charts/BaseCharts/LineChart';

${getFuncAsString(
  'packages/storybook/src/stories/LineChart/LineChart.stories.tsx',
  'getConfigurableArgs'
)}

export const Example = () => <LineChart {...getConfigurableArgs()} />;`;

export const Configurable: Story = {
  name: 'Песочница',
  ...storySourceDoc({ code: configurableCode, previewSource: 'shown' }),
  args: getConfigurableArgs(),
  render: (args) => <LineChart {...args} />,
};
