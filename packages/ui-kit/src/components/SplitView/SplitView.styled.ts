import styled from 'styled-components';

import type { SplitViewProps } from './SplitView.type';

/*
 * Статические стили — в SplitView.module.css. $css — публичный проп с
 * произвольным CSS от потребителя: статически его не собрать, поэтому до
 * удаления пропа его применяет тонкая обёртка на styled-components.
 *
 * `&&` удваивает класс: порядок, в котором подключаются статический CSS чанка
 * и стили styled-components, не гарантирован (в Storybook CSS чанка идёт
 * позже), а $css должен перекрывать стили модуля, как в sc-версии, где он
 * стоял в конце того же правила
 */
export const StyledDiv = styled.div<{ $css?: SplitViewProps['$css'] }>`
  && {
    ${({ $css }) => $css}
  }
`;
