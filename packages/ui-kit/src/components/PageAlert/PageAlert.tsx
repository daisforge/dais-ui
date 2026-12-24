import { EmbedIconButton } from '@ui-kit/components/EmbedIconButton';
import { Image } from '@ui-kit/components/Image';
import { TypographyWithAutoTooltip } from '@ui-kit/components/Typography';
import { IconClose } from '@ui-kit/icons';
import { textPrimary } from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import { forwardRef, type MouseEvent, type ReactNode } from 'react';

import { cls } from './classNames';
import {
  PAGE_ALERT_DEFAULT_VIEW,
  PAGE_ALERT_ICONS,
  PAGE_ALERT_NEW_YEAR_SOURCES,
  PAGE_ALERT_NEW_YEAR_TITLE,
  PAGE_ALERT_ROLES,
  PAGE_ALERT_SNOW_LAYERS,
  PAGE_ALERT_TOOLTIP_PROPS,
} from './constants';
import { usePageAlertHeight } from './hooks/usePageAlertHeight';
import styles from './PageAlert.module.css';
import type {
  PageAlertImageSource,
  PageAlertProps,
  PageAlertView,
} from './types';

// Пропускает пустые узлы, но не 0: `title && …` вывел бы 0 мимо обёртки текста.
const hasContent = (node: ReactNode) =>
  node !== undefined && node !== null && node !== false && node !== '';

const renderPicture = (
  sources: PageAlertImageSource[],
  view: PageAlertView,
) => {
  const fallback =
    sources.find(({ media }) => !media) ?? sources[sources.length - 1];

  return (
    <picture className={styles.picture} data-view={view}>
      {sources
        .filter((source) => source !== fallback)
        .map(({ media, srcSet }) => (
          <source key={`${media}|${srcSet}`} media={media} srcSet={srcSet} />
        ))}
      <img srcSet={fallback?.srcSet} alt="" />
    </picture>
  );
};

const getBackground = (view: PageAlertView, image: PageAlertProps['image']) => {
  if (view === 'newYear') return PAGE_ALERT_NEW_YEAR_SOURCES;
  if (view === 'custom') return image;
  return undefined;
};

const renderImage = (
  image: NonNullable<PageAlertProps['image']>,
  view: PageAlertView,
) => {
  if (typeof image === 'string') {
    return <Image base="div" src={image} height="100%" />;
  }
  if (Array.isArray(image)) return renderPicture(image, view);
  return image;
};

/**
 * Информационный баннер страницы. Размещается под хедером на всю ширину.
 *
 * - `view` задаёт фон и иконку: `info`, `positive`, `negative`, `warning`.
 *   У `custom` иконки нет, фон — изображение из `image`. `newYear` — готовый
 *   новогодний баннер со встроенной иллюстрацией и заголовком по умолчанию,
 *   по умолчанию со снегом, `snow={false}` его выключает.
 * - `title` и `description` — текст в одну строку; при обрезке показывается
 *   тултип. Нужен хотя бы один из них.
 * - Кнопка закрытия показывается, если передан `onClose`. Алерт сам не
 *   скрывается — показом управляет приложение.
 * - `opened` включает управление показом: алерт задаёт на `html` переменную
 *   `--global-page-alert-height` (48px или 0px), анимирует её смену и после
 *   закрытия не рендерится.
 */
export const PageAlert = forwardRef<HTMLDivElement, PageAlertProps>(
  (
    {
      view = PAGE_ALERT_DEFAULT_VIEW,
      opened,
      title: titleProp,
      description,
      onClose,
      image,
      imageClassName,
      snow = true,
      className,
      ...rest
    },
    ref,
  ) => {
    const { rendered, animating } = usePageAlertHeight(opened);
    const hasClose = Boolean(onClose);
    // Закрывающийся алерт ещё 300 мс в DOM: повторный клик или Enter по
    // крестику не должен снова вызвать onClose.
    const handleClose = (event: MouseEvent<HTMLButtonElement>) => {
      if (opened === false) return;
      onClose?.(event);
    };
    const title =
      titleProp ?? (view === 'newYear' ? PAGE_ALERT_NEW_YEAR_TITLE : undefined);
    const background = getBackground(view, image);
    const icon = PAGE_ALERT_ICONS[view];
    const hasBackground = Array.isArray(background)
      ? background.length > 0
      : Boolean(background);

    if (!rendered) return null;

    return (
      <div
        ref={ref}
        role={PAGE_ALERT_ROLES[view]}
        {...rest}
        className={mCls(styles.root, cls.root, className)}
        data-view={view}
        data-has-close={hasClose || undefined}
        data-animating={animating || undefined}
      >
        {background && hasBackground && (
          <div
            aria-hidden
            className={mCls(styles.image, cls.image, imageClassName)}
          >
            {renderImage(background, view)}
          </div>
        )}

        {snow && view === 'newYear' && (
          <div aria-hidden className={mCls(styles.snow, cls.snow)}>
            {PAGE_ALERT_SNOW_LAYERS.map((layer) => (
              <div
                key={layer}
                className={styles.snowLayer}
                data-layer={layer}
              />
            ))}
          </div>
        )}

        <div
          className={mCls(styles.content, cls.content)}
          data-has-close={hasClose || undefined}
        >
          {icon && <div className={mCls(styles.icon, cls.icon)}>{icon}</div>}
          <div className={mCls(styles.texts, cls.texts)}>
            {hasContent(title) && (
              <div className={mCls(styles.title, cls.title)}>
                <TypographyWithAutoTooltip
                  variant="BodyM"
                  bold
                  color={textPrimary}
                  tooltipText={title}
                  tooltipProps={PAGE_ALERT_TOOLTIP_PROPS}
                >
                  {title}
                </TypographyWithAutoTooltip>
              </div>
            )}
            {hasContent(description) && (
              <div className={mCls(styles.description, cls.description)}>
                <TypographyWithAutoTooltip
                  variant="BodyM"
                  color={textPrimary}
                  tooltipText={description}
                  tooltipProps={PAGE_ALERT_TOOLTIP_PROPS}
                >
                  {description}
                </TypographyWithAutoTooltip>
              </div>
            )}
          </div>
        </div>

        {onClose && (
          <div className={mCls(styles.close, cls.close)}>
            <EmbedIconButton
              size="m"
              view="secondary"
              aria-label="Закрыть"
              onClick={handleClose}
            >
              <IconClose size="s" color="inherit" />
            </EmbedIconButton>
          </div>
        )}
      </div>
    );
  },
);

PageAlert.displayName = 'PageAlert';
