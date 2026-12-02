import type { BaseCompositionCardProps } from '@ui-kit/utils/compositionChart/types';

/** Карточка состава целого с кольцевой диаграммой. */
export interface DonutCardProps extends BaseCompositionCardProps {
  /**
   * caps — проценты у дуг. list — список с долями.
   * @default 'caps'
   */
  layout?: 'caps' | 'list';
}
