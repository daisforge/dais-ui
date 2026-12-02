import { br, s } from '@ui-kit/constants';
import { textAccent, textPrimary, textSecondary, textXS } from '@ui-kit/tokens';
import { ellipsis, partButton } from '@ui-kit/utils/compositionChart/styled';
import { Rectangle } from 'recharts';
import styled from 'styled-components';

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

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

  small {
    margin-left: ${({ $percent }) => ($percent ? 0 : '5px')};
    font-size: 14px;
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

export const ActiveNote = styled.span`
  display: flex;
  flex-wrap: wrap;
  column-gap: ${s.x6};
  overflow-wrap: anywhere;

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

export const rowsWidth = 298;
export const columnNameWidth = 104;
export const amountWidth = 34;
export const rowHeight = 28;

export const ChartColumn = styled.div`
  display: flex;
  flex: 0 0 ${rowsWidth}px;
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

  > span:last-child {
    grid-column: 4;
    color: ${textSecondary};
    text-align: right;
  }
`;
