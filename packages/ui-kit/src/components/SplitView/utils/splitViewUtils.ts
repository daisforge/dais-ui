import type { CSSProperties } from 'react';

import { splitViewConstants as c } from '../SplitView.constants';
import type {
  SplitViewAdaptiveContent,
  SplitViewSlotSizesProps,
  SplVSizes,
} from '../SplitView.type';

type CssVariables = Record<`--${string}`, string>;

/**
 * CSS-переменная с headerHeight из пропса. Её читает SplitView.module.css;
 * без пропса там берётся --global-header-height.
 */
export const SPLIT_VIEW_HEADER_HEIGHT_VAR = '--split-view-header-height-prop';

/**
 * Ширины колонок грида — непрерывные значения из состояния ресайза, поэтому
 * они уходят в CSS-переменные в style, а правила читают их в модуле
 */
export const getSplitViewCssVars = (
  sizes: SplVSizes,
  sidebarIsClosed: boolean,
  sidebarPaddingLeftOnClosed: number | undefined,
  sidebarMinWidthPx: number = c.sidebarWidths.minWidthPx,
  headerHeight?: number,
): CSSProperties => {
  const sizesLast: SplVSizes & { separator: string } = sidebarIsClosed
    ? {
        ...sizes,
        main: 100,
        separator: `${sidebarPaddingLeftOnClosed ?? 0}px`,
        sidebar: 0,
      }
    : { ...sizes, separator: `${c.separatorDefaultWidth}px` };

  const { main, sidebar, sidebarPx, separator } = sizesLast;
  const vars: CssVariables = {
    [c.mainWidthVar]: `${main}fr`,
    [c.sidebarWidthVar]:
      sidebar === 0
        ? `minmax(0px, 0fr)`
        : `minmax(${sidebarMinWidthPx}px, ${sidebar}fr)`,
    [c.separatorWidthVar]: separator,
    ...(sidebarPx !== undefined && {
      [c.sidebarWidthInPxVar]: `${sidebarPx}px`,
    }),
    ...(headerHeight !== undefined && {
      [SPLIT_VIEW_HEADER_HEIGHT_VAR]: `${headerHeight}px`,
    }),
  };
  return vars;
};

export const getSplitViewSlotSizes = (
  isAdaptive1280: boolean,
): SplitViewSlotSizesProps => ({
  avatarSize: isAdaptive1280 ? 'm' : 'l',
});

export const getSplitViewSidebarMinWidthPx = (
  isAdaptive1280: boolean,
  minWidthPx?: number,
): number =>
  minWidthPx ??
  (isAdaptive1280
    ? c.sidebarWidths.adaptive1280MinWidthPx
    : c.sidebarWidths.minWidthPx);

export const renderSplitViewContent = (
  content: SplitViewAdaptiveContent | undefined,
  slotSizes: SplitViewSlotSizesProps,
) => (typeof content === 'function' ? content(slotSizes) : content);
