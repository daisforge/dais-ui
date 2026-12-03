import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import {
  ComposedChart,
  type ComposedChartProps,
} from '@ui-kit/components/Charts/BaseCharts/ComposedChart';

const meta: Meta<typeof ComposedChart> = {
  title: 'Графики/Базовые/ComposedChart',
  component: ComposedChart,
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
    fillOpacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    barWidth: { control: { type: 'number', min: 1 } },
    barRadius: { control: { type: 'number', min: 0 } },
  },
};

export default meta;

type Story = StoryObj<typeof ComposedChart>;

const preCode = `import { ComposedChart } from '@daisforge/ui/components/Charts/BaseCharts/ComposedChart';`;

export const Basic: Story = {
  name: 'Базовый пример',
  ...storySourceDoc({ preCode, previewSource: 'shown' }),
  render: () => (
    <ComposedChart
      ariaLabel="Продажи и план"
      series={[
        { key: 'sales', label: 'Продажи', kind: 'bar' },
        { key: 'plan', label: 'План', kind: 'line', dash: '4 4' },
      ]}
      data={[
        {
          id: 'jan',
          label: 'янв',
          fullLabel: 'Январь',
          values: { sales: 38, plan: 43 },
        },
        {
          id: 'feb',
          label: 'фев',
          fullLabel: 'Февраль',
          values: { sales: 42, plan: 45 },
        },
        {
          id: 'mar',
          label: 'мар',
          fullLabel: 'Март',
          values: { sales: 52, plan: 50 },
        },
        {
          id: 'apr',
          label: 'апр',
          fullLabel: 'Апрель',
          values: { sales: 47, plan: 53 },
        },
        {
          id: 'may',
          label: 'май',
          fullLabel: 'Май',
          values: { sales: 60, plan: 60 },
        },
        {
          id: 'jun',
          label: 'июн',
          fullLabel: 'Июнь',
          values: { sales: 75, plan: 67 },
        },
      ]}
    />
  ),
};

function getConfigurableArgs(): ComposedChartProps {
  return {
    ariaLabel: 'Продажи и план по месяцам',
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
    fillOpacity: 0.2,
    barWidth: 18,
    barRadius: 4,
    series: [
      { key: 'sales', label: 'Продажи', kind: 'bar' },
      { key: 'forecast', label: 'Прогноз', kind: 'area' },
      { key: 'plan', label: 'План', kind: 'line', dash: '5 4', showDots: true },
    ],
    data: [
      {
        id: 'jan',
        label: 'янв',
        fullLabel: 'Январь',
        values: { sales: 40, forecast: 43, plan: 48 },
      },
      {
        id: 'feb',
        label: 'фев',
        fullLabel: 'Февраль',
        values: { sales: 46, forecast: 51, plan: 48 },
      },
      {
        id: 'mar',
        label: 'мар',
        fullLabel: 'Март',
        values: { sales: 54, forecast: 57, plan: 54 },
      },
      {
        id: 'apr',
        label: 'апр',
        fullLabel: 'Апрель',
        values: { sales: 58, forecast: 62, plan: 60 },
      },
      {
        id: 'may',
        label: 'май',
        fullLabel: 'Май',
        values: { sales: null, forecast: 65, plan: 63 },
      },
      {
        id: 'jun',
        label: 'июн',
        fullLabel: 'Июнь',
        values: { sales: null, forecast: 75, plan: 68 },
      },
    ],
  };
}

// Генератор исходников примеров читает вызов без завершающей запятой.
// prettier-ignore
const configurableCode = `import { ComposedChart, type ComposedChartProps } from '@daisforge/ui/components/Charts/BaseCharts/ComposedChart';

${getFuncAsString(
  'packages/storybook/src/stories/ComposedChart/ComposedChart.stories.tsx',
  'getConfigurableArgs'
)}

export const Example = () => <ComposedChart {...getConfigurableArgs()} />;`;

export const Configurable: Story = {
  name: 'Песочница',
  ...storySourceDoc({ code: configurableCode, previewSource: 'shown' }),
  args: getConfigurableArgs(),
  render: (args) => <ComposedChart {...args} />,
};
