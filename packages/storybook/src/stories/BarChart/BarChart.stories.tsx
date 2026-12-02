import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import { BarChart, type BarChartProps } from '@ui-kit/components/BarChart';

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

const preCode = `import { BarChart } from '@daisforge/ui';`;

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
