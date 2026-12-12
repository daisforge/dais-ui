import { CardSkeletonBlock } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import {
  chartBodyHeight,
  ellipsis,
  partButton,
} from '@ui-kit/components/Charts/shared/CompositionCard/styled';
import { wideCompositionPlotWidth } from '@ui-kit/components/Charts/shared/CompositionCard/summaryStyled';
import { br, s } from '@ui-kit/constants';
import { overlaySoft, textPrimary } from '@ui-kit/tokens';
import styled, { css } from 'styled-components';

export const Plot = styled.div<{ $width?: number; $height?: number }>`
  flex: 0 0 ${({ $width = wideCompositionPlotWidth }) => $width}px;
  height: ${({ $height = chartBodyHeight }) => $height}px;
`;

export const TileButton = styled.button<{ $color: string; $muted: boolean }>`
  ${partButton}
  position: relative;
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: ${s.x3} ${s.x4};
  overflow: hidden;
  border-radius: ${br.xs};
  font-size: 12px;
  line-height: 18px;
  --treemap-tile-color: ${({ $color }) => $color};
  background-color: var(--treemap-tile-color);
  /* Текст один на все плитки и берётся из темы: тёмный в светлой, светлый
     в тёмной. Раньше цвет текста выбирала яркость плитки, и в тёмной теме на
     части плиток он был чёрным, на остальных белым. */
  color: ${textPrimary};
  transition: background-color 160ms ease-out;

  @supports (color: color(from red xyz-d65 x y z)) {
    /* Светлая дымка overlaySoft поверх цвета категории держит контраст
       тёмного текста. В тёмной теме overlaySoft тёмный, а плитке дымка не
       нужна: прозрачность обнуляется по яркости самого токена (Y в XYZ D65),
       так что тему узнавать не нужно. */
    --treemap-veil: color(
      from ${overlaySoft} xyz-d65 x y z /
        calc(alpha * clamp(0, (y - 0.5) * 1000, 1))
    );
    background-image: linear-gradient(var(--treemap-veil), var(--treemap-veil));
  }

  ${({ $muted }) =>
    !$muted &&
    css`
      @supports (color: color(from red xyz-d65 x y z)) {
        background-color: color(from var(--treemap-tile-color) srgb r g b / 1);
      }
    `}

  b {
    flex: none;
    font-size: 14px;
    font-weight: 600;
  }
`;

/** Название плитки: по словам в несколько строк, если высота позволяет. */
export const TileName = styled.span<{ $lines: number }>`
  /* Подсказка ДС кладёт в название слой на всю его площадь. */
  position: relative;
  ${({ $lines }) =>
    $lines > 1
      ? css`
          display: -webkit-box;
          min-width: 0;
          overflow: hidden;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: ${$lines};
        `
      : ellipsis}
`;

/** Название и доля в одну строку в невысокой плитке. */
export const TileRow = styled.span`
  display: flex;
  align-items: baseline;
  min-width: 0;
  gap: ${s.x3};
`;

export const SkeletonMosaic = styled(Plot)`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  grid-template-rows: 1fr 1fr;
  grid-template-areas: 'a b' 'a c';
  gap: ${s.x2};
`;

export const SkeletonTile = styled(CardSkeletonBlock)<{ $area: string }>`
  grid-area: ${({ $area }) => $area};
  border-radius: ${br.xs};
`;
