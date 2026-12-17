import { mCls } from '@ui-kit/utils';
import type { CSSProperties } from 'react';
import { forwardRef } from 'react';

import { tourWidgetClassNames as cls } from '../TourWidget.classNames';
import { useTourWidgetContext } from '../TourWidget.context';
import styles from '../TourWidget.module.css';
import { StyledPart } from '../TourWidget.styled';
import { tourWidgetTokens as tokens } from '../TourWidget.tokens';
import type { TourWidgetBulletsProps } from '../types';
import { TourWidgetBullet } from './TourWidgetBullet';

const MAX_VISIBLE_BULLETS = 7;
const BULLET_SIZE = 8;
const BULLET_GAP = 8;
const BULLET_STEP = BULLET_SIZE + BULLET_GAP;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const getBulletsCount = (count: number) =>
  Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;

const getBulletsWidth = (count: number) =>
  count > 0 ? count * BULLET_SIZE + (count - 1) * BULLET_GAP : 0;

type BulletsStyle = CSSProperties & {
  [tokens.bulletsOffset]?: string;
  [tokens.bulletsWidth]?: string;
};

export const TourWidgetBullets = forwardRef<
  HTMLDivElement,
  TourWidgetBulletsProps
>(({ count, style, className, 'aria-label': ariaLabel, ...rest }, ref) => {
  const { activeStepIndex = 0 } = useTourWidgetContext();
  const bulletsCount = getBulletsCount(count);
  const safeActiveStepIndex = Number.isFinite(activeStepIndex)
    ? Math.floor(activeStepIndex)
    : 0;
  const activeIndex =
    bulletsCount > 0 ? clamp(safeActiveStepIndex, 0, bulletsCount - 1) : 0;
  const visibleBulletsCount = Math.min(bulletsCount, MAX_VISIBLE_BULLETS);
  const maxWindowStart = Math.max(0, bulletsCount - visibleBulletsCount);
  const windowStart =
    bulletsCount > MAX_VISIBLE_BULLETS
      ? clamp(
          activeIndex - Math.floor(MAX_VISIBLE_BULLETS / 2),
          0,
          maxWindowStart,
        )
      : 0;
  const windowEnd = windowStart + visibleBulletsCount - 1;
  const hasHiddenBefore = windowStart > 0;
  const hasHiddenAfter = windowEnd < bulletsCount - 1;
  const bulletsStyle: BulletsStyle = {
    ...style,
    [tokens.bulletsOffset]: `-${windowStart * BULLET_STEP}px`,
    [tokens.bulletsWidth]: `${getBulletsWidth(visibleBulletsCount)}px`,
  };

  return (
    <StyledPart
      ref={ref}
      className={mCls(cls.bullets, styles.bullets, className)}
      aria-label={
        ariaLabel ??
        (bulletsCount > 0
          ? `Шаг ${activeIndex + 1} из ${bulletsCount}`
          : undefined)
      }
      style={bulletsStyle}
      {...rest}
    >
      <div className={mCls(cls.bulletsTrack, styles.bulletsTrack)}>
        {Array.from({ length: bulletsCount }, (_, index) => {
          const isEdgeBullet =
            bulletsCount > MAX_VISIBLE_BULLETS &&
            ((index === windowStart && hasHiddenBefore) ||
              (index === windowEnd && hasHiddenAfter));

          return (
            <TourWidgetBullet
              key={index}
              index={index}
              active={index === activeIndex}
              className={isEdgeBullet ? cls.bulletEdge : undefined}
            />
          );
        })}
      </div>
    </StyledPart>
  );
});

TourWidgetBullets.displayName = 'TourWidget.Bullets';
