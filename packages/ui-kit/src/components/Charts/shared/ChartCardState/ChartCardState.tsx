import { EmptyState } from '@ui-kit/components/EmptyState';
import { RectSkeleton } from '@ui-kit/components/Skeleton';
import { s } from '@ui-kit/constants';
import { utilityClassNames } from '@ui-kit/styles/utilities';
import { surfaceSkeletonGradient } from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import {
  type ComponentPropsWithoutRef,
  type ElementRef,
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from 'react';

import type { ChartCardPendingState } from '../../model/cardLoadState';
import styles from './ChartCardState.module.css';

export type CardSkeletonBlockProps = ComponentPropsWithoutRef<
  typeof RectSkeleton
>;

/** Блок скелетона карточки: цвет и анимация общие для всех карточек. */
export const CardSkeletonBlock = forwardRef<
  ElementRef<typeof RectSkeleton>,
  CardSkeletonBlockProps
>(({ className, ...rest }, ref) => (
  <RectSkeleton
    ref={ref}
    {...rest}
    className={mCls(styles.block, className)}
    // Как в .attrs sc-версии: цвет и длительность не меняются пропсами
    customGradientColor={surfaceSkeletonGradient}
    animationDuration={1600}
  />
));

CardSkeletonBlock.displayName = 'CardSkeletonBlock';

/** Скелетон графика: блок со скруглением области графика. */
export const CardSkeletonPlot = forwardRef<
  ElementRef<typeof RectSkeleton>,
  CardSkeletonBlockProps
>(({ className, ...rest }, ref) => (
  <CardSkeletonBlock
    ref={ref}
    {...rest}
    className={mCls(styles.plot, className)}
  />
));

CardSkeletonPlot.displayName = 'CardSkeletonPlot';

/** Колонка блоков скелетона с отступом s.x2. */
export const CardSkeletonStack = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...rest }, ref) => (
  <div ref={ref} {...rest} className={mCls(styles.stack, className)} />
));

CardSkeletonStack.displayName = 'CardSkeletonStack';

export function CardSkeletonHeading({
  period,
  compact,
}: {
  period?: boolean;
  compact?: boolean;
}) {
  return (
    <>
      <CardSkeletonBlock
        data-chart-placeholder="title"
        width="58%"
        height={compact ? s.x8 : s.x10}
      />
      {period && (
        <CardSkeletonBlock
          data-chart-placeholder="header-period"
          width="24%"
          height={compact ? s.x8 : s.x12}
        />
      )}
    </>
  );
}

export function ChartCardState({
  loadState,
  onRetry,
  children,
  compact = false,
}: ChartCardPendingState & {
  onRetry?: () => void;
  children: ReactNode;
  compact?: boolean;
}) {
  if (loadState === 'error') {
    return (
      <EmptyState
        className={mCls(styles.error, compact && styles.compact)}
        centered
        size="s"
        variant="no-content"
        title={<span role="alert">Не удалось загрузить</span>}
        subtitle="Проверьте соединение и повторите"
        buttons={
          onRetry && [
            {
              type: 'button',
              props: {
                type: 'button',
                view: 'secondary',
                text: 'Обновить',
                onClick: () => onRetry(),
              },
            },
          ]
        }
      />
    );
  }

  return (
    <>
      <span
        className={mCls(styles.announcement, utilityClassNames.visuallyHidden)}
        role="status"
      >
        Загрузка данных
      </span>
      <div className={styles.loading} aria-busy="true">
        <div className={styles.loadingLayout} aria-hidden="true">
          {children}
        </div>
      </div>
    </>
  );
}
