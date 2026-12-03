import { Button } from '@ui-kit/components/Button';
import {
  type ChartCardAccent,
  chartCardAccents,
} from '@ui-kit/components/Charts/constants/chartCardAccents';
import { cardGlowPercent } from '@ui-kit/components/Charts/shared/styles/cardGlow';
import { BodyS, TextXS } from '@ui-kit/components/Typography';
import { br, s } from '@ui-kit/constants';
import {
  dataBlue,
  surfaceTransparentCard,
  surfaceTransparentSecondary,
  textNegative,
  textPositive,
  textPrimary,
  textSecondary,
  textXS,
} from '@ui-kit/tokens';
import styled, { css } from 'styled-components';

import type { PeriodPlanSize } from './types';

export type Tone = 'positive' | 'negative' | 'neutral';

const toneColor = {
  positive: textPositive,
  negative: textNegative,
  neutral: textSecondary,
};

export const OpenButton = styled(Button)`
  flex: none;
`;

export const Card = styled.article<{
  $size: PeriodPlanSize;
  $radius?: number;
  $accent?: ChartCardAccent;
  $glow?: number;
  $hasAction: boolean;
}>`
  --period-plan-accent: ${({ $accent = 'blue' }) => chartCardAccents[$accent]};
  --chart-card-glow: ${({ $glow, $hasAction }) =>
    cardGlowPercent($glow ?? ($hasAction ? undefined : 0))}%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: ${({ $size }) => ($size === 's' ? 250 : 510)}px;
  max-width: 100%;
  height: ${({ $size }) => ($size === 'l' ? 510 : 250)}px;
  padding: ${s.x8};
  border-radius: ${({ $radius }) => ($radius == null ? br.l : `${$radius}px`)};
  background-color: ${surfaceTransparentCard};
  color: ${textPrimary};
  font-variant-numeric: tabular-nums;

  ${({ $glow, $hasAction }) =>
    ($glow !== undefined || $hasAction) &&
    css`
      background-image: radial-gradient(
        120% 90% at 100% 100%,
        color-mix(
          in oklch,
          var(--period-plan-accent) var(--chart-card-glow),
          transparent
        ),
        transparent 62%
      );
    `}

  ${({ $accent }) =>
    $accent !== undefined &&
    css`
      & button${OpenButton} {
        background: var(--period-plan-accent);
        box-shadow: 0 2px 12px
          color-mix(in oklab, var(--period-plan-accent) 45%, transparent);
      }
    `}
`;

export const Header = styled.header`
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: ${s.x4};
`;

export const HeaderTitle = styled.div`
  flex: 1 1 0;
  min-width: 0;
  overflow-wrap: anywhere;

  [role='heading'] {
    width: 100%;
  }
`;

export const HeaderControl = styled.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
`;

export const PeriodBadge = styled(TextXS)`
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${s.x2} calc(${s.x4} + ${s.x1});
  border-radius: 999px;
  background-color: ${surfaceTransparentSecondary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const PlanLegend = styled.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${s.x3};
  min-height: 17px;
  margin-top: ${s.x1};
  color: ${textSecondary};

  &::before {
    content: '';
    width: 16px;
    height: 1px;
    background: repeating-linear-gradient(
      to right,
      ${textPrimary} 0 4px,
      transparent 4px 7px
    );
  }
`;

export const PlanLegendValue = styled(TextXS)`
  color: ${textPrimary};
`;

export const ChartSlot = styled.div<{ $size: PeriodPlanSize }>`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({ $size }) =>
    $size === 'l'
      ? css`
          /* При двух строках заголовка график уступает место подвалу. */
          flex: 0 1 auto;
          height: 172px;
          margin-top: ${s.x2};
        `
      : css`
          flex: 1;
        `}
`;

export const SideBySide = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${s.x8};
  margin-top: ${s.x4};
`;

export const SummaryRail = styled.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${s.x2};
  padding-top: ${s.x2};
`;

export const CompactSummary = styled.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  min-height: calc(4 * var(--plasma-typo-text-xs-line-height) + 2px);
  margin-top: ${s.x3};

  > ${OpenButton} {
    grid-area: 1 / 2 / span 2;
    place-self: end;
    margin-inline-start: ${s.x4};
  }
`;

export const CompactCaption = styled.div`
  display: flex;
  grid-area: 2 / 1;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${s.x4};
`;

export const DetailedSummary = styled.div`
  flex: none;
  margin-top: calc(${s.x4} + ${s.x1});
`;

export const PeriodLine = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${s.x1} ${s.x4};
  color: ${textSecondary};
  overflow-wrap: anywhere;
`;

export const ReturnButton = styled.button`
  ${css(textXS)}
  padding: 0;
  border: 0;
  background: none;
  color: ${dataBlue};
  cursor: pointer;
`;

export const ValueLine = styled.div<{ $hasActual: boolean }>`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 5px;
  white-space: nowrap;
  color: ${({ $hasActual }) => ($hasActual ? textPrimary : textSecondary)};
`;

export const Unit = styled(BodyS)`
  color: ${textSecondary};
`;

export const Caption = styled(TextXS)<{ $tone?: Tone }>`
  color: ${({ $tone = 'neutral' }) => toneColor[$tone]};
`;

export const CardFooter = styled.footer`
  display: flex;
  flex: none;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`;

export const DetailTable = styled.table`
  flex: none;
  width: 100%;
  border-collapse: collapse;
  margin-top: ${s.x2};

  th,
  td {
    padding: 0 ${s.x3};
    text-align: left;
  }

  thead th {
    height: 33px;
    color: ${textSecondary};
  }

  tbody th,
  tbody td {
    height: 32px;
  }

  tbody tr:hover {
    background-color: ${surfaceTransparentSecondary};
  }

  tr > :last-child {
    text-align: right;
    white-space: nowrap;
  }
`;

export const DetailValue = styled(BodyS)<{ $tone?: Tone }>`
  color: ${({ $tone }) => ($tone ? toneColor[$tone] : textPrimary)};
`;
