import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import {
  PieChart,
  type PieChartProps,
} from '@ui-kit/components/Charts/BaseCharts/PieChart';

const meta: Meta<typeof PieChart> = {
  title: 'Графики/Базовые/PieChart',
  component: PieChart,
  tags: ['!autodocs'],
  argTypes: {
    height: { control: 'number' },
    hole: { control: { type: 'range', min: 0, max: 0.95, step: 0.05 } },
    gap: { control: { type: 'range', min: 0, max: 12, step: 1 } },
    cornerRadius: { control: { type: 'range', min: 0, max: 20, step: 1 } },
    labels: {
      control: 'select',
      options: ['none', 'category', 'value', 'percent'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof PieChart>;

const preCode = `import { PieChart } from '@daisforge/ui/components/Charts/BaseCharts/PieChart';`;

export const Basic: Story = {
  name: 'Базовый пример',
  ...storySourceDoc({ preCode, previewSource: 'shown' }),
  render: () => (
    <PieChart
      ariaLabel="Распределение обращений по каналам"
      data={[
        { id: 'chat', label: 'Чат', value: 590 },
        { id: 'call', label: 'Телефон', value: 250 },
        { id: 'mail', label: 'Почта', value: 160 },
      ]}
    />
  ),
};

function PlaygroundExample(args: Partial<PieChartProps>) {
  return (
    <PieChart
      ariaLabel="Распределение операционных расходов"
      data={[
        { id: 'staff', label: 'Команда', value: 34.6 },
        { id: 'rent', label: 'Аренда', value: 22.8 },
        { id: 'software', label: 'Лицензии', value: 14.2 },
        { id: 'services', label: 'Услуги', value: 10.1 },
        { id: 'delivery', label: 'Логистика', value: 0 },
      ]}
      height={300}
      hole={0.57}
      gap={4}
      cornerRadius={7}
      labels="percent"
      showLegend
      showTooltip
      formatValue={(value) => `${value.toLocaleString('ru-RU')} млн ₽`}
      {...args}
    />
  );
}

// Генератор метаданных читает вызов getFuncAsString без завершающей запятой.
// prettier-ignore
const playgroundCode = `import { PieChart, type PieChartProps } from '@daisforge/ui/components/Charts/BaseCharts/PieChart';

${getFuncAsString(
  'packages/storybook/src/stories/PieChart/PieChart.stories.tsx',
  'PlaygroundExample'
)}`;

export const Playground: Story = {
  name: 'Песочница',
  ...storySourceDoc({ code: playgroundCode, previewSource: 'shown' }),
  args: {
    height: 300,
    hole: 0.57,
    gap: 4,
    cornerRadius: 7,
    labels: 'percent',
    showLegend: true,
    showTooltip: true,
    motion: false,
  },
  render: PlaygroundExample,
};
