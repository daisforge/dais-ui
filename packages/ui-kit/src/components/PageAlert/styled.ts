import { s } from '@ui-kit/constants';
import styled, { css } from 'styled-components';

import { cls } from './classNames';
import {
  PAGE_ALERT_BACKGROUNDS,
  PAGE_ALERT_NEW_YEAR_MAX_WIDTH,
  PAGE_ALERT_NEW_YEAR_SKY,
} from './constants';
import type { PageAlertView } from './types';

/** Ширина кнопки закрытия (EmbedIconButton size="m") и колонки под неё. */
const CLOSE_SIZE = '1.5rem';

/**
 * Края новогодней иллюстрации растворяются в заливке: обрезанный декор не
 * обрывается и не ложится под кнопку закрытия. В маске важна только
 * прозрачность, цвет не виден.
 */
const NEW_YEAR_MASK =
  'linear-gradient(to right, transparent 3.5rem, #000 8rem, #000 calc(100% - 8rem), transparent calc(100% - 3.5rem))';

export const StyledRoot = styled.div.attrs({
  className: cls.root as string,
})<{ $view: PageAlertView; $hasClose: boolean }>`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  /* Пустая колонка слева равна кнопке закрытия: контент центрирован по всей
     ширине алерта одинаково — с кнопкой и без неё. */
  grid-template-columns: ${({ $hasClose }) =>
    $hasClose
      ? `${CLOSE_SIZE} minmax(0, 1fr) ${CLOSE_SIZE}`
      : 'minmax(0, 1fr)'};
  column-gap: ${() => s.x6};
  align-items: center;
  width: 100%;
  min-height: 3rem;
  padding: ${() => `${s.x6} ${s.x16}`};

  ${({ $view }) => {
    if ($view === 'custom') return '';
    if ($view === 'newYear') {
      return css`
        background: ${PAGE_ALERT_NEW_YEAR_SKY};
      `;
    }
    return css`
      background: ${PAGE_ALERT_BACKGROUNDS[$view]};
    `;
  }}
`;

export const StyledImageLayer = styled.div.attrs({
  className: cls.image as string,
})`
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
`;

export const StyledPicture = styled.picture<{ $view: PageAlertView }>`
  display: block;
  height: 100%;

  & > img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Иллюстрация в своём размере в сетке PageLayout: дальше — заливка. */
  ${({ $view }) =>
    $view === 'newYear' &&
    css`
      & > img {
        max-width: ${PAGE_ALERT_NEW_YEAR_MAX_WIDTH};
        margin-inline: auto;
        object-fit: none;
        mask-image: ${NEW_YEAR_MASK};
      }
    `}
`;

export const StyledContent = styled.div.attrs({
  className: cls.content as string,
})<{ $hasClose: boolean }>`
  grid-column: ${({ $hasClose }) => ($hasClose ? 2 : 1)};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${() => s.x4};
  min-width: 0;
`;

export const StyledIcon = styled.div.attrs({
  className: cls.icon as string,
})`
  display: flex;
  flex-shrink: 0;
`;

export const StyledTexts = styled.div.attrs({
  className: cls.texts as string,
})`
  display: flex;
  align-items: center;
  gap: ${() => s.x6};
  min-width: 0;
`;

export const StyledTitle = styled.div.attrs({
  className: cls.title as string,
})`
  min-width: 0;
`;

export const StyledDescription = styled.div.attrs({
  className: cls.description as string,
})`
  min-width: 0;
`;

export const StyledClose = styled.div.attrs({
  className: cls.close as string,
})`
  display: flex;
  grid-column: 3;
`;
