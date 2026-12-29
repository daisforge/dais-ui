import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { MassActionsStatic } from '@ui-kit/components/MassActionsStatic';
import { BodyXS } from '@ui-kit/components/Typography';
import React, { type ReactNode } from 'react';

// Позиционирование и видимость MassActionsStatic на одном снимке: эталон для
// переноса стилей со styled-components на CSS Modules
const meta = {
  title: 'Organisms/MassActions/MassActionsStatic',
  component: MassActionsStatic,
  tags: ['!autodocs'],
  args: { children: null },
} satisfies Meta<typeof MassActionsStatic>;

export default meta;

type Story = StoryObj<typeof meta>;

const Actions = ({ count = 3 }: { count?: number }) =>
  Array.from({ length: count }, (_, index) => (
    <Button key={index} size="s" view="secondary">
      Действие {index + 1}
    </Button>
  ));

const Frame = ({ title, children }: { title: string; children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <BodyXS>{title}</BodyXS>
    <div
      style={{
        position: 'relative',
        minHeight: 96,
        padding: 8,
        border: '1px dashed gray',
      }}
    >
      {children}
    </div>
  </div>
);

export const States: Story = {
  name: 'Позиции и видимость',
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 420px)',
        gap: 16,
      }}
    >
      <Frame title="absolute (по умолчанию): прижат к низу контейнера">
        <MassActionsStatic>
          <Actions />
        </MassActionsStatic>
      </Frame>
      <Frame title="static: в потоке, между блоками">
        <BodyXS>Текст до</BodyXS>
        <MassActionsStatic position="static">
          <Actions />
        </MassActionsStatic>
        <BodyXS>Текст после</BodyXS>
      </Frame>
      <Frame title="relative, show=false: скрыт, место сохраняется">
        <BodyXS>Текст до</BodyXS>
        <MassActionsStatic position="relative" show={false}>
          <Actions />
        </MassActionsStatic>
        <BodyXS>Текст после</BodyXS>
      </Frame>
      <Frame title="relative, show=true, animate=false">
        <MassActionsStatic position="relative" show animate={false}>
          <Actions />
        </MassActionsStatic>
      </Frame>
      <Frame title="static: много действий, горизонтальная прокрутка">
        <MassActionsStatic position="static">
          <Actions count={8} />
        </MassActionsStatic>
      </Frame>
      <Frame title="static: style потребителя">
        <MassActionsStatic
          position="static"
          style={{ padding: 4, borderRadius: 4 }}
        >
          <Actions count={1} />
        </MassActionsStatic>
      </Frame>
    </div>
  ),
};
