import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import {
  ScatterChart,
  type ScatterChartProps,
} from '@ui-kit/components/Charts/BaseCharts/ScatterChart';

const meta: Meta<typeof ScatterChart> = {
  title: 'Графики/Базовые/ScatterChart',
  component: ScatterChart,
  tags: ['!autodocs'],
  argTypes: {
    height: { control: 'number' },
    shape: {
      control: 'select',
      options: ['circle', 'cross', 'diamond', 'square', 'star', 'triangle'],
    },
    color: { control: 'color' },
    opacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    minPointArea: { control: { type: 'number', min: 1 } },
    maxPointArea: { control: { type: 'number', min: 1 } },
  },
};

export default meta;

type Story = StoryObj<typeof ScatterChart>;

const preCode = `import { ScatterChart } from '@daisforge/ui/components/Charts/BaseCharts/ScatterChart';`;

export const Basic: Story = {
  name: 'Базовый пример',
  ...storySourceDoc({ preCode, previewSource: 'shown' }),
  render: () => (
    <ScatterChart
      ariaLabel="Связь времени доставки и доли отказов"
      data={[
        { x: 1, y: 1 },
        { x: 2, y: 0 },
        { x: 3, y: 3 },
        { x: 4, y: 2 },
        { x: 5, y: 5 },
        { x: 6, y: 4 },
      ]}
      xAxis={{ label: 'Дни до доставки' }}
      yAxis={{ label: 'Доля отказов', formatValue: (value) => `${value}%` }}
    />
  ),
};

function PlaygroundExample(args: Partial<ScatterChartProps>) {
  return (
    <ScatterChart
      ariaLabel="Число заявок, скорость ответа и доля решения по регионам"
      data={[
        { x: 6, y: 45, z: 24, seriesKey: 'center' },
        { x: 9, y: 72, z: 48, seriesKey: 'center' },
        { x: 12, y: 80, z: 56, seriesKey: 'center' },
        { x: 18, y: 88, z: 95, seriesKey: 'center' },
        { x: 5, y: 61, z: 14, seriesKey: 'east' },
        { x: 13, y: 70, z: 35, seriesKey: 'east' },
        { x: 16, y: 91, z: 61, seriesKey: 'east' },
        { x: 20, y: 85, z: 75 },
        { x: 7, y: 84, z: 0 },
      ]}
      series={[
        { key: 'center', label: 'Центр' },
        { key: 'east', label: 'Восток' },
      ]}
      xAxis={{ label: 'Ответ за', formatValue: (value) => `${value} мин` }}
      yAxis={{ label: 'Решено', formatValue: (value) => `${value}%` }}
      zAxis={{ label: 'Заявки', formatValue: (value) => `${value} шт.` }}
      height={300}
      color="var(--data-orchid)"
      shape="circle"
      opacity={0.8}
      minPointArea={25}
      maxPointArea={320}
      showGrid
      showXAxis
      showYAxis
      showValueLabels={false}
      showLegend
      showTooltip
      {...args}
    />
  );
}

// Генератор метаданных читает вызов getFuncAsString без завершающей запятой.
// prettier-ignore
const playgroundCode = `import { ScatterChart, type ScatterChartProps } from '@daisforge/ui/components/Charts/BaseCharts/ScatterChart';

${getFuncAsString(
  'packages/storybook/src/stories/ScatterChart/ScatterChart.stories.tsx',
  'PlaygroundExample'
)}`;

export const Playground: Story = {
  name: 'Песочница',
  ...storySourceDoc({ code: playgroundCode, previewSource: 'shown' }),
  args: {
    height: 300,
    color: 'var(--data-orchid)',
    shape: 'circle',
    opacity: 0.8,
    minPointArea: 25,
    maxPointArea: 320,
    showGrid: true,
    showXAxis: true,
    showYAxis: true,
    showValueLabels: false,
    showLegend: true,
    showTooltip: true,
    motion: false,
  },
  render: PlaygroundExample,
};
