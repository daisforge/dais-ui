import { mCls } from '@ui-kit/utils';
import styled, {
  CSSObject,
  FlattenSimpleInterpolation,
} from 'styled-components';

import { Box } from '../Box';
import { widgetClassNames as cls } from './Widget.classNames';
import styles from './Widget.module.css';

/*
 * Статические стили — в Widget.module.css. $css — публичный проп Widget с
 * произвольным CSS от потребителя: статически его не собрать, поэтому до
 * удаления пропа его применяет тонкая обёртка на styled-components.
 *
 * `&&` удваивает класс: порядок, в котором подключаются статический CSS чанка
 * и стили styled-components, не гарантирован (в Storybook CSS чанка идёт
 * позже), а $css должен перекрывать стили модуля, как в sc-версии
 */
export const StyledContainer = styled.div.attrs({
  className: mCls(cls.container, styles.container),
})<{ $css?: string | CSSObject | FlattenSimpleInterpolation }>`
  && {
    ${({ $css }) => $css}
  }
`;

/*
 * styled(Box) с пустым шаблоном остаётся ради публичного типа: WidgetContent
 * (а с ним Widget.Content) объявлен как typeof Box — styled-компонент, его
 * можно передать в styled() и использовать как селектор. Header и Footer —
 * для единообразия. Обёртки уйдут вместе с Box в major-версии
 */
export const StyledHeader: typeof Box = styled(Box).attrs({
  className: mCls(cls.header, styles.header),
})``;

export const StyledContent: typeof Box = styled(Box).attrs({
  className: mCls(cls.content, styles.content),
})``;

export const StyledFooter: typeof Box = styled(Box).attrs({
  className: mCls(cls.footer, styles.footer),
})``;
