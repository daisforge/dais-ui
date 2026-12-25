import styled from 'styled-components';

import type { ApprovalCenterProps } from './ApprovalCenter.types';

/*
 * Статические стили — в ApprovalCenter.module.css. $css — публичный проп с
 * произвольным CSS от потребителя: статически его не собрать, поэтому до
 * удаления пропа его применяет тонкая обёртка на styled-components.
 *
 * `&&` удваивает класс: порядок, в котором подключаются статический CSS чанка
 * и стили styled-components, не гарантирован (в Storybook CSS чанка идёт
 * позже), а $css должен перекрывать стили модуля, как в sc-версии
 */
export const ApprovalCenterContainer = styled.div<{
  $css?: ApprovalCenterProps['$css'];
}>`
  && {
    ${({ $css }) => $css}
  }
`;
