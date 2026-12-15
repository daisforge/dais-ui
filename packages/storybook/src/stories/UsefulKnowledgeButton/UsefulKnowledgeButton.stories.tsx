import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import {
  demoKnowledgeContentId,
  DemoKnowledgeProvider,
} from '@df-storybook/utils/usefulKnowledgeStory';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Divider } from '@ui-kit/components/Divider';
import { Flow } from '@ui-kit/components/Flow';
import { BodyXS } from '@ui-kit/components/Typography';
import { UsefulKnowledgeButton } from '@ui-kit/components/UsefulKnowledgeButton';
import { textSecondary } from '@ui-kit/tokens';

const meta: Meta<typeof UsefulKnowledgeButton> = {
  title: 'Локальные компоненты/UsefulKnowledgeButton',
  component: UsefulKnowledgeButton,
  tags: ['!autodocs'],
  decorators: [
    (Story) => (
      <DemoKnowledgeProvider>
        <Story />
      </DemoKnowledgeProvider>
    ),
  ],
};

export default meta;

export const Basic: StoryObj<typeof meta> = {
  name: 'Кнопка «Полезно знать»',
  args: { contentId: demoKnowledgeContentId },
  ...storySourceDoc({
    code: '<UsefulKnowledgeButton contentId="my-tasks-list" />',
    previewSource: 'shown',
  }),
};

export const Compact: StoryObj<typeof meta> = {
  name: 'Компактный вид',
  args: { contentId: demoKnowledgeContentId, compact: true },
  ...storySourceDoc({
    code: '<UsefulKnowledgeButton contentId="my-tasks-list" compact />',
    previewSource: 'shown',
  }),
};

export const Sizes: StoryObj<typeof meta> = {
  name: 'Размеры',
  args: { contentId: demoKnowledgeContentId },
  render: (args) => (
    <Flow orientation="vertical" mainAxisGap={24} alignment="start">
      {(['s', 'xs', 'xxs'] as const).map((size) => (
        <Flow key={size} orientation="vertical" mainAxisGap={8}>
          <BodyXS color={textSecondary}>Размер: {size}</BodyXS>
          <Flow mainAxisGap={16} alignment="center">
            <UsefulKnowledgeButton {...args} size={size} compact={false} />
            <Divider
              orientation="vertical"
              aria-hidden
              style={{ height: 24 }}
            />
            <UsefulKnowledgeButton {...args} size={size} compact />
          </Flow>
        </Flow>
      ))}
    </Flow>
  ),
  ...storySourceDoc({
    code: `<Flow orientation="vertical" mainAxisGap={24} alignment="start">
  {(['s', 'xs', 'xxs'] as const).map((size) => (
    <Flow key={size} orientation="vertical" mainAxisGap={8}>
      <BodyXS color={textSecondary}>Размер: {size}</BodyXS>
      <Flow mainAxisGap={16} alignment="center">
        <UsefulKnowledgeButton contentId="my-tasks-list" size={size} />
        <Divider orientation="vertical" aria-hidden style={{ height: 24 }} />
        <UsefulKnowledgeButton contentId="my-tasks-list" size={size} compact />
      </Flow>
    </Flow>
  ))}
</Flow>`,
    previewSource: 'shown',
  }),
};
