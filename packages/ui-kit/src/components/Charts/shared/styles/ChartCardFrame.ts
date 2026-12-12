import { br } from '@ui-kit/constants';
import {
  dataBlue,
  surfaceSolidCard,
  surfaceTransparentCard,
} from '@ui-kit/tokens';
import styled, { css } from 'styled-components';

import { cardGlowPercent } from './cardGlow';

// Карточки задают размер в своих стилях, в том числе через &[data-slot].
// Тройной класс перекрывает их без !important. Растянутая карточка берёт
// высоту ячейки сетки, но не меньше высоты своего размера: она приходит
// из --chart-card-height, а в контейнере без высоты остаётся по размеру.
const stretchCss = css`
  &&& {
    flex: 1 1 auto;
    width: 100%;
    max-width: none;
    min-width: 0;
    height: 100%;
    min-height: var(--chart-card-height);
  }
`;

// В тёмных темах FinAI слой карточки имеет alpha 15/255. Цвет кольца
// воспроизводит этот слой над фоном Storybook и экрана «В фокусе».
// Для premultiplied color-mix вес слоя равен 1 / (2 - alpha).
const ringMix = `color-mix(in srgb, ${surfaceTransparentCard} 51.5152%, ${surfaceSolidCard})`;

export const ChartCardFrame = styled.article<{
  $cardAccent?: string;
  $glow?: number;
  $solid?: boolean;
  $glowSpace?: 'oklab' | 'oklch';
  $stretch?: boolean;
}>`
  ${({ $stretch }) => $stretch && stretchCss}

  --chart-card-point-ring: ${surfaceSolidCard};

  @supports (color: color-mix(in srgb, black, white)) {
    --chart-card-point-ring: ${ringMix};
  }

  @supports (color: rgb(from black r g b / 1)) {
    --chart-card-point-ring: rgb(from ${ringMix} r g b / 1);
  }

  --chart-card-glow: ${({ $glow }) => cardGlowPercent($glow)}%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  border-radius: ${br.l};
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
