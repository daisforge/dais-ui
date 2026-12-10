import { s } from '@ui-kit/constants';
import {
  surfaceTransparentSecondary,
  textNegative,
  textPositive,
  textPrimary,
  textSecondary,
} from '@ui-kit/tokens';
import styled from 'styled-components';

import { Card } from './styled';

export const SeriesDot = styled.span<{ $color: string }>`
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
`;

export const PairCard = styled(Card)`
  &[data-variant='pair'][data-slot='l'] {
    padding: ${s.x10};
  }

  .trend-pair-body {
    position: relative;
    display: grid;
    flex: 1;
    min-height: 0;
    grid-template-columns: minmax(0, 1fr) 32px;
    grid-template-rows: minmax(0, auto) minmax(0, 1fr) auto;
    grid-template-areas: 'chart chart' '. .' 'readout open';
    column-gap: 8px;
    margin-top: 8px;
  }

  .trend-pair-plot {
    grid-area: chart;
    min-width: 0;
    min-height: 0;
  }

  .trend-pair-readout {
    grid-area: readout;
    min-width: 0;
    color: ${textSecondary};
    font-size: 12px;
    line-height: 16px;
  }

  .trend-pair-series-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  /* В S колонки по содержимому: значение с десятыми помещается целиком,
     второй ряд начинается после первого, а не с середины. */
  &[data-slot='s'] .trend-pair-series-list {
    grid-template-columns: repeat(2, minmax(0, max-content));
  }

  .trend-pair-series-name {
    display: flex;
    gap: 6px;
    align-items: center;
  }

  .trend-pair-period,
  .trend-pair-baseline,
  .trend-pair-series-name > span:last-child,
  .trend-pair-value > span,
  .trend-pair-value > small,
  .trend-pair-detail {
    position: relative;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .trend-pair-value {
    display: flex;
    align-items: baseline;
    color: ${textPrimary};
    font-size: 24px;
    line-height: 26px;
    letter-spacing: -0.02em;
  }

  .trend-pair-value > small {
    max-width: 46%;
    color: ${textSecondary};
    font-size: 12px;
    line-height: 1;
    letter-spacing: 0;
  }

  .trend-pair-readout [data-tone='positive'] {
    color: ${textPositive};
  }

  .trend-pair-readout [data-tone='negative'] {
    color: ${textNegative};
  }

  .trend-pair-detail [data-tone] {
    font-weight: 600;
  }

  .trend-pair-open {
    grid-area: open;
    align-self: end;
  }

  &[data-slot='m'] .trend-pair-body {
    grid-template-columns: minmax(0, 1fr) 150px;
    grid-template-rows: minmax(0, 1fr);
    grid-template-areas: 'chart readout';
    column-gap: 16px;
  }

  &[data-slot='m'] .trend-pair-readout {
    align-self: center;
  }

  &[data-slot='m'] .trend-pair-series-list {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }

  &[data-slot='m'] .trend-pair-series:last-child .trend-pair-detail {
    padding-right: 36px;
  }

  &[data-slot='m'] .trend-pair-value {
    font-size: 32px;
    line-height: 34px;
  }

  &:is([data-slot='m'], [data-slot='l']) .trend-pair-open {
    position: absolute;
    grid-area: auto;
    bottom: 0;
    right: 0;
  }

  &[data-slot='l'] h4 {
    font-size: 18px;
    line-height: 24px;
  }

  &[data-slot='l'] .trend-pair-body {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, auto) auto;
    grid-template-areas: 'chart' 'readout';
    align-content: space-between;
    row-gap: 12px;
    margin-top: 12px;
  }

  &[data-slot='l'] .trend-pair-readout {
    padding-top: 12px;
    border-top: 1px solid ${surfaceTransparentSecondary};
    font-size: 13px;
    line-height: 18px;
  }

  &[data-slot='l'] .trend-pair-readout-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
  }

  &[data-slot='l'] .trend-pair-period {
    color: ${textPrimary};
    font-size: 14px;
    line-height: 20px;
    font-weight: 600;
  }

  &[data-slot='l'] .trend-pair-series-list {
    gap: 16px;
    padding-right: 44px;
  }

  &[data-slot='l'] .trend-pair-series + .trend-pair-series {
    padding-left: 16px;
    border-left: 1px solid ${surfaceTransparentSecondary};
  }

  &[data-slot='l'] .trend-pair-value {
    margin: 2px 0;
    font-size: 36px;
    line-height: 40px;
  }

  &[data-slot='l'] .trend-pair-value > small {
    font-size: 13px;
  }
`;
