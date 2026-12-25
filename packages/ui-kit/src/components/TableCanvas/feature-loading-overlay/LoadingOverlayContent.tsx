import { Spinner } from '@ui-kit/components/Spinner';
import React, { FC, ReactNode } from 'react';

import styles from './LoadingOverlay.module.css';
import { LoadingOverlayMode } from './types';

type LoadingOverlayContentProps = {
  spinner?: ReactNode;
  title: string;
  subtitle: string;
  showSubtitle: boolean;
  /** От режима зависят отступ под заголовком и цвет подзаголовка. */
  mode: LoadingOverlayMode;
};

/** Спиннер, заголовок и подзаголовок оверлея загрузки. */
export const LoadingOverlayContent: FC<LoadingOverlayContentProps> = ({
  spinner = <Spinner view="secondary" size="l" />,
  title,
  subtitle,
  showSubtitle,
  mode,
}) => (
  <>
    <div className={styles.spinner}>{spinner}</div>
    <h3 className={styles.title} data-mode={mode}>
      {title}
    </h3>
    <h3
      className={styles.subtitle}
      data-mode={mode}
      data-show={showSubtitle || undefined}
    >
      {showSubtitle ? subtitle : ''}
    </h3>
  </>
);
