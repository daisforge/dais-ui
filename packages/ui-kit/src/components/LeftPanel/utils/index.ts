import { ADAPTIVE_1280_MIN_WIDTH, MIN_WIDTH } from '../constants';
import type {
  LeftPanelAdaptiveSlot,
  LeftPanelSlotSizesProps,
} from '../LeftPanel.types';

export const getLeftPanelSlotSizes = (
  isAdaptive1280: boolean,
): LeftPanelSlotSizesProps => ({
  buttonSize: isAdaptive1280 ? 'xs' : 's',
});

export const getLeftPanelMinWidth = (
  isAdaptive1280: boolean,
  minWidth?: number,
): number => minWidth ?? (isAdaptive1280 ? ADAPTIVE_1280_MIN_WIDTH : MIN_WIDTH);

type CssSize = number | string;

/** Число — пиксели, как у styled-components */
const toCssSize = (value: CssSize) =>
  typeof value === 'number' ? `${value}px` : value;

/**
 * CSS-переменные ширин контейнера.
 *
 * Значения повторяют sc-версию, включая width/minWidth/maxWidth из
 * containerProps (пропсы Box): число — пиксели; если sc-версия получала
 * строку, её max-width становился невалидным и действовал max-width Box,
 * то есть maxWidth.
 */
export const getLeftPanelContainerVars = ({
  width,
  minWidth,
  maxWidth,
}: {
  width?: CssSize;
  minWidth: CssSize;
  maxWidth: CssSize;
}): Record<`--${string}`, string> => {
  let visibleWidth: CssSize = maxWidth;
  if (width === undefined) {
    if (typeof minWidth === 'number') visibleWidth = minWidth;
  } else if (typeof width === 'number' && typeof maxWidth === 'number') {
    visibleWidth = Math.min(width, maxWidth);
  }

  return {
    '--left-panel-min-width': toCssSize(minWidth),
    '--left-panel-max-width': toCssSize(visibleWidth),
  };
};

export const renderLeftPanelSlot = (
  slot: LeftPanelAdaptiveSlot | undefined,
  slotSizes: LeftPanelSlotSizesProps,
) => (typeof slot === 'function' ? slot(slotSizes) : slot);
