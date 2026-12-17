import { mCls } from '@ui-kit/utils';
import React, { type CSSProperties } from 'react';

import styles from './PageLayout.module.css';
import type { CSSValue, PageLayoutProps } from './PageLayout.types';

type CssVariables = Record<`--${string}`, string>;

const toCss = (value: CSSValue): string =>
  typeof value === 'number' ? `${value}px` : value;

/** Значения minHeight, при которых sc-версия не задавала min-height */
const isMinHeightReset = (value: string) =>
  value === '0px' || value === '0' || value === 'auto';

export const PageLayout = ({
  paddingTop,
  paddingBottom,
  minHeight,
  children,
  className,
}: PageLayoutProps) => {
  const minHeightValue = minHeight === undefined ? undefined : toCss(minHeight);
  const minHeightReset =
    minHeightValue !== undefined && isMinHeightReset(minHeightValue);

  // Пропсы перекрывают значения по умолчанию из модуля только на этом
  // элементе: вложенный PageLayout задаёт свои значения классом
  const variables: CssVariables = {};
  if (paddingTop !== undefined) {
    variables['--page-layout-padding-top'] = toCss(paddingTop);
  }
  if (paddingBottom !== undefined) {
    variables['--page-layout-padding-bottom'] = toCss(paddingBottom);
  }
  if (minHeightValue !== undefined && !minHeightReset) {
    variables['--page-layout-min-height'] = minHeightValue;
  }
  const style: CSSProperties | undefined =
    Object.keys(variables).length > 0 ? { ...variables } : undefined;

  return (
    <div
      className={mCls(styles.root, className)}
      style={style}
      data-min-height={minHeightReset ? 'none' : undefined}
    >
      {children}
    </div>
  );
};
