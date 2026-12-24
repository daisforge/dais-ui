import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { Flow } from '@ui-kit/components/Flow';
import {
  PageAlert,
  pageAlertClassNames,
  type PageAlertProps,
} from '@ui-kit/components/PageAlert';
import { SplitView, splitViewClassNames } from '@ui-kit/components/SplitView';
import { br, s } from '@ui-kit/constants';
import { PAGE_ALERT_HEIGHT_VAR } from '@ui-kit/constants/pageAlert';
import { PageLayout } from '@ui-kit/layouts/PageLayout';
import { backgroundPrimary, surfaceSolidCard } from '@ui-kit/tokens';
import { useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import styled from 'styled-components';

import { PageFrame } from './PageFrame';

/* hasClose — свойство из Figma: в коде кнопку показывает переданный onClose. */
type PageAlertStoryArgs = PageAlertProps & { hasClose: boolean };

const meta: Meta<PageAlertStoryArgs> = {
  title: 'Layout Organisms/PageAlert',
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
    snow: {
      description: 'Падающий снег, только для `view="newYear"`',
      control: 'boolean',
    },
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
    snow: true,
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
          'Готовый новогодний баннер: `view="newYear"`. Иллюстрация 48px в высоту, не шире PageLayout (1920px), дальше — заливка. До 1599px — картинка 1280, с 1600px — 1920; края растворяются в заливке и не ложатся под крестик. По умолчанию около минуты идёт снег: три слоя разной скорости и размера, анимация только `transform`. `snow={false}` его выключает.',
      },
    },
  },
  render: () => (
    <PageFrame alert={<PageAlert view="newYear" onClose={() => {}} />} />
  ),
};

function OpenedExample() {
  const [opened, setOpened] = useState(true);
  const [newYear, setNewYear] = useState(false);
  const close = () => setOpened(false);

  return (
    <Flow orientation="vertical" mainAxisGap={16}>
      <Flow mainAxisGap={8}>
        <Button
          view="secondary"
          size="s"
          text={opened ? 'Скрыть алерт' : 'Показать алерт'}
          onClick={() => setOpened((value) => !value)}
        />
        <Button
          view="secondary"
          size="s"
          text={
            newYear ? 'Сменить на плановые работы' : 'Сменить на новогодний'
          }
          onClick={() => setNewYear((value) => !value)}
        />
      </Flow>
      <PageFrame
        alert={
          newYear ? (
            <PageAlert opened={opened} view="newYear" onClose={close} />
          ) : (
            <PageAlert
              opened={opened}
              view="warning"
              title="Плановые работы"
              description="Сервис будет недоступен 10 августа с 9:00 до 10:00 мск"
              onClose={close}
            />
          )
        }
      />
    </Flow>
  );
}

export const Opened: Story = {
  name: 'Управление показом',
  parameters: {
    ...fullscreen,
    docs: {
      source: storySourceDoc(
        {
          preCode: `
import { Button, Flow, PageAlert } from '@daisforge/ui';
import { useState } from 'react';

import { PageFrame } from './PageFrame';

${getFuncAsString(
  'packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx',
  'OpenedExample',
)}
`,
        },
        'lastLevel',
      ),
      canvas: { sourceState: 'shown' },
      description: {
        story:
          'С `opened` алерт сам задаёт на `html` переменную `--global-page-alert-height`: 48px у открытого, 0px у закрытого. Высота меняется анимацией, после закрытия алерт не рендерится. Вторая кнопка переключает вид на `newYear` и обратно.',
      },
    },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const rootHeight = () =>
      document.documentElement.style.getPropertyValue(PAGE_ALERT_HEIGHT_VAR);
    await expect(rootHeight()).toBe('48px');

    await userEvent.click(canvas.getByRole('button', { name: 'Закрыть' }));
    await expect(rootHeight()).toBe('0px');
    await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());

    await userEvent.click(
      canvas.getByRole('button', { name: 'Показать алерт' }),
    );
    await expect(canvas.getByRole('alert')).toBeTruthy();
    await expect(rootHeight()).toBe('48px');
    // Скриншот снимается после анимации открытия.
    await waitFor(() =>
      expect(document.documentElement.getAnimations()).toHaveLength(0),
    );
  },
  render: () => <OpenedExample />,
};

