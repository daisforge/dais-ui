import { br, s } from '@ui-kit/constants';
import { IconClose } from '@ui-kit/icons';
import {
  bodyXS,
  onDarkTextPrimary,
  surfaceAccent,
  surfaceTransparentAccent,
  textAccent,
} from '@ui-kit/tokens';
import styled, { css, CSSObject } from 'styled-components';

const C = {
  onDarkTextPrimary: () => onDarkTextPrimary,
  surfaceAccent: () => surfaceAccent,
  surfaceTransparentAccent: () => surfaceTransparentAccent,
  textAccent: () => textAccent,
};

export const Pill = styled.div<{ $chipStyle?: CSSObject; $hidden: boolean }>`
  ${css(bodyXS)}
  max-width: 16rem;
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  margin-inline-end: ${s.x4};
  min-height: ${s.x12};
  border-radius: ${br.s};
  color: ${C.textAccent};
  background: ${C.surfaceTransparentAccent};

  > div {
    min-width: 0;
  }

  ${({ $chipStyle }) => $chipStyle}
  ${({ $hidden }) => $hidden && 'visibility: hidden;'}
`;

const pillAction = css`
  display: inline-flex;
  align-items: center;
  align-self: stretch;
  min-width: 0;
  gap: ${s.x2};
  border: 0;
  border-radius: inherit;
  font: inherit;
  color: inherit;
  background: transparent;
  cursor: pointer;

  &:focus-visible {
    outline: 1px solid currentColor;
    outline-offset: -2px;
  }
`;

const chipStartPadding = `calc(${s.x4} + ${s.x1})`;

export const ChipBody = styled.button`
  ${pillAction}
  max-width: 100%;
  min-height: ${s.x12};
  padding: 0;
  padding-inline-start: ${chipStartPadding};
`;

export const PassiveBody = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${s.x2};
  min-width: 0;
  padding-inline-start: ${chipStartPadding};
`;

export const ChipLabel = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const ChipCount = styled.span`
  flex: 0 0 auto;
  min-width: ${s.x8};
  padding-inline: ${s.x2};
  box-sizing: border-box;
  text-align: center;
  border-radius: ${br.s};
  color: ${C.onDarkTextPrimary};
  background: ${C.surfaceAccent};
`;

export const Clear = styled.button`
  ${pillAction}
  flex: 0 0 auto;
  justify-content: flex-end;
  box-sizing: border-box;
  width: ${s.x12};
  padding: 0;
  padding-inline-end: ${s.x4};
`;

export const ClearIcon = styled(IconClose)`
  max-width: ${s.x6};
  max-height: ${s.x6};
`;
