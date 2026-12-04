import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import type {
  ChartCardPendingState,
  ChartCardPropsWithLoadState,
} from '@ui-kit/components/Charts/model/cardLoadState';

import type { GapAreaData, PaceAreaData } from './model/plan';

export interface AreaAppearance {
  curve: 'smooth' | 'straight';
  stroke: number;
  fill: number;
}

export const defaultAreaAppearance: AreaAppearance = {
  curve: 'smooth',
  stroke: 2,
  fill: 0.5,
};

export const areaSizes = ['s', 'm', 'l'] as const;
export type AreaSize = (typeof areaSizes)[number];

export interface AreaCardOptions extends ChartCardBaseProps<AreaSize> {
  /** Компоновка карточки. @default 's' */
  size?: AreaSize;
  /** Статичная подпись периода. По умолчанию показывается год из данных. */
  periodLabel?: string;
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
