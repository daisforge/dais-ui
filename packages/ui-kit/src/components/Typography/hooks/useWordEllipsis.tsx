import { createSharedResizeObserver } from '@ui-kit/utils/createSafeResizeObserver';
import {
  type ElementType,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import type { TypographyVariant } from '../Typography';
import { EllipsisWord } from '../TypographyWithAutoTooltip.styled';

const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Неразрывные пробелы остаются внутри группы, а обычные пробелы допускают перенос.
const wordGroups = /[^ \t\n\r\f]+|[ \t\n\r\f]+/gu;

// Один наблюдатель на все заголовки. При изменении ширины контейнера
// браузер сам пересчитывает размеры слов, наблюдать за каждым не нужно.
const updates = new WeakMap<Element, () => void>();
let observer: ResizeObserver | undefined;
function observeWidth(element: HTMLElement, update: () => void) {
  if (typeof ResizeObserver === 'undefined') return () => undefined;
  observer ??= createSharedResizeObserver((entries) => {
    for (const { target } of entries) updates.get(target)?.();
  });
  updates.set(element, update);
  observer.observe(element);
  return () => {
    observer?.unobserve(element);
    updates.delete(element);
  };
}

/** Обычный текст остаётся одним узлом. Только при переполнении по ширине обрезаем слова по отдельности. */
export function useWordEllipsis(
  ref: RefObject<HTMLElement>,
  text: string,
  lines: number,
  as?: ElementType,
  variant?: TypographyVariant,
) {
  const [layout, setLayout] = useState<'text' | 'words' | 'words-clamped'>(
    'text',
  );
  const wordsKey = useRef<string>();
  const wrapWords = layout !== 'text';

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const update = () => {
      const words = Array.from(
        element.querySelectorAll<HTMLElement>(String(EllipsisWord)),
      );
      const wordOverflow = wrapWords
        ? words.some((word) => word.scrollWidth > word.clientWidth)
        : element.scrollWidth > element.clientWidth;

      // Измерения строки и отдельных слов могут отличаться на долю пикселя.
      // При той же ширине не переключаемся между режимами по кругу.
      const key = `${variant}|${element.clientWidth}|${lines}|${text}`;
      if (!wordOverflow && !(wrapWords && wordsKey.current === key)) {
        wordsKey.current = undefined;
        setLayout('text');
        return;
      }

      wordsKey.current = key;
      // WebKit может добавить многоточие на последней строке с inline-block.
      // Считаем занятые строки, поскольку высота бокса меняется при включении clamp.
      const rows = new Set(words.map((word) => word.offsetTop)).size;
      setLayout(rows > lines ? 'words-clamped' : 'words');
    };
    update();
    const unsubscribe = observeWidth(element, update);

    // Загрузка шрифта может изменить ширину текста при прежнем размере заголовка.
    const fonts = element.ownerDocument.fonts;
    const onFontsLoaded = () => {
      wordsKey.current = undefined;
      update();
    };
    fonts?.addEventListener?.('loadingdone', onFontsLoaded);

    return () => {
      unsubscribe();
      fonts?.removeEventListener?.('loadingdone', onFontsLoaded);
    };
  }, [as, lines, ref, text, variant, wrapWords]);

  return {
    clamp: wrapWords && layout === 'words' ? undefined : lines,
    content: wrapWords
      ? Array.from(text.matchAll(wordGroups), ({ 0: part, index }) =>
          part.trim() ? <EllipsisWord key={index}>{part}</EllipsisWord> : part,
        )
      : text,
  };
}
