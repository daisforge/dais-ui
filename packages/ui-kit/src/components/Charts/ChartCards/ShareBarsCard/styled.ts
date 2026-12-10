import {
  ellipsis,
  partButton,
} from '@ui-kit/components/Charts/shared/CompositionCard/styled';
import { wideCompositionPlotWidth } from '@ui-kit/components/Charts/shared/CompositionCard/summaryStyled';
import { br, s } from '@ui-kit/constants';
import { textAccent, textPrimary, textSecondary, textXS } from '@ui-kit/tokens';
import { Rectangle } from 'recharts';
import styled from 'styled-components';

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

export const ActiveNote = styled.span`
  display: flex;
  flex-wrap: wrap;
  column-gap: ${s.x6};
  overflow-wrap: break-word;

  b {
    color: ${textAccent};
    font-weight: 600;
  }
`;

export const Strip = styled.div`
  flex-shrink: 0;
  margin-top: ${s.x1};
`;

export const Shape = styled(Rectangle)`
  transition: fill 160ms ease-out;
`;

export const Dots = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  min-height: 0;
  gap: ${s.x2} 14px;
  margin-top: ${s.x2};
  margin-bottom: ${s.x16};
  overflow: auto;
`;

export const Dot = styled.button<{ $active: boolean }>`
  ${partButton}
  display: inline-flex;
  align-items: center;
  gap: ${s.x3};
  min-width: 0;
  max-width: 100%;
  border-radius: ${br.xxs};
  font-size: 12px;
  line-height: 18px;
  color: ${({ $active }) => ($active ? textPrimary : textSecondary)};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};

  b {
    flex: none;
    color: ${({ $active }) => ($active ? textAccent : textPrimary)};
    font-weight: 600;
  }
`;

export const Name = styled.span`
  ${ellipsis}
`;

export const columnNameWidth = 104;
export const amountWidth = 34;
export const rowHeight = 28;

export const ChartColumn = styled.div<{ $width?: number }>`
  display: flex;
  flex: 0 0 ${({ $width = wideCompositionPlotWidth }) => $width}px;
  flex-direction: column;
  justify-content: center;
`;

export const ListPlot = styled.div`
  position: relative;
`;

export const RowButtons = styled.div`
  position: absolute;
  inset: 0;
`;

export const RowButton = styled.button<{
  $active: boolean;
  $shareWidth: number;
}>`
  ${partButton}
  ${textXS}
  letter-spacing: normal;
  line-height: 1.3;
  position: relative;
  display: grid;
  width: 100%;
  height: ${rowHeight}px;
  grid-template-columns:
    ${columnNameWidth}px minmax(0, 1fr)
    ${({ $shareWidth }) => $shareWidth + 8}px ${amountWidth}px;
  align-items: center;
  border-radius: ${br.xxs};

  > span:first-child {
    padding-right: ${s.x2};
    color: ${({ $active }) => ($active ? textPrimary : textSecondary)};
    font-weight: ${({ $active }) => ($active ? 600 : 400)};
  }

  b {
    grid-column: 3;
    color: ${({ $active }) => ($active ? textAccent : textPrimary)};
    font-weight: 600;
    text-align: right;
  }

  /* last-of-type: подсказка ДС кладёт в строку свой слой последним потомком. */
  > span:last-of-type {
    grid-column: 4;
    color: ${textSecondary};
    text-align: right;
  }
`;
