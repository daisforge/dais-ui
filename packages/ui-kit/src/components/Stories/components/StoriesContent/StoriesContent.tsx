import { Spinner } from '@ui-kit/components/Spinner';
import { mCls } from '@ui-kit/utils';
import { ImageLoaderStatus } from '@ui-kit/utils/hooks';
import { ReactElement, ReactNode } from 'react';

import { storiesClassNames } from '../../Stories.constants';
import { StorySlide } from '../../Stories.types';
import styles from './StoriesContent.module.css';

export interface StoriesContentProps {
  slide: StorySlide;
  /** Статус загрузки ассета текущего сегмента (владелец — StoriesBanner). */
  status: ImageLoaderStatus;
  /** Error-state при ошибке загрузки (готовит StoriesBanner: renderError или дефолтный EmptyState). */
  errorNode?: ReactNode;
}

/**
 * Контент баннера: ассет (картинка/GIF) + спиннер на время загрузки + error-state
 * при ошибке. Video пока не реализовано, но `slide.type` заложен в модель под будущее.
 */
export const StoriesContent = ({
  slide,
  status,
  errorNode,
}: StoriesContentProps): ReactElement => {
  const objectFit = slide.objectFit ?? 'cover';
  const loaded = status === 'loaded';

  if (status === 'error') {
    return (
      <div className={mCls(storiesClassNames.content, styles.content)}>
        <div className={styles.errorSlot}>{errorNode}</div>
      </div>
    );
  }

  return (
    <div className={mCls(storiesClassNames.content, styles.content)}>
      <img
        className={styles.image}
        src={slide.src}
        alt=""
        draggable={false}
        data-object-fit={objectFit}
        data-loaded={loaded || undefined}
      />
      {status === 'loading' ? (
        <div className={styles.spinner}>
          <Spinner view="default" size="l" />
        </div>
      ) : null}
    </div>
  );
};
