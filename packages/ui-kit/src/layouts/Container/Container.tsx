import { Box } from '@ui-kit/components/Box';
import { getCssProp, mCls } from '@ui-kit/utils';
import React, { type CSSProperties, FC } from 'react';

import { CONTAINER_CLASSES } from './Container.constants';
import styles from './Container.module.css';
import { ContainerProps, ISplitContainerProps } from './Container.types';

type CssVariables = Record<`--${string}`, string>;

/**
 * Компонент Container с поддержкой разделенного и обычного режима
 */
export const Container: FC<ContainerProps> = (props) => {
  const {
    split = false,
    children,
    stretch = false,
    className = '',
    roundedInner = true,
    style: styleProp,
    css,
    ...rest
  } = props;

  // getCssProp оборачивает css в `&& { … }`: два класса перекрывают правила
  // модуля с одним классом при любом порядке подключения CSS, как в sc-версии
  const cssProp = getCssProp(css);

  if (!split) {
    return (
      <Box
        className={mCls(styles.root, CONTAINER_CLASSES.wrapper, className)}
        data-stretch={stretch || undefined}
        data-rounded={roundedInner || undefined}
        style={styleProp}
        $css={cssProp}
      >
        {children}
      </Box>
    );
  }

  // Приводим тип для split режима
  const splitProps = rest as ISplitContainerProps;
  const { view = '30/70', fixedWidth, minColWidth } = splitProps;
  // Колонки split-режима — дети Container по порядку, это его API
  // eslint-disable-next-line @eslint-react/no-children-to-array
  const childrenArray = React.Children.toArray(children);
  const hasMiddleColumn = view === '1/1/1' || view === '1/3/1';
  const requiredChildrenCount = hasMiddleColumn ? 3 : 2;
  const isFluidText = view === 'fixed-fluid';

  if (childrenArray.length < requiredChildrenCount) {
    return null;
  }

  // Пропсы перекрывают значения по умолчанию из модуля только на этом
  // элементе. Проп gap в sc-версии до стилей не доходил, и он по-прежнему не
  // применяется, чтобы не менять вид у потребителей
  const variables: CssVariables = {};
  if (minColWidth !== undefined) {
    variables['--container-min-col-width'] = minColWidth;
  }
  if (fixedWidth !== undefined) {
    variables['--container-fixed-width'] = fixedWidth;
  }
  // style потребителя идёт после переменных, как в SplitView: инлайн-стиль
  // потребителя сильнее значений из пропсов
  const style: CSSProperties | undefined =
    Object.keys(variables).length > 0 || styleProp
      ? { ...variables, ...styleProp }
      : undefined;

  return (
    <Box
      className={mCls(styles.split, CONTAINER_CLASSES.wrapper, className)}
      style={style}
      data-view={view}
      data-stretch={stretch || undefined}
      $css={cssProp}
      position={isFluidText ? 'relative' : 'static'}
    >
      {childrenArray[0] && (
        <div
          className={mCls(styles.column, CONTAINER_CLASSES.left)}
          data-rounded={roundedInner || undefined}
        >
          {childrenArray[0]}
        </div>
      )}

      {hasMiddleColumn && childrenArray[1] && (
        <div
          className={mCls(styles.column, CONTAINER_CLASSES.middle)}
          data-rounded={roundedInner || undefined}
        >
          {childrenArray[1]}
        </div>
      )}

      {childrenArray[hasMiddleColumn ? 2 : 1] && (
        <div
          className={mCls(styles.column, CONTAINER_CLASSES.right)}
          data-rounded={roundedInner || undefined}
        >
          {childrenArray[hasMiddleColumn ? 2 : 1]}
        </div>
      )}
    </Box>
  );
};
