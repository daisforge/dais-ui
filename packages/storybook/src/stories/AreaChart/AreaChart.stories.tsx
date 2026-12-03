import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import {
  AreaChart,
  type AreaChartProps,
} from '@ui-kit/components/Charts/BaseCharts/AreaChart';

const meta: Meta<typeof AreaChart> = {
  title: 'Графики/Базовые/AreaChart',
  component: AreaChart,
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
  },
};

export default meta;

type Story = StoryObj<typeof AreaChart>;

const preCode = `import { AreaChart } from '@daisforge/ui/components/Charts/BaseCharts/AreaChart';`;

export const Basic: Story = {
  name: 'Базовый пример',
  ...storySourceDoc({ preCode, previewSource: 'shown' }),
  render: () => (
    <AreaChart
      ariaLabel="Объём поставок"
      series={[{ key: 'sales', label: 'Поставки' }]}
      data={[
        { id: 'jan', label: 'янв', fullLabel: 'Январь', values: { sales: 25 } },
        {
          id: 'feb',
          label: 'фев',
          fullLabel: 'Февраль',
          values: { sales: 30 },
        },
        { id: 'mar', label: 'мар', fullLabel: 'Март', values: { sales: 42 } },
        { id: 'apr', label: 'апр', fullLabel: 'Апрель', values: { sales: 38 } },
        { id: 'may', label: 'май', fullLabel: 'Май', values: { sales: 52 } },
        { id: 'jun', label: 'июн', fullLabel: 'Июнь', values: { sales: 56 } },
      ]}
    />
  ),
};

function getConfigurableArgs(): AreaChartProps {
  return {
    ariaLabel: 'Объём поставок по месяцам',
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
    series: [
      { key: 'direct', label: 'Прямые поставки' },
      {
        key: 'partners',
        label: 'Через партнёров',
        dash: '3 4',
        fillOpacity: 0.12,
      },
    ],
    data: [
      {
        id: 'jan',
        label: 'янв',
        fullLabel: 'Январь',
        values: { direct: 60, partners: 34 },
      },
      {
        id: 'feb',
        label: 'фев',
        fullLabel: 'Февраль',
        values: { direct: 70, partners: 28 },
      },
      {
        id: 'mar',
        label: 'мар',
        fullLabel: 'Март',
        values: { direct: 64, partners: 36 },
      },
      {
        id: 'apr',
        label: 'апр',
        fullLabel: 'Апрель',
        values: { direct: 78, partners: null },
      },
      {
        id: 'may',
        label: 'май',
        fullLabel: 'Май',
        values: { direct: 75, partners: 41 },
      },
      {
        id: 'jun',
        label: 'июн',
        fullLabel: 'Июнь',
        values: { direct: 90, partners: 45 },
      },
    ],
  };
}

// Генератор исходников примеров читает вызов без завершающей запятой.
// prettier-ignore
const configurableCode = `import { AreaChart, type AreaChartProps } from '@daisforge/ui/components/Charts/BaseCharts/AreaChart';

${getFuncAsString(
  'packages/storybook/src/stories/AreaChart/AreaChart.stories.tsx',
  'getConfigurableArgs'
)}

export const Example = () => <AreaChart {...getConfigurableArgs()} />;`;

export const Configurable: Story = {
  name: 'Песочница',
  ...storySourceDoc({ code: configurableCode, previewSource: 'shown' }),
  args: getConfigurableArgs(),
  render: (args) => <AreaChart {...args} />,
};
