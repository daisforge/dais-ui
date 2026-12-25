import { mCls } from '@ui-kit/utils';
import { FC } from 'react';

import styles from './MassActionsStatic.module.css';
import type { MassActionsStaticProps } from './types';

export const MassActionsStatic: FC<MassActionsStaticProps> = ({
  children,
  className,
  style,
  position = 'absolute',
  show,
  animate = true,
}: MassActionsStaticProps) => {
  // show === undefined означает, что компонент всегда виден
  const isVisible = show !== undefined ? show : true;

  return (
    <div
      className={mCls(styles.root, className)}
      style={style}
      data-position={position}
      data-visible={isVisible || undefined}
      data-animate={animate || undefined}
    >
      {children}
    </div>
  );
};
