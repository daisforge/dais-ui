import type { ChartCardPropsWithLoadState } from '@ui-kit/utils/chartCardState/types';
import type { BaseCompositionCardProps } from '@ui-kit/utils/compositionChart/types';

/** Карточка состава целого с кольцевой диаграммой. */
export interface DonutCardProps extends BaseCompositionCardProps {
  /**
   * caps — проценты у дуг. list — список с долями.
   * @default 'caps'
   */
  layout?: 'caps' | 'list';
}

/** Пропсы карточки с кольцевой диаграммой для всех состояний загрузки. */
export type DonutCardInputProps = ChartCardPropsWithLoadState<
  DonutCardProps,
  'data'
>;
