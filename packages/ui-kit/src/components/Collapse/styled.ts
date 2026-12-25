import styled, { type CSSObject } from 'styled-components';

/*
 * Статические стили контейнеров — в Collapse.module.css. extContainerCss и
 * intContainerCss — публичные пропы с произвольным CSS от потребителя:
 * статически их не собрать, поэтому до удаления пропов их применяет тонкая
 * обёртка на styled-components.
 *
 * `&&` удваивает класс: порядок, в котором подключаются статический CSS чанка
 * и стили styled-components, не гарантирован (в Storybook CSS чанка идёт
 * позже), а CSS потребителя должен перекрывать стили модуля, как в sc-версии
 */
export const StyledCollapseContainer = styled.div<{ $css?: CSSObject }>`
  && {
    ${({ $css }) => $css}
  }
`;
