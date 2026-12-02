import { br, s } from '@ui-kit/constants';
import {
  outlineAccent,
  surfaceAccentMinor,
  surfaceSolidCard,
  textPrimary,
  textSecondary,
  textTertiary,
  textXS,
  textXSMedium,
} from '@ui-kit/tokens';
import { visuallyHiddenCss } from '@ui-kit/utils';
import styled, { css } from 'styled-components';

import type { BarChartProps } from './types';

export const StyledRoot = styled.div<{
  $height: NonNullable<BarChartProps['height']>;
}>`
  position: relative;
  min-width: 0;
  height: ${({ $height }) =>
    typeof $height === 'number' ? `${$height}px` : $height};
  color: ${() => textPrimary};
  ${() => textXS}
`;

export const StyledGraph = styled.div`
  height: 100%;
`;

export const StyledReferenceDescription = styled.span`
  position: absolute;
  ${visuallyHiddenCss}
`;

export const StyledReadout = styled.span`
  position: absolute;
  z-index: 1;
  top: ${() => s.x4};
  left: ${() => s.x4};
  right: ${() => s.x4};
  width: fit-content;
  box-sizing: border-box;
  max-width: calc(100% - 2 * ${() => s.x4});
  padding: ${() => s.x4} ${() => s.x8};
  border-radius: ${() => br.xs};
  background: ${() => surfaceSolidCard};
  ${() => textXSMedium}
  overflow-wrap: anywhere;
  pointer-events: none;
`;

export const StyledCategories = styled.div<{
  $left: number;
  $top: number;
  $right: number;
}>`
  position: absolute;
  inset: ${({ $top, $right, $left }) => `${$top}px ${$right}px 0 ${$left}px`};
  display: flex;
`;

const categoryStyles = css`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
`;

const focusStyles = css`
  border-radius: ${() => br.xxs};

  &:focus-visible {
    outline: 2px solid ${() => outlineAccent};
    outline-offset: -2px;
  }
`;

export const StyledCategoryButton = styled.button`
  ${categoryStyles}
  ${focusStyles}
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
`;

export const StyledCategoryInfo = styled.div`
  ${categoryStyles}
  ${focusStyles}
  height: 100%;
`;

export const StyledCaption = styled.span<{
  $selected: boolean;
  $current: boolean;
  $future: boolean;
}>`
  position: absolute;
  right: 0;
  bottom: ${() => s.x2};
  left: 0;
  margin: 0 auto;
  box-sizing: border-box;
  width: max-content;
  max-width: 100%;
  padding: ${() => s.x2} ${() => s.x4};
  overflow: hidden;
  border-radius: ${() => br.xs};
  background: ${({ $selected }) =>
    $selected ? surfaceAccentMinor : 'transparent'};
  color: ${({ $selected, $current, $future }) => {
    if ($selected || $current) return textPrimary;
    return $future ? textTertiary : textSecondary;
  }};
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
  ${({ $current }) => ($current ? textXSMedium : undefined)}
`;
