import React, { type CSSProperties } from 'react';

import styles from './Circle.module.css';

type CssVariables = Record<`--${string}`, string>;

/** Число — пиксели, как раньше переводил styled-components */
const toCssLength = (value: string | number) =>
  typeof value === 'number' ? `${value}px` : value;

export const Circle = ({
  visible,
  topLeft,
}: {
  visible?: boolean | undefined;
  topLeft?: string | number;
}) => {
  const offsetVariable: CssVariables | undefined =
    topLeft === undefined
      ? undefined
      : { '--icon-button-filter-circle-offset': toCssLength(topLeft) };
  const style: CSSProperties | undefined = offsetVariable;

  return (
    <div
      className={styles.circle}
      data-visible={visible || undefined}
      style={style}
    />
  );
};
