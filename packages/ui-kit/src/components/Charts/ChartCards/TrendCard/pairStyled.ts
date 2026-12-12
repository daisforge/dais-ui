import { s } from '@ui-kit/constants';
import {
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

  /* В S строка периода и базы идёт и над колонкой кнопки: кнопка внизу,
     а «Май 2027, изменение с января» шире колонки сводки */
  &[data-slot='s'] .trend-pair-readout-head {
    margin-right: calc(-32px - ${s.x4});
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

  /* Колонка шире на 6 px: строка изменения у кнопки помещается вместе с зазором */
  &[data-slot='m'] .trend-pair-body {
    grid-template-columns: minmax(0, 1fr) 156px;
    grid-template-rows: minmax(0, 1fr);
    grid-template-areas: 'chart readout';
    column-gap: 16px;
  }

  &[data-slot='m'] .trend-pair-readout {
    align-self: center;
  }

  /* Строка периода и базы общая для обоих рядов: в узкой колонке M в две
     строки и с отступом больше, чем от названия ряда до числа */
  &[data-slot='m'] .trend-pair-readout-head {
    margin-bottom: ${s.x4};
  }

  &[data-slot='m'] .trend-pair-period {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    white-space: normal;
  }

  &[data-slot='m'] .trend-pair-series-list {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }

  /* Зазор до круглой кнопки как в остальных карточках */
  &[data-slot='m'] .trend-pair-series:last-child .trend-pair-detail {
    padding-right: calc(32px + ${s.x4});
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

  /* График занимает всё место над сводкой, как у остальных вариантов L.
     Текст сводки на том же расстоянии от оси, без линий-разделителей. */
  &[data-slot='l'] .trend-pair-body {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) auto;
    grid-template-areas: 'chart' 'readout';
    row-gap: ${s.x8};
    margin-top: 12px;
  }

  &[data-slot='l'] .trend-pair-plot > * {
    height: 100%;
    max-height: none;
  }

  &[data-slot='l'] .trend-pair-readout {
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

  &[data-slot='l'] .trend-pair-series-list {
    gap: 16px;
    padding-right: 44px;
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
