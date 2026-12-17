import { Box } from '@ui-kit/components/Box';
import { IconButton } from '@ui-kit/components/IconButton';
import { TypographyWithAutoTooltip } from '@ui-kit/components/Typography';
import { IconChevronLeft, IconClose } from '@ui-kit/icons';
import { mCls } from '@ui-kit/utils';

import { usePopupDFContext } from '../ctxs';
import styles from '../PopupDF.module.css';
import type { PopupDFHeaderProps } from '../types';

export function Header({
  title,
  description,
  subHeader,
  rightBlock,
  showCloseButton = true,
  onBackButtonClick,
  onClose,
  className,
  ...rest
}: PopupDFHeaderProps) {
  const { onClose: onCloseFromContext, size } = usePopupDFContext();
  const resolvedOnClose = onClose ?? onCloseFromContext;
  const shouldShowCloseButton = showCloseButton && !!resolvedOnClose;
  const titleVariantBySize = { s: 'BodyXS', m: 'BodyM', l: 'H4' } as const;
  const titleVariant = titleVariantBySize[size];
  const descriptionVariant = size === 'l' ? 'BodyS' : 'BodyXS';
  const closeButtonSize = size === 's' ? 'xxs' : 'xs';
  const headerIconSize = 'xs';
  const isDescriptionPrimitive =
    typeof description === 'string' || typeof description === 'number';
  const alignTitleToClose = !description && shouldShowCloseButton;
  const alignTitleToCloseAttr = alignTitleToClose || undefined;

  return (
    <Box {...rest} className={mCls(styles.header, className)}>
      <div
        className={styles.headerTop}
        data-align-title-to-close={alignTitleToCloseAttr}
      >
        {onBackButtonClick && (
          <div className={styles.headerBackButton}>
            <IconButton
              onClick={onBackButtonClick}
              size={closeButtonSize}
              view="secondary"
              pin="circle-circle"
              title="Назад"
            >
              <IconChevronLeft size={headerIconSize} />
            </IconButton>
          </div>
        )}

        <div
          className={styles.headerContent}
          data-align-title-to-close={alignTitleToCloseAttr}
        >
          {title && (
            <div className={styles.headerTitle}>
              <TypographyWithAutoTooltip
                variant={titleVariant}
                bold
                lines={2}
                tooltipText={typeof title === 'string' ? title : undefined}
              >
                {title}
              </TypographyWithAutoTooltip>
            </div>
          )}
          {description && (
            <div className={styles.headerDescription}>
              {isDescriptionPrimitive ? (
                <TypographyWithAutoTooltip
                  variant={descriptionVariant}
                  lines={2}
                  tooltipText={description}
                >
                  {description}
                </TypographyWithAutoTooltip>
              ) : (
                description
              )}
            </div>
          )}
        </div>

        {rightBlock && (
          <div className={styles.headerRightBlock} data-size={size}>
            {rightBlock}
          </div>
        )}

        {shouldShowCloseButton && (
          <div
            className={styles.headerActions}
            data-size={size}
            data-has-right-block={rightBlock ? true : undefined}
          >
            <IconButton
              onClick={resolvedOnClose}
              size={closeButtonSize}
              view="secondary"
              pin="circle-circle"
              title="Закрыть"
            >
              <IconClose size={headerIconSize} />
            </IconButton>
          </div>
        )}
      </div>

      {subHeader && <div className={styles.headerSubHeader}>{subHeader}</div>}
    </Box>
  );
}
