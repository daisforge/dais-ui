import styled, { css } from 'styled-components';

/*
 * Режим truncateByWords пока на styled-components: WordClampedText
 * полиморфный (as/forwardedAs над Typography). Остальные стили компонента —
 * в TypographyWithAutoTooltip.module.css
 */
export const WordClampedText = styled.span<{ $lineClamp?: number }>`
  position: relative;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: normal;
  white-space: normal;

  ${({ $lineClamp }) =>
    $lineClamp !== undefined &&
    css`
      -webkit-line-clamp: ${$lineClamp};
    `}
`;

export const EllipsisWord = styled.span`
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  vertical-align: middle;
  white-space: nowrap;
`;
