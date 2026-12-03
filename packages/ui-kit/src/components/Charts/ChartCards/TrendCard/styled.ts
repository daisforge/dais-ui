import {
  type ChartCardAccent,
  chartCardAccents,
} from '@ui-kit/components/Charts/constants/chartCardAccents';
import { ChartCardArrow } from '@ui-kit/components/Charts/shared/ChartCardArrow';
import { cardGlowPercent } from '@ui-kit/components/Charts/shared/styles/cardGlow';
import { chartPointerFocus } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import { br, s } from '@ui-kit/constants';
import {
  dataBlue,
  onDarkTextPrimary,
  surfaceSolidCard,
  surfaceTransparentCard,
  surfaceTransparentSecondary,
  textNegative,
  textPositive,
  textPrimary,
  textSecondary,
} from '@ui-kit/tokens';
import styled, { css } from 'styled-components';

import type { TrendCardSize } from './types';

export const Card = styled.article<{
  $size: TrendCardSize;
  $radius?: number;
  $accent?: ChartCardAccent;
  $glow?: number;
  $defaultAccent?: string;
  $solid?: boolean;
  $hasPeriodSelect?: boolean;
}>`
  --trend-accent: ${({ $accent, $defaultAccent = dataBlue }) =>
    $accent === undefined ? $defaultAccent : chartCardAccents[$accent]};
  --chart-card-glow: ${({ $glow }) => cardGlowPercent($glow)}%;
  box-sizing: border-box;
  display: flex;
  flex: none;
  flex-direction: column;
  width: ${({ $size }) => ($size === 's' ? 250 : 510)}px;
  max-width: 100%;
  height: ${({ $size }) => ($size === 'l' ? 510 : 250)}px;
  padding: ${s.x8};
  border-radius: ${({ $radius }) => ($radius == null ? br.l : `${$radius}px`)};
  background: radial-gradient(
      120% 90% at 100% 100%,
      color-mix(
          in oklab,
          var(--trend-accent) var(--chart-card-glow),
          transparent
        )
        0%,
      transparent 62%
    ),
    ${({ $solid }) =>
      $solid
        ? `linear-gradient(${surfaceTransparentCard}, ${surfaceTransparentCard}), ${surfaceSolidCard}`
        : surfaceTransparentCard};
  color: ${textPrimary};
  font-family: var(
    --plasma-typo-body-font-family,
    'SB Sans Text',
    -apple-system,
    system-ui,
    sans-serif
  );
  font-size: 14px;
  font-weight: 400;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
  overflow: ${({ $hasPeriodSelect }) =>
    $hasPeriodSelect ? 'visible' : 'hidden'};

  .recharts-wrapper,
  .recharts-surface {
    overflow: visible;
  }

  ${chartPointerFocus}
`;

const ellipsis = css`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const Header = styled.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${s.x4};
`;

export const Title = styled.h4`
  ${ellipsis}
  margin: 0;
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`;

export const PeriodBadge = styled.span`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  max-width: 46%;
  padding: ${s.x2} calc(${s.x4} + ${s.x1});
  border-radius: 999px;
  background: ${surfaceTransparentSecondary};
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;

  > span {
    ${ellipsis}
  }
`;

export const Corner = styled(ChartCardArrow)`
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  color: ${onDarkTextPrimary};
  background: var(--trend-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklab, var(--trend-accent) 45%, transparent);
`;

export const CompactPlot = styled.div`
  margin-top: ${s.x4};
`;

export const CompactSpacer = styled.div`
  flex: 1;
  min-height: ${s.x4};
`;

export const CompactFooter = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${s.x4};
`;

export const CompactSummary = styled.div`
  min-width: 0;
`;

export const LargePlot = styled.div`
  flex: none;
  margin-top: ${s.x4};
`;

export const LargeFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${s.x8};
  margin-top: auto;
  padding-top: ${s.x8};
`;

export const SideBySide = styled.div`
  display: flex;
  gap: ${s.x8};
  flex: 1;
  min-height: 0;
  margin-top: ${s.x4};
`;

export const SidePlot = styled.div`
  flex: 1;
  min-width: 0;
`;

export const SideArea = styled.div`
  position: relative;
  display: flex;
  flex: 0 0 min(150px, 42%);
  flex-direction: column;
  justify-content: center;
  min-width: 0;

  > ${Corner} {
    position: absolute;
    inset: auto 0 0 auto;
  }
`;

export const Summary = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${s.x1};
  min-width: 0;
`;

export const Caption = styled.div`
  font-size: 14px;
  line-height: 18px;
  color: ${textSecondary};
`;

export const SummaryLabel = styled(Caption)`
  ${ellipsis}
`;

export const Detail = styled.div`
  font-size: 12px;
  line-height: 16px;
  color: ${textSecondary};
`;

export const FinalDetail = styled(Detail)`
  margin-top: ${s.x3};
`;

export const CompactDetail = styled(Detail)`
  ${ellipsis}
`;

export const Value = styled.div<{ $size: number }>`
  font-size: ${({ $size }) => $size}px;
  line-height: ${({ $size }) => $size + 2}px;
  letter-spacing: -0.02em;
  white-space: nowrap;

  > span {
    margin-left: calc(${s.x2} + 1px);
    font-size: 14px;
    line-height: 1;
    letter-spacing: 0;
    color: ${textSecondary};
  }
`;

export const ToneText = styled.span<{ $positive: boolean }>`
  color: ${({ $positive }) => ($positive ? textPositive : textNegative)};
  font-weight: 600;
`;

export const PlotFrame = styled.div<{ $height: number; $clipId?: string }>`
  width: 100%;
  min-width: 0;
  height: ${({ $height }) => $height}px;

  .trend-series-hit {
    cursor: pointer;
  }

  .trend-colored-tail .recharts-line-curve {
    clip-path: ${({ $clipId }) => ($clipId ? `url(#${$clipId})` : 'none')};
  }
`;

export const EmptyPlot = styled(PlotFrame)`
  display: grid;
  place-items: center;
  color: ${textSecondary};
`;

export const PointerLine = styled.g`
  cursor: pointer;
`;

export const SelectableTick = styled.text<{ $selectable: boolean }>`
  cursor: ${({ $selectable }) => ($selectable ? 'pointer' : 'inherit')};
`;

export const SeriesHit = styled.g`
  cursor: pointer;
`;

export const LabelText = styled.div`
  display: flex;
  gap: ${s.x2};
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;
`;

export const LabelValue = styled.span<{ $dim: boolean }>`
  ${ellipsis}
  color: ${({ $dim }) => ($dim ? 'inherit' : textPrimary)};
  font-weight: 600;
`;

export const LabelName = styled.span<{ $dim: boolean }>`
  ${ellipsis}
  flex: 1 1 0;
  color: ${({ $dim }) => ($dim ? 'inherit' : textSecondary)};
`;
