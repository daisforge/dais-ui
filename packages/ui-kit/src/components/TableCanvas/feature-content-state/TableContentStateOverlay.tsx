import { EmptyState } from '@ui-kit/components/EmptyState';
import { ErrorPage } from '@ui-kit/layouts/ErrorPage';
import { CSSProperties, ReactNode } from 'react';

import styles from './TableContentStateOverlay.module.css';
import type { TableContentStateOverlay as TableContentStateOverlayType } from './types';
import { useEmptyStateScroll } from './useEmptyStateScroll';

const DEFAULTS = {
  empty: {
    title: 'Нет данных по заданным параметрам',
    subtitle: undefined,
    variant: 'not-result',
  },
} as const;

type CssVariables = Record<`--${string}`, string>;

// Те же числа, что в модуле: отступ слоя от рамки таблицы и вертикальный
// padding контейнера
const BODY_INSET = 1;
const VERTICAL_PADDING = 24;

type TableContentStateOverlayProps = {
  overlay: TableContentStateOverlayType;
  topOffset: number;
};

export const TableContentStateOverlay = ({
  overlay,
  topOffset,
}: TableContentStateOverlayProps) => {
  const displayMode = overlay.displayMode ?? 'body-overlay';
  const { ref, inset, onWheelCapture, onWheel } = useEmptyStateScroll(
    overlay.kind === 'empty' && displayMode === 'body-overlay',
  );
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

  // При горизонтальной полосе грида нижние углы слоя не скругляются: слой
  // заканчивается над полосой, а не у рамки таблицы
  const reachesBottom = inset <= BODY_INSET;

  // Высота шапки колонок и высота полосы прокрутки непрерывны: правила
  // модуля читают их из переменных. Полосу освобождает отступ снизу, а
  // padding уменьшается на столько же — центр и высота содержимого на месте.
  const variables: CssVariables = {
    '--table-content-state-top-offset': `${topOffset}px`,
    '--table-content-state-bottom': `${Math.max(BODY_INSET, inset)}px`,
    '--table-content-state-padding-bottom': `${Math.max(
      0,
      VERTICAL_PADDING - Math.max(0, inset - BODY_INSET),
    )}px`,
  };
  const style: CSSProperties = { ...variables };

  return (
    <div
      ref={ref}
      onWheelCapture={onWheelCapture}
      onWheel={onWheel}
      className={styles.container}
      style={style}
      data-display-mode={displayMode}
      data-rounded-left-top={overlay.borderLeftTopRadiusRounded || undefined}
      data-rounded-right-top={overlay.borderRightTopRadiusRounded || undefined}
      data-rounded-left-bottom={
        (reachesBottom && overlay.borderLeftBottomRadiusRounded) || undefined
      }
      data-rounded-right-bottom={
        (reachesBottom && overlay.borderRightBottomRadiusRounded) || undefined
      }
    >
      <div className={styles.content}>{content}</div>
    </div>
  );
};
