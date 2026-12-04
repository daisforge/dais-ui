import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import type {
  ChartCardPendingState,
  ChartCardPropsWithLoadState,
} from '@ui-kit/components/Charts/model/cardLoadState';

import type { GapAreaData, PaceAreaData } from './model/plan';

export const areaPlanCardSizes = ['s', 'm', 'l'] as const;
export type AreaPlanCardSize = (typeof areaPlanCardSizes)[number];

export interface AreaPlanCardOptions
  extends ChartCardBaseProps<AreaPlanCardSize> {
  /** Компоновка карточки. @default 's' */
  size?: AreaPlanCardSize;
  /** Статичная подпись периода. По умолчанию показывается год из данных. */
  periodLabel?: string;
  /** Благоприятное направление отклонения от плана или темпа. Без него оценка нейтральная. */
  better?: 'up' | 'down';
}

export interface PaceAreaCardProps extends AreaPlanCardOptions {
  data: PaceAreaData;
  /** Показать отклонение целым числом независимо от valueDigits. @default false */
  wholeDeviation?: boolean;
}

export interface GapAreaCardProps extends AreaPlanCardOptions {
  data: GapAreaData;
}

/** Накопленное отклонение от равномерного темпа или помесячная разница факта и плана. */
export type AreaPlanCardProps =
  | ({ variant: 'pace' } & PaceAreaCardProps)
  | ({ variant: 'gap' } & GapAreaCardProps);

/** Пропсы карточки с заливкой для всех состояний загрузки. */
export type AreaPlanCardInputProps =
  | ChartCardPropsWithLoadState<AreaPlanCardProps, 'data' | 'variant'>
  | (AreaPlanCardOptions &
      ChartCardPendingState & {
        variant?: AreaPlanCardProps['variant'];
        data?: undefined;
      });
