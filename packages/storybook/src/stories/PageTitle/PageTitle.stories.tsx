/* eslint-disable no-alert */
/* eslint-disable react/jsx-boolean-value */
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import {
  checkKnowledgeActionOrder,
  demoKnowledgeContentId,
  DemoKnowledgeProvider,
} from '@df-storybook/utils/usefulKnowledgeStory';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { Badge } from '@ui-kit/components/Badge';
import { Button } from '@ui-kit/components/Button';
import { Flow } from '@ui-kit/components/Flow';
import type {
  PageTitleProps,
  PageTitleSlotSizesProps,
} from '@ui-kit/components/PageTitle';
import { PageTitle } from '@ui-kit/components/PageTitle';
import { useBreakpoint } from '@ui-kit/utils';

const meta: Meta<PageTitleProps> = {
  title: 'Композиции/PageTitle',
  tags: ['!autodocs'],
  component: PageTitle,
};

export default meta;

type Story = StoryObj<PageTitleProps>;

const preCode = `
import { PageTitle } from '@daisforge/ui';
import { Badge, Button, Flow, IconButton } from '@daisforge/ui';
import { IconPlus } from '@daisforge/ui/icons';
import type { PageTitleSlotSizesProps } from '@daisforge/ui';

`;

/**
 * #####ℹ️ Для просмотра примера нажми `Show code`.
 */
export const Default: Story = {
  name: 'PageTitle',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode,
  }),
  render: ({ usefulKnowledge }) => (
    <PageTitle
      breadcrumbs={{
        items: [
          { title: 'Главная', href: '#' },
          { title: 'Раздел', href: '#' },
          { title: 'Страница' },
        ],
      }}
      showBackButton
      onBackClick={() => alert('onBackClick')}
      title="Заголовок страницы"
      subtitle="Описание страницы или подзаголовок"
      usefulKnowledge={usefulKnowledge}
      rightSlot={
        <Flow mainAxisGap={8}>
          <Button size="s" view="secondary">
            Действие 1
          </Button>
          <Button size="s" view="accent">
            Действие 2
          </Button>
        </Flow>
      }
    />
  ),
};

const usefulKnowledgeCode = `import { Button, EventBusProvider, Flow, PageTitle } from '@daisforge/ui';
import type { EventBus } from '@daisforge/ui';

export function Example({ busInstance, compact }: { busInstance: EventBus; compact?: boolean }) {
  return (
    <EventBusProvider busInstance={busInstance}>
      <PageTitle
        breadcrumbs={{
          items: [
            { title: 'Главная', href: '#' },
            { title: 'Раздел', href: '#' },
            { title: 'Страница' },
          ],
        }}
        showBackButton
        onBackClick={() => alert('onBackClick')}
        title="Заголовок страницы"
        subtitle="Описание страницы или подзаголовок"
        usefulKnowledge={{ contentId: 'demo-app-page', compact }}
        rightSlot={(
          <Flow mainAxisGap={8}>
            <Button size="s" view="secondary">Действие 1</Button>
            <Button size="s" view="accent">Действие 2</Button>
          </Flow>
        )}
      />
    </EventBusProvider>
  );
}`;

export const WithUsefulKnowledge: Story = {
  name: 'PageTitle с кнопкой «Полезно знать»',
  args: { usefulKnowledge: { contentId: demoKnowledgeContentId } },
  decorators: [
    function WithAdaptiveKnowledge(Story, { args }) {
      const { down } = useBreakpoint();
      const { usefulKnowledge } = args;

      return (
        <DemoKnowledgeProvider>
          <Story
            args={{
              ...args,
              usefulKnowledge: usefulKnowledge && {
                ...usefulKnowledge,
                compact: usefulKnowledge.compact ?? down('l'),
              },
            }}
          />
        </DemoKnowledgeProvider>
      );
    },
  ],
  ...storySourceDoc({ code: usefulKnowledgeCode, previewSource: 'shown' }),
  render: Default.render,
  play: async ({ canvasElement }) => {
    await checkKnowledgeActionOrder({ canvasElement }, 'Действие 1');
    const canvas = within(canvasElement);
    const knowledge = canvas.getByRole('button', { name: 'Полезно знать' });
    const action = canvas.getByRole('button', { name: 'Действие 1' });

    await expect(knowledge.parentElement).toContainElement(action);
  },
};

export const WithTitleSlot: Story = {
  name: 'PageTitle с кастомным слотом',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode,
  }),
  render: () => (
    <PageTitle
      breadcrumbs={{
        items: [{ title: 'Главная', href: '#' }, { title: 'Раздел' }],
      }}
      showBackButton
      onBackClick={() => alert('onBackClick')}
      title="Заголовок"
      subtitle="Длинное описание страницы, шире заголовка: слот стоит сразу за заголовком"
      titleSlot={<Badge size="m" view="default" text="Черновик" />}
      rightSlot={({ buttonSize }: PageTitleSlotSizesProps) => (
        <Flow mainAxisGap={8}>
          <Button size={buttonSize} view="secondary">
            Отмена
          </Button>
          <Button size={buttonSize} view="accent">
            Сохранить
          </Button>
        </Flow>
      )}
    />
  ),
};

export const WithoutBreadcrumbs: Story = {
  name: 'PageTitle без breadcrumbs',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode,
  }),
  render: () => (
    <PageTitle
      title="Заголовок страницы"
      subtitle="Описание страницы или подзаголовок"
      rightSlot={({ buttonSize }: PageTitleSlotSizesProps) => (
        <Flow mainAxisGap={8}>
          <Button size={buttonSize} view="secondary">
            Действие 1
          </Button>
          <Button size={buttonSize} view="accent">
            Действие 2
          </Button>
        </Flow>
      )}
    />
  ),
};

export const LongTitle: Story = {
  name: 'PageTitle с длинным заголовком',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode,
  }),
  render: () => (
    <PageTitle
      breadcrumbs={{
        items: [
          { title: 'Главная', href: '#' },
          { title: 'Раздел', href: '#' },
          { title: 'Страница' },
        ],
      }}
      title="Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip"
      subtitle="Описание страницы или подзаголовок"
      titleTypographyProps={{
        tooltipText:
          'Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip',
        lines: 1,
        bold: true,
      }}
      rightSlot={({ buttonSize }: PageTitleSlotSizesProps) => (
        <Flow mainAxisGap={8}>
          <Button size={buttonSize} view="secondary">
            Действие 1
          </Button>
          <Button size={buttonSize} view="accent">
            Действие 2
          </Button>
        </Flow>
      )}
    />
  ),
};
