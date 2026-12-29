import { IconButton } from '@ui-kit/components/IconButton';
import {
  IconClose,
  IconDisclosureLeftOutline,
  IconDisclosureRightOutline,
} from '@ui-kit/icons';
import { mCls } from '@ui-kit/utils';
import {
  CSSProperties as ReactCSSProperties,
  MouseEvent as ReactMouseEvent,
  ReactElement,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

import { useStoriesContext } from '../../store/StoriesContext';
import { useStoriesSnapshot } from '../../store/useStoriesSnapshot';
import { storiesClassNames } from '../../Stories.constants';
import { StoriesBanner } from '../StoriesBanner';
import styles from './StoriesViewer.module.css';
import { useSlideTransitionStyle } from './useSlideTransitionStyle';

type CssVariables = Record<`--${string}`, string>;

export const StoriesViewer = (): ReactElement | null => {
  const {
    store,
    controller,
    groups,
    overlay,
    overlayColor,
    zIndex,
    groupTransition,
    arrows,
    hideDisabledArrows,
    preloadGroup,
  } = useStoriesContext();
  const { isOpen, groupIndex, slideIndex } = useStoriesSnapshot(store);
  const [mounted, setMounted] = useState(isOpen);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) setMounted(true);
  }, [isOpen]);

  // Переносим фокус внутрь вьюера при открытии: Escape ловится, а триггер не остаётся выделенным.
  useEffect(() => {
    if (isOpen) stageRef.current?.focus();
  }, [isOpen]);

  // Предзагрузка ассетов активной группы (+ первый следующей) при открытии/смене группы.
  useEffect(() => {
    if (isOpen) preloadGroup(groupIndex);
  }, [isOpen, groupIndex, preloadGroup]);

  const closing = mounted && !isOpen;

  useSlideTransitionStyle(mounted && groupTransition === 'slide');

  const handleAnimationEnd = useCallback(() => {
    if (closing) setMounted(false);
  }, [closing]);

  if (!mounted || typeof document === 'undefined') {
    return null;
  }

  // Навигация сквозная: сначала сегменты внутри группы, на границе — соседняя группа.
  const slidesInGroup = groups[groupIndex]?.slides.length ?? 0;
  const canPrev = groupIndex > 0 || slideIndex > 0;
  const canNext =
    slideIndex + 1 < slidesInGroup || groupIndex + 1 < groups.length;
  const totalSlides = groups.reduce(
    (sum, group) => sum + group.slides.length,
    0,
  );
  const showArrows =
    arrows === 'always' || (arrows === 'auto' && totalSlides > 1);
  // Прятать недоступную стрелку (по умолчанию) либо показывать её disabled.
  const showPrev = showArrows && (canPrev || !hideDisabledArrows);
  const showNext = showArrows && (canNext || !hideDisabledArrows);

  // Клики по стрелкам/крестику не должны закрывать вьюер (включая disabled-стрелки).
  const stopClick = (event: ReactMouseEvent): void => event.stopPropagation();

  // zIndex и overlayColor приходят из пропсов произвольными значениями,
  // классы под них не заготовить: они уходят в CSS-переменные модуля
  const rootVariables: CssVariables = { '--stories-z-index': String(zIndex) };
  const overlayVariables: CssVariables = {
    '--stories-overlay-color': overlayColor,
  };
  const rootStyle: ReactCSSProperties = rootVariables;
  const overlayStyle: ReactCSSProperties = overlayVariables;
  const closingAttr = closing || undefined;

  const node = (
    // Клик мимо баннера закрывает вьюер, с клавиатуры — Escape (useNavigation)
    // eslint-disable-next-line jsx-a11y-x/click-events-have-key-events, jsx-a11y-x/no-static-element-interactions
    <div
      className={mCls(storiesClassNames.viewer, styles.root)}
      style={rootStyle}
      onClick={() => controller.close()}
    >
      {overlay ? (
        <div
          className={mCls(storiesClassNames.overlay, styles.overlay)}
          style={overlayStyle}
          data-closing={closingAttr}
        />
      ) : null}

      <div
        ref={stageRef}
        tabIndex={-1}
        className={mCls(storiesClassNames.stage, styles.stage)}
      >
        {showPrev ? (
          // onClick гасит всплытие, чтобы клик по стрелке не закрыл вьюер;
          // интерактивна кнопка внутри
          // eslint-disable-next-line jsx-a11y-x/click-events-have-key-events, jsx-a11y-x/no-static-element-interactions
          <div
            className={mCls(storiesClassNames.arrowPrev, styles.arrow)}
            data-side="prev"
            data-closing={closingAttr}
            onClick={stopClick}
          >
            <IconButton
              size="s"
              view="white"
              pin="circle-circle"
              aria-label="Назад"
              disabled={!canPrev}
              onClick={() => controller.prev()}
            >
              <IconDisclosureLeftOutline size="s" />
            </IconButton>
          </div>
        ) : null}

        <StoriesBanner closing={closing} onAnimationEnd={handleAnimationEnd} />

        {showNext ? (
          // См. стрелку «Назад»
          // eslint-disable-next-line jsx-a11y-x/click-events-have-key-events, jsx-a11y-x/no-static-element-interactions
          <div
            className={mCls(storiesClassNames.arrowNext, styles.arrow)}
            data-side="next"
            data-closing={closingAttr}
            onClick={stopClick}
          >
            <IconButton
              size="s"
              view="white"
              pin="circle-circle"
              aria-label="Вперёд"
              disabled={!canNext}
              onClick={() => controller.next()}
            >
              <IconDisclosureRightOutline size="s" />
            </IconButton>
          </div>
        ) : null}

        {/* См. стрелку «Назад» */}
        {/* eslint-disable-next-line jsx-a11y-x/click-events-have-key-events, jsx-a11y-x/no-static-element-interactions */}
        <div
          className={mCls(storiesClassNames.close, styles.close)}
          data-closing={closingAttr}
          onClick={stopClick}
        >
          <IconButton
            size="s"
            view="white"
            pin="circle-circle"
            aria-label="Закрыть"
            onClick={() => controller.close()}
          >
            <IconClose size="s" />
          </IconButton>
        </div>
      </div>
    </div>
  );

  return createPortal(node, document.body);
};
