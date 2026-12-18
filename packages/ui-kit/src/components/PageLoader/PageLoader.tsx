import { Spinner } from '@ui-kit/components/Spinner';
import { Typography } from '@ui-kit/components/Typography';
import { textPrimary, textSecondary } from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import React, { forwardRef } from 'react';

import styles from './PageLoader.module.css';
import { PageLoaderProps } from './PageLoader.types';

/** Состояние первоначальной загрузки. Показывается вместо контента страницы. */
export const PageLoader = forwardRef<HTMLDivElement, PageLoaderProps>(
  ({ title = 'Загрузка страницы', subtitle, className, ...props }, ref) => (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      {...props}
      ref={ref}
      className={mCls(styles.root, className)}
    >
      <Spinner view="secondary" width={36} height={36} aria-hidden="true" />
      <div className={styles.textContent}>
        {/* SDDS добавляет семантику заголовка для H3 независимо от тега. */}
        <Typography
          variant="H3"
          as="div"
          role={undefined}
          aria-level={undefined}
          bold
          color={textPrimary}
          breakWord
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="BodyM" as="p" color={textSecondary} breakWord>
            {subtitle}
          </Typography>
        )}
      </div>
    </div>
  ),
);

PageLoader.displayName = 'PageLoader';
