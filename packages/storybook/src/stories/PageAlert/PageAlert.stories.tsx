import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Flow } from '@ui-kit/components/Flow';
import {
  PageAlert,
  pageAlertClassNames,
  type PageAlertProps,
} from '@ui-kit/components/PageAlert';
import { expect, fn, within } from 'storybook/test';

import { PageFrame } from './PageFrame';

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

const fullscreen = { layout: 'fullscreen' } as const;

export const Default: Story = {
  name: 'PageAlert',
  parameters: {
    ...fullscreen,
    docs: {
      source: storySourceDoc({ preCode }, 'lastLevel'),
      canvas: { sourceState: 'shown' },
      description: {
        story:
          'Алерт на странице: под хедером на всю ширину, контент страницы — в PageLayout.',
      },
    },
  },
  argTypes: {
    view: {
      control: 'select',
      options: ['info', 'positive', 'negative', 'warning', 'custom', 'newYear'],
    },
    title: { control: 'text' },
    description: { control: 'text' },
    hasClose: {
      name: 'hasClose',
      description: 'Показать кнопку закрытия — в коде передайте `onClose`',
      control: 'boolean',
    },
    image: { control: false },
    onClose: { control: false },
  },
  args: {
    view: 'info',
    title: 'Alert Title',
    description: 'Alert Description',
    hasClose: true,
    onClose: fn(),
  },
  render: ({ hasClose, onClose, ...args }: PageAlertStoryArgs) => (
    <PageFrame
      alert={<PageAlert {...args} onClose={hasClose ? onClose : undefined} />}
    />
  ),
};

export const Views: Story = {
  name: 'Все view',
  ...storySourceDoc({ previewSource: 'shown', preCode, type: 'code' }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const alert = within(canvasElement).getByRole('status', {
      name: 'Информационный баннер',
    });
    const icon = alert.querySelector(`.${pageAlertClassNames.icon}`);
    if (!icon) throw new Error('В информационном алерте нет иконки');

    const centerY = (element: Element) => {
      const { top, height } = element.getBoundingClientRect();
      return top + height / 2;
    };

    for (const text of ['Alert Title', 'Alert Description']) {
      const element = within(alert).getByText(text);
      await expect(getComputedStyle(element).fontSize).toBe('16px');
      await expect(centerY(element)).toBe(centerY(icon));
    }
  },
  render: () => (
    <Flow orientation="vertical" mainAxisGap={16}>
      <PageAlert
        view="info"
        aria-label="Информационный баннер"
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
      <PageAlert
        view="newYear"
        title="Alert Title"
        description="Alert Description"
        onClose={() => {}}
      />
      <PageAlert
        view="custom"
        title="Alert Title"
        description="Alert Description"
        onClose={() => {}}
      />
    </Flow>
  ),
};

export const NewYear: Story = {
  name: 'NewYear на странице',
  parameters: {
    ...fullscreen,
    docs: {
      source: storySourceDoc({ preCode, type: 'code' }, 'lastLevel'),
      canvas: { sourceState: 'shown' },
      description: {
        story:
          'Готовый новогодний баннер: `view="newYear"`. Иллюстрация 48px в высоту, не шире PageLayout (1920px), дальше — заливка. До 1599px — картинка 1280, с 1600px — 1920; края растворяются в заливке и не ложатся под крестик.',
      },
    },
  },
  render: () => (
    <PageFrame alert={<PageAlert view="newYear" onClose={() => {}} />} />
  ),
};
