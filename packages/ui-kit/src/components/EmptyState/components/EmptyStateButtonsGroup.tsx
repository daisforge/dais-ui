import { mCls } from '@ui-kit/utils';
import React, { FC } from 'react';

import styles from '../EmptyState.module.css';
import { EmptyStateButtonProps, EmptyStateProps } from '../EmptyState.types';
import { EmptyStateButtonVariant } from './EmptyStateButtonVariant';

/**
 * Компонент для группы основных кнопок EmptyState
 */
export const EmptyStateButtonsGroup: FC<{
  buttons: EmptyStateButtonProps[];
  size: EmptyStateProps['size'];
  className?: string;
}> = ({ buttons, size, className }) => {
  if (!buttons.length) return null;
  const buttonsToRender =
    size === 'l' ? buttons.slice(0, 2) : buttons.slice(0, 1);

  return (
    <div className={mCls(styles.buttons, className)}>
      {buttonsToRender.map((variant, index) => (
        <EmptyStateButtonVariant
          // Индекс различает кнопки без key с одинаковым text
          // eslint-disable-next-line @eslint-react/no-array-index-key
          key={variant.props?.key || `${index}-${variant.props?.text ?? ''}`}
          variant={variant}
          componentSize={size}
        />
      ))}
    </div>
  );
};
