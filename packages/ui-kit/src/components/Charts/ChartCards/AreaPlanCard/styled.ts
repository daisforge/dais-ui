import {
  type ChartCardAccent,
  chartCardAccents,
} from '@ui-kit/components/Charts/constants/chartCardAccents';
import { chartTitleCss } from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import { ChartCardFrame } from '@ui-kit/components/Charts/shared/styles/ChartCardFrame';
import { chartPointerFocus } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import { s } from '@ui-kit/constants';
import {
  bodyMBold,
  bodyS,
  textAccent,
  textNegative,
  textPositive,
  textPrimary,
  textSecondary,
} from '@ui-kit/tokens';
import styled, { css } from 'styled-components';

export const Title = styled.h4`
  ${css(bodyMBold)}
  ${chartTitleCss}
  letter-spacing: normal;
`;

export const Card = styled(ChartCardFrame).attrs({
  $cardAccent: 'var(--area-accent)',
})<{
  $hasPeriodSelect: boolean;
  $accent?: ChartCardAccent;
  $comparisonColor?: string;
}>`
  & {
    --area-accent: ${({ $accent = 'blue', $comparisonColor }) =>
      $comparisonColor ?? chartCardAccents[$accent]};
    flex: none;
    width: 250px;
    max-width: 100%;
    --chart-card-height: 250px;
    height: 250px;
    padding: 16px;
    color: ${textPrimary};
    ${bodyS}
    font-size: 14px;
    line-height: 1.3;
    letter-spacing: normal;
    font-variant-numeric: tabular-nums;
    overflow: ${({ $hasPeriodSelect }) =>
      $hasPeriodSelect ? 'visible' : 'hidden'};
  }

  &[data-slot='m'],
  &[data-slot='l'] {
    width: 510px;
  }

  &[data-slot='l'] {
    --chart-card-height: 510px;
    height: 510px;
  }

  & .av-card-head {
    display: flex;
    flex: none;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
  }

  & .av-card-body {
    display: grid;
    flex: 1;
    min-height: 0;
    grid-template-columns: minmax(0, 1fr) 32px;
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas: 'chart chart' '. .' 'readout open';
    column-gap: 8px;
    margin-top: 8px;
  }

  & .av-card-plot {
    grid-area: chart;
    min-width: 0;
    min-height: 0;
  }

  & .av-card-empty {
    display: grid;
    place-items: center;
    height: 132px;
    color: ${textSecondary};
    text-align: center;
  }

  &[data-slot='m'] .av-card-empty {
    height: 186px;
  }

  &[data-slot='l'] .av-card-empty {
    height: 322px;
  }

  & .av-card-readout {
    grid-area: readout;
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 2px;
    color: ${textSecondary};
  }

  & .av-card-period,
  & .av-card-status,
  & .av-card-detail,
  & .av-card-value > span,
  & .av-card-value > small {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .av-card-period,
  & .av-card-status {
    font-size: 14px;
    line-height: 18px;
  }

  & .av-card-detail {
    font-size: 12px;
    line-height: 16px;
  }

  /* Статус целиком, до двух строк: «выше планового темпа» шире колонки M */
  & .av-card-status:not(.av-card-compact-status) {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    white-space: normal;
  }

  & :is(.av-card-status[data-tone], .av-card-status [data-tone]) {
    font-weight: 600;
  }

  &
    :is(
      .av-card-status[data-tone='positive'],
      .av-card-status [data-tone='positive']
    ) {
    color: ${textPositive};
  }
  &
    :is(
      .av-card-status[data-tone='negative'],
      .av-card-status [data-tone='negative']
    ) {
    color: ${textNegative};
  }
  &
    :is(
      .av-card-status[data-tone='accent'],
      .av-card-status [data-tone='accent']
    ) {
    color: ${textAccent};
  }

  & .av-card-value {
    display: flex;
    align-items: baseline;
    color: ${textPrimary};
    font-size: 40px;
    line-height: 46px;
    letter-spacing: -0.02em;
  }

  & .av-card-value > small {
    flex: 0 1 auto;
    max-width: 42%;
    color: ${textSecondary};
    font-size: 14px;
    line-height: 1;
    letter-spacing: 0;
  }

  & .av-card-open {
    grid-area: open;
    align-self: end;
    justify-self: end;
    display: inline-grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
  }

  & button.av-card-open {
    background: var(--area-accent);
    box-shadow: 0 2px 12px
      color-mix(in oklab, var(--area-accent) 45%, transparent);
  }

  &[data-slot='s'] .av-card-body {
    grid-template-rows: minmax(0, 1fr) auto;
    grid-template-areas: 'chart chart' 'readout open';
    /* Подписи оси дальше от крупного числа, чем от графика: это подписи графика */
    row-gap: ${s.x4};
  }

  &[data-slot='s'] .av-card-plot > * {
    max-height: 100%;
  }

  &[data-slot='s'] .av-card-readout {
    gap: 0;
  }

  &[data-slot='s'] .av-card-value {
    font-size: 32px;
    line-height: 38px;
  }

  &[data-slot='s'] .av-card-compact-status {
    display: flex;
    flex-wrap: wrap;
    column-gap: 12px;
    white-space: normal;
    overflow-wrap: break-word;
    font-size: 12px;
    line-height: 16px;
  }

  &[data-slot='m'] .av-card-body {
    grid-template-columns: minmax(0, 1fr) 150px;
    grid-template-rows: minmax(0, 1fr);
    grid-template-areas: 'chart readout';
    column-gap: 16px;
    position: relative;
  }

  &[data-slot='m'] .av-card-readout {
    align-self: center;
  }

  &[data-slot='m'] .av-card-open {
    position: absolute;
    grid-area: auto;
    bottom: 0;
    right: 0;
  }

  ${chartPointerFocus}
`;
