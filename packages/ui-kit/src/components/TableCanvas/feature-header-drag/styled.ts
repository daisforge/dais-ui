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
  color: ${textPrimary};
  background: ${surfaceSolidCard};
  box-shadow: ${shadowUpSoftL};
  padding: ${s.x24};
  border: none;
  border-radius: ${br.m};
  width: min(420px, 90vw);
  box-sizing: border-box;
  h2 {
    ${h4Bold} margin: 0 0 ${s.x16};
  }
  label {
    display: grid;
    gap: ${s.x8};
    margin: ${s.x12} 0;
  }
  select {
    min-width: 0;
    width: 100%;
    padding: ${s.x8};
    border-radius: ${br.m};
    font: inherit;
    background: ${surfaceSolidCard};
    color: inherit;
  }
  &::backdrop {
    background: ${surfaceTransparentPrimary};
  }
  footer {
    display: flex;
    justify-content: flex-end;
    gap: ${s.x8};
    margin-top: ${s.x16};
  }
`;

export const MoveStatus = styled.span`
  position: absolute;
  ${visuallyHiddenCss}
`;
