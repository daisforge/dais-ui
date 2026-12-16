import { mCls } from '@ui-kit/utils';
import type { CSSProperties } from 'react';
import styled, { css, type CSSObject } from 'styled-components';

import type {
  ActiveTheme,
  AppearanceVariant,
} from '../TableGlideInstance/type';
import type { ActiveViewModsType } from '../types';
import themeStyles from './canvas-theme-colors.generated.module.css';
import { TABLE_BORDER_RADIUS } from './styles.constants';
import styles from './TableCanvasContainer.module.css';

type CssProp = string | CSSObject;

type CssVariables = Record<`--${string}`, string>;

export type TableCanvasContainerProps = {
  $activeView: ActiveViewModsType;
  $activeTheme: ActiveTheme;
  $appearanceVariant: AppearanceVariant;
  $borderLeftTopRadiusRounded: boolean | undefined;
  $borderRightTopRadiusRounded: boolean | undefined;
  $borderLeftBottomRadiusRounded: boolean | undefined;
  $borderRightBottomRadiusRounded: boolean | undefined;
  $fullScreened: boolean;
  $isCollapsed?: boolean;
  $isEnabledCollapse?: boolean;
  $isCoverOverlayActive?: boolean;
  $css?: CssProp;
  $containerCss?: CssProp;
};

const radius = (rounded: boolean | undefined) =>
  `${rounded ? TABLE_BORDER_RADIUS : 0}px`;

/** Класс, data-атрибуты и переменная скругления контейнера по его пропсам */
export const containerAttrs = ({
  $activeView,
  $activeTheme,
  $appearanceVariant,
  $borderLeftTopRadiusRounded,
  $borderRightTopRadiusRounded,
  $borderLeftBottomRadiusRounded,
  $borderRightBottomRadiusRounded,
  $fullScreened,
  $isCollapsed,
  $isEnabledCollapse,
  $isCoverOverlayActive,
  style,
}: TableCanvasContainerProps & { style?: CSSProperties }) => {
  const isRowsView = $activeView !== 'cards';
  // Скругление собирается из четырёх флагов: классом не заготовить, поэтому
  // значение уходит в CSS-переменную, а border-radius читает её в модуле
  const radiusVariable: CssVariables = {
    '--table-canvas-border-radius': `${radius(
      $borderLeftTopRadiusRounded,
    )} ${radius($borderRightTopRadiusRounded)} ${radius(
      $borderRightBottomRadiusRounded,
    )} ${radius($borderLeftBottomRadiusRounded)}`,
  };
  const containerStyle: CSSProperties = { ...style, ...radiusVariable };

  return {
    // Цвета темы в sc-версии задавались только в виде таблицы
    className: mCls(styles.container, isRowsView && themeStyles[$activeTheme]),
    style: containerStyle,
    'data-view': isRowsView ? 'rows' : 'cards',
    'data-appearance': $appearanceVariant,
    'data-collapse-enabled': $isEnabledCollapse || undefined,
    'data-collapsed': $isCollapsed || undefined,
    'data-cover-overlay': $isCoverOverlayActive || undefined,
    'data-full-screened': $fullScreened || undefined,
  };
};

/*
 * $css и $containerCss — публичные пропсы TableCanvas с произвольным CSS.
 * Статически их не собрать, поэтому до удаления пропов их применяет
 * styled-components поверх статических стилей. $css в sc-версии попадал внутрь
 * `& .rdg`, и место сохранено. $containerCss применяется через `&&`: порядок,
 * в котором подключаются статический CSS чанка и стили styled-components, не
 * гарантирован, а проп должен перекрывать стили модуля, как в sc-версии
 */
export const containerLegacyCss = css<
  Pick<TableCanvasContainerProps, '$css' | '$containerCss'>
>`
  & .rdg {
    ${({ $css }) => $css}
  }

  && {
    ${({ $containerCss }) => $containerCss}
  }
`;

/** Корневой контейнер TableCanvas на статических стилях */
export const TableCanvasContainer = styled.div.attrs(
  containerAttrs,
)<TableCanvasContainerProps>`
  ${containerLegacyCss}
`;

TableCanvasContainer.displayName = 'TableCanvasContainer';
