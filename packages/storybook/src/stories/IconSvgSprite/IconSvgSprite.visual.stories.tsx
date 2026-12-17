import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconSvgSprite } from '@ui-kit/components/IconSvgSprite';
import { BodyXS } from '@ui-kit/components/Typography';
import React, { type CSSProperties, type ReactNode } from 'react';

// Размеры и цвет IconSvgSprite на одном снимке: эталон для переноса стилей
// со styled-components на CSS Modules. Спрайт встроен в страницу, чтобы снимок
// не зависел от сетевых ресурсов
const meta = {
  title: 'Organisms/IconSvgSprite',
  component: IconSvgSprite,
  tags: ['!autodocs'],
  args: { iconUrl: '#visual-sprite-{size}' },
} satisfies Meta<typeof IconSvgSprite>;

export default meta;

type Story = StoryObj<typeof meta>;

const SPRITE_SIZES = { xs: 16, s: 24, m: 36 } as const;

const Sprite = () => (
  <svg
    aria-hidden
    style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
  >
    {Object.entries(SPRITE_SIZES).map(([size, px]) => (
      <symbol
        key={size}
        id={`visual-sprite-${size}`}
        viewBox={`0 0 ${px} ${px}`}
      >
        <rect
          x={1}
          y={1}
          width={px - 2}
          height={px - 2}
          rx={px / 4}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        />
        <circle cx={px / 2} cy={px / 2} r={px / 6} fill="currentColor" />
      </symbol>
    ))}
  </svg>
);

const Case = ({ title, children }: { title: string; children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <BodyXS>{title}</BodyXS>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {children}
    </div>
  </div>
);

export const States: Story = {
  name: 'Размеры и цвет',
  render: ({ iconUrl }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Sprite />
      <Case title="Размеры xs, s (по умолчанию), m; цвет по умолчанию">
        <IconSvgSprite iconUrl={iconUrl} size="xs" />
        <IconSvgSprite iconUrl={iconUrl} />
        <IconSvgSprite iconUrl={iconUrl} size="m" />
      </Case>
      <Case title="Цвет из пропа color">
        <IconSvgSprite iconUrl={iconUrl} size="m" color="tomato" />
      </Case>
      <Case title="style потребителя перекрывает --icon-size">
        <IconSvgSprite
          iconUrl={iconUrl}
          size="m"
          style={{ '--icon-size': '3rem' } as CSSProperties}
        />
      </Case>
      <Case title="Узкий flex-контейнер: иконка не сжимается">
        <div style={{ display: 'flex', width: 80, gap: 4 }}>
          <IconSvgSprite iconUrl={iconUrl} size="m" />
          <BodyXS>Длинный текст рядом с иконкой</BodyXS>
        </div>
      </Case>
    </div>
  ),
};
