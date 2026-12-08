import { br, s } from '@ui-kit/constants';
import { surfaceAccent, textAccent } from '@ui-kit/tokens';
import styled, { css } from 'styled-components';

import type { UsefulKnowledgeButtonProps } from './types';

const sizes = {
  s: { height: s.x20, icon: s.x12, gap: s.x4 },
  xs: { height: s.x16, icon: s.x8, gap: s.x3 },
  xxs: { height: s.x12, icon: s.x8, gap: s.x2 },
};

export const StyledButton = styled.button<{
  $size: NonNullable<UsefulKnowledgeButtonProps['size']>;
  $compact?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  flex-shrink: 0;
  height: ${({ $size }) => sizes[$size].height};
  column-gap: ${({ $size }) => sizes[$size].gap};
  padding: 0;
  border: 0;
  border-radius: ${br.s};
  background: transparent;
  color: ${textAccent};
  cursor: pointer;
  white-space: nowrap;

  &:focus-visible {
    outline: ${s.x1} solid ${surfaceAccent};
  }

  &:disabled {
    cursor: default;
    opacity: 0.4;
  }

  ${({ $compact, $size }) =>
    $compact &&
    css`
      width: ${sizes[$size].icon};
    `}
`;
