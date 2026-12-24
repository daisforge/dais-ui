import { chartPointerFocus } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import { TooltipBeta } from '@ui-kit/components/TooltipBeta';
import { br, s } from '@ui-kit/constants';
import {
  outlineAccent,
  surfaceSolidCard,
  textPrimary,
  textXS,
  textXSMedium,
} from '@ui-kit/tokens';
import { visuallyHiddenCss } from '@ui-kit/utils';
import { Rectangle } from 'recharts';
import styled, { css, keyframes } from 'styled-components';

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

  ${chartPointerFocus}
`;

export const StyledReferenceDescription = styled.span`
  position: absolute;
  ${visuallyHiddenCss}
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const tooltipAnimation = css<{ $animated: boolean }>`
  ${({ $animated }) =>
    $animated &&
    css`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${fadeIn} 150ms ease-out;
      }
    `}
`;

export const StyledReadout = styled.span<{ $animated: boolean }>`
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
  ${tooltipAnimation}
`;

export const StyledCategories = styled.div<{
  $left: number;
  $right: number;
  $height: number;
}>`
  position: absolute;
  inset: ${({ $right, $left }) => `auto ${$right}px 0 ${$left}px`};
  height: ${({ $height }) => `${$height}px`};
  display: flex;
  pointer-events: none;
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
  pointer-events: auto;
`;

export const StyledCategoryInfo = styled.div`
  ${categoryStyles}
  ${focusStyles}
  height: 100%;
`;

export const StyledBarTooltip = styled(TooltipBeta)<{
  $active: boolean;
  $animated: boolean;
}>`
  ${({ $active }) =>
    !$active &&
    css`
      && {
        display: none;
      }
    `}
  ${tooltipAnimation}
`;

export const StyledBarShape = styled(Rectangle)<{
  $glow: number;
  $color: string;
}>`
  ${({ $glow, $color }) =>
    $glow > 0 &&
    css`
      filter: drop-shadow(
        0 4px 6px
          color-mix(
            in srgb,
            ${$color} ${Math.min(1, $glow * 1.4) * 100}%,
            transparent
          )
      );
    `}
`;
