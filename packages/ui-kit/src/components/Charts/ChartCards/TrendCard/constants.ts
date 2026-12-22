import type { TrendCardSize } from './types';

/** Ширина карточки по размеру, px. Литералы — в TrendCard.module.css. */
export const trendCardWidths: Record<TrendCardSize, number> = {
  s: 250,
  m: 510,
  l: 510,
};

/** Высота карточки по размеру, px. Литералы — в TrendCard.module.css. */
export const trendCardHeights: Record<TrendCardSize, number> = {
  s: 250,
  m: 250,
  l: 510,
};
