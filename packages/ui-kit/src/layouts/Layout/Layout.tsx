import { Box } from '@ui-kit/components/Box';
import { mCls } from '@ui-kit/utils';
import React, { type CSSProperties } from 'react';

import { cls } from './Layout.classNames';
import styles from './Layout.module.css';
import { LayoutProps } from './Layout.types';
import { mergeLayoutClasses } from './utils/mergeLayoutClasses';

type CssVariables = Record<`--${string}`, string>;

/** Пустое значение data-атрибута: правило в модуле проверяет его наличие */
const flag = (enabled: boolean) => (enabled ? '' : undefined);

/**
 * Переменные из пропсов. Инлайн-переменная перекрывает и значение по
 * умолчанию, и адаптивное из @media модуля — так проп отключает адаптив для
 * своего свойства, как в sc-версии
 */
const getSpacingVariables = ({
  customSpacing,
  marginTop,
  marginBottom,
  marginLeft,
  marginRight,
  paddingTop,
  paddingBottom,
  paddingLeft,
  paddingRight,
}: LayoutProps): CssVariables => {
  const variables: CssVariables = {};

  // [deprecated] customSpacing; пустые строки, как и раньше, не учитываются
  if (customSpacing?.horizontal) {
    variables['--layout-margin-horizontal'] = customSpacing.horizontal;
  }
  const vertical = customSpacing?.vertical;
  if (typeof vertical === 'string' && vertical) {
    variables['--layout-margin-top'] = vertical;
    variables['--layout-margin-bottom'] = vertical;
  } else if (vertical && typeof vertical === 'object') {
    if (vertical.top !== undefined) {
      variables['--layout-margin-top'] = vertical.top;
    }
    if (vertical.bottom !== undefined) {
      variables['--layout-margin-bottom'] = vertical.bottom;
    }
  }
  if (customSpacing?.gutter) {
    variables['--layout-gutter'] = customSpacing.gutter;
  }
  if (customSpacing?.headerHeight) {
    variables['--layout-header-height'] = customSpacing.headerHeight;
  }

  // Прямые пропсы — приоритет над customSpacing
  if (marginTop !== undefined) variables['--layout-margin-top'] = marginTop;
  if (marginBottom !== undefined) {
    variables['--layout-margin-bottom'] = marginBottom;
  }
  if (marginLeft !== undefined) variables['--layout-margin-left'] = marginLeft;
  if (marginRight !== undefined) {
    variables['--layout-margin-right'] = marginRight;
  }
  if (paddingTop !== undefined) variables['--layout-padding-top'] = paddingTop;
  if (paddingBottom !== undefined) {
    variables['--layout-padding-bottom'] = paddingBottom;
  }
  if (paddingLeft !== undefined) {
    variables['--layout-padding-left'] = paddingLeft;
  }
  if (paddingRight !== undefined) {
    variables['--layout-padding-right'] = paddingRight;
  }

  return variables;
};

export const Layout: React.FC<LayoutProps> = ({
  variant = 'V1_1',
  headerSlot,
  mainSlot,
  customSpacing = {},
  marginTop,
  marginBottom,
  paddingTop,
  paddingBottom,
  marginLeft,
  marginRight,
  paddingLeft,
  paddingRight,
  classes,
  style,
  ...rest
}) => {
  const mergedClasses = mergeLayoutClasses(cls, classes);

  const variables = getSpacingVariables({
    customSpacing,
    marginTop,
    marginBottom,
    marginLeft,
    marginRight,
    paddingTop,
    paddingBottom,
    paddingLeft,
    paddingRight,
  });
  // style потребителя, как и раньше, перекрывает стили Layout
  const rootStyle: CSSProperties | undefined =
    Object.keys(variables).length > 0 || style
      ? { ...variables, ...style }
      : undefined;

  const renderContent = () => {
    if (!mainSlot) return null;

    return (
      <Box
        className={mCls(styles.container, mergedClasses.main)}
        data-variant={variant}
      >
        {/* Каждый элемент mainSlot оборачивается в ячейку сетки — API Layout */}
        {/* eslint-disable-next-line @eslint-react/no-children-map */}
        {React.Children.map(mainSlot, (child, index) => {
          // Для 5_1 второй элемент (index === 1) получает дополнительный класс
          const gridItemClass =
            variant === 'V5_1' && index === 1
              ? `${mergedClasses.item} ${mergedClasses.centeredItem}`.trim()
              : mergedClasses.item;

          return (
            <Box className={mCls(styles.item, gridItemClass)}>{child}</Box>
          );
        })}
      </Box>
    );
  };

  return (
    <Box
      className={mCls(styles.root, mergedClasses.root)}
      style={rootStyle}
      data-custom-vertical={flag(!!customSpacing?.vertical)}
      data-margin-left={flag(marginLeft !== undefined)}
      data-margin-right={flag(marginRight !== undefined)}
      data-padding-top={flag(paddingTop !== undefined)}
      data-padding-bottom={flag(paddingBottom !== undefined)}
      data-padding-left={flag(paddingLeft !== undefined)}
      data-padding-right={flag(paddingRight !== undefined)}
      {...rest}
    >
      {headerSlot && (
        <Box className={mCls(styles.header, mergedClasses.header)}>
          {headerSlot}
        </Box>
      )}
      {renderContent()}
    </Box>
  );
};
