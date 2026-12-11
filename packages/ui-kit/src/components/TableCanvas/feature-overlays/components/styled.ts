import { PopoverBeta } from '@ui-kit/components/PopoverBeta';
import { shadowDownSoftS } from '@ui-kit/tokens';
import styled from 'styled-components';

import { COLORS } from '../../styles';
import {
  FILTER_POPOVER_PADDING,
  POPOVER_CONTENT_BORDER_RADIUS,
} from '../constants';

/**
 * Якорь поповера: невидимый DOM-элемент на месте canvas-элемента.
 * position: absolute внутри основного контейнера таблицы (не скроллящегося).
 * Фильтр открывается от прямоугольника иконки, Popover на canvas от прямоугольника
 * элемента или ячейки. С `$passThrough` клики проходят сквозь якорь на canvas.
 */
export const StyledPopoverContainer = styled.div<{
  $x: number;
  $y: number;
  $width?: number;
  $height?: number;
  $passThrough?: boolean;
}>`
  position: absolute;
  left: ${({ $x }) => $x}px;
  top: ${({ $y }) => $y}px;
  width: ${({ $width }) => $width ?? 1}px;
  height: ${({ $height }) => $height ?? 1}px;
  ${({ $passThrough }) => ($passThrough ? 'pointer-events: none;' : '')}
`;

/**
 * Контент popover. Тень и скругление — у StyledPopoverBeta.
 */
export const PopoverContent = styled.div<{ $customFilter: boolean }>`
  padding: ${({ $customFilter }) =>
    $customFilter ? 4 : FILTER_POPOVER_PADDING}px;
  background-color: ${COLORS.white};
  border-radius: ${POPOVER_CONTENT_BORDER_RADIUS}px;
`;

/**
 * Скрытый target button для PopoverBeta.
 * Занимает весь прямоугольник иконки и не перехватывает события грида.
 */
export const HiddenTriggerButton = styled.button`
  display: block;
  width: 100%;
  height: 100%;
  appearance: none;
  border: none;
  outline: none;
  visibility: hidden;
  opacity: 0;
  pointer-events: none;
  padding: 0;
`;

/**
 * Тень и скругление задаются здесь, на обёртке Popover, а не на контенте:
 * с plasma-new-hope 0.392 контент лежит в блоке с overflow: auto, и тень
 * вложенного элемента обрезается.
 */
export const StyledPopoverBeta = styled(PopoverBeta)`
  && {
    padding: 0;
    border-radius: ${POPOVER_CONTENT_BORDER_RADIUS}px;
    background: ${COLORS.white};
    box-shadow: ${() => shadowDownSoftS};
  }
`;
