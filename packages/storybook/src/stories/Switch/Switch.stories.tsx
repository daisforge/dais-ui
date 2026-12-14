import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch, SwitchProps } from '@ui-kit/components/Switch';

const meta: Meta<SwitchProps> = {
  title: 'Atoms/Data Entry/Switch',
  // Свой id: без суффикса id наших stories могли бы совпасть с id stories
  // атома sdds-finai из того же раздела (например, Default)
  id: 'atoms-data-entry-switch-df',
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
  name: 'DF Example',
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
