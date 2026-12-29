import { Link } from '@ui-kit/components/Link';
import { Tooltip } from '@ui-kit/components/Tooltip';
import { TypographyWithAutoTooltip } from '@ui-kit/components/Typography';
import { IconInfoCircleOutline } from '@ui-kit/icons';
import { textSecondary } from '@ui-kit/tokens';
import { mergeClasses } from '@ui-kit/utils';

import { analyticalWidgetClassNames as cls } from '../../AnalyticalWidget.constants';
import styles from './AnalyticalWidgetHeader.module.css';
import { AnalyticalWidgetHeaderProps } from './AnalyticalWidgetHeader.types';
import { AnalyticalWidgetTitle } from './AnalyticalWidgetTitle';

export const AnalyticalWidgetHeader = ({
  title,
  titleTooltipProps,
  badge,
  badgeStyles,
  subtitle,
  subtitleTooltipProps,
  infoTooltipText,
  infoTooltipProps,
  rightSlot,
  className,
  titleLinkProps,
}: AnalyticalWidgetHeaderProps) => (
  <header className={mergeClasses(styles.header, cls.header, className)}>
    <div className={styles.leftSlot}>
      <div className={styles.titleContainer}>
        {title && titleLinkProps ? (
          <Link
            underline="none"
            {...titleLinkProps}
            className={mergeClasses(styles.titleLink, titleLinkProps.className)}
          >
            <AnalyticalWidgetTitle
              title={title}
              titleTooltipProps={titleTooltipProps}
            />
          </Link>
        ) : (
          <AnalyticalWidgetTitle
            title={title}
            titleTooltipProps={titleTooltipProps}
          />
        )}
        {badge && (
          <p className={styles.afterTitle} style={badgeStyles}>
            {badge}
          </p>
        )}
        {infoTooltipText && (
          <div
            className={mergeClasses(styles.headerActions, cls.headerActions)}
          >
            <Tooltip
              trigger="hover"
              placement="top"
              text={infoTooltipText}
              target={
                <IconInfoCircleOutline
                  size="xs"
                  style={{
                    cursor: 'pointer',
                    color: textSecondary,
                  }}
                />
              }
              className={mergeClasses(cls.popoverInfo)}
              {...infoTooltipProps}
            />
          </div>
        )}
      </div>
      {subtitle &&
        (typeof subtitle === 'string' ? (
          <TypographyWithAutoTooltip
            className={styles.textWithTooltip}
            variant="BodyXS"
            tooltipText={subtitle}
            style={{
              color: textSecondary,
              wordBreak: 'normal',
            }}
            tooltipProps={{
              placement: 'top',
              ...subtitleTooltipProps,
            }}
            lines={1}
          >
            {subtitle}
          </TypographyWithAutoTooltip>
        ) : (
          subtitle
        ))}
    </div>
    {rightSlot && <div className={styles.rightSlot}>{rightSlot}</div>}
  </header>
);
