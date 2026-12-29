import {
  Breadcrumbs,
  type BreadcrumbsPropsComp,
} from '@ui-kit/components/Breadcrumbs';
import { IconButton } from '@ui-kit/components/IconButton';
import { TypographyWithAutoTooltip } from '@ui-kit/components/Typography';
import { UsefulKnowledgeButton } from '@ui-kit/components/UsefulKnowledgeButton';
import { IconChevronLeft } from '@ui-kit/icons';
import { textSecondary } from '@ui-kit/tokens';
import { mCls, useBreakpoint } from '@ui-kit/utils';
import { ComponentProps, forwardRef } from 'react';

import { pageTitleClassNames as cls } from './PageTitle.classNames';
import styles from './PageTitle.module.css';
import type {
  PageTitleIconButtonProps,
  PageTitleProps,
} from './PageTitle.types';
import { getPageTitleSlotSizes, renderPageTitleSlot } from './utils';

const PageTitleBackIconButton = ({
  isAdaptive1280,
  ...props
}: PageTitleIconButtonProps & { isAdaptive1280?: boolean }) => (
  <div
    className={mCls(styles.backButton, cls.backIconButton)}
    data-adaptive={isAdaptive1280 ? '' : undefined}
  >
    <IconButton
      size="xs"
      view="secondary"
      className={cls.backIconButton}
      pin="circle-circle"
      {...props}
    >
      <IconChevronLeft size="xs" color="inherit" />
    </IconButton>
  </div>
);

const PageTitleBreadcrumbs = ({
  breadcrumbs,
}: {
  breadcrumbs: PageTitleProps['breadcrumbs'];
}) => {
  if (!breadcrumbs) return null;

  const breadcrumbsProps: BreadcrumbsPropsComp = {
    size: 'm',
    ...breadcrumbs,
  };

  return (
    <div className={cls.breadcrumbs}>
      <Breadcrumbs {...breadcrumbsProps} />
    </div>
  );
};

const PageTitleHeading = ({
  title,
  titleTypographyProps,
}: {
  title: PageTitleProps['title'];
  titleTypographyProps?: PageTitleProps['titleTypographyProps'];
}) => {
  if (!title) return null;

  return (
    <div className={mCls(styles.title, cls.title)}>
      <TypographyWithAutoTooltip
        variant="H2"
        bold
        tooltipText={
          (titleTypographyProps && 'tooltipText' in titleTypographyProps
            ? titleTypographyProps['tooltipText']
            : undefined) ?? title
        }
        {...titleTypographyProps}
      >
        {title}
      </TypographyWithAutoTooltip>
    </div>
  );
};

const PageTitleSubtitle = ({
  subtitle,
  subtitleTypographyProps,
}: {
  subtitle: PageTitleProps['subtitle'];
  subtitleTypographyProps?: PageTitleProps['subtitleTypographyProps'];
}) => {
  if (!subtitle) return null;

  return (
    <div className={cls.subtitle}>
      <TypographyWithAutoTooltip
        variant="BodyS"
        color={textSecondary}
        tooltipText={
          (subtitleTypographyProps && 'tooltipText' in subtitleTypographyProps
            ? subtitleTypographyProps['tooltipText']
            : undefined) ?? subtitle
        }
        {...subtitleTypographyProps}
      >
        {subtitle}
      </TypographyWithAutoTooltip>
    </div>
  );
};

const PageTitleRoot = forwardRef<
  HTMLDivElement,
  PageTitleProps & ComponentProps<'div'>
>(
  (
    {
      title,
      titleTypographyProps,
      subtitle,
      subtitleTypographyProps,
      titleSlot,
      rightSlot,
      disableMediaAdaptive = false,
      breadcrumbs,
      /*
       * $css только вынимается из rest, чтобы не попасть в DOM. В sc-версии
       * StyledRoot принимал его, но не подставлял в шаблон, — стили из $css
       * не применялись, и вид без изменений сохраняет это поведение.
       */
      $css: _css,
      className,
      showBackButton,
      onBackClick,
      ...rest
    },
    ref,
  ) => {
    const { down } = useBreakpoint();
    const isAdaptive1280 = !disableMediaAdaptive && down('xl');
    const slotSizes = getPageTitleSlotSizes(isAdaptive1280);
    const renderedTitleSlot = renderPageTitleSlot(titleSlot, slotSizes);
    const renderedRightSlot = renderPageTitleSlot(rightSlot, slotSizes);

    return (
      <div
        ref={ref}
        className={mCls(styles.root, cls.root, className)}
        {...rest}
      >
        {breadcrumbs && <PageTitleBreadcrumbs breadcrumbs={breadcrumbs} />}

        <div className={mCls(styles.content, cls.content)}>
          <div className={mCls(styles.leftBlock, cls.leftBlock)}>
            {showBackButton && (
              <PageTitleBackIconButton
                isAdaptive1280={isAdaptive1280}
                onClick={onBackClick}
              />
            )}
            {(title || subtitle || renderedTitleSlot) && (
              <div className={mCls(styles.titleBlock, cls.titleBlock)}>
                {(title || renderedTitleSlot) && (
                  <div className={mCls(styles.titleRow, cls.titleRow)}>
                    <PageTitleHeading
                      title={title}
                      titleTypographyProps={titleTypographyProps}
                    />
                    {renderedTitleSlot && (
                      <div className={mCls(styles.titleSlot, cls.titleSlot)}>
                        {renderedTitleSlot}
                      </div>
                    )}
                  </div>
                )}
                <PageTitleSubtitle
                  subtitle={subtitle}
                  subtitleTypographyProps={subtitleTypographyProps}
                />
              </div>
            )}
          </div>

          {renderedRightSlot && (
            <div className={mCls(styles.rightBlock, cls.rightBlock)}>
              {renderedRightSlot}
            </div>
          )}
        </div>
      </div>
    );
  },
);

PageTitleRoot.displayName = 'PageTitle';

/**
 * Компонент `PageTitle` предназначен для отображения заголовка страницы с опциональными breadcrumbs, кнопкой «назад», заголовком, подзаголовком и правым блоком действий.
 * Компонент автоматически обрабатывает длинные тексты через `TypographyWithAutoTooltip`, показывая тултип при обрезке.
 * - `title` — заголовок страницы (текст). Оборачивается в `TypographyWithAutoTooltip` с `variant="H2"` и `bold={true}`.
 * - `subtitle` — подзаголовок/описание страницы (текст). Оборачивается в `TypographyWithAutoTooltip` с `variant="BodyS"`.
 * - `titleTypographyProps` / `subtitleTypographyProps` — пропсы для настройки `TypographyWithAutoTooltip` (включая `tooltipText`, `tooltipProps`, `lines` и другие).
 * - `breadcrumbs` — пропсы для компонента `Breadcrumbs`. По умолчанию `size='m'`, но можно переопределить.
 * - `showBackButton` / `onBackClick` — управление отображением кнопки «назад» слева от заголовка.
 * - `titleSlot` — кастомный слот правее заголовка.
 * - `rightSlot` — контент справа, прижатый к правому краю и к нижней границе компонента.
 */
export const PageTitle = Object.assign(PageTitleRoot, {
  UsefulKnowledgeButton,
});
