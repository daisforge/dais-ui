import { chartPointerFocus } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import { br, s } from '@ui-kit/constants';
import {
  bodyM,
  bodyMBold,
  bodyMMedium,
  bodyS,
  bodySBold,
  onDarkTextPrimary,
  surfaceTransparentCard,
  surfaceTransparentSecondary,
  textPrimary,
  textSecondary,
  textXS,
} from '@ui-kit/tokens';
import styled, { css } from 'styled-components';

export const colorMix = (color: string, percent: number) =>
  `color-mix(in oklch, ${color} ${Math.round(percent)}%, transparent)`;

export const Card = styled.article<{
  $compact: boolean;
  $hasPeriodSelect: boolean;
  $width: number;
  $radius?: number;
  $color: string;
  $glow: number;
}>`
  ${chartPointerFocus}
  --chart-card-glow: ${({ $glow }) => $glow}%;
  ${css(bodyM)}
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: ${({ $width }) => $width}px;
  height: ${({ $compact }) => ($compact ? 120 : 250)}px;
  padding: ${({ $compact }) => ($compact ? s.x6 : s.x8)} ${s.x8};
  border-radius: ${({ $radius }) => ($radius == null ? br.l : `${$radius}px`)};
  background-color: ${surfaceTransparentCard};
  background-image: radial-gradient(
    120% 90% at 100% 100%,
    color-mix(
      in oklch,
      ${({ $color }) => $color} var(--chart-card-glow),
      transparent
    ),
    transparent 62%
  );
  color: ${textPrimary};
  font-variant-numeric: tabular-nums;
  letter-spacing: normal;
  overflow: ${({ $hasPeriodSelect }) =>
    $hasPeriodSelect ? 'visible' : 'hidden'};

  ${({ $compact }) =>
    $compact &&
    css`
      justify-content: space-between;
      gap: ${s.x3};
    `}
`;

export const Header = styled.header<{ $compact?: boolean }>`
  display: flex;
  align-items: ${({ $compact }) => ($compact ? 'center' : 'flex-start')};
  justify-content: space-between;
  gap: ${s.x4};
`;

export const Title = styled.h4<{ $compact?: boolean }>`
  ${({ $compact }) => css($compact ? bodySBold : bodyMBold)}
  display: -webkit-box;
  min-width: 0;
  margin: 0;
  margin-inline-end: auto;
  letter-spacing: normal;
  overflow: hidden;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`;

export const Caption = styled.p`
  ${css(textXS)}
  margin: 0;
  color: ${textSecondary};
  letter-spacing: normal;
`;

export const Subtitle = styled(Caption)`
  margin-top: calc(${s.x4} + ${s.x1});
`;

export const CompactSummary = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${s.x4};
`;

export const SummaryText = styled.div`
  min-width: 0;

  ${Caption} {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const ValueRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${s.x4};
`;

export const Unit = styled.span<{ $large?: boolean; $percent: boolean }>`
  ${({ $large }) => css($large ? bodyM : bodyS)}
  margin-left: ${({ $percent }) => ($percent ? '1px' : '5px')};
  color: ${textSecondary};
  letter-spacing: normal;
  line-height: inherit;
`;

export const Value = styled.div<{ $size: number; $lineHeight: number }>`
  white-space: nowrap;
  letter-spacing: -0.02em;
  font-size: ${({ $size }) => $size}px;
  line-height: ${({ $lineHeight }) => $lineHeight}px;
`;

export const NoData = styled.div<{ $compact?: boolean }>`
  ${css(bodyM)}
  color: ${textSecondary};
  letter-spacing: normal;
  ${({ $compact }) => ($compact ? 'line-height: 34px;' : 'text-align: center;')}
`;

export const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  min-height: 0;
`;

export const Footer = styled.footer`
  ${css(textXS)}
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${s.x6};
  padding-top: ${s.x4};
  color: ${textSecondary};
  letter-spacing: normal;
`;

const button = css`
  border: 0;
  padding: 0;
  margin: 0;
  flex: none;

  &:is(button) {
    cursor: pointer;
  }
`;

export const Open = styled.button<{
  $compact: boolean;
  $color: string;
  $glow: number;
}>`
  ${button}
  display: grid;
  place-items: center;
  width: ${({ $compact }) => ($compact ? 28 : 32)}px;
  height: ${({ $compact }) => ($compact ? 28 : 32)}px;
  border-radius: 50%;
  color: ${({ $compact, $color }) => ($compact ? $color : onDarkTextPrimary)};
  background: ${({ $compact, $color }) =>
    $compact ? colorMix($color, 16) : $color};
  box-shadow: ${({ $compact, $color, $glow }) =>
    !$compact && $glow > 0
      ? `0 ${4 * $glow}px ${20 * $glow}px ${colorMix($color, 75 * $glow)}`
      : 'none'};
`;

export const Period = styled.span`
  ${button}
  ${css(textXS)}
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: ${s.x2};
  max-width: 45%;
  padding: ${s.x2} calc(${s.x4} + ${s.x1});
  border-radius: 999px;
  color: ${textPrimary};
  background: ${surfaceTransparentSecondary};
  letter-spacing: normal;

  span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  svg {
    flex: none;
  }
`;

export const ArrowIcon = styled.svg<{ $up: boolean }>`
  flex: none;
  transform: ${({ $up }) => ($up ? 'none' : 'scaleY(-1)')};
`;

export const Percent = styled.span<{ $color: string; $large?: boolean }>`
  ${({ $large }) => $large && css(bodyS)}
  color: ${({ $color }) => $color};
  display: inline-flex;
  align-items: center;
  gap: ${s.x1};
  letter-spacing: normal;
`;

export const PlanPercent = styled.span<{ $color: string }>`
  ${css(bodyMMedium)}
  color: ${({ $color }) => $color};
  line-height: 34px;
  letter-spacing: normal;
`;

export const DifferenceArrow = styled.span<{ $color: string; $large: boolean }>`
  align-self: flex-start;
  margin-top: ${({ $large }) => ($large ? '10px' : s.x3)};
  color: ${({ $color }) => $color};
`;

export const DifferenceRow = styled.div<{ $color: string }>`
  display: flex;
  align-items: center;
  gap: ${s.x3};
  color: ${({ $color }) => $color};
  white-space: nowrap;
`;

export const DifferenceUnit = styled.span`
  ${css(bodyS)}
  align-self: flex-end;
  margin-bottom: 3px;
  letter-spacing: normal;
`;

export const DifferenceCaption = styled(Caption)`
  margin-top: ${s.x2};
`;

export const Emphasis = styled.b<{ $color: string }>`
  color: ${({ $color }) => $color};
  font-weight: 500;
`;

export const Plot = styled.div<{ $padding?: number; $height?: number }>`
  flex: none;
  margin: ${({ $padding = 0 }) => -$padding}px;
  height: ${({ $height }) => ($height == null ? 'auto' : `${$height}px`)};
`;

export const ChartStop = styled.stop<{ $color: string }>`
  stop-color: ${({ $color }) => $color};
`;

export const CompareRows = styled.div`
  display: grid;
  gap: calc(${s.x4} + ${s.x1});
`;

export const CompareLabel = styled.div`
  ${css(textXS)}
  display: flex;
  justify-content: space-between;
  margin-bottom: ${s.x2};
  color: ${textSecondary};
  letter-spacing: normal;
`;

export const ComparePlot = styled.div`
  margin: -1px 0;
`;
