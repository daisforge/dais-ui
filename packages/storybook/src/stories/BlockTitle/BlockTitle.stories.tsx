/* eslint-disable react-hooks/rules-of-hooks */
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import {
  demoKnowledgeContentId,
  DemoKnowledgeProvider,
} from '@df-storybook/utils/usefulKnowledgeStory';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { Badge } from '@ui-kit/components/Badge';
import type {
  BlockTitleProps,
  BlockTitleSlotSizesProps,
} from '@ui-kit/components/BlockTitle';
import {
  BlockTitle,
  blockTitleClassNames,
} from '@ui-kit/components/BlockTitle';
import { Box } from '@ui-kit/components/Box';
import { Button } from '@ui-kit/components/Button';
import { Chip } from '@ui-kit/components/Chip';
import { IconButton } from '@ui-kit/components/IconButton';
import { BodyS } from '@ui-kit/components/Typography';
import { br, s } from '@ui-kit/constants';
import { IconDotsVerticalCenteredOutline, IconPlasma } from '@ui-kit/icons';
import {
  lightBackgroundPrimary,
  shadowDownSoftS,
  surfaceAccentMinor,
  surfaceInfo,
  surfaceSolidCard,
} from '@ui-kit/tokens';
import { useBreakpoint } from '@ui-kit/utils';

import { LeftPanelBlock } from './components';

const meta: Meta<BlockTitleProps> = {
  title: 'Композиции/BlockTitle',
  tags: ['!autodocs'],
  parameters: {
    docs: {
      toc: true,
    },
    layout: 'fullscreen',
  },
  component: BlockTitle,
};

export default meta;

type Story = StoryObj<BlockTitleProps>;

const renderRightActionsSlot = ({
  buttonSize,
  actionIconSize,
}: Pick<BlockTitleSlotSizesProps, 'actionIconSize'> & {
  buttonSize: 's' | 'xs' | 'xxs';
}) => (
  <div style={{ display: 'flex', gap: s.x4 }}>
    <IconButton size={buttonSize} view="secondary">
      <IconDotsVerticalCenteredOutline size={actionIconSize} color="inherit" />
    </IconButton>
    <Button size={buttonSize} view="secondary">
      Label
    </Button>
    <Button size={buttonSize} view="accent">
      Label
    </Button>
  </div>
);

const preCodeSlots = `
    import { useState } from 'react';
    import {
        Box,
        Button,
        IconButton,
        BlockTitle,
        type BlockTitleSlotSizesProps
    } from '@daisforge/ui';
     import { br, s } from '@daisforge/ui/constants';
`;

export const BlockTitleSlots: Story = {
  name: 'BlockTitle Slots',
  ...storySourceDoc({
    preCode: preCodeSlots,
  }),
  render: () => (
    <div
      style={{
        height: '100vh',
        padding: '20px',
        display: 'flex',
        backgroundColor: lightBackgroundPrimary,
      }}
    >
      {/* Компонент левой панели */}
      <LeftPanelBlock />
      <div
        style={{
          flex: 1,
          padding: s.x8,
          boxShadow: shadowDownSoftS,
          backgroundColor: surfaceSolidCard,
          borderRadius: s.x8,
        }}
      >
        <BlockTitle
          title="Title"
          description="description"
          titleSize="H5"
          /* Правая и левая иконки */
          titleLeftSlot={({ titleIconSize }: BlockTitleSlotSizesProps) => (
            <IconPlasma size={titleIconSize} />
          )}
          titleRightSlot={({ titleIconSize }: BlockTitleSlotSizesProps) => (
            <IconPlasma size={titleIconSize} />
          )}
          /* Кастомный блок сверху */
          topSlot={
            <Box
              style={{
                padding: s.x8,
                borderRadius: br.s,
                border: `1px solid ${surfaceInfo}`,
                color: surfaceInfo,
                backgroundColor: surfaceAccentMinor,
              }}
            >
              <BodyS>BlockTitle topSlot</BodyS>
            </Box>
          }
          /* Правая часть */
          rightSlot={
            <Box
              style={{
                padding: s.x8,
                borderRadius: br.s,
                border: `1px solid ${surfaceInfo}`,
                color: surfaceInfo,
                backgroundColor: surfaceAccentMinor,
                width: '200px',
              }}
            >
              <BodyS>BlockTitle rightSlot</BodyS>
            </Box>
          }
        />
      </div>
    </div>
  ),
};

