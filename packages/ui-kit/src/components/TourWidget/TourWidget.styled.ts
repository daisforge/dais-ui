import styled from 'styled-components';

import type { TourWidgetCss } from './types';

/*
 * Статические стили TourWidget — в TourWidget.module.css. $css — публичный
 * проп корня и частей с произвольным CSS от потребителя: статически его не
 * собрать, поэтому до удаления пропа его применяют тонкие обёртки на
 * styled-components.
 *
 * Порядок, в котором подключаются CSS чанка и стили styled-components, не
 * гарантирован (в Storybook CSS чанка идёт позже), поэтому $css перекрывает
 * модуль специфичностью, а не порядком.
 */

type CssProps = { $css?: TourWidgetCss };

/*
 * `&&&` утраивает класс: в sc-версии $css корня шёл последним в том же
 * блоке, что и раскладка частей (`& .TourWidget__header`), и перекрывал её.
 * В модуле раскладка частей — (0,3,0), вложенные правила $css корня —
 * (0,4,0), сам $css — (0,3,0) против (0,1,0) у корня.
 */
export const StyledContainer = styled.div<CssProps>`
  &&& {
    ${({ $css }) => $css}
  }
`;

/*
 * `&&` удваивает класс: $css части перекрывает её стили из модуля, как в
 * sc-версии, но уступает раскладке из корня — она в модуле (0,3,0).
 */
export const StyledPart = styled.div<CssProps>`
  && {
    ${({ $css }) => $css}
  }
`;

export const StyledBullet = styled.span<CssProps>`
  && {
    ${({ $css }) => $css}
  }
`;
