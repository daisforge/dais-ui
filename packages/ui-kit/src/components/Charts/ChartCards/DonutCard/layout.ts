import { visibleParts } from '@ui-kit/components/Charts/model/composition/parts';
import { chartBodyHeight } from '@ui-kit/components/Charts/shared/CompositionCard/styled';

import type { DonutCardProps } from './types';

const geometry = {
  caps: { radius: 69, thickness: 16 },
  compactList: { radius: 36, thickness: 12 },
  wideList: { radius: 89, thickness: 20 },
};

export function resolveDonutLayout({
  size = 's',
  layout = 'caps',
  maxParts,
}: Pick<DonutCardProps, 'size' | 'layout' | 'maxParts'>) {
  const compact = size === 's';
  const caps = layout === 'caps';
  const smallList = compact && !caps;
  const limit = visibleParts(maxParts);
  const listGeometry = compact ? geometry.compactList : geometry.wideList;
  return {
    compact,
    caps,
    smallList,
    max: smallList ? Math.min(5, limit) : limit,
    chartSize: smallList ? 80 : chartBodyHeight,
    ...(caps ? geometry.caps : listGeometry),
  };
}

/**
 * Кольцо во всю высоту графика. Когда заголовок занимает две строки, кольцо
 * уменьшается вместе с областью графика, толщина дуг остаётся прежней.
 */
export function fitDonutLayout(
  layout: ReturnType<typeof resolveDonutLayout>,
  bodyHeight: number,
) {
  if (layout.smallList || bodyHeight >= layout.chartSize) return layout;
  const scale = bodyHeight / layout.chartSize;
  return {
    ...layout,
    chartSize: Math.floor(bodyHeight),
    radius: Math.floor(layout.radius * scale),
  };
}
