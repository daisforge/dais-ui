import {
  ellipsis,
  partButton,
} from '@ui-kit/components/Charts/shared/CompositionCard/styled';
import { br, s } from '@ui-kit/constants';
import {
  inverseTextPrimary,
  surfaceSolidCard,
  surfaceSolidDefault,
  surfaceTransparentSecondary,
  textPrimary,
  textSecondary,
  textXS,
} from '@ui-kit/tokens';
import { visuallyHiddenCss } from '@ui-kit/utils/styles/visuallyHidden';
import { Sector } from 'recharts';
import styled, { css } from 'styled-components';

export const ChartBody = styled.div`
  position: relative;
  height: 100%;
  font-variant-numeric: tabular-nums;
`;

export const RingBox = styled.div<{ $size: number; $offset?: number }>`
  position: relative;
  flex: none;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  margin-left: ${({ $offset = 0 }) => $offset}px;

  .recharts-surface {
    overflow: visible;
  }
`;

export const Arc = styled(Sector)`
  transition: fill 160ms ease-out;
`;

export const Percentage = styled.text<{ $hidden: boolean }>`
  font-size: 12px;
  fill: ${({ $hidden }) => ($hidden ? 'transparent' : textSecondary)};
  cursor: pointer;
  pointer-events: all;
`;

export const Bubble = styled.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${surfaceSolidDefault};
  }

  text {
    fill: ${inverseTextPrimary};
  }
`;

export const ChartCenter = styled.svg`
  position: absolute;
  max-height: 100%;
  inset: 0;
  pointer-events: none;
`;

export const CenterLine = styled.tspan<{ $large: boolean }>`
  letter-spacing: ${({ $large }) => ($large ? '-0.02em' : 'normal')};
`;

export const Caption = styled.div`
  ${textXS}
  ${ellipsis}
  letter-spacing: normal;
  color: ${textSecondary};
  font-weight: 400;
`;

export const Value = styled.div`
  ${ellipsis}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`;

export const RowLayout = styled.div<{ $gap: 16 | 20 }>`
  display: flex;
  height: 100%;
  gap: ${({ $gap }) => ($gap === 16 ? s.x8 : s.x10)};
`;

// Подложка выбранного пункта выходит в поле карточки, а числа встают
// по правому краю шапки, вровень с бейджем периода.
export const Legend = styled.div<{ $top?: number; $bottom?: number }>`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  margin-right: calc(-1 * ${s.x3});
  justify-content: ${({ $top }) => ($top === undefined ? 'center' : 'start')};
  padding-top: ${({ $top = 0 }) => $top}px;
  padding-bottom: ${({ $bottom = 0 }) => $bottom}px;
`;

export const CompactHeader = styled.div`
  display: flex;
  gap: ${s.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`;

export const CompactLegend = styled.div`
  margin-top: ${s.x3};
  width: calc(100% - ${s.x20});
  max-height: min(100px, calc(100% - 80px - ${s.x3}));
  overflow: auto;
`;

export const LegendItem = styled.button<{
  $active: boolean;
  $sums: boolean;
  $compact?: boolean;
}>`
  ${partButton}
  display: flex;
  gap: ${({ $compact }) => ($compact ? s.x3 : s.x4)};
  align-items: center;
  height: ${({ $sums }) => ($sums ? '22px' : '20px')};
  width: 100%;
  padding: 0 ${s.x3};
  border-radius: ${br.xs};
  background: ${({ $active }) =>
    $active ? surfaceTransparentSecondary : 'transparent'};
  color: ${textPrimary};
  ${textXS}
  letter-spacing: normal;
  line-height: 1.3;

  i {
    ${({ $compact }) =>
      !$compact &&
      css`
        width: 10px;
        height: 10px;
        border-radius: ${br.xxs};
      `}
  }
`;

export const Name = styled.span<{ $active: boolean; $compact?: boolean }>`
  ${ellipsis}
  position: relative;
  flex: 1;
  color: ${({ $active, $compact }) =>
    $compact && !$active ? textSecondary : textPrimary};
  font-weight: ${({ $active, $compact }) => ($active && !$compact ? 600 : 400)};
`;

export const Share = styled.b<{ $width?: number }>`
  flex: none;
  font-weight: 600;
  ${({ $width }) =>
    $width != null &&
    css`
      width: ${$width}px;
      font-size: 14px;
      text-align: right;
    `}
`;

export const Sum = styled.span`
  min-width: 30px;
  text-align: right;
  color: ${textSecondary};
`;

export const KeyboardButton = styled.button`
  ${partButton}
  ${textXS}
  ${ellipsis}
  position: absolute;
  z-index: 1;
  bottom: 0;
  left: 0;
  max-width: calc(100% - ${s.x20});
  padding: 3px ${s.x3};
  border-radius: ${br.xxs};
  background: ${surfaceSolidCard};

  &:not(:focus-visible) {
    ${visuallyHiddenCss}
  }
`;
