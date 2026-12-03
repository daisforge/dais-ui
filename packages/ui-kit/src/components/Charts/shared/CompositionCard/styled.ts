import {
  type ChartCardAccent,
  chartCardAccents,
} from '@ui-kit/components/Charts/constants/chartCardAccents';
import { ChartCardArrow } from '@ui-kit/components/Charts/shared/ChartCardArrow';
import { cardGlowPercent } from '@ui-kit/components/Charts/shared/styles/cardGlow';
import { chartPointerFocus } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import { br, s } from '@ui-kit/constants';
import {
  onDarkTextPrimary,
  outlineAccent,
  surfaceTransparentCard,
  surfaceTransparentSecondary,
  textPrimary,
  textS,
  textSecondary,
  textXS,
} from '@ui-kit/tokens';
import styled, { css } from 'styled-components';

export const compositionWidths = { s: 250, m: 510 };
export const chartBodyHeight = 186;

export const Card = styled.article<{
  $width: number;
  $radius?: number;
  $accent?: ChartCardAccent;
  $glow?: number;
  $ring: boolean;
  $hasPeriodSelect: boolean;
}>`
  ${chartPointerFocus}
  --composition-accent: ${({ $accent = 'blue' }) => chartCardAccents[$accent]};
  --chart-card-glow: ${({ $glow }) => cardGlowPercent($glow)}%;
  box-sizing: border-box;
  position: relative;
  width: ${({ $width }) => $width}px;
  height: 250px;
  display: flex;
  flex-direction: column;
  padding: ${s.x8};
  border-radius: ${({ $radius }) =>
    $radius === undefined ? br.l : `${$radius}px`};
  background: radial-gradient(
      120% 90% at 100% 100%,
      color-mix(
          in ${({ $ring }) => ($ring ? 'oklab' : 'oklch')},
          var(--composition-accent) var(--chart-card-glow),
          transparent
        )
        0%,
      transparent 62%
    ),
    ${surfaceTransparentCard};
  color: ${textPrimary};
  ${textS}
  font-size: ${({ $ring }) => ($ring ? 16 : 14)}px;
  line-height: 1.3;
  letter-spacing: normal;
  font-synthesis: none;
  font-variant-numeric: ${({ $ring }) => ($ring ? 'normal' : 'tabular-nums')};
  overflow: ${({ $ring, $hasPeriodSelect }) =>
    $ring && !$hasPeriodSelect ? 'hidden' : 'visible'};
`;

export const Header = styled.header<{ $ring: boolean }>`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${s.x4};
  height: ${({ $ring }) => ($ring ? s.x12 : s.x10)};
`;

export const ellipsis = css`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const CardTitle = styled.h3`
  ${ellipsis}
  margin: 0;
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`;

export const Period = styled.span<{ $ring: boolean }>`
  ${textXS}
  letter-spacing: normal;
  display: inline-flex;
  flex: none;
  align-items: center;
  max-width: 45%;
  padding: ${({ $ring }) => ($ring ? s.x2 : s.x1)} calc(${s.x4} + ${s.x1});
  border-radius: 999px;
  background: ${surfaceTransparentSecondary};

  span {
    ${ellipsis}
  }
`;

export const Body = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  margin-top: ${s.x4};
`;

export const CompositionArrow = styled(ChartCardArrow)`
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: ${s.x16};
  height: ${s.x16};
  border-radius: 50%;
  color: ${onDarkTextPrimary};
  background: var(--composition-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklch, var(--composition-accent) 45%, transparent);
`;

export const PartDot = styled.i<{ $color: string }>`
  width: ${s.x4};
  height: ${s.x4};
  border-radius: 50%;
  flex: none;
  background: ${({ $color }) => $color};
`;

export const partButton = css`
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-align: left;

  &:focus-visible {
    outline: 1px solid ${outlineAccent};
    outline-offset: -1px;
  }
`;

export const Empty = styled.div`
  display: grid;
  place-items: center;
  height: 100%;
  color: ${textSecondary};
`;
