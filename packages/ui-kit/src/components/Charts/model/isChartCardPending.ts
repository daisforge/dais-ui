import type {
  ChartCardLoadOptions,
  ChartCardPendingState,
} from './cardLoadState';

export function isChartCardPending(
  props: ChartCardLoadOptions,
): props is ChartCardLoadOptions & ChartCardPendingState {
  return props.loadState === 'loading' || props.loadState === 'error';
}
