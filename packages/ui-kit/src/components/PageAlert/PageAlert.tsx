import { EmbedIconButton } from '@ui-kit/components/EmbedIconButton';
import { Image } from '@ui-kit/components/Image';
import { TypographyWithAutoTooltip } from '@ui-kit/components/Typography';
import { IconClose } from '@ui-kit/icons';
import { textPrimary } from '@ui-kit/tokens';
import { forwardRef } from 'react';

import {
  PAGE_ALERT_DEFAULT_VIEW,
  PAGE_ALERT_ICONS,
  PAGE_ALERT_ROLES,
} from './constants';
import {
  StyledClose,
  StyledContent,
  StyledDescription,
  StyledIcon,
  StyledImageLayer,
  StyledRoot,
  StyledTexts,
  StyledTitle,
} from './styled';
import type { PageAlertProps } from './types';

/**
 * Информационный баннер страницы. Размещается под хедером на всю ширину.
 *
 * - `view` задаёт фон и иконку: `info`, `positive`, `negative`, `warning`.
 *   У `custom` иконки нет, фон — изображение из `image`.
 * - `title` и `description` — текст в одну строку; при обрезке показывается
 *   тултип. Нужен хотя бы один из них.
 * - Кнопка закрытия показывается, если передан `onClose`. Алерт сам не
 *   скрывается — показом управляет приложение.
 */
export const PageAlert = forwardRef<HTMLDivElement, PageAlertProps>(
  (
    {
      view = PAGE_ALERT_DEFAULT_VIEW,
      title,
      description,
      onClose,
      image,
      imageClassName,
      ...rest
    },
    ref,
  ) => {
    const hasClose = Boolean(onClose);

    return (
      <StyledRoot
        ref={ref}
        role={PAGE_ALERT_ROLES[view]}
        $view={view}
        $hasClose={hasClose}
        {...rest}
      >
        {view === 'custom' && image && (
          <StyledImageLayer aria-hidden className={imageClassName}>
            {typeof image === 'string' ? (
              <Image base="div" src={image} height="100%" />
            ) : (
              image
            )}
          </StyledImageLayer>
        )}

        <StyledContent $hasClose={hasClose}>
          {view !== 'custom' && (
            <StyledIcon>{PAGE_ALERT_ICONS[view]}</StyledIcon>
          )}
          <StyledTexts>
            {title && (
              <StyledTitle>
                <TypographyWithAutoTooltip
                  variant="BodyS"
                  bold
                  color={textPrimary}
                  tooltipText={title}
                >
                  {title}
                </TypographyWithAutoTooltip>
              </StyledTitle>
            )}
            {description && (
              <StyledDescription>
                <TypographyWithAutoTooltip
                  variant="BodyS"
                  color={textPrimary}
                  tooltipText={description}
                >
                  {description}
                </TypographyWithAutoTooltip>
              </StyledDescription>
            )}
          </StyledTexts>
        </StyledContent>

        {onClose && (
          <StyledClose>
            <EmbedIconButton
              size="m"
              view="secondary"
              aria-label="Закрыть"
              onClick={onClose}
            >
              <IconClose size="s" color="inherit" />
            </EmbedIconButton>
          </StyledClose>
        )}
      </StyledRoot>
    );
  },
);

PageAlert.displayName = 'PageAlert';
