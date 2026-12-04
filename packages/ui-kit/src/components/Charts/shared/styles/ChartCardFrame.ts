import { br } from '@ui-kit/constants';
import {
  dataBlue,
  surfaceSolidCard,
  surfaceTransparentCard,
} from '@ui-kit/tokens';
import styled from 'styled-components';

import { cardGlowPercent } from './cardGlow';

export const ChartCardFrame = styled.article<{
  $radius?: number;
  $cardAccent?: string;
  $glow?: number;
  $solid?: boolean;
  $glowSpace?: 'oklab' | 'oklch';
}>`
  --chart-card-glow: ${({ $glow }) => cardGlowPercent($glow)}%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  border-radius: ${({ $radius }) => ($radius == null ? br.l : `${$radius}px`)};
  background-color: ${({ $solid }) =>
    $solid ? surfaceSolidCard : surfaceTransparentCard};
  background-image: ${({ $solid }) =>
    $solid
      ? `linear-gradient(${surfaceTransparentCard}, ${surfaceTransparentCard})`
      : 'none'};

  @supports (color: color-mix(in oklab, currentColor, transparent)) {
    background-image: radial-gradient(
        120% 90% at 100% 100%,
        color-mix(
            in ${({ $glowSpace = 'oklab' }) => $glowSpace},
            ${({ $cardAccent = dataBlue }) => $cardAccent}
              var(--chart-card-glow),
            transparent
          )
          0%,
        transparent 62%
      )
      ${({ $solid }) =>
        $solid
          ? `, linear-gradient(${surfaceTransparentCard}, ${surfaceTransparentCard})`
          : ''};
  }
`;
