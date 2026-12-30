import { br, s } from '@ui-kit/constants';
import {
  bodyS,
  h4Bold,
  shadowUpSoftL,
  surfaceSolidCard,
  surfaceTransparentPrimary,
  textPrimary,
} from '@ui-kit/tokens';
import { visuallyHiddenCss } from '@ui-kit/utils/styles/visuallyHidden';
import styled from 'styled-components';

export const MoveDialog = styled.dialog`
  ${bodyS}
  box-sizing: border-box;
  width: min(440px, 90vw);
  padding: ${s.x12};
  border: none;
  border-radius: ${br.m};
  color: ${textPrimary};
  background: ${surfaceSolidCard};
  box-shadow: ${shadowUpSoftL};

  &::backdrop {
    background: ${surfaceTransparentPrimary};
  }

  h2 {
    ${h4Bold}
    margin: 0 0 ${s.x8};
  }

  footer {
    display: flex;
    justify-content: flex-end;
    gap: ${s.x4};
  }
`;

export const MoveFields = styled.div`
  display: grid;
  gap: ${s.x6};
  grid-template-columns: minmax(0, 1fr);
`;

export const MoveStatus = styled.span`
  position: absolute;
  ${visuallyHiddenCss}
`;
