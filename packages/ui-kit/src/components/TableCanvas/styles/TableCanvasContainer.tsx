import { mCls } from '@ui-kit/utils';
import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  forwardRef,
} from 'react';
import scStyled, { type CSSObject } from 'styled-components';

import type {
  ActiveTheme,
  AppearanceVariant,
} from '../TableGlideInstance/type';
import type { ActiveViewModsType } from '../types';
import themeStyles from './canvas-theme-colors.generated.module.css';
import { TABLE_BORDER_RADIUS } from './styles.constants';
import styles from './TableCanvasContainer.module.css';

type CssProp = string | CSSObject;

const radius = (rounded: boolean | undefined) =>
  `${rounded ? TABLE_BORDER_RADIUS : 0}px`;

type CssVariables = Record<`--${string}`, string>;

const ContainerBase = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<'div'>
>(({ className, ...rest }, ref) => (
  <div ref={ref} {...rest} className={mCls(styles.container, className)} />
));

ContainerBase.displayName = 'TableCanvasContainerBase';

/*
 * $css и $containerCss — публичные пропсы TableCanvas с произвольным CSS.
 * Статически их не собрать, поэтому до удаления пропов их применяет обёртка на
 * styled-components поверх статических стилей. $css в sc-версии попадал внутрь
 * `& .rdg`, и место сохранено
 */
const ContainerWithLegacyCss = scStyled(ContainerBase)<{
  $css?: CssProp;
  $containerCss?: CssProp;
}>`
  & .rdg {
    ${({ $css }) => $css}
  }

  & {
    ${({ $containerCss }) => $containerCss}
  }
`;

export type TableCanvasContainerProps = ComponentPropsWithoutRef<'div'> & {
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

/** Корневой контейнер TableCanvas на статических стилях */
export const TableCanvasContainer = forwardRef<
  HTMLDivElement,
  TableCanvasContainerProps
>(
  (
    {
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
      className,
      style,
      ...rest
    },
    ref,
  ) => {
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

    return (
      <ContainerWithLegacyCss
        ref={ref}
        {...rest}
        // Цвета темы в sc-версии задавались только в виде таблицы
        className={mCls(isRowsView && themeStyles[$activeTheme], className)}
        style={containerStyle}
        data-view={isRowsView ? 'rows' : 'cards'}
        data-appearance={$appearanceVariant}
        data-collapse-enabled={$isEnabledCollapse || undefined}
        data-collapsed={$isCollapsed || undefined}
        data-cover-overlay={$isCoverOverlayActive || undefined}
        data-full-screened={$fullScreened || undefined}
      />
    );
  },
);

TableCanvasContainer.displayName = 'TableCanvasContainer';
