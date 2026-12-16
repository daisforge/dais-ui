import { br, s } from '@ui-kit/constants';
import { surfaceSolidCard } from '@ui-kit/tokens';
import styled from 'styled-components';

import { POPOVER_Z_INDEX } from '../feature-overlays/constants';

export const RowInstrumentsPanel = styled.div`
  position: absolute;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: end;
  transform: translateX(-100%);
  overflow: hidden;
  pointer-events: none;
`;

export const RowInstrumentsActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: end;
  gap: ${s.x4};
  box-sizing: border-box;
  padding: ${s.x2} ${s.x4};
  border-radius: ${br.s};
  background: ${surfaceSolidCard};

  &:empty {
    display: none;
  }

  & > * {
    flex-shrink: 0;
    pointer-events: auto;
  }
`;

export const RowInstrumentsPopupHost = styled.div`
  position: absolute;
  inset: 0;
  z-index: ${POPOVER_Z_INDEX};
  pointer-events: none;

  & > * {
    pointer-events: auto;
  }
`;
