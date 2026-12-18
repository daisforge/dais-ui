import { Box } from '@ui-kit/components/Box';
import { TextFieldSearch, textFieldTokens } from '@ui-kit/components/TextField';
import {
  bodyM,
  bodyS,
  bodyXS,
  surfaceTransparentSecondaryHover,
} from '@ui-kit/tokens';
import styled, { css, FlattenSimpleInterpolation } from 'styled-components';

import { COLORS, type SIZE } from '../../styles';

export const StyledTotalListItemContainer = styled(Box)<{
  $listIsNonEmpty: boolean;
  $beforeList: boolean;
}>`
  background-color: ${COLORS.white};
  position: relative;
  ${({ $listIsNonEmpty }) =>
    $listIsNonEmpty &&
    css`
      padding-bottom: 6px;
      &::after {
        content: '';
        position: absolute;
        bottom: 3px;
        left: 0;

        width: 100%;

        border-bottom: 1px solid ${COLORS.border};
      }
    `}
  ${({ $beforeList }) =>
    $beforeList &&
    css`
      padding-top: 6px;
      &::before {
        content: '';
        position: absolute;
        top: 3px;
        left: 0;

        width: 100%;

        border-bottom: 1px solid ${COLORS.border};
      }
    `}
`;

// Вся строка переключает нативный чекбокс, включая свободное место справа.
export const SelectAllLabel = styled.label`
  cursor: pointer;
  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }
`;

const listStylesMapper = {
  small: () => ({
    ...bodyXS,
    lineHeight: '16px',
    columnGap: '6px',
    minHeight: 24,
    padding: '4px 8px',
    borderRadius: '6px',
  }),
  medium: () => ({
    ...bodyS,
    lineHeight: '20px',
    columnGap: '6px',
    minHeight: 40,
    padding: '10px 12px',
    borderRadius: '8px',
  }),
  big: () => ({
    ...bodyM,
    lineHeight: '24px',
    columnGap: '8px',
    minHeight: 48,
    padding: '12px 14px',
    borderRadius: '10px',
  }),
};
// Пустое состояние получает те же боковые отступы, что и варианты текущего размера.
export const EmptyListItem = styled.li<{ $size: SIZE }>`
  padding: ${({ $size }) => listStylesMapper[$size]().padding};
  padding-block: 0;
`;

// При высоких пользовательских слотах оставляем место хотя бы для одной строки.
export const ListWithSlots = styled.div<{
  $maxHeight: string;
  $pinned: boolean;
  $slotsHeight: number;
  $size: SIZE;
}>`
  max-height: ${({ $maxHeight }) => $maxHeight};
  ${({ $pinned, $slotsHeight, $size }) =>
    $pinned
      ? css`
          display: flex;
          flex-direction: column;
          min-height: ${
            $slotsHeight
              ? `${$slotsHeight + listStylesMapper[$size]().minHeight}px`
              : 0
          };
        `
      : css`
          overflow-y: auto;
          overflow-x: hidden;
          > ul {
            max-height: none;
            overflow: visible;
          }
        `}
`;

export const SlotBlock = styled.div`
  display: flow-root;
  flex: none;
`;

export const StyledList = styled.ul<{ $maxHeight?: string }>`
  * {
    box-sizing: border-box;
  }
  padding: 0px;
  margin: 0px;
  max-height: ${({ $maxHeight }) => $maxHeight || '360px'};
  overflow-y: auto;
  overflow-x: hidden;
`;
export const StyledListItem = styled.li<{
  /** @deprecated Используйте `className` или `style`. Будет удалён в следующей major-версии. */
  $css?: FlattenSimpleInterpolation;
  $size?: SIZE;
  $selected?: boolean;
}>`
  cursor: pointer;
  display: flex;
  align-items: center;
  min-width: 0;
  overflow-wrap: anywhere;

  ${({ $size = 'medium', $selected }) =>
    css({
      ...listStylesMapper[$size](),
      ...($selected && {
        backgroundColor: COLORS.headerColor,
      }),
      ...(!$selected && {
        '&:hover': {
          backgroundColor: surfaceTransparentSecondaryHover,
        },
      }),
    })}
  ${({ $css }) => $css}
`;

export const StyledSearchBlockFilter = styled(TextFieldSearch)`
  && .input-wrapper {
    ${textFieldTokens.leftContentMargin}: 0 4px 0 0;
    padding-inline: 12px;
    border-radius: 8px;
  }
`;
