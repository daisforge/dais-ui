import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch, SwitchProps } from '@ui-kit/components/Switch';

const meta: Meta<SwitchProps> = {
  title: 'Atoms/Data Entry/Switch',
  // Раздел перенесён из «Локальные компоненты» к stories атома sdds-finai;
  // id прежний — ссылки на stories и скриншотные эталоны не меняются
  id: 'локальные-компоненты-switch',
  tags: ['!autodocs'],
  parameters: {
    docs: {
      toc: true,
    },
    layout: 'fullscreen',
  },
  component: Switch,
};

export default meta;

type Story = StoryObj<SwitchProps>;

const preCodeSlots = `
    import { Switch } from '@daisforge/ui';

`;

export const SwitchStory: Story = {
  name: 'С подложкой',
  ...storySourceDoc({
    preCode: preCodeSlots,
  }),
  render: () => (
    <div
      style={{
        minHeight: '500px',
        padding: '20px',
        display: 'flex',
      }}
    >
      <Switch label="Label" hasBackground />
    </div>
  ),
};
