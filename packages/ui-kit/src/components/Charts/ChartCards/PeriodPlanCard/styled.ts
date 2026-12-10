import { Button } from '@ui-kit/components/Button';
import { chartTitleCss } from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import { ChartCardFrame } from '@ui-kit/components/Charts/shared/styles/ChartCardFrame';
import { BodyS, TextXS } from '@ui-kit/components/Typography';
import { s } from '@ui-kit/constants';
import {
  bodyM,
  bodyMBold,
  dataBlue,
  surfaceTransparentPrimary,
  surfaceTransparentSecondary,
  textNegative,
  textPositive,
  textPrimary,
  textSecondary,
  textXS,
} from '@ui-kit/tokens';
import styled, { css } from 'styled-components';

import type { PeriodPlanCardSize } from './types';

export type Tone = 'positive' | 'negative' | 'neutral';

const toneColor = {
  positive: textPositive,
  negative: textNegative,
  neutral: textSecondary,
};

export const OpenButton = styled(Button)`
  flex: none;
`;

interface PeriodPlanFrameProps {
  $color: string;
  $hasAction: boolean;
}

export const Card = styled(ChartCardFrame).attrs<PeriodPlanFrameProps>(
  ({ $hasAction }) => ({
    $cardAccent: 'var(--period-plan-accent)',
    $glow: $hasAction ? undefined : 0,
    $glowSpace: 'oklch',
  }),
)<{
  $size: PeriodPlanCardSize;
  $color: string;
  $hasAction: boolean;
}>`
  --period-plan-accent: ${({ $color }) => $color};
  width: ${({ $size }) => ($size === 's' ? 250 : 510)}px;
  max-width: 100%;
  --chart-card-height: ${({ $size }) => ($size === 'l' ? 510 : 250)}px;
  height: ${({ $size }) => ($size === 'l' ? 510 : 250)}px;
  padding: ${s.x8};
  color: ${textPrimary};
  font-variant-numeric: tabular-nums;

  & button${OpenButton} {
    background: var(--period-plan-accent);
    box-shadow: 0 2px 12px
      color-mix(in oklab, var(--period-plan-accent) 45%, transparent);
  }
`;

export const Header = styled.header`
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: ${s.x4};
`;

export const Title = styled.h4`
  ${css(bodyMBold)}
  ${chartTitleCss}
  letter-spacing: normal;
`;

export const HeaderControl = styled.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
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

export const ChartSlot = styled.div<{
  $size: PeriodPlanCardSize;
  $stretch?: boolean;
}>`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({ $size, $stretch }) =>
    $size === 'l'
      ? css`
          /* При двух строках заголовка график уступает место подвалу,
             а в растянутой карточке забирает добавку высоты. */
          flex: ${$stretch ? 1 : 0} 1 auto;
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

// Под числом всегда место под две строки подписи: у выбранного не текущего
// периода «к текущему» переносит подпись на вторую строку, а число и график
// стоят на месте. Строки считаются по токенам: кегль числа зависит от ширины
// экрана. Одна строка подписи стоит посередине своего места, вровень с кнопкой.
export const CompactSummary = styled.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: auto minmax(calc(2 * ${textXS.lineHeight}), auto);
  align-items: center;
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
  overflow-wrap: break-word;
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

// Пустой набор периодов: одна подпись вместо планового числа и пустого графика.
export const Empty = styled.div`
  ${css(bodyM)}
  display: grid;
  flex: 1 1 auto;
  place-items: center;
  color: ${textSecondary};
  letter-spacing: normal;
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
  /* Текст ячеек стоит по полям карточки, вровень с заголовком и бейджем,
     а фон строк заходит в поле карточки на отступ ячейки. */
  width: calc(100% + 2 * ${s.x3});
  border-collapse: collapse;
  margin: ${s.x2} calc(-1 * ${s.x3}) 0;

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

  /* Зебра как у таблиц ДС: строки через одну с фоном, чтобы название
     и значение на разных краях читались одной строкой. */
  tbody tr:nth-child(odd) {
    background-color: ${surfaceTransparentPrimary};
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
