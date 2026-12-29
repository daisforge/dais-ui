import {
  TypographyWithAutoTooltip,
  TypographyWithAutoTooltipProps,
} from '@ui-kit/components/Typography';
import type { TypographyVariant } from '@ui-kit/components/Typography/Typography';
import { textPrimary } from '@ui-kit/tokens/color';
import { mCls } from '@ui-kit/utils';
import { preloadImage } from '@ui-kit/utils/hooks';
import {
  CSSProperties as ReactCSSProperties,
  ReactElement,
  ReactNode,
} from 'react';

import { useStoriesContext } from '../../store/StoriesContext';
import { useStoriesSnapshot } from '../../store/useStoriesSnapshot';
import {
  STORIES_PREVIEW_DATA_COMPONENT,
  STORIES_SIZES,
  storiesClassNames,
} from '../../Stories.constants';
import styles from './StoriesPreview.module.css';
import { StoriesPreviewInternalProps } from './StoriesPreview.types';

type CssVariables = Record<`--${string}`, string>;

const URL_SCHEME_RE = /^[a-z][a-z\d+.-]*:/i;

/**
 * Значение background-image для CSS-переменной. Правило со styled-components
 * лежало в <style> документа, и относительный адрес картинки разрешался от
 * документа. url() внутри переменной браузер может разрешить от таблицы
 * стилей, где стоит var(), — CSS чанка, поэтому относительный адрес заранее
 * делается абсолютным. Адреса со схемой (https:, data:, blob:) не трогаем.
 */
const toCssImage = (image: string): string => {
  let href = image;
  if (typeof document !== 'undefined' && !URL_SCHEME_RE.test(image)) {
    try {
      href = new URL(image, document.baseURI).href;
    } catch {
      // Не адрес — оставляем строку как есть, как раньше
    }
  }
  // Кавычки обязательны: без них data-URI и URL со спецсимволами
  // (%, запятые, скобки) ломают парсинг url() и превью не отрисовывается.
  return `url('${href}')`;
};

export const StoriesPreview = (
  props: StoriesPreviewInternalProps,
): ReactElement => {
  const {
    slides,
    shape = 'circle',
    title,
    titleProps,
    image,
    viewed = false,
    size = STORIES_SIZES.circle,
    width,
    height,
    renderTrigger,
    className,
    // eslint-disable-next-line @typescript-eslint/naming-convention
    __index = 0,
  } = props;

  const { store, controller, preloadOnHover } = useStoriesContext();
  const snapshot = useStoriesSnapshot(store);
  const isActive = snapshot.isOpen && snapshot.groupIndex === __index;

  const triggerWidth = shape === 'rect' ? (width ?? size) : size;
  const triggerHeight = shape === 'rect' ? (height ?? size) : size;

  const handleClick = (): void => controller.open(__index);
  const handleEnter = (): void => {
    if (preloadOnHover && slides[0]) {
      preloadImage(slides[0].src);
    }
  };

  const renderInner = (): ReactNode => {
    if (renderTrigger) {
      return renderTrigger({ index: __index, viewed, isActive });
    }
    const bodyVariables: CssVariables | undefined = image
      ? { '--stories-preview-image': toCssImage(image) }
      : undefined;
    const bodyStyle: ReactCSSProperties | undefined = bodyVariables;
    return (
      <>
        {viewed ? null : (
          <div
            className={mCls(storiesClassNames.previewRing, styles.ring)}
            data-shape={shape}
          />
        )}
        <div
          className={mCls(storiesClassNames.previewBody, styles.body)}
          style={bodyStyle}
          data-shape={shape}
          data-viewed={viewed || undefined}
        />
      </>
    );
  };

  // Дефолты подписи + пользовательские titleProps поверх них.
  const titleContent: TypographyWithAutoTooltipProps<TypographyVariant> = {
    variant: 'BodyXXS',
    bold: true,
    lines: 2,
    tooltipText: title,
    color: textPrimary,
    ...titleProps,
    children: title,
  };
  const titleAlign = titleProps?.style?.textAlign ?? 'center';

  // Размеры триггера и выравнивание подписи — произвольные значения из
  // пропсов, классы под них не заготовить: они уходят в CSS-переменные модуля
  const previewVariables: CssVariables = {
    '--stories-preview-width': `${triggerWidth}px`,
    '--stories-preview-height': `${triggerHeight}px`,
  };
  const previewStyle: ReactCSSProperties = previewVariables;
  const titleVariables: CssVariables = {
    '--stories-preview-title-align': titleAlign,
  };
  // maxWidth инлайном был и в sc-версии — оставлен, чтобы не менять
  // приоритет над CSS потребителя
  const titleStyle: ReactCSSProperties = {
    maxWidth: triggerWidth,
    ...titleVariables,
  };

  return (
    <div
      className={mCls(storiesClassNames.preview, className, styles.preview)}
      style={previewStyle}
      data-component={STORIES_PREVIEW_DATA_COMPONENT}
    >
      <button
        className={styles.trigger}
        type="button"
        aria-label={title}
        data-shape={shape}
        onClick={handleClick}
        onMouseEnter={handleEnter}
      >
        {renderInner()}
      </button>

      {title ? (
        <div
          className={mCls(storiesClassNames.previewTitle, styles.title)}
          style={titleStyle}
        >
          <TypographyWithAutoTooltip {...titleContent} />
        </div>
      ) : null}
    </div>
  );
};
