import { s } from '@ui-kit/constants';
import { PAGE_ALERT_HEIGHT_VAR } from '@ui-kit/constants/pageAlert';
import { onDarkSurfaceSolidDefault } from '@ui-kit/tokens';
import styled, { css, keyframes } from 'styled-components';

import { cls } from './classNames';
import {
  PAGE_ALERT_BACKGROUNDS,
  PAGE_ALERT_NEW_YEAR_MAX_WIDTH,
  PAGE_ALERT_NEW_YEAR_SKY,
  PAGE_ALERT_OPENED_HEIGHT,
  PAGE_ALERT_SNOW_TILE_HEIGHT,
  PAGE_ALERT_SNOW_TIME,
  PAGE_ALERT_TITLE_MAX_WIDTH,
  type PageAlertSnowLayer,
} from './constants';
import type { PageAlertView } from './types';

/** Ширина кнопки закрытия (EmbedIconButton size="m") и колонки под неё. */
const getCloseSize = () => s.x12;

/**
 * Края новогодней иллюстрации растворяются в заливке: обрезанный декор не
 * обрывается и не ложится под кнопку закрытия. В маске важна только
 * прозрачность, цвет не виден.
 */
const getNewYearMask = () =>
  `linear-gradient(to right, transparent ${s.x32}, #000 ${s.x60}, #000 calc(100% - ${s.x60}), transparent calc(100% - ${s.x32}))`;

export const StyledRoot = styled.div.attrs({
  className: cls.root as string,
})<{ $view: PageAlertView; $hasClose: boolean; $animating: boolean }>`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  /* Пустая колонка слева равна кнопке закрытия: контент центрирован по всей
     ширине алерта одинаково — с кнопкой и без неё. */
  grid-template-columns: ${({ $hasClose }) =>
    $hasClose
      ? `${getCloseSize()} minmax(0, 1fr) ${getCloseSize()}`
      : 'minmax(0, 1fr)'};
  column-gap: ${() => s.x6};
  align-items: center;
  width: 100%;
  /* Высота по макету — 48px при любом шрифте браузера: она же значение
     --global-page-alert-height, и отступы страницы совпадают с алертом.
     Текст в одну строку, по вертикали его центрирует align-items. */
  height: ${PAGE_ALERT_OPENED_HEIGHT};
  /* С overflow: hidden flex-контейнер может ужать алерт ниже 48px, а отступ
     под него останется 48px. */
  flex-shrink: 0;
  padding-inline: ${() => s.x16};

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

  /* Пока меняется opened, высоту задаёт анимируемая переменная на html:
     алерт и зависящий от неё контент страницы движутся вместе. */
  ${({ $animating }) =>
    $animating &&
    css`
      height: var(${PAGE_ALERT_HEIGHT_VAR});
    `}
`;

export const StyledImageLayer = styled.div.attrs({
  className: cls.image as string,
})`
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
`;

export const StyledSnow = styled.div.attrs({
  className: cls.snow as string,
})`
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  /* Снег растворяется у краёв так же, как иллюстрация, и не идёт под крестик. */
  mask-image: ${getNewYearMask()};
`;

/** Плитка-маска: виден только цвет слоя под кругами, цвет самих кругов не важен. */
const getSnowTile = ({ width, flakes }: PageAlertSnowLayer) => {
  const circles = flakes
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${PAGE_ALERT_SNOW_TILE_HEIGHT}">${circles}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

/**
 * Слой сдвигается ровно на высоту плитки, поэтому повтор незаметен.
 * Начальный кадр совпадает с базовым стилем: с отключёнными анимациями
 * (скриншоты, reduced motion) снег стоит на месте.
 */
const getSnowFall = (sway: number) => keyframes`
  from {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(${sway}px, ${PAGE_ALERT_SNOW_TILE_HEIGHT / 2}px, 0);
  }
  to {
    transform: translate3d(0, ${PAGE_ALERT_SNOW_TILE_HEIGHT}px, 0);
  }
`;

export const StyledSnowLayer = styled.div<{ $layer: PageAlertSnowLayer }>`
  position: absolute;
  top: -${PAGE_ALERT_SNOW_TILE_HEIGHT}px;
  right: 0;
  bottom: 0;
  left: 0;
  background: ${onDarkSurfaceSolidDefault};
  opacity: ${({ $layer }) => $layer.opacity};
  mask-image: ${({ $layer }) => getSnowTile($layer)};
  mask-size: ${({ $layer }) =>
    `${$layer.width}px ${PAGE_ALERT_SNOW_TILE_HEIGHT}px`};
  /* Целое число проходов: последний кадр совпадает с базовым стилем, и
     снег останавливается без скачка. */
  animation: ${({ $layer }) => css`
    ${getSnowFall($layer.sway)} ${$layer.duration}s linear
      ${Math.round(PAGE_ALERT_SNOW_TIME / $layer.duration)}
  `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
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
        mask-image: ${getNewYearMask()};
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
  /* Ширина заголовка считается от ширины строки, а не от блока текстов:
     тот ужимается по содержимому, и процент от него обрезал бы заголовок,
     даже когда всё помещается. */
  container-type: inline-size;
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

  /* Рядом с описанием заголовок не сжимается, пока не шире своей доли
     строки, а длиннее — обрезается по ней. Иначе длинное описание
     сжимало его почти до нуля. Один заголовок занимает всю строку. */
  &:not(:only-child) {
    flex-shrink: 0;
    max-width: ${PAGE_ALERT_TITLE_MAX_WIDTH};
  }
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