const preCodeExample = `
    import { useState } from 'react';
    import {
        Box,
        Button,
        IconButton,
        BlockTitle,
        type BlockTitleSlotSizesProps
    } from '@daisforge/ui';
     import { br, s } from '@daisforge/ui/constants';
`;

export const BlockTitleExample: Story = {
  name: 'BlockTitle Example',
  ...storySourceDoc({
    preCode: preCodeExample,
  }),
  render: () => (
    <div
      style={{
        height: '100vh',
        padding: '20px',
        display: 'flex',
        backgroundColor: lightBackgroundPrimary,
      }}
    >
      {/* Компонент левой панели */}
      <LeftPanelBlock />
      <div
        style={{
          flex: 1,
          padding: s.x8,
          boxShadow: shadowDownSoftS,
          backgroundColor: surfaceSolidCard,
          borderRadius: s.x8,
        }}
      >
        <BlockTitle
          title="Страница"
          titleSize="H4"
          /* Кастомный блок сверху */
          topSlot={({ titleBadgeSize }: BlockTitleSlotSizesProps) => (
            <div style={{ display: 'flex', gap: s.x2 }}>
              <Badge
                size={titleBadgeSize}
                view="light"
                text="Обновил: 12345678"
              />
              <Badge
                size={titleBadgeSize}
                view="light"
                text="Дата изменения: 03.06.2025, 09:00"
              />
              <Chip size="xs" view="accent" text="Описание" />
            </div>
          )}
          /* Правая часть */
          rightSlot={renderRightActionsSlot}
        />
      </div>
    </div>
  ),
};

export const BlockTitleWithBadge: Story = {
  name: 'BlockTitle с Badge',
  ...storySourceDoc({
    preCode: preCodeExample,
  }),
  render: () => (
    <div
      style={{
        height: '100vh',
        padding: '20px',
        display: 'flex',
        backgroundColor: lightBackgroundPrimary,
      }}
    >
      <LeftPanelBlock />
      <div
        style={{
          flex: 1,
          padding: s.x8,
          boxShadow: shadowDownSoftS,
          backgroundColor: surfaceSolidCard,
          borderRadius: s.x8,
        }}
      >
        <BlockTitle
          title="Title"
          description="Description"
          titleRightSlot={({ titleBadgeSize }: BlockTitleSlotSizesProps) => (
            <Badge
              size={titleBadgeSize}
              view="default"
              text="Label"
              style={{ marginLeft: '12px' }}
            />
          )}
          rightSlot={renderRightActionsSlot}
        />
      </div>
    </div>
  ),
};

export const BlockTitleWithBackButton: Story = {
  name: 'BlockTitle с кнопкой назад',
  ...storySourceDoc({
    preCode: preCodeExample,
  }),
  render: () => (
    <div
      style={{
        height: '100vh',
        padding: '20px',
        display: 'flex',
        backgroundColor: lightBackgroundPrimary,
      }}
    >
      <LeftPanelBlock />
      <div
        style={{
          flex: 1,
          padding: s.x8,
          boxShadow: shadowDownSoftS,
          backgroundColor: surfaceSolidCard,
          borderRadius: s.x8,
        }}
      >
        <BlockTitle
          title="Title"
          titleSize="H3"
          description="Description"
          // eslint-disable-next-line no-alert
          onBackButtonClick={() => alert('onBackClick')}
          titleRightSlot={({ titleBadgeSize }: BlockTitleSlotSizesProps) => (
            <Badge
              size={titleBadgeSize}
              view="default"
              text="Label"
              style={{ marginLeft: '12px' }}
            />
          )}
          rightSlot={renderRightActionsSlot}
        />
      </div>
    </div>
  ),
};

export const BlockTitleWithBackButtonAndIcon: Story = {
  name: 'BlockTitle с кнопкой назад и иконкой',
  ...storySourceDoc({
    preCode: preCodeExample,
  }),
  render: () => (
    <div
      style={{
        height: '100vh',
        padding: '20px',
        display: 'flex',
        backgroundColor: lightBackgroundPrimary,
      }}
    >
      <LeftPanelBlock />
      <div
        style={{
          flex: 1,
          padding: s.x8,
          boxShadow: shadowDownSoftS,
          backgroundColor: surfaceSolidCard,
          borderRadius: s.x8,
        }}
      >
        <BlockTitle
          title="Title"
          description="Description"
          // eslint-disable-next-line no-alert
          onBackButtonClick={() => alert('onBackClick')}
          titleRightSlot={({ titleIconSize }: BlockTitleSlotSizesProps) => (
            <IconPlasma size={titleIconSize} />
          )}
          rightSlot={renderRightActionsSlot}
        />
      </div>
    </div>
  ),
};

