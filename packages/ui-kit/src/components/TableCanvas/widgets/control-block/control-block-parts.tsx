import { Box } from '@ui-kit/components/Box';
import { getTextWidth, mCls } from '@ui-kit/utils';
import React, { ComponentPropsWithoutRef, forwardRef } from 'react';

import { HEIGHT_CONTROL_BLOCK } from '../../styles';
import { ActiveViewModsType, ControlBlockSize } from '../../types';
import { controlBlockClassNames as cls } from './control-block.classnames';
import { CONTROL_BLOCK } from './control-block.constants';
import styles from './ControlBlock.module.css';

/*
 * Части блока управления. Стили — в ControlBlock.module.css. Имена и
 * $-пропсы остались от styled-версии: ControlBlockStyled импортирует и
 * TableCanvas.tsx. $-пропсы вынимаются деструктуризацией и до DOM не доходят.
 */

type CssVariables = Record<`--${string}`, string>;

type DivProps = ComponentPropsWithoutRef<'div'>;

export type ControlBlockStyledProps = DivProps & {
  $activeView: ActiveViewModsType;
  $borderTopRounded: boolean;
  $isVisibleSearching: boolean | undefined;
  $calculatedSearchQuery: string | undefined;
  $placeholderSearchBlock: string;
  $collapsedTable: boolean;
  $containerPadding?: number;
  $containerHeight?: number;
  /**
   * Минимальная ширина поиска из состояния компрессии (обычно 250,
   * при сжатии в режиме редактирования 210). Без этого пропа шаг
   * компрессии "search 250 to 210" существует только в модели,
   * а DOM остаётся на захардкоженных 250px.
   */
  $searchMinWidth?: number;
};

const getSearchVariables = (
  calculatedSearchQuery: string | undefined,
  searchMinWidth: number | undefined,
): CssVariables => {
  if (!calculatedSearchQuery) {
    return {
      '--control-block-search-min-width': `${searchMinWidth ?? 250}px`,
    };
  }
  const { font, indent, letterSpacing } = CONTROL_BLOCK.searching;
  const textWidth = getTextWidth(calculatedSearchQuery, font, letterSpacing);
  return {
    '--control-block-search-width': `calc(${textWidth + 25}px + ${indent}px)`,
  };
};

export const ControlBlockStyled = forwardRef<
  HTMLDivElement,
  ControlBlockStyledProps
>(
  (
    {
      $activeView,
      $borderTopRounded,
      $isVisibleSearching,
      $calculatedSearchQuery,
      $placeholderSearchBlock: _placeholderSearchBlock,
      $collapsedTable,
      $containerPadding,
      $containerHeight,
      $searchMinWidth,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const cssVariables: CssVariables = {
      '--control-block-height': `${$containerHeight ?? HEIGHT_CONTROL_BLOCK}px`,
      '--control-block-padding-inline': `${
        $containerPadding ?? CONTROL_BLOCK.paddingInline
      }px`,
      ...($isVisibleSearching &&
        getSearchVariables($calculatedSearchQuery, $searchMinWidth)),
    };
    return (
      <Box
        {...props}
        ref={ref}
        className={mCls(styles.root, className)}
        style={{ ...cssVariables, ...style }}
        data-view={$activeView}
        data-top-rounded={$borderTopRounded || undefined}
        data-collapsed={$collapsedTable || undefined}
        data-searching={$isVisibleSearching || undefined}
        data-search-query={
          ($isVisibleSearching && !!$calculatedSearchQuery) || undefined
        }
      />
    );
  },
);
ControlBlockStyled.displayName = 'ControlBlockStyled';

export const LefSideStyled = forwardRef<
  HTMLDivElement,
  DivProps & { $gap?: number; $paddingRight?: number }
>(({ $gap, $paddingRight, className, style, ...props }, ref) => {
  const cssVariables: CssVariables = {
    ...($gap != null && { '--control-block-left-gap': `${$gap}px` }),
    ...($paddingRight != null && {
      '--control-block-left-padding-right': `${$paddingRight}px`,
    }),
  };
  return (
    <Box
      {...props}
      ref={ref}
      className={mCls(cls.leftControlBlock, styles.leftSide, className)}
      style={{ ...cssVariables, ...style }}
      data-gap={$gap != null || undefined}
      data-padding-right={$paddingRight != null || undefined}
    />
  );
});
LefSideStyled.displayName = 'LefSideStyled';

export const CenteredItem = forwardRef<HTMLDivElement, DivProps>(
  ({ className, ...props }, ref) => (
    <div {...props} ref={ref} className={mCls(styles.centered, className)} />
  ),
);
CenteredItem.displayName = 'CenteredItem';

export const InlineTitleText = forwardRef<
  HTMLSpanElement,
  ComponentPropsWithoutRef<'span'> & { $size: ControlBlockSize }
>(({ $size, className, ...props }, ref) => (
  <span
    {...props}
    ref={ref}
    className={mCls(styles.inlineTitle, className)}
    data-size={$size}
  />
));
InlineTitleText.displayName = 'InlineTitleText';

export const RightButtonsContainer = forwardRef<
  HTMLDivElement,
  DivProps & { $gap?: number; $paddingInline?: number }
>(({ $gap, $paddingInline, className, style, ...props }, ref) => {
  const cssVariables: CssVariables = {
    ...($gap != null && { '--control-block-right-gap': `${$gap}px` }),
    ...($paddingInline != null && {
      '--control-block-right-padding-inline': `${$paddingInline}px`,
    }),
  };
  return (
    <div
      {...props}
      ref={ref}
      className={mCls(styles.rightButtons, className)}
      style={{ ...cssVariables, ...style }}
      data-gap={$gap != null || undefined}
      data-padding-inline={$paddingInline != null || undefined}
    />
  );
});
RightButtonsContainer.displayName = 'RightButtonsContainer';

/** Правая зона блока: кнопки, иконки фич и триггер «…» */
export const ControlBlockRightZone = forwardRef<HTMLDivElement, DivProps>(
  ({ className, ...props }, ref) => (
    <Box
      {...props}
      ref={ref}
      className={mCls(styles.rightSide, cls.rightControlBlock, className)}
    />
  ),
);
ControlBlockRightZone.displayName = 'ControlBlockRightZone';

/** Промежуток вместо разделителя у кнопки со skipRightDivider */
export const ControlBlockSpacer = ({ width }: { width: number }) => {
  const cssVariables: CssVariables = {
    '--control-block-spacer-width': `${width}px`,
  };
  return <Box className={styles.spacer} style={cssVariables} />;
};
