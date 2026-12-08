import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Button } from '@ui-kit/components/Button';
import { Flow } from '@ui-kit/components/Flow';
import { PageAlert, type PageAlertProps } from '@ui-kit/components/PageAlert';
import { PageTitle } from '@ui-kit/components/PageTitle';
import { Typography } from '@ui-kit/components/Typography';
import { s } from '@ui-kit/constants';
import { surfaceTransparentAccent, textAccent } from '@ui-kit/tokens';
import { useState } from 'react';

import newYearImage from './images/new-year.webp';

const meta: Meta<PageAlertProps> = {
  title: 'Локальные компоненты/PageAlert',
  tags: ['!autodocs'],
  component: PageAlert,
  argTypes: {
    view: {
      control: 'select',
      options: ['info', 'positive', 'negative', 'warning', 'custom'],
    },
    title: { control: 'text' },
    description: { control: 'text' },
    backgroundImage: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<PageAlertProps>;

const preCode = `
import { PageAlert } from '@daisforge/ui';

`;

const longTitle =
  'Сервис «Пилоты» временно недоступен временно недоступен временно недоступен временно недоступен';
const longDescription =
  'Работы по устранению неполадок уже идут. Срок восстановления работы сервиса 10 августа в 9:00 мск';

export const Default: Story = {
  name: 'PageAlert',
  ...storySourceDoc({ previewSource: 'shown', preCode, type: 'code' }),
  args: {
    view: 'info',
    title: 'Alert Title',
    description: 'Alert Description',
    onClose: fn(),
  },
};

export const WithoutClose: Story = {
  name: 'Без кнопки закрытия',
  ...storySourceDoc({ previewSource: 'shown', preCode }),
  render: () => (
    <PageAlert title="Alert Title" description="Alert Description" />
  ),
};

export const WithoutTitle: Story = {
  name: 'Без заголовка',
  ...storySourceDoc({ previewSource: 'shown', preCode }),
  render: () => (
    <PageAlert description="Alert Description" onClose={() => {}} />
  ),
};

export const WithoutDescription: Story = {
  name: 'Без описания',
  ...storySourceDoc({ previewSource: 'shown', preCode }),
  render: () => <PageAlert title="Alert Title" onClose={() => {}} />,
};

export const LongText: Story = {
  name: 'Длинный текст (190 символов)',
  ...storySourceDoc({ previewSource: 'shown', preCode }),
  render: () => (
    <PageAlert
      view="info"
      title={longTitle}
      description={longDescription}
      onClose={() => {}}
    />
  ),
};

export const Views: Story = {
  name: 'Все view',
  ...storySourceDoc({ previewSource: 'shown', preCode }),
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
  ...storySourceDoc({
    previewSource: 'shown',
    preCode: `
import { PageAlert } from '@daisforge/ui';
import newYearImage from './images/new-year.webp';

`,
  }),
  render: () => (
    <PageAlert
      view="custom"
      backgroundImage={newYearImage}
      title="С Новым годом!"
      description="Желаем успехов в новом году"
      onClose={() => {}}
    />
  ),
};

/* Цветные блоки обозначают хедер платформы и области страницы, как в макете. */
const placeholderStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 40,
  background: surfaceTransparentAccent,
};

function OnPageExample() {
  const [opened, setOpened] = useState(true);

  return (
    <div>
      <div style={placeholderStyle}>
        <Typography variant="BodyM" color={textAccent}>
          Header
        </Typography>
      </div>
      {opened && (
        <PageAlert
          view="positive"
          title="Alert Title"
          description="Alert Description"
          onClose={() => setOpened(false)}
        />
      )}
      <div style={{ padding: `${s.x8} ${s.x16}` }}>
        <PageTitle
          title="Заголовок страницы"
          rightSlot={
            opened ? undefined : (
              <Button size="s" view="secondary" onClick={() => setOpened(true)}>
                Показать алерт
              </Button>
            )
          }
        />
      </div>
    </div>
  );
}

export const OnPage: Story = {
  name: 'Под хедером страницы',
  ...storySourceDoc({
    previewSource: 'shown',
    type: 'code',
    code: `
import { PageAlert, PageTitle } from '@daisforge/ui';
import { useState } from 'react';

function Page() {
  const [opened, setOpened] = useState(true);

  return (
    <>
      <Header />
      {opened && (
        <PageAlert
          view="positive"
          title="Alert Title"
          description="Alert Description"
          onClose={() => setOpened(false)}
        />
      )}
      <PageContent>
        <PageTitle title="Заголовок страницы" />
      </PageContent>
    </>
  );
}
`,
  }),
  render: () => <OnPageExample />,
};
