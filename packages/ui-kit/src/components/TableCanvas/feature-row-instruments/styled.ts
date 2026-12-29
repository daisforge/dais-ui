import { surfaceSolidCard, textNegative } from '@ui-kit/tokens';
import styled from 'styled-components';

import type { RowInstrumentsPlacement } from './geometry';

type PanelProps = {
  $placement: RowInstrumentsPlacement;
};

// Координаты меняются при каждом перемещении панели. Не создаём для них новые CSS-классы.
export const RowInstrumentsPanel = styled.div.attrs<PanelProps>(
  ({ $placement }) => ({
    style: {
      left: $placement.x,
      top: $placement.y,
      height: $placement.height,
      maxWidth: $placement.maxWidth,
      paddingRight: $placement.rightInset,
    },
  }),
)<PanelProps>`
  position: absolute;
  z-index: 1;
  transform: translateX(-100%);
  overflow: hidden;
  width: 60px;
  background-image: linear-gradient(
    270deg,
    ${surfaceSolidCard} 47.588%,
    transparent 100%
  );
  /* Градиент слева от кнопки не должен перехватывать действия ячейки. */
  pointer-events: none;
  /* Градиент не перекрывает верхнюю и правую линии сетки и рамку выделения. */
  box-sizing: border-box;
  padding-top: ${({ $placement }) => ($placement.rowTop === 0 ? '1px' : '0')};
  background-clip: content-box;
`;

type ActionsProps = {
  $placement: RowInstrumentsPlacement;
  $cellHeight: number;
  $cellWidth: number;
};

export const RowInstrumentsActions = styled.div.attrs<ActionsProps>(
  ({ $placement, $cellHeight, $cellWidth }) => {
    // Положение окна зависит от размеров кнопки, даже если строка выше неё.
    const height = Math.min($placement.rowHeight, $cellHeight);
    const inset = ($placement.rowHeight - height) / 2;
    return {
      style: {
        top: $placement.rowTop + inset,
        width: $cellWidth,
        height,
        '--row-instrument-hit-inset': `${-inset}px`,
      },
    };
  },
)<ActionsProps>`
  position: absolute;
  right: 0;
  max-width: 100%;
  pointer-events: auto;
  /* Обе обёртки Dropdown должны совпадать с кнопкой. */
  & > div,
  & > div > div,
  & button {
    width: 100%;
    height: 100%;
  }
  & button {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }
  /* Расширяем область клика до краёв строки, сохраняя размеры якоря окна. */
  & button::after {
    content: '';
    position: absolute;
    inset: var(--row-instrument-hit-inset) 0;
  }
`;

export const NEGATIVE_ITEM_CLASS = 'table-row-instrument-negative';

export const RowWindowPortal = styled.div`
  & .${NEGATIVE_ITEM_CLASS} {
    --text-primary: ${textNegative};
    color: ${textNegative};
  }
`;