/* В приложении шапка и алерт fixed. В story — absolute внутри страницы,
   чтобы не перекрывать Docs. */
const LayoutPage = styled.div`
  --global-header-height: 72px;
  position: relative;
  background: ${backgroundPrimary};
`;

const LayoutHeader = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: var(--global-header-height);
  background: ${surfaceSolidCard};
`;

const LayoutAlert = styled.div`
  position: absolute;
  top: var(--global-header-height);
  right: 0;
  left: 0;
  z-index: 1;
`;

const LayoutBlock = styled.div`
  height: ${s.x60};
  border-radius: ${br.m};
  background: ${surfaceSolidCard};
`;

function LayoutExample() {
  return (
    <LayoutPage>
      <LayoutHeader />
      <LayoutAlert>
        <PageAlert
          opened
          view="warning"
          title="Плановые работы"
          description="Сервис будет недоступен 10 августа с 9:00 до 10:00 мск"
        />
      </LayoutAlert>
      <PageLayout minHeight="auto">
        <SplitView
          data-testid="split-view"
          mainContent={<LayoutBlock />}
          sidebar={{ isOpened: true, content: <LayoutBlock /> }}
        />
      </PageLayout>
    </LayoutPage>
  );
}

const ROOT_FONT_SIZE = '20px';

const resetRootFontSize = () => {
  document.documentElement.style.removeProperty('font-size');
};

export const WithLayout: Story = {
  name: 'Отступы PageLayout и SplitView',
  parameters: {
    ...fullscreen,
    docs: {
      description: {
        story:
          'Шапка и алерт стоят поверх страницы, как fixed в приложении. `PageLayout` с отступом по умолчанию и sticky-сайдбар `SplitView` начинаются сразу под алертом: к высоте шапки прибавляется `--global-page-alert-height`. Высота алерта — 48px при любом шрифте браузера: play-сценарий проверяет стыки при шрифте 20px и возвращает обычный шрифт.',
      },
    },
  },
  // Шрифт меняет только play: в Docs он не запускается. Если play упал до
  // возврата шрифта, сброс — перед следующей story в том же окне.
  beforeEach: () => resetRootFontSize,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    document.documentElement.style.fontSize = ROOT_FONT_SIZE;
    const canvas = within(canvasElement);
    const alert = canvas.getByRole('alert');
    const splitView = canvas.getByTestId('split-view');
    const pageLayout = splitView.parentElement;
    const sidebar = splitView.querySelector(
      `.${splitViewClassNames.sidebarBlock}`,
    );
    if (!pageLayout || !sidebar) throw new Error('Нет PageLayout или сайдбара');
    const top = (element: Element) =>
      element.getBoundingClientRect().top -
      canvasElement.getBoundingClientRect().top;
    const px = (value: string) => Number.parseFloat(value);

    // Крупный шрифт не растягивает алерт: высота совпадает с переменной.
    await expect(alert.getBoundingClientRect().height).toBe(48);
    await expect(
      document.documentElement.style.getPropertyValue(PAGE_ALERT_HEIGHT_VAR),
    ).toBe('48px');

    const offset = top(alert) + alert.getBoundingClientRect().height;
    await expect(offset).toBe(72 + 48);
    // Контент PageLayout начинается сразу под алертом, без нахлёста.
    await expect(px(getComputedStyle(pageLayout).paddingTop)).toBe(offset);
    await expect(top(splitView)).toBe(offset);
    // Sticky-сайдбар прилипает под алертом.
    await expect(px(getComputedStyle(sidebar).top)).toBe(offset);

    // Проверка прошла: story и скриншот — с обычным шрифтом.
    resetRootFontSize();
  },
  render: () => <LayoutExample />,
};
