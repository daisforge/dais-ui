import React, { CSSProperties, FC } from 'react';

import styles from './LoadingOverlay.module.css';
import { LoadingOverlayContent } from './LoadingOverlayContent';
import { LoadingOverlayConfig } from './types';
import { useLoadingOverlay } from './useLoadingOverlay';

interface TableLoadingOverlayProps {
  loadingOverlayConfig?: LoadingOverlayConfig;
  containerStyle?: CSSProperties;
  borderTopRounded?: boolean;
}

/** Оверлей вместо таблицы (mode: 'replace'). */
export const TableLoadingOverlay: FC<TableLoadingOverlayProps> = ({
  loadingOverlayConfig = {},
  containerStyle,
  borderTopRounded = true,
}) => {
  const {
    active = true,
    spinner,
    title = 'Загрузка таблицы',
    subtitle = '',
    showSubtitleDelay = 10000,
  } = loadingOverlayConfig;

  const { showOverlay, showSubtitle } = useLoadingOverlay({
    active,
    showSubtitleDelay,
  });

  if (!showOverlay) return null;

  return (
    <div
      className={styles.replace}
      data-border-top-rounded={borderTopRounded || undefined}
      style={containerStyle}
    >
      <LoadingOverlayContent
        spinner={spinner}
        title={title}
        subtitle={subtitle}
        showSubtitle={showSubtitle}
        mode="replace"
      />
    </div>
  );
};
