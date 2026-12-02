import type { GapAreaData, PaceAreaData } from './model';

export interface AreaAppearance {
  curve: 'smooth' | 'straight';
  stroke: number;
  fill: number;
  glow: number;
}

export const defaultAreaAppearance: AreaAppearance = {
  curve: 'smooth',
  stroke: 2,
  fill: 0.5,
  glow: 0.35,
};

export const areaSizes = ['s', 'm', 'l'] as const;
export type AreaSize = (typeof areaSizes)[number];

export interface AreaCardOptions {
  size: AreaSize;
  /** Действие в нижнем углу карточки. */
  action?: { label: string; onClick: () => void };
  cardRadius?: number;
  appearance?: Partial<AreaAppearance>;
  motion?: boolean;
}

export interface PaceAreaCardProps extends AreaCardOptions {
  data: PaceAreaData;
  /** Округлить показанное отклонение до целого, как на финансовом дашборде. */
  wholeDeviation?: boolean;
}

export interface GapAreaCardProps extends AreaCardOptions {
  data: GapAreaData;
}

/** Накопленное отклонение от равномерного темпа или помесячная разница факта и плана. */
export type AreaPlanCardProps =
  | ({ variant: 'pace' } & PaceAreaCardProps)
  | ({ variant: 'gap' } & GapAreaCardProps);
