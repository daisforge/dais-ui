import { EmbedIconButton } from '@ui-kit/components/EmbedIconButton';
import { s } from '@ui-kit/constants';
import styled from 'styled-components';

import type { UsefulKnowledgeButtonProps } from './types';

// Высота как у LinkButton того же размера: при переключении compact строка
// заголовка не меняет высоту.
const compactHeights = { s: s.x20, xs: s.x16, xxs: s.x12 };

export const CompactButton = styled(EmbedIconButton)<{
  $size: NonNullable<UsefulKnowledgeButtonProps['size']>;
}>`
  height: ${({ $size }) => compactHeights[$size]};
`;
