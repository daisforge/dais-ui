import { EmbedIconButton } from '@ui-kit/components/EmbedIconButton';
import { LinkButton } from '@ui-kit/components/LinkButton';
import { s } from '@ui-kit/constants';
import styled, { css } from 'styled-components';

export const RegularButton = styled(LinkButton)`
  margin-right: ${s.x4};
`;

export const CompactButton = styled(EmbedIconButton)<{ $height: string }>`
  height: ${({ $height }) => $height};
`;

export const CompactButtonSlot = styled.span`
  display: inline-flex;
  margin-right: ${s.x4};
`;

export const headingKnowledgeSpacing = css`
  > ${RegularButton}:not(:last-child),
  > ${CompactButtonSlot}:not(:last-child) {
    margin-right: calc(${s.x4} + ${s.x4});
  }
`;
