import { EmptyState } from '@ui-kit/components/EmptyState';
import { ErrorPage } from '@ui-kit/layouts/ErrorPage';
import { CSSProperties, ReactNode } from 'react';

import styles from './TableContentStateOverlay.module.css';
import type { TableContentStateOverlay as TableContentStateOverlayType } from './types';

const DEFAULTS = {
  empty: {
    title: 'Нет данных по заданным параметрам',
    subtitle: undefined,
    variant: 'not-result',
  },
} as const;

type CssVariables = Record<`--${string}`, string>;

type TableContentStateOverlayProps = {
  overlay: TableContentStateOverlayType;
  topOffset: number;
};

export const TableContentStateOverlay = ({
  overlay,
  topOffset,
}: TableContentStateOverlayProps) => {
  const displayMode = overlay.displayMode ?? 'body-overlay';
  const content: ReactNode =
    overlay.custom ??
    (() => {
      if (overlay.kind === 'error') {
        return (
          <ErrorPage
            unknownStatus={{
              title: 'Не удалось загрузить данные',
              description: 'Попробуйте обновить страницу или зайдите позже',
              ...(overlay.errorPageProps?.unknownStatus ?? {}),
            }}
            {...overlay.errorPageProps}
          />
        );
      }

      const defaults = DEFAULTS.empty;

      return (
        <EmptyState
          size={overlay.size ?? 'l'}
          centered={overlay.centered ?? true}
          title={overlay.title ?? defaults.title}
          subtitle={overlay.subtitle ?? defaults.subtitle}
          variant={overlay.variant ?? defaults.variant}
          icon={overlay.icon}
          iconProps={overlay.iconProps}
          buttons={overlay.buttons}
          extraButton={overlay.extraButton}
          className={overlay.className}
          classes={overlay.classes}
          $css={overlay.$css}
        />
      );
    })();

  // Высота шапки колонок непрерывна: правило модуля читает её из переменной
  const topOffsetVariable: CssVariables = {
    '--table-content-state-top-offset': `${topOffset}px`,
  };
  const style: CSSProperties = { ...topOffsetVariable };

  return (
    <div
      className={styles.container}
      style={style}
      data-display-mode={displayMode}
      data-rounded-left-top={overlay.borderLeftTopRadiusRounded || undefined}
      data-rounded-right-top={overlay.borderRightTopRadiusRounded || undefined}
      data-rounded-left-bottom={
        overlay.borderLeftBottomRadiusRounded || undefined
      }
      data-rounded-right-bottom={
        overlay.borderRightBottomRadiusRounded || undefined
      }
    >
      <div className={styles.content}>{content}</div>
    </div>
  );
};
