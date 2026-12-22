import { mCls } from '@ui-kit/utils';
import type { CSSProperties, HTMLAttributes } from 'react';

import styles from '../DonutCard.module.css';

type CssVariables = Record<`--${string}`, string>;

interface RingBoxProps extends HTMLAttributes<HTMLDivElement> {
  /** Сторона области кольца, px. */
  size: number;
  /** Сдвиг кольца вправо от левого края графика, px. */
  offset?: number;
}

/** Область кольца: квадрат по размеру графика. */
export function RingBox({
  size,
  offset = 0,
  className,
  style,
  ...rest
}: RingBoxProps) {
  const variables: CssVariables = {
    '--donut-ring-size': `${size}px`,
    '--donut-ring-offset': `${offset}px`,
  };
  const boxStyle: CSSProperties = { ...variables, ...style };
  return (
    <div
      {...rest}
      className={mCls(styles.ringBox, className)}
      style={boxStyle}
    />
  );
}
