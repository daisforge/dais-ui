import { Box } from '@ui-kit/components/Box';
import { IconButton } from '@ui-kit/components/IconButton';
import { TypographyWithAutoTooltip } from '@ui-kit/components/Typography';
import { IconClose } from '@ui-kit/icons';
import { mCls } from '@ui-kit/utils';

import { usePopoverDFContext } from '../ctxs';
import styles from '../PopoverDF.module.css';
import type { PopoverDFHeaderProps } from '../types';

export function Header({
  title,
  description,
  bottomBlock,
  showCloseButton = true,
  onClose,
  className,
  ...rest
}: PopoverDFHeaderProps) {
  const { onClose: onCloseFromContext, size } = usePopoverDFContext();
  const resolvedOnClose = onClose ?? onCloseFromContext;
  const shouldShowCloseButton = showCloseButton && !!resolvedOnClose;
  const titleVariant = size === 's' ? 'BodyXS' : 'BodyM';
  const descriptionVariant = size === 's' ? 'BodyXXS' : 'BodyXS';
  const closeButtonSize = size === 's' ? 'xxs' : 'xs';
  const closeIconSize = 'xs';
  const isDescriptionPrimitive =
    typeof description === 'string' || typeof description === 'number';

  return (
    <Box {...rest} className={mCls(styles.header, className)}>
      <div className={styles.headerContent}>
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
          <div className={styles.headerDescription} data-size={size}>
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

      {shouldShowCloseButton && (
        <div className={styles.headerActions}>
          <IconButton
            onClick={resolvedOnClose}
            size={closeButtonSize}
            view="secondary"
            pin="circle-circle"
            title="Закрыть"
          >
            <IconClose size={closeIconSize} />
          </IconButton>
        </div>
      )}

      {bottomBlock && <div className={styles.headerBottom}>{bottomBlock}</div>}
    </Box>
  );
}