const longTitle =
  'Отчёт по операционной эффективности подразделений за третий квартал 2025 года с разбивкой по регионам и продуктам';

export const BlockTitleWithTooltipProps: Story = {
  name: 'BlockTitle с настройкой тултипа заголовка',
  ...storySourceDoc({
    preCode: preCodeExample,
  }),
  render: ({ usefulKnowledge, rightSlot = renderRightActionsSlot }) => (
    <div
      style={{
        height: '100vh',
        padding: '20px',
        display: 'flex',
        backgroundColor: lightBackgroundPrimary,
      }}
    >
      <LeftPanelBlock />
      <div
        style={{
          flex: 1,
          padding: s.x8,
          boxShadow: shadowDownSoftS,
          backgroundColor: surfaceSolidCard,
          borderRadius: s.x8,
        }}
      >
        <BlockTitle
          title={longTitle}
          description="Наведите на заголовок — тултип ограничен по ширине и раскрывается вниз"
          /* Ограничиваем ширину тултипа и задаём его позицию */
          titleTooltipProps={{ maxWidth: '300px', placement: 'bottom-start' }}
          usefulKnowledge={usefulKnowledge}
          rightSlot={rightSlot}
        />
      </div>
    </div>
  ),
};

const usefulKnowledgeCode = `import { BlockTitle, Button, EventBusProvider, IconButton, useBreakpoint } from '@daisforge/ui';
import { s } from '@daisforge/ui/constants';
import { IconDotsVerticalCenteredOutline } from '@daisforge/ui/icons';
import type { EventBus } from '@daisforge/ui';

export function Example({ busInstance }: { busInstance: EventBus }) {
  const { down } = useBreakpoint();
  const compact = down('l');
  const compactSize = down('m') ? 'xxs' : 'xs';
  const size = compact ? compactSize : 's';

  return (
    <EventBusProvider busInstance={busInstance}>
      <BlockTitle
        title="Отчёт по операционной эффективности подразделений за третий квартал 2025 года с разбивкой по регионам и продуктам"
        description="Наведите на заголовок — тултип ограничен по ширине и раскрывается вниз"
        titleTooltipProps={{ maxWidth: '300px', placement: 'bottom-start' }}
        usefulKnowledge={{ contentId: 'demo-app-page', size, compact }}
        rightSlot={(
          <div style={{ display: 'flex', gap: s.x4 }}>
            <IconButton size={size} view="secondary">
              <IconDotsVerticalCenteredOutline size={compact ? 'xs' : 's'} color="inherit" />
            </IconButton>
            <Button size={size} view="secondary">Label</Button>
            <Button size={size} view="accent">Label</Button>
          </div>
        )}
      />
    </EventBusProvider>
  );
}`;

export const WithUsefulKnowledge: Story = {
  name: 'BlockTitle с кнопкой «Полезно знать»',
  args: { usefulKnowledge: { contentId: demoKnowledgeContentId } },
  decorators: [
    (Story, { args }) => {
      const { down } = useBreakpoint();
      const { usefulKnowledge } = args;
      const isNarrow = down('l');
      const compactSize = down('m') ? 'xxs' : 'xs';
      const size = usefulKnowledge?.size ?? (isNarrow ? compactSize : 's');

      return (
        <DemoKnowledgeProvider>
          <Story
            args={{
              ...args,
              rightSlot: () =>
                renderRightActionsSlot({
                  buttonSize: size,
                  actionIconSize: size === 's' ? 's' : 'xs',
                }),
              usefulKnowledge: usefulKnowledge && {
                ...usefulKnowledge,
                size,
                compact: usefulKnowledge.compact ?? isNarrow,
              },
            }}
          />
        </DemoKnowledgeProvider>
      );
    },
  ],
  ...storySourceDoc({ code: usefulKnowledgeCode, previewSource: 'shown' }),
  render: BlockTitleWithTooltipProps.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const knowledge = await canvas.findByRole('button', {
      name: 'Полезно знать',
    });
    const [firstAction = null] = canvas.getAllByRole('button', {
      name: 'Label',
    });

    const first = knowledge.closest(
      `.${blockTitleClassNames.rightBlock}`,
    )?.firstElementChild;

    await expect(first).toContainElement(knowledge);
    await expect(first?.nextElementSibling).toContainElement(firstAction);
  },
};
