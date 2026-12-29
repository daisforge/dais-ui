import type { AreaPlanCardSize } from './types';

/** Ширина и высота карточки по размеру, px. Литералы — в AreaPlanCard.module.css. */
export const areaCardFrame: Record<
  AreaPlanCardSize,
  { width: number; height: number }
> = {
  s: { width: 250, height: 250 },
  m: { width: 510, height: 250 },
  l: { width: 510, height: 510 },
};

/** Высота графика по размеру, px. Литералы заполнителя — в AreaPlanCard.module.css. */
export const chartHeight: Record<AreaPlanCardSize, number> = {
  s: 132,
  m: 186,
  l: 322,
};
