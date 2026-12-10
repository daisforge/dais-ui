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
    // Проценты у дуг только в S, в M доли в легенде, и кольцо занимает всю высоту графика.
    ...(caps && compact ? geometry.caps : listGeometry),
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

/** Зазор между дугами в градусах: на средней линии кольца он равен spacing пикселей. */
export function ringGapAngle(
  count: number,
  radius: number,
  thickness: number,
  spacing: number,
) {
  return count > 1 ? (spacing * 180) / ((radius - thickness / 2) * Math.PI) : 0;
}

/**
 * Середины дуг в градусах так же, как их раскладывает Pie из Recharts в Ring:
 * от 12 часов по часовой стрелке, с зазором gap между ненулевыми долями.
 */
export function ringMidAngles(fractions: readonly number[], gap: number) {
  const sum = fractions.reduce((total, value) => total + value, 0);
  const nonZero = fractions.filter((value) => value !== 0).length;
  const padding = nonZero > 1 ? gap : 0;
  const available = 360 - nonZero * padding;
  const firstNonZero = fractions.findIndex((value) => value !== 0);
  let end = 90 - gap / 2;
  return fractions.map((value, index) => {
    const padded = value !== 0 && index > 0 && index !== firstNonZero;
    const start = index === 0 ? end : end - (padded ? padding : 0);
    end = start - (sum > 0 ? (value / sum) * available : 0);
    return (start + end) / 2;
  });
}

/** Зазор от внешнего края дуги до ближайшего края подписи доли. */
export const ringLabelGap = 6;

interface RingLabelInput {
  key: string;
  fraction: number;
  /** Ширина текста подписи, 0 у доли без подписи. */
  width: number;
}

/**
 * Подписи долей у кольца S. Центр подписи отодвинут от кольца на зазор плюс
 * проекцию половины её размеров на направление к дуге, поэтому от дуги до
 * ближайшего края любой подписи одно и то же расстояние. Центр кольца стоит
 * посередине ширины графика, а не середина кольца вместе с подписями: подписи
 * разной ширины иначе уводят кольцо вбок. Кольцо сдвигается от середины, только
 * если иначе подпись выйдет за край графика.
 */
export function layoutRingLabels({
  labels,
  size,
  radius,
  gap,
  bodyWidth,
  textHalfHeight,
}: {
  labels: readonly RingLabelInput[];
  size: number;
  radius: number;
  gap: number;
  bodyWidth: number;
  textHalfHeight: number;
}) {
  const center = size / 2;
  const angles = ringMidAngles(
    labels.map(({ fraction }) => fraction),
    gap,
  );
  const placed = labels.map(({ key, width }, index) => {
    const angle = ((angles[index] ?? 0) * Math.PI) / 180;
    const dirX = Math.cos(angle);
    const dirY = -Math.sin(angle);
    const reach =
      radius +
      ringLabelGap +
      (width / 2) * Math.abs(dirX) +
      textHalfHeight * Math.abs(dirY);
    return {
      key,
      width,
      dirX,
      x: center + reach * dirX,
      y: center + reach * dirY,
    };
  });
  const shown = placed.filter(({ width }) => width > 0);
  const left = Math.min(
    center - radius,
    ...shown.map(({ x, width }) => x - width / 2),
  );
  const right = Math.max(
    center + radius,
    ...shown.map(({ x, width }) => x + width / 2),
  );
  const centred = bodyWidth / 2 - center;
  const minOffset = -left;
  const maxOffset = bodyWidth - right;
  const offset =
    minOffset > maxOffset
      ? (bodyWidth - (right - left)) / 2 - left
      : Math.min(Math.max(centred, minOffset), maxOffset);
  return {
    offset: Math.round(offset),
    labels: new Map(placed.map((label) => [label.key, label])),
  };
}
