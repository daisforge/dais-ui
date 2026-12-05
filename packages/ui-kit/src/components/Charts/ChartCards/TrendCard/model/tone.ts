import { getPlanComparisonTone } from '@ui-kit/components/Charts/model/getPlanComparisonTone';
import { formatSigned } from '@ui-kit/components/Charts/utils/numberFormat';
import { dataGreen, dataRed } from '@ui-kit/tokens';

import type { TrendCardProps } from '../types';

export type TrendBetter = Extract<
  TrendCardProps,
  { variant: 'change' }
>['better'];

/**
 * valueDigits нужен только для сравнения с планом: отклонение, которое после
 * округления показано нулём, не оценивается цветом, как у AreaPlanCard и
 * PeriodPlanCard. Иначе «0 к плану» окрашивался бы красным.
 */
export function getTrendTone(
  delta: number | null,
  better: TrendBetter,
  target = false,
  valueDigits?: number,
) {
  if (target) {
    if (
      delta &&
      formatSigned(delta, valueDigits) === formatSigned(0, valueDigits)
    ) {
      return undefined;
    }
    return getPlanComparisonTone(delta, better);
  }
  if (!better || !delta || !Number.isFinite(delta)) return undefined;
  const increased = delta > 0;
  return increased === (better === 'up') ? 'positive' : 'negative';
}

export function getTrendColor(
  delta: number | null,
  better: TrendBetter,
  target = false,
  valueDigits?: number,
) {
  const tone = getTrendTone(delta, better, target, valueDigits);
  if (tone === undefined) return undefined;
  return tone === 'positive' ? dataGreen : dataRed;
}
