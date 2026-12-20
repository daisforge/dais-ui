import { textNegative } from '@ui-kit/tokens';
import styled from 'styled-components';

export const RowInstrumentsPanel = styled.div`
  position: absolute;
  z-index: 1;
  transform: translateX(-100%);
  overflow: hidden;
`;

export const RowInstrumentsActions = styled.div`
  position: absolute;
  width: 100%;
  /* Две обёртки триггера Dropdown должны покрывать всю подложку. */
  & > div,
  & > div > div,
  & button {
    width: 100%;
    height: 100%;
  }
  & button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }
`;

export const NEGATIVE_ITEM_CLASS = 'table-row-instrument-negative';

export const RowWindowPortal = styled.div`
  & .${NEGATIVE_ITEM_CLASS} {
    --text-primary: ${textNegative};
    color: ${textNegative};
  }
`;
