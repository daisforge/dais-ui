import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  act,
  cleanup,
  fireEvent,
  render,
  waitFor,
} from '@testing-library/react';
import React, { createRef } from 'react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import bannerStyles from './components/StoriesBanner/StoriesBanner.module.css';
import contentStyles from './components/StoriesContent/StoriesContent.module.css';
import previewStyles from './components/StoriesPreview/StoriesPreview.module.css';
import progressStyles from './components/StoriesProgress/StoriesProgress.module.css';
import viewerStyles from './components/StoriesViewer/StoriesViewer.module.css';
import { Stories } from './Stories';
import {
  STORIES_PREVIEW_FALLBACK_BG,
  STORIES_RING_GRADIENT,
  STORIES_SIZES,
  STORIES_VIEW_TRANSITION_NAME,
  storiesClassNames,
} from './Stories.constants';
import styles from './Stories.module.css';
import { StoriesProps, StoriesRef, StorySlide } from './Stories.types';

// В jsdom картинки не грузятся: заглушка сразу сообщает об успешной загрузке,
// чтобы баннер дошёл до состояния loaded
class LoadedImage {
  onload: (() => void) | null = null;

  onerror: (() => void) | null = null;

  set src(_value: string) {
    queueMicrotask(() => this.onload?.());
  }
}

beforeAll(async () => {
  vi.stubGlobal('Image', LoadedImage);
  // Вьюер грузится лениво: первый импорт с трансформацией занимает секунды и
  // в полном прогоне не укладывается в таймаут первого теста, который его
  // открывает. Прогреваем модуль здесь, где таймаут хука свой
  await import('./components/StoriesViewer/StoriesViewer');
}, 30_000);

afterEach(cleanup);

const SLIDES: StorySlide[] = [
  { id: 'a', src: 'https://example.com/a.png' },
  { id: 'b', src: 'https://example.com/b.png', objectFit: 'contain' },
];

const renderStories = (
  props: Partial<StoriesProps> = {},
  slides: StorySlide[] = SLIDES,
) => {
  const ref = createRef<StoriesRef>();
  const result = render(
    <Stories ref={ref} defaultDuration={100_000} {...props}>
      <Stories.Preview slides={slides} title="Первая" />
      <Stories.Preview slides={slides} title="Вторая" viewed shape="rect" />
    </Stories>,
  );
  return { ...result, ref };
};

const query = <T extends Element = HTMLElement>(selector: string) =>
  document.body.querySelector<T>(selector);

/** Открывает вьюер и ждёт ленивый чанк */
const openViewer = async (ref: React.RefObject<StoriesRef>) => {
  act(() => ref.current?.open(0));
  // Первая загрузка ленивого чанка вьюера в vitest дольше таймаута по умолчанию
  return waitFor(
    () => {
      const banner = query(`.${storiesClassNames.banner}`);
      expect(banner).not.toBeNull();
      return banner as HTMLElement;
    },
    { timeout: 5000 },
  );
};

/**
 * В jsdom нет AnimationEvent, поэтому React слушает webkitAnimationEnd вместо
 * animationend: шлём оба, чтобы тест не зависел от этой детали окружения
 */
const fireAnimationEnd = (element: Element) => {
  fireEvent(element, new Event('animationend', { bubbles: true }));
  fireEvent(element, new Event('webkitAnimationEnd', { bubbles: true }));
};

const readCss = (path: string) =>
  readFileSync(join(import.meta.dirname, path), 'utf8');

