import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { BodyS, BodyXS } from '@ui-kit/components/Typography';
import { Widget } from '@ui-kit/components/Widget';
import { backgroundPrimary } from '@ui-kit/tokens';
import React, { type ReactNode, useEffect, useRef } from 'react';

// Состояния Widget на одном снимке: эталон для переноса стилей со
// styled-components на CSS Modules
const meta: Meta<typeof Widget> = {
  title: 'Layout Organisms/Widget/Визуальные тесты',
  tags: ['!autodocs'],
  component: Widget,
};

export default meta;

type Story = StoryObj<typeof Widget>;

const Case = ({ title, children }: { title: string; children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <BodyXS>{title}</BodyXS>
    {children}
  </div>
);

const Text = ({ lines = 3 }: { lines?: number }) => (
  <>
    {Array.from({ length: lines }, (_, index) => (
      <BodyS key={index}>Строка содержимого виджета {index + 1}</BodyS>
    ))}
  </>
);

const widgetSize = { width: 360, height: 280 } as const;

// Без Widget.Content прокручивается сам корень, а шапка липкая: прокрутка
// показывает, что шапка остаётся сверху с фоном
const ScrolledWidget = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = 80;
  }, []);
  return (
    <Widget ref={ref} $css={widgetSize}>
      <Widget.Header title="Без Content" onClose={() => {}} />
      <div style={{ padding: 16 }}>
        <Text lines={14} />
      </div>
    </Widget>
  );
};

export const States: Story = {
  name: 'Состояния',
  parameters: { screenshot: { capture: 'page' } },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 360px)',
        gap: 16,
        padding: 16,
        backgroundColor: backgroundPrimary,
      }}
    >
      <Case title="Разделители: dividerBottom, dividerTop, topBlock">
        <Widget $css={widgetSize}>
          <Widget.Header
            title="Заголовок"
            badge={{ text: 'Бейдж' }}
            dividerBottom
            onClose={() => {}}
          />
          <Widget.Content>
            <Text />
          </Widget.Content>
          <Widget.Footer
            dividerTop
            topBlock={<BodyXS>Верхний блок футера</BodyXS>}
            leftBlock={<Button size="s" view="secondary" text="Назад" />}
            rightBlock={<Button size="s" text="Далее" />}
          />
        </Widget>
      </Case>
      <Case title="containerType=splitView">
        <Widget containerType="splitView" $css={widgetSize}>
          <Widget.Header
            title="Сплит"
            fullScreened={false}
            toggleFullScreened={() => {}}
            onClose={() => {}}
          />
          <Widget.Content>
            <Text />
          </Widget.Content>
          <Widget.Footer rightBlock={<Button size="s" text="Сохранить" />} />
        </Widget>
      </Case>
      <Case title="containerType=modal">
        <Widget containerType="modal" $css={widgetSize}>
          <Widget.Header
            title="Модалка"
            fullScreened={false}
            toggleFullScreened={() => {}}
            onClose={() => {}}
          />
          <Widget.Content>
            <Text />
          </Widget.Content>
          <Widget.Footer rightBlock={<Button size="s" text="Сохранить" />} />
        </Widget>
      </Case>
      <Case title="Без Content: прокрутка корня, липкая шапка">
        <ScrolledWidget />
      </Case>
      <Case title="Назад, подзаголовок, titleSize, бейдж accent">
        <Widget $css={widgetSize}>
          <Widget.Header
            showBackButton
            onBackClick={() => {}}
            title="Очень длинный заголовок виджета, который переносится на вторую строку и обрезается"
            titleSize="H5"
            subTitle="Подзаголовок"
            badge={{ text: 'Бейдж', view: 'accent' }}
            rightBlock={<Widget.IconButtonDots size="xs" />}
            onClose={() => {}}
          />
          <Widget.Content>
            <Text />
          </Widget.Content>
        </Widget>
      </Case>
      <Case title="badgeMarginTop, $css частей, слот футера">
        <Widget $css={widgetSize}>
          <Widget.Header
            title="Заголовок"
            badge={{ text: 'Бейдж' }}
            badgeMarginTop={6}
            $css={{ paddingBottom: 24 }}
          />
          <Widget.Content $css={{ backgroundColor: backgroundPrimary }}>
            <Text />
          </Widget.Content>
          <Widget.Footer $css={{ justifyContent: 'center' }}>
            <BodyXS>Произвольный футер</BodyXS>
          </Widget.Footer>
        </Widget>
      </Case>
    </div>
  ),
};
