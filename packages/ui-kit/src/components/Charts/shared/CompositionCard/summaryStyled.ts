import { s } from '@ui-kit/constants';
import { textSecondary, textXS } from '@ui-kit/tokens';
import styled from 'styled-components';

import { compositionWidths, ellipsis } from './styled';

export const wideCompositionPlotWidth = 298;

// Колонка итога в M всегда одной ширины, растянутая карточка расширяет только график.
export const wideTotalsWidth =
  compositionWidths.m - 32 - wideCompositionPlotWidth;

/** Ширина графика в карточке M по ширине области под шапкой. */
export const widePlotWidth = (bodyWidth: number) =>
  Math.max(wideCompositionPlotWidth, bodyWidth - wideTotalsWidth);

export const Columns = styled.div`
  display: flex;
  height: 100%;
  gap: ${s.x12};
`;

export const Totals = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${s.x1};
`;

export const Caption = styled.span`
  color: ${textSecondary};
  font-size: 14px;
  line-height: 18px;
`;

export const Value = styled.div<{ $wide: boolean; $percent: boolean }>`
  ${ellipsis}
  display: block;
  flex-shrink: 0;
  font-weight: 400;
  font-size: ${({ $wide }) => ($wide ? 40 : 32)}px;
  line-height: ${({ $wide }) => ($wide ? 46 : 38)}px;
  letter-spacing: -0.02em;

  /* Своя строка у единицы: с межстрочным числа она раздувает строку числа. */
  small {
    margin-left: ${({ $percent }) => ($percent ? 0 : '5px')};
    font-size: 14px;
    line-height: normal;
    letter-spacing: normal;
    color: ${textSecondary};
  }
`;

export const Note = styled.span`
  ${textXS}
  flex-shrink: 0;
  letter-spacing: normal;
  color: ${textSecondary};
  overflow: hidden;
  text-overflow: ellipsis;
`;
