import { Badge } from '@ui-kit/components/Badge';
import { BoxProps } from '@ui-kit/components/Box';
import type { IconButton } from '@ui-kit/components/IconButton';
import {
  TypographyWithAutoTooltip,
  type TypographyWithAutoTooltipProps,
} from '@ui-kit/components/Typography';
import { TypographyVariant } from '@ui-kit/components/Typography/Typography';
import { mergeClasses } from '@ui-kit/utils';
import { ComponentProps, CSSProperties, ReactNode } from 'react';

import { widgetClassNames as cls } from '../Widget.classNames';
import styles from '../Widget.module.css';
import { StyledHeader } from '../Widget.styled';
import { WidgetDivider } from './WidgetDivider';
import { WidgetIconButtonBack } from './WidgetIconButtonBack';
import { WidgetServiceButtons } from './WidgetServiceButtons';

type CssVariables = Record<`--${string}`, string>;

/** Отступ непрерывный — уходит в CSS-переменную, правило читает её в модуле */
const getBadgeStyle = (
  marginTop: number | undefined,
  style: CSSProperties | undefined,
): CSSProperties => {
  const cssVariables: CssVariables = {
    // 0 и undefined — без отступа, как в sc-версии
    '--widget-badge-margin-top': marginTop ? `${marginTop}px` : '0',
  };
  return { ...style, ...cssVariables };
};

export function WidgetHeader({
  title,
  titleSize,
  titleLeftSlot,
  titleRightSlot,
  badge,
  badgeMarginTop,
  subTitle,
  rightBlock,
  bottomBlock,
  onBackClick,
  showBackButton = false,
  fullScreened,
  toggleFullScreened,
  onClose,
  iconButtonsPin,
  titleTooltipProps,
  dividerBottom,
  ...rest
}: {
  titleLeftSlot?: ReactNode;
  /** Контент справа от заголовка (и badge, если есть). Например, Chips или другие компоненты */
  titleRightSlot?: ReactNode;
  title?: ReactNode;
  titleSize?: TypographyVariant;
  badge?: ComponentProps<typeof Badge>;
  badgeMarginTop?: number;
  subTitle?: ReactNode;
  rightBlock?: ReactNode;
  bottomBlock?: ReactNode;
  onBackClick?: () => void;
  showBackButton?: boolean;
  fullScreened?: boolean | null;
  toggleFullScreened?: () => void;
  onClose?: () => void;
  dividerBottom?: boolean;
  iconButtonsPin?: ComponentProps<typeof IconButton>['pin'];
  titleTooltipProps?: Omit<
    TypographyWithAutoTooltipProps<'H4'>,
    'variant' | 'children'
  >;
} & Omit<BoxProps, 'children'>) {
  const badgeMarginTopResult = badgeMarginTop ?? (!titleSize ? 2 : undefined);

  return (
    <StyledHeader {...rest} data-divider-bottom={dividerBottom || undefined}>
      <div className={cls.headerTitlesContainer}>
        {showBackButton && <WidgetIconButtonBack onClick={onBackClick} />}
        {titleLeftSlot && (
          <div className={cls.headerSlotToTheLeftOfTitle}>{titleLeftSlot}</div>
        )}
        <div className={cls.headerTitlesBox}>
          {title && (
            <div className={cls.headerTitle}>
              <TypographyWithAutoTooltip
                variant={titleSize ?? 'H4'}
                bold
                lines={2}
                tooltipText={typeof title === 'string' ? title : undefined}
                {...titleTooltipProps}
              >
                {title}
              </TypographyWithAutoTooltip>
              {typeof titleRightSlot === 'undefined' && badge && (
                <Badge
                  {...badge}
                  // view фиксирован, как раньше в .attrs: перекрывает badge.view
                  view="default"
                  className={mergeClasses(
                    cls.headerBadge,
                    styles.badge,
                    badge.className,
                  )}
                  style={getBadgeStyle(badgeMarginTopResult, badge.style)}
                />
              )}
              {titleRightSlot}
            </div>
          )}
          {subTitle && <p className={cls.headerSubTitle}>{subTitle}</p>}
        </div>
      </div>
      <div className={cls.headerRightBlock}>
        {rightBlock}

        {rightBlock && (onClose || typeof fullScreened === 'boolean') && (
          <WidgetDivider />
        )}

        <WidgetServiceButtons
          onClose={onClose}
          fullScreened={fullScreened}
          toggleFullScreened={toggleFullScreened}
          iconButtonsPin={iconButtonsPin}
        />
      </div>
      {bottomBlock && (
        <div className={cls.headerBottomBlock}>{bottomBlock}</div>
      )}
    </StyledHeader>
  );
}
