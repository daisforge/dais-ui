import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import { DonutCard, type DonutCardProps } from '@ui-kit/components/DonutCard';

import {
  type CompositionScenario,
  expenses,
  useCompositionPeriod,
} from './compositionData';

type StoryArgs = DonutCardProps & { scenario?: CompositionScenario };

function DonutExample({ scenario = 'expenses', ...args }: StoryArgs) {
  const period = useCompositionPeriod(scenario);
  return <DonutCard {...args} {...period} />;
}

const meta: Meta<StoryArgs> = {
  title: 'Графики/Карточки/DonutCard',
  component: DonutCard,
  tags: ['!autodocs'],
  args: {
    data: expenses,
    scenario: 'expenses',
    digits: 0,
    maxParts: 5,
    cardRadius: 20,
  },
  render: DonutExample,
  argTypes: {
    data: { control: false },
    headerSelect: { control: false },
    scenario: {
      name: 'Данные',
      control: {
        type: 'select',
        labels: { expenses: 'Расходы', support: 'Обращения' },
      },
      options: ['expenses', 'support'],
    },
    size: { control: 'inline-radio', options: ['s', 'm'] },
    layout: { control: 'inline-radio', options: ['caps', 'list'] },
    digits: { control: 'inline-radio', options: [0, 1] },
    maxParts: { control: { type: 'number', min: 2, max: 6 } },
    cardRadius: { control: { type: 'number', min: 0 } },
  },
  ...storySourceDoc({
    preCode: "import { DonutCard } from '@daisforge/ui';",
    previewSource: 'shown',
  }),
};

export default meta;

type Story = StoryObj<StoryArgs>;

export const Small: Story = {
  name: 'Расходы · S',
  args: { size: 's', layout: 'caps' },
};

export const Medium: Story = {
  name: 'Расходы · M',
  args: { size: 'm', layout: 'caps' },
};

export const SmallList: Story = {
  name: 'Список категорий · S',
  args: { size: 's', layout: 'list' },
};

export const MediumList: Story = {
  name: 'Список категорий · M',
  args: { size: 'm', layout: 'list' },
};

export const Support: Story = {
  name: 'Обращения · M',
  args: { size: 'm', layout: 'caps', digits: 1, scenario: 'support' },
};
