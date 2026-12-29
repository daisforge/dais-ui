import { useEffect } from 'react';

/**
 * Атрибут на `<html>`, который включает правила `::view-transition-*` пресета
 * `slide` из StoriesViewer.module.css (`data-df-stories-slide`).
 */
export const STORIES_SLIDE_TRANSITION_ATTR = 'dfStoriesSlide';

// Вьюеров с пресетом slide может быть смонтировано несколько (несколько Stories
// на странице): атрибут снимается, только когда размонтирован последний
let mountedCount = 0;

/**
 * Включает дефолтную анимацию смены групп, пока вьюер смонтирован. В
 * sc-версии на это время монтировался createGlobalStyle; CSS-модуль лежит в
 * чанке всегда, поэтому его глобальные правила включает атрибут на `<html>`.
 */
export const useSlideTransitionStyle = (enabled: boolean): void => {
  useEffect(() => {
    if (!enabled) return undefined;

    const root = document.documentElement;
    mountedCount += 1;
    root.dataset[STORIES_SLIDE_TRANSITION_ATTR] = '';

    return () => {
      mountedCount -= 1;
      if (mountedCount === 0) {
        delete root.dataset[STORIES_SLIDE_TRANSITION_ATTR];
      }
    };
  }, [enabled]);
};
