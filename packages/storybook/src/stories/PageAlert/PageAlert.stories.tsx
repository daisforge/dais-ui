import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Flow } from '@ui-kit/components/Flow';
import { PageAlert, type PageAlertProps } from '@ui-kit/components/PageAlert';

import newYearImage1920 from './images/new-year-1920.webp';
import { NewYearAlert } from './NewYearAlert';
// eslint-disable-next-line import/extensions -- Vite читает исходный TSX через ?raw.
import newYearCode from './NewYearAlert.tsx?raw';

/* hasClose — свойство из Figma: в коде кнопку показывает переданный onClose. */
type PageAlertStoryArgs = PageAlertProps & { hasClose: boolean };

const meta: Meta<PageAlertStoryArgs> = {
  title: 'Локальные компоненты/PageAlert',
  tags: ['!autodocs'],
  component: PageAlert,
};

export default meta;

type Story = StoryObj<PageAlertStoryArgs>;

const preCode = `
import { PageAlert } from '@daisforge/ui';

`;

export const Default: Story = {
  name: 'PageAlert',
  ...storySourceDoc({ previewSource: 'shown', preCode }),
  argTypes: {
    view: {
      control: 'select',
      options: ['info', 'positive', 'negative', 'warning', 'custom'],
    },
    title: { control: 'text' },
    description: { control: 'text' },
    hasClose: {
      name: 'hasClose',
      description: 'Показать кнопку закрытия — в коде передайте `onClose`',
      control: 'boolean',
    },
    image: {
      description: 'Фон для `view="custom"`',
      options: ['none', 'newYear'],
      mapping: { none: undefined, newYear: newYearImage1920 },
      control: {
        type: 'select',
        labels: { none: 'Нет', newYear: 'Новый год' },
      },
    },
    onClose: { control: false },
  },
  args: {
    view: 'info',
    title: 'Alert Title',
    description: 'Alert Description',
    hasClose: true,
    image: 'none',
    onClose: fn(),
  },
  render: ({ hasClose, onClose, ...args }: PageAlertStoryArgs) => (
    <PageAlert {...args} onClose={hasClose ? onClose : undefined} />
  ),
};

export const Views: Story = {
  name: 'Все view',
  ...storySourceDoc({ previewSource: 'shown', preCode, type: 'code' }),
  render: () => (
    <Flow orientation="vertical" mainAxisGap={16}>
      <PageAlert
        view="info"
        title="Alert Title"
        description="Alert Description"
        onClose={() => {}}
      />
      <PageAlert
        view="positive"
        title="Alert Title"
        description="Alert Description"
        onClose={() => {}}
      />
      <PageAlert
        view="negative"
        title="Alert Title"
        description="Alert Description"
        onClose={() => {}}
      />
      <PageAlert
        view="warning"
        title="Alert Title"
        description="Alert Description"
        onClose={() => {}}
      />
    </Flow>
  ),
};

export const Custom: Story = {
  name: 'Custom с фоновым изображением',
  parameters: {
    layout: 'fullscreen',
    docs: {
      source: storySourceDoc(
        {
          type: 'code',
          code: newYearCode
            .replace('@ui-kit/components/PageAlert', '@daisforge/ui')
            .replace('@ui-kit/constants', '@daisforge/ui/constants')
            .replace('@ui-kit/utils', '@daisforge/ui/utils'),
        },
        'lastLevel',
      ),
      canvas: { sourceState: 'shown' },
    },
  },
  render: () => <NewYearAlert onClose={() => {}} />,
};
