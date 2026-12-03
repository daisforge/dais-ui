import {
  EmptyState,
  emptyStateClassNames,
} from '@ui-kit/components/EmptyState';
import { RectSkeleton } from '@ui-kit/components/Skeleton';
import { br, s } from '@ui-kit/constants';
import {
  surfaceSkeletonGradient,
  surfaceTransparentSecondary,
} from '@ui-kit/tokens';
import { visuallyHiddenCss } from '@ui-kit/utils/styles/visuallyHidden';
import type { ReactNode } from 'react';
import styled, { css } from 'styled-components';

import type { ChartCardLoadOptions, ChartCardPendingState } from './types';

const LoadingAnnouncement = styled.span`
  position: absolute;
  ${visuallyHiddenCss}
`;

const Loading = styled.div`
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
`;

const LoadingLayout = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
`;

export const CardSkeletonBlock = styled(RectSkeleton).attrs({
  customGradientColor: surfaceSkeletonGradient,
  animationDuration: 1600,
})`
  flex-shrink: 0;
  background-color: ${surfaceTransparentSecondary};

  @media (prefers-reduced-motion: reduce) {
    &&::before {
      animation: none;
    }
  }
`;

export const CardSkeletonPlot = styled(CardSkeletonBlock)`
  border-radius: ${br.xs};
  max-height: 100%;
`;

export const CardSkeletonStack = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: ${s.x2};
`;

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

const ErrorState = styled(EmptyState)<{ $compact: boolean }>`
  min-width: 0;
  min-height: 0;
  flex: 1;
  overflow-wrap: anywhere;

  ${({ $compact }) =>
    $compact &&
    css`
      .${emptyStateClassNames.icon.trim()} {
        display: none;
      }

      .${emptyStateClassNames.title}, .${emptyStateClassNames.subtitle} {
        margin-bottom: ${s.x2};
      }

      .${emptyStateClassNames.buttons} {
        margin-bottom: 0;
      }
    `}
`;

export function isChartCardPending(
  props: ChartCardLoadOptions,
): props is ChartCardLoadOptions & ChartCardPendingState {
  return props.loadState === 'loading' || props.loadState === 'error';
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
      <ErrorState
        $compact={compact}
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
      <LoadingAnnouncement role="status">Загрузка данных</LoadingAnnouncement>
      <Loading aria-busy="true">
        <LoadingLayout aria-hidden="true">{children}</LoadingLayout>
      </Loading>
    </>
  );
}