describe('Stories: стили на CSS-модулях', () => {
  it('корень получает класс модуля рядом с публичным и className', () => {
    const { container } = renderStories({ className: 'custom' });
    const root = container.firstElementChild;

    expect(root?.classList.contains(storiesClassNames.root)).toBe(true);
    expect(root?.classList.contains('custom')).toBe(true);
    expect(root?.classList.contains(styles.root)).toBe(true);
  });

  it('превью: форма и просмотренность — data-атрибуты, размеры — CSS-переменные', () => {
    renderStories();
    const [first, second] = Array.from(
      document.querySelectorAll<HTMLElement>(`.${storiesClassNames.preview}`),
    );

    expect(first?.classList.contains(previewStyles.preview)).toBe(true);
    expect(first?.dataset['component']).toBe('StoriesPreview');
    expect(first?.style.getPropertyValue('--stories-preview-width')).toBe(
      '98px',
    );
    expect(first?.style.getPropertyValue('--stories-preview-height')).toBe(
      '98px',
    );

    const trigger = first?.querySelector('button');
    expect(trigger?.classList.contains(previewStyles.trigger)).toBe(true);
    expect(trigger?.dataset['shape']).toBe('circle');

    const ring = first?.querySelector<HTMLElement>(
      `.${storiesClassNames.previewRing}`,
    );
    expect(ring?.classList.contains(previewStyles.ring)).toBe(true);
    expect(ring?.dataset['shape']).toBe('circle');

    const body = first?.querySelector<HTMLElement>(
      `.${storiesClassNames.previewBody}`,
    );
    expect(body?.classList.contains(previewStyles.body)).toBe(true);
    expect(body?.dataset['viewed']).toBeUndefined();

    // Просмотренный прямоугольный триггер: кольца нет, тело на весь триггер
    expect(second?.querySelector(`.${storiesClassNames.previewRing}`)).toBe(
      null,
    );
    const viewedBody = second?.querySelector<HTMLElement>(
      `.${storiesClassNames.previewBody}`,
    );
    expect(viewedBody?.dataset['shape']).toBe('rect');
    expect(viewedBody?.dataset['viewed']).toBeDefined();
  });

  it('превью: служебные пропсы не попадают в DOM', () => {
    renderStories();
    const preview = query(`.${storiesClassNames.preview}`);
    const elements = [
      preview,
      ...Array.from(preview?.querySelectorAll('*') ?? []),
    ];

    for (const element of elements) {
      for (const name of [
        'shape',
        'viewed',
        'image',
        'width',
        'height',
        'align',
      ]) {
        expect(element?.hasAttribute(name)).toBe(false);
      }
    }
  });

  it('превью: картинка — CSS-переменная, относительный адрес — от документа', () => {
    render(
      <Stories>
        <Stories.Preview slides={SLIDES} image="img/preview.png" />
        <Stories.Preview slides={SLIDES} image="data:image/png;base64,AAA=" />
        <Stories.Preview slides={SLIDES} />
      </Stories>,
    );
    const [relative, dataUri, empty] = Array.from(
      document.querySelectorAll<HTMLElement>(
        `.${storiesClassNames.previewBody}`,
      ),
    );

    expect(relative?.style.getPropertyValue('--stories-preview-image')).toBe(
      `url('${new URL('img/preview.png', document.baseURI).href}')`,
    );
    expect(dataUri?.style.getPropertyValue('--stories-preview-image')).toBe(
      "url('data:image/png;base64,AAA=')",
    );
    expect(empty?.getAttribute('style')).toBe(null);
  });

  it('подпись: выравнивание из titleProps — CSS-переменная, maxWidth — как раньше', () => {
    render(
      <Stories>
        <Stories.Preview
          slides={SLIDES}
          title="Подпись"
          size={80}
          titleProps={{ style: { textAlign: 'left' } }}
        />
      </Stories>,
    );
    const title = query(`.${storiesClassNames.previewTitle}`);

    expect(title?.classList.contains(previewStyles.title)).toBe(true);
    expect(title?.style.getPropertyValue('--stories-preview-title-align')).toBe(
      'left',
    );
    expect(title?.style.maxWidth).toBe('80px');
  });

  it('вьюер: классы модуля, z-index и цвет оверлея — CSS-переменные', async () => {
    const { ref } = renderStories({ zIndex: 123, overlayColor: 'red' });
    const banner = await openViewer(ref);

    const viewer = query(`.${storiesClassNames.viewer}`);
    expect(viewer?.classList.contains(viewerStyles.root)).toBe(true);
    expect(viewer?.style.getPropertyValue('--stories-z-index')).toBe('123');

    const overlay = query(`.${storiesClassNames.overlay}`);
    expect(overlay?.classList.contains(viewerStyles.overlay)).toBe(true);
    expect(overlay?.style.getPropertyValue('--stories-overlay-color')).toBe(
      'red',
    );
    expect(overlay?.dataset['closing']).toBeUndefined();

    expect(
      query(`.${storiesClassNames.stage}`)?.classList.contains(
        viewerStyles.stage,
      ),
    ).toBe(true);

    const next = query(`.${storiesClassNames.arrowNext}`);
    expect(next?.classList.contains(viewerStyles.arrow)).toBe(true);
    expect(next?.dataset['side']).toBe('next');
    expect(next?.hasAttribute('side')).toBe(false);

    const close = query(`.${storiesClassNames.close}`);
    expect(close?.classList.contains(viewerStyles.close)).toBe(true);

    expect(banner.classList.contains(bannerStyles.banner)).toBe(true);
    expect(banner.dataset['closing']).toBeUndefined();
    expect(banner.hasAttribute('closing')).toBe(false);
  });

  it('футер сегмента — в слоте действий с публичным классом', async () => {
    const { ref } = renderStories({}, [
      { src: 'https://example.com/f.png', footer: 'Действие' },
    ]);
    await openViewer(ref);

    const action = query(`.${storiesClassNames.action}`);
    expect(action?.classList.contains(bannerStyles.actionSlot)).toBe(true);
    expect(action?.textContent).toBe('Действие');
    expect(action?.parentElement?.classList.contains(bannerStyles.bottom)).toBe(
      true,
    );
  });

  it('закрытие: data-closing на частях, размонтирование по animationend баннера', async () => {
    const onClose = vi.fn();
    const { ref } = renderStories({ onClose });
    const banner = await openViewer(ref);

    act(() => ref.current?.close());
    expect(onClose).toHaveBeenCalledTimes(1);

    expect(banner.dataset['closing']).toBeDefined();
    expect(
      query<HTMLElement>(`.${storiesClassNames.overlay}`)?.dataset['closing'],
    ).toBeDefined();
    expect(
      query<HTMLElement>(`.${storiesClassNames.close}`)?.dataset['closing'],
    ).toBeDefined();

    // Всплывшая анимация потомка вьюер не закрывает
    const content = query(`.${storiesClassNames.content}`) as HTMLElement;
    fireAnimationEnd(content);
    expect(query(`.${storiesClassNames.viewer}`)).not.toBeNull();

    fireAnimationEnd(banner);
    expect(query(`.${storiesClassNames.viewer}`)).toBeNull();
  });

  it('контент: object-fit и признак загрузки — data-атрибуты', async () => {
    const { ref } = renderStories();
    await openViewer(ref);

    const content = query(`.${storiesClassNames.content}`);
    expect(content?.classList.contains(contentStyles.content)).toBe(true);

    const image = await waitFor(() => {
      const img = content?.querySelector('img');
      expect(img?.dataset['loaded']).toBeDefined();
      return img as HTMLImageElement;
    });
    expect(image.classList.contains(contentStyles.image)).toBe(true);
    expect(image.dataset['objectFit']).toBe('cover');

    act(() => ref.current?.next());
    await waitFor(() =>
      expect(
        query<HTMLImageElement>(`.${storiesClassNames.content} img`)?.dataset[
          'objectFit'
        ],
      ).toBe('contain'),
    );
  });

  it('прогресс: пара цветов по режиму и пройденные сегменты — data-атрибуты', async () => {
    const { ref } = renderStories({ mode: 'dark' });
    await openViewer(ref);

    const progress = query(`.${storiesClassNames.progress}`);
    expect(progress?.classList.contains(progressStyles.progress)).toBe(true);

    const getItems = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>(
          `.${storiesClassNames.progressItem}`,
        ),
      );

    const [first, second] = getItems();
    expect(first?.classList.contains(progressStyles.item)).toBe(true);
    expect(first?.dataset['onLight']).toBeDefined();
    expect(first?.dataset['past']).toBeUndefined();
    expect(second?.dataset['past']).toBeUndefined();

    const fill = first?.querySelector<HTMLElement>(`.${progressStyles.fill}`);
    expect(fill).not.toBeNull();
    expect(fill?.dataset['onLight']).toBeDefined();

    act(() => ref.current?.next());

    const [pastItem, currentItem] = getItems();
    expect(pastItem?.dataset['past']).toBeDefined();
    expect(pastItem?.querySelector(`.${progressStyles.fill}`)).toBeNull();
    expect(
      currentItem?.querySelector(`.${progressStyles.fill}`),
    ).not.toBeNull();
  });

  it('прогресс: в светлом режиме — пара onDark без data-on-light', async () => {
    const { ref } = renderStories({ mode: 'light' });
    await openViewer(ref);

    const item = query<HTMLElement>(`.${storiesClassNames.progressItem}`);
    expect(item?.dataset['onLight']).toBeUndefined();
  });
});

