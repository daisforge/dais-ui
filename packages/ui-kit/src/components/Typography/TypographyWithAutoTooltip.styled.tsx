import styled, { css } from 'styled-components';

import { AutoTooltip } from './AutoTooltip';

export const StyledTooltip = styled(AutoTooltip)`
  &.popover-target {
    width: 100%;
  }
`;

export const StyleTooltipWrapper = styled.div`
  display: flex;
  align-items: center;
  min-width: 0;

  & .popover-target {
    width: 100%;
  }

  & .popover-wrapper {
    overflow: hidden;
    width: 100%;
    display: flex;
  }
`;

export const WordClampedText = styled.span<{ $lineClamp?: number }>`
  position: relative;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: normal;
  white-space: normal;

  ${({ $lineClamp }) =>
    $lineClamp !== undefined &&
    css`
      -webkit-line-clamp: ${$lineClamp};
    `}
`;

export const EllipsisWord = styled.span`
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  vertical-align: middle;
  white-space: nowrap;
`;
