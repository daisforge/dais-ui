import { Button } from '@ui-kit/components/Button';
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

export const Card = styled.article<{
  $size: PeriodPlanSize;
  $radius?: number;
  $hasAction: boolean;
}>`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: ${({ $size }) => ($size === 's' ? 250 : 510)}px;
  max-width: 100%;
  height: ${({ $size }) => ($size === 'l' ? 510 : 250)}px;
  padding: ${s.x16};
  border-radius: ${({ $radius }) => ($radius == null ? br.l : `${$radius}px`)};
  background-color: ${surfaceTransparentCard};
  color: ${textPrimary};
  font-variant-numeric: tabular-nums;

  ${({ $hasAction }) =>
    $hasAction &&
    css`
      background-image: radial-gradient(
        120% 90% at 100% 100%,
        color-mix(in oklch, ${dataBlue} 9%, transparent),
        transparent 62%
      );
    `}
`;

export const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: ${s.x4} ${s.x8};
`;

export const HeaderTitle = styled.div`
  flex: 1 1 min-content;
  min-width: 0;
  overflow-wrap: break-word;
`;

export const HeaderControl = styled.div`
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;

  /* Временные значения из макета Вероники для S, M и L. Запросить у атомарной
     команды SDDS форму капсулы для Select и заменить эти переопределения её API.
     У button-like вертикальный отступ задаётся высотой кнопки вокруг строки. */
  [role='combobox'] {
    --plasma-select-border-radius: 999px;
    --plasma-select-button-padding: 10px;
    --plasma-select-target-height: calc(
      var(--plasma-select-font-line-height, 16px) + 8px
    );
  }
`;

export const PeriodBadge = styled(TextXS)`
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${s.x4} ${s.x10};
  border-radius: 999px;
  background-color: ${surfaceTransparentSecondary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const ChartSlot = styled.div<{ $size: PeriodPlanSize }>`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({ $size }) =>
    $size === 'l'
      ? css`
          flex: none;
          height: 172px;
          margin-top: ${s.x4};
        `
      : css`
          flex: 1;
        `}
`;

export const SideBySide = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${s.x16};
  margin-top: ${s.x8};
`;

export const SummaryRail = styled.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${s.x4};
  padding-top: ${s.x4};
`;

export const CompactSummary = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: ${s.x8};
  min-height: calc(4 * var(--plasma-typo-text-xs-line-height) + 2px);
  margin-top: ${s.x6};
`;

export const CompactCaption = styled.div`
  display: flex;
  grid-area: 2 / 1 / auto / -1;
  flex-wrap: wrap;
  align-items: center;
  gap: ${s.x2} ${s.x8};
`;

export const DetailedSummary = styled.div`
  margin-top: ${s.x10};
`;

export const PeriodLine = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${s.x2} ${s.x8};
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
  gap: 0 ${s.x4};
  white-space: nowrap;
  color: ${({ $hasActual }) => ($hasActual ? textPrimary : textSecondary)};
`;

export const Unit = styled(BodyS)`
  color: ${textSecondary};
`;

export const Caption = styled(TextXS)<{ $tone?: Tone }>`
  color: ${({ $tone = 'neutral' }) => toneColor[$tone]};
`;

export const OpenButton = styled(Button)`
  flex: none;
`;

export const CardFooter = styled.footer`
  display: flex;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`;

export const DetailTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: ${s.x4};

  th,
  td {
    padding: 0 ${s.x6};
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
