import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Flow } from '@ui-kit/components/Flow';
import { PageAlert, type PageAlertProps } from '@ui-kit/components/PageAlert';
import { type Breakpoint, useBreakpoint } from '@ui-kit/utils';

import newYearImage1280 from './images/new-year-1280.webp';
import newYearImage1920 from './images/new-year-1920.webp';
import newYearImage2560 from './images/new-year-2560.webp';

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
    backgroundImage: {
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
    backgroundImage: 'none',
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

/*
 * Своя картинка на каждый диапазон ширины: при одной картинке на узких экранах
 * правый декор обрезается не там и уходит под кнопку закрытия.
 */
const getNewYearImage = (breakpoint: Breakpoint) => {
  if (breakpoint === 'xxl') return newYearImage2560; // 1921–2560px
  if (breakpoint === 'xl') return newYearImage1920; // 1281–1920px
  return newYearImage1280; // до 1280px
};

function CustomExample() {
  const { breakpoint } = useBreakpoint();

  return (
    <PageAlert
      view="custom"
      backgroundImage={getNewYearImage(breakpoint)}
      title="Команда FinAI поздравляет вас с Новым годом!"
      onClose={() => {}}
    />
  );
}

export const Custom: Story = {
  name: 'Custom с фоновым изображением',
  ...storySourceDoc({
    previewSource: 'shown',
    type: 'code',
    code: `
import { PageAlert } from '@daisforge/ui';
import { type Breakpoint, useBreakpoint } from '@daisforge/ui/utils';

import newYearImage1280 from './images/new-year-1280.webp';
import newYearImage1920 from './images/new-year-1920.webp';
import newYearImage2560 from './images/new-year-2560.webp';

// Своя картинка на каждый диапазон ширины, чтобы декор не уходил под кнопку закрытия
const getNewYearImage = (breakpoint: Breakpoint) => {
  if (breakpoint === 'xxl') return newYearImage2560; // 1921–2560px
  if (breakpoint === 'xl') return newYearImage1920; // 1281–1920px
  return newYearImage1280; // до 1280px
};

// useBreakpoint работает внутри BreakpointProvider — оберните им приложение
function NewYearAlert({ onClose }: { onClose: () => void }) {
  const { breakpoint } = useBreakpoint();

  return (
    <PageAlert
      view="custom"
      backgroundImage={getNewYearImage(breakpoint)}
      title="Команда FinAI поздравляет вас с Новым годом!"
      onClose={onClose}
    />
  );
}
`,
  }),
  render: () => <CustomExample />,
};
