import type { ChartCardPropsWithLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import type { BaseCompositionCardProps } from '@ui-kit/components/Charts/model/composition/types';

/** Карточка состава целого с кольцевой диаграммой. */
export interface DonutCardProps extends BaseCompositionCardProps {
  /**
   * caps — проценты у дуг в S, в M доли только в списке. list — список с долями.
   * @default 'caps'
   */
  layout?: 'caps' | 'list';
}

/** Пропсы карточки с кольцевой диаграммой для всех состояний загрузки. */
export type DonutCardInputProps = ChartCardPropsWithLoadState<
  DonutCardProps,
  'data'
>;
