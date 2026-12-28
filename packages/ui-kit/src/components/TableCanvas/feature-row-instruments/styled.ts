import { textNegative } from '@ui-kit/tokens';
import styled from 'styled-components';

import type { RowInstrumentsPlacement } from './geometry';

type PanelProps = {
  $placement: RowInstrumentsPlacement;
  $cellWidth: number;
  $background: string;
};

// Координаты меняются при каждом перемещении панели. Не создаём для них новые CSS-классы.
export const RowInstrumentsPanel = styled.div.attrs<PanelProps>(
  ({ $placement, $cellWidth, $background }) => ({
    style: {
      left: $placement.x,
      top: $placement.y,
      height: $placement.height,
      width: Math.min($cellWidth, $placement.maxWidth),
      backgroundColor: $background,
    },
  }),
)<PanelProps>`
  position: absolute;
  z-index: 1;
  transform: translateX(-100%);
  overflow: hidden;
  /* Оставляем видимой линию canvas, сохраняя центр кнопки и область клика. */
  box-sizing: border-box;
  padding-top: ${({ $placement }) => ($placement.rowTop === 0 ? '1px' : '0')};
  background-clip: content-box;
`;

type ActionsProps = {
  $placement: RowInstrumentsPlacement;
  $cellHeight: number;
};

export const RowInstrumentsActions = styled.div.attrs<ActionsProps>(
  ({ $placement, $cellHeight }) => {
    // Положение окна зависит от размеров кнопки, даже если строка выше неё.
    const height = Math.min($placement.rowHeight, $cellHeight);
    const inset = ($placement.rowHeight - height) / 2;
    return {
      style: {
        top: $placement.rowTop + inset,
        height,
        '--row-instrument-hit-inset': `${-inset}px`,
      },
    };
  },
)<ActionsProps>`
  position: absolute;
  width: 100%;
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
