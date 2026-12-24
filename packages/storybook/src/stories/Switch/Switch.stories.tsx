import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch, SwitchProps } from '@ui-kit/components/Switch';

const meta: Meta<SwitchProps> = {
  title: 'Atoms/Data Entry/Switch',
  // Свой id: без него он совпал бы с id одноимённых stories атома sdds-finai,
  // у которых тот же title
  id: 'atoms-switch',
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
