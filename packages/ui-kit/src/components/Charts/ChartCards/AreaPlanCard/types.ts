import type { ChartCardAccent } from '@ui-kit/components/Charts/constants/chartCardAccents';
import type {
  ChartCardLoadOptions,
  ChartCardPendingState,
  ChartCardPropsWithLoadState,
} from '@ui-kit/components/Charts/model/cardLoadState';
import type { ChartPeriodSelectProps } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/types';

import type { GapAreaData, PaceAreaData } from './model/plan';

export interface AreaAppearance {
  curve: 'smooth' | 'straight';
  stroke: number;
  fill: number;
  /** Интенсивность фонового свечения от 0 до 1. Уступает приоритет cardGlow. @default 0.35 */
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

export interface AreaCardOptions extends ChartCardLoadOptions {
  size: AreaSize;
  /** Статичная подпись периода. По умолчанию показывается год из данных. */
  periodLabel?: string;
  /** Выбор набора данных в шапке вместо подписи периода. */
  headerSelect?: ChartPeriodSelectProps;
  /** Действие в нижнем углу карточки. */
  action?: { label: string; onClick: () => void };
  /** Цвет кнопки действия и фонового свечения. @default 'blue' */
  accent?: ChartCardAccent;
  /** Интенсивность фонового свечения от 0 до 1. По умолчанию используется appearance.glow или 0.35. */
  cardGlow?: number;
  cardRadius?: number;
  /** Число знаков после запятой у значений и абсолютного отклонения (0–20). По умолчанию до двух знаков. */
  valueDigits?: number;
  /** Благоприятное направление отклонения от плана или темпа. @default 'up' */
  better?: 'up' | 'down';
  appearance?: Partial<AreaAppearance>;
  motion?: boolean;
}

export interface PaceAreaCardProps extends AreaCardOptions {
  data: PaceAreaData;
  /** Показать отклонение целым числом независимо от valueDigits. @default false */
  wholeDeviation?: boolean;
}

export interface GapAreaCardProps extends AreaCardOptions {
  data: GapAreaData;
}

/** Накопленное отклонение от равномерного темпа или помесячная разница факта и плана. */
export type AreaPlanCardProps =
  | ({ variant: 'pace' } & PaceAreaCardProps)
  | ({ variant: 'gap' } & GapAreaCardProps);

/** Пропсы карточки с заливкой для всех состояний загрузки. */
export type AreaPlanCardInputProps =
  | ChartCardPropsWithLoadState<AreaPlanCardProps, 'data' | 'variant'>
  | (AreaCardOptions &
      ChartCardPendingState & {
        variant?: AreaPlanCardProps['variant'];
        data?: undefined;
      });
