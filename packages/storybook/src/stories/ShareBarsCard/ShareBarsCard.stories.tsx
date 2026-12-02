import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import {
  ShareBarsCard,
  type ShareBarsCardProps,
} from '@ui-kit/components/ShareBarsCard';

import {
  type CompositionScenario,
  expenses,
  useCompositionPeriod,
} from '../DonutCard/compositionData';

type StoryArgs = ShareBarsCardProps & { scenario?: CompositionScenario };

function ShareBarsExample({ scenario = 'expenses', ...args }: StoryArgs) {
  const period = useCompositionPeriod(scenario);
  return <ShareBarsCard {...args} {...period} />;
}

const meta: Meta<StoryArgs> = {
  title: 'Графики/Карточки/ShareBarsCard',
  component: ShareBarsCard,
  tags: ['!autodocs'],
  args: {
    data: expenses,
    scenario: 'expenses',
    digits: 0,
    maxParts: 5,
    cardRadius: 20,
  },
  render: ShareBarsExample,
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
    digits: { control: 'inline-radio', options: [0, 1] },
    maxParts: { control: { type: 'number', min: 2, max: 6 } },
    cardRadius: { control: { type: 'number', min: 0 } },
  },
  ...storySourceDoc({
    preCode: "import { ShareBarsCard } from '@daisforge/ui';",
    previewSource: 'shown',
  }),
};

export default meta;

type Story = StoryObj<StoryArgs>;

export const Small: Story = {
  name: 'Одна полоса · S',
  args: { size: 's' },
};

export const Medium: Story = {
  name: 'Полосы в строках · M',
  args: { size: 'm' },
};

export const Support: Story = {
  name: 'Обращения · M',
  args: { size: 'm', digits: 1, scenario: 'support' },
};
