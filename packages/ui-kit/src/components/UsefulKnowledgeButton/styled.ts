import { EmbedIconButton } from '@ui-kit/components/EmbedIconButton';
import { LinkButton } from '@ui-kit/components/LinkButton';
import { s } from '@ui-kit/constants';
import styled from 'styled-components';

import type { UsefulKnowledgeButtonProps } from './types';

type MarginProps = {
  $marginRight?: UsefulKnowledgeButtonProps['marginRight'];
  $marginLeft?: UsefulKnowledgeButtonProps['marginLeft'];
};

const buttonMargins = ({ $marginRight, $marginLeft }: MarginProps) => ({
  marginRight: $marginRight,
  marginLeft: $marginLeft,
});

export const TextButton = styled(LinkButton)<MarginProps>(buttonMargins);

export const CompactTooltipWrapper = styled.div<MarginProps>((props) => ({
  display: 'inline-flex',
  ...buttonMargins(props),
}));

// Высота как у LinkButton того же размера: при переключении compact строка
// заголовка не меняет высоту.
const compactHeights = { s: s.x20, xs: s.x16, xxs: s.x12 };

export const CompactButton = styled(EmbedIconButton)<{
  $size: NonNullable<UsefulKnowledgeButtonProps['size']>;
}>`
  height: ${({ $size }) => compactHeights[$size]};
`;
