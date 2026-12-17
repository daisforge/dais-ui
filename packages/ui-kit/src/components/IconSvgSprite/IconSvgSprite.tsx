import { IconProps } from '@ui-kit/icons';
import { mCls } from '@ui-kit/utils';
import React, { CSSProperties } from 'react';

import styles from './IconSvgSprite.module.css';

export type IconSvgSpriteProps = {
  iconUrl: string;
} & IconProps;

const sizeMap = {
  xs: {
    scale: 1,
    size: 16,
  }, // 16px
  s: {
    scale: 1.5,
    size: 24,
  }, // 24px
  m: {
    scale: 2.25,
    size: 36,
  }, // 36px
};

export const IconSvgSprite = ({
  iconUrl,
  size = 's',
  color,
  style,
  className,
}: IconSvgSpriteProps) => (
  <div
    aria-hidden
    style={
      {
        '--icon-size': `${sizeMap[size].scale}rem`,
        ...style,
      } as CSSProperties
    }
    className={mCls(styles.root, className)}
  >
    <svg
      width="100%"
      viewBox={`0 0 ${sizeMap[size].size} ${sizeMap[size].size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      color={color || 'var(--plasma-colors-primary)'}
    >
      <use xlinkHref={iconUrl.replace(/\{size\}/g, size)} />
    </svg>
  </div>
);