describe('Stories: анимация смены групп (View Transitions)', () => {
  const isSlideOn = () =>
    document.documentElement.dataset['dfStoriesSlide'] !== undefined;

  it('slide: правила включены, пока смонтирован вьюер', async () => {
    const { ref } = renderStories();
    expect(isSlideOn()).toBe(false);

    const banner = await openViewer(ref);
    expect(isSlideOn()).toBe(true);

    act(() => ref.current?.close());
    expect(isSlideOn()).toBe(true);

    fireAnimationEnd(banner);
    expect(isSlideOn()).toBe(false);
  });

  it('fade и none: правила пресета slide не включаются', async () => {
    const fade = renderStories({ groupTransition: 'fade' });
    await openViewer(fade.ref);
    expect(isSlideOn()).toBe(false);
    fade.unmount();

    const none = renderStories({ groupTransition: 'none' });
    await openViewer(none.ref);
    expect(isSlideOn()).toBe(false);
  });

  it('несколько вьюеров: атрибут снимается после последнего', async () => {
    const first = renderStories();
    const second = renderStories();
    await openViewer(first.ref);
    act(() => second.ref.current?.open(0));
    await waitFor(() =>
      expect(
        document.querySelectorAll(`.${storiesClassNames.viewer}`),
      ).toHaveLength(2),
    );

    first.unmount();
    expect(isSlideOn()).toBe(true);

    second.unmount();
    expect(isSlideOn()).toBe(false);
  });

  it('CSS совпадает с константами Stories и атрибутом-переключателем', () => {
    const banner = readCss('components/StoriesBanner/StoriesBanner.module.css');
    expect(banner).toContain(
      `view-transition-name: ${STORIES_VIEW_TRANSITION_NAME};`,
    );

    expect(banner).toContain(
      `aspect-ratio: ${STORIES_SIZES.bannerMaxWidth} / ${STORIES_SIZES.bannerMaxHeight};`,
    );
    expect(banner).toContain(`border-radius: ${STORIES_SIZES.bannerRadius}px;`);
    expect(banner).toContain(`padding: ${STORIES_SIZES.bannerPadding}px;`);

    const preview = readCss(
      'components/StoriesPreview/StoriesPreview.module.css',
    );
    expect(preview).toContain(`background: ${STORIES_RING_GRADIENT};`);
    expect(preview).toContain(
      `background-color: ${STORIES_PREVIEW_FALLBACK_BG};`,
    );
    expect(preview).toContain(`padding: ${STORIES_SIZES.ring}px;`);

    const viewer = readCss('components/StoriesViewer/StoriesViewer.module.css');
    expect(viewer).toContain(
      `padding: 0 ${(STORIES_SIZES.stageWidth - STORIES_SIZES.bannerMaxWidth) / 2}px;`,
    );
    expect(viewer).toContain(
      `::view-transition-new(${STORIES_VIEW_TRANSITION_NAME})`,
    );
    expect(viewer).toContain('[data-df-stories-slide]');
    expect(viewer).toContain("[data-df-stories-dir='next']");
    expect(viewer).toContain("[data-df-stories-dir='prev']");
  });

  it('анимации без forwards/both: итоговое состояние задаёт стиль', () => {
    for (const path of [
      'components/StoriesBanner/StoriesBanner.module.css',
      'components/StoriesViewer/StoriesViewer.module.css',
    ]) {
      const declarations = readCss(path)
        .split('\n')
        .filter((line) => /^\s*animation(-fill-mode)?:/.test(line));
      expect(declarations.length).toBeGreaterThan(0);
      for (const line of declarations) {
        expect(line).not.toMatch(/\b(forwards|both)\b/);
      }
    }
  });
});
