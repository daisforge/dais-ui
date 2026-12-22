import { textNegative } from '@ui-kit/tokens';
import styled from 'styled-components';

export const RowInstrumentsPanel = styled.div<{ $showTopBorder: boolean }>`
  position: absolute;
  z-index: 1;
  transform: translateX(-100%);
  overflow: hidden;
  /* Оставляем видимой линию canvas, сохраняя центр кнопки и область клика. */
  box-sizing: border-box;
  padding-top: ${({ $showTopBorder }) => ($showTopBorder ? '1px' : '0')};
  background-clip: content-box;
`;

export const RowInstrumentsActions = styled.div`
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
