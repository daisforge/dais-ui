import { mCls } from '@ui-kit/utils';
import { useActiveTheme } from '@ui-kit/utils/hooks';
import { ReactElement, useRef } from 'react';

import { useTimeline } from '../../hooks/useTimeline';
import { useStoriesContext } from '../../store/StoriesContext';
import { useStoriesSnapshot } from '../../store/useStoriesSnapshot';
import { storiesClassNames } from '../../Stories.constants';
import styles from './StoriesProgress.module.css';

export interface StoriesProgressProps {
  /** Ассет текущего сегмента загружен — иначе таймер стоит (крутится спиннер). */
  isReady: boolean;
}

export const StoriesProgress = ({
  isReady,
}: StoriesProgressProps): ReactElement => {
  const { store, controller, groups, defaultDuration, mode } =
    useStoriesContext();
  const { groupIndex, slideIndex, isPlaying, isOpen } =
    useStoriesSnapshot(store);
  const activeTheme = useActiveTheme();

  // onDark*/onLight* не флипаются сами — выбираем пару по активной теме.
  const resolvedMode = mode ?? activeTheme;
  const onLight = resolvedMode === 'dark' || undefined;

  const group = groups[groupIndex];
  const slides = group?.slides ?? [];
  const fillRef = useRef<HTMLSpanElement>(null);

  const duration =
    slides[slideIndex]?.duration ?? group?.defaultDuration ?? defaultDuration;

  useTimeline({
    fillRef,
    active: isOpen,
    duration,
    isPlaying,
    isReady,
    resetKey: `${groupIndex}-${slideIndex}`,
    onComplete: controller.next,
  });

  return (
    <div className={mCls(storiesClassNames.progress, styles.progress)}>
      {slides.map((slide, index) => {
        const key = slide.id ?? `${groupIndex}-${index}`;
        const isPast = index < slideIndex;
        const isCurrent = index === slideIndex;

        return (
          <div
            key={key}
            className={mCls(storiesClassNames.progressItem, styles.item)}
            data-on-light={onLight}
            data-past={isPast || undefined}
          >
            {isCurrent ? (
              <span
                ref={fillRef}
                className={styles.fill}
                data-on-light={onLight}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
