import { getPlanComparisonTone } from '@ui-kit/components/Charts/model/getPlanComparisonTone';
import { dataGreen, dataRed } from '@ui-kit/tokens';

import type { TrendCardProps } from '../types';

export type TrendBetter = Extract<
  TrendCardProps,
  { variant: 'change' }
>['better'];

export function getTrendTone(
  delta: number | null,
  better: TrendBetter,
  target = false,
) {
  if (target) return getPlanComparisonTone(delta, better);
  if (!better || !delta || !Number.isFinite(delta)) return undefined;
  const increased = delta > 0;
  return increased === (better === 'up') ? 'positive' : 'negative';
}

export function getTrendColor(
  delta: number | null,
  better: TrendBetter,
  target = false,
) {
  const tone = getTrendTone(delta, better, target);
  if (tone === undefined) return undefined;
  return tone === 'positive' ? dataGreen : dataRed;
}
