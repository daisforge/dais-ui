import { mCls } from '@ui-kit/utils';
import { type CSSProperties, forwardRef, type HTMLAttributes } from 'react';

import { cardGlowPercent } from './cardGlow';
import styles from './ChartCardRoot.module.css';

type CssVariables = Record<`--${string}`, string>;

export type ChartCardGlowSpace = 'oklab' | 'oklch';

export interface ChartCardRootProps extends HTMLAttributes<HTMLElement> {
  /** Цвет свечения: токен, CSS-переменная или цвет. По умолчанию dataBlue. */
  cardAccent?: string;
  /** Сила свечения от 0 до 1. @default 0.35 */
  glow?: number;
  /** Непрозрачный фон под прозрачным слоем карточки. @default false */
  solid?: boolean;
  /** Пространство смешения цвета свечения. @default 'oklab' */
  glowSpace?: ChartCardGlowSpace;
  /** Растянуть на ширину и высоту контейнера. @default false */
  stretch?: boolean;
}

/** Корень аналитической карточки — article с фоном, скруглением и свечением. */
export const ChartCardRoot = forwardRef<HTMLElement, ChartCardRootProps>(
  (
    {
      cardAccent,
      glow,
      solid = false,
      glowSpace = 'oklab',
      stretch = false,
      className,
      style,
      ...rest
    },
    ref,
  ) => {
    const variables: CssVariables = {
      '--chart-card-glow': `${cardGlowPercent(glow)}%`,
    };
    if (cardAccent !== undefined) variables['--chart-card-accent'] = cardAccent;
    // Стиль потребителя идёт после переменных: инлайн-стиль сильнее значений
    // из пропсов
    const rootStyle: CSSProperties = { ...variables, ...style };

    return (
      <article
        ref={ref}
        {...rest}
        className={mCls(styles.root, className)}
        data-glow-space={glowSpace}
        data-solid={solid || undefined}
        data-stretch={stretch || undefined}
        style={rootStyle}
      />
    );
  },
);

ChartCardRoot.displayName = 'ChartCardRoot';
