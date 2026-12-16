import { mCls } from '@ui-kit/utils';
import styled from 'styled-components';

import { Box } from '../Box';
import { cls } from './classNames';
import styles from './ModalDF.module.css';

export const containerClassName = styles.container;

/*
 * Стили частей — в ModalDF.module.css. styled(Box) с пустым шаблоном остаётся
 * ради публичного типа: ModalDFLeft, ModalDFMain и ModalDFContent объявлены
 * как typeof Box (styled-компонент — его можно передать в styled() и
 * использовать как селектор). Обёртка уйдёт вместе с Box в major-версии
 */
export const StyledLeft: typeof Box = styled(Box).attrs({
  className: mCls(cls.left, styles.left),
})``;

export const StyledMain: typeof Box = styled(Box).attrs({
  className: mCls(cls.main, styles.main),
})``;

export const StyledHeader: typeof Box = styled(Box).attrs({
  className: mCls(cls.header, styles.header),
})``;

export const StyledContent: typeof Box = styled(Box).attrs({
  className: mCls(cls.content, styles.content),
})``;

export const StyledMainFooter: typeof Box = styled(Box).attrs({
  className: mCls(cls.footer, styles.footer),
})``;
