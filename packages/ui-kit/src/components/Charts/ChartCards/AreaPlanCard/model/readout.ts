import {
  differenceUnit,
  formatNumber,
  formatSigned,
  withUnit as withUnitText,
} from '@ui-kit/components/Charts/utils/numberFormat';

import type { AreaCardOptions } from '../types';
import type { GapAreaRow, PaceAreaData, PaceAreaRow } from './plan';

type ComparisonTone = 'positive' | 'negative';
type Tone = ComparisonTone | 'accent';
export type AreaReadout = {
  value: string | null;
  status: string;
  detail?: string;
  compactStatus?: string;
  tone?: Tone;
};

export function getAreaTone(
  value: number | null,
  better: AreaCardOptions['better'],
): ComparisonTone | undefined {
  if (value === null || !better) return undefined;
  if (value === 0) return 'positive';
  const increased = value > 0;
  return increased === (better === 'up') ? 'positive' : 'negative';
}

function isFormattedZero(value: string) {
  return value === '0' || value.startsWith('0,');
}

function comparisonTone(
  value: number,
  formatted: string,
  better: AreaCardOptions['better'],
): Tone | undefined {
  if (!better) return undefined;
  if (value !== 0 && isFormattedZero(formatted)) return 'accent';
  return getAreaTone(value, better);
}

export function getPaceReadout(
  { actual, cumulative, gap }: PaceAreaRow,
  data: PaceAreaData,
  wholeDeviation: boolean,
  valueDigits: number | undefined,
  better: AreaCardOptions['better'],
): AreaReadout {
  const percentUnit = data.unit.trim() === '%' ? data.unit : '';
  if (cumulative === null) {
    return {
      value: null,
      status: actual === null ? 'Нет факта' : 'Нет накопленного факта',
      compactStatus: actual === null ? undefined : 'Нет накопления',
      detail:
        actual === null
          ? undefined
          : 'Факт за месяц есть, накопление недоступно',
    };
  }
  if (gap === null) {
    return {
      value: null,
      status: Number.isFinite(data.annualPlan)
        ? 'Отклонение недоступно'
        : 'Нет годового плана',
      detail: `накоплено ${withUnitText(
        formatNumber(cumulative, valueDigits),
        data.unit,
      )}`,
    };
  }
  const value = wholeDeviation
    ? formatSigned(Math.round(gap))
    : formatSigned(gap, valueDigits);
  const tone = comparisonTone(gap, value, better);
  let status = 'идём по\u00a0плану';
  if (!isFormattedZero(value)) {
    if (gap > 0)
      status = better === 'up' ? 'опережаем план' : 'выше планового темпа';
    else
      status =
        better === 'up' ? 'отстаём от\u00a0плана' : 'ниже планового темпа';
  }
  return {
    value,
    status,
    tone,
    detail: `накоплено ${withUnitText(
      formatNumber(cumulative, valueDigits),
      percentUnit,
    )} из\u00a0${withUnitText(
      formatNumber(data.annualPlan, valueDigits),
      percentUnit,
    )}`,
  };
}

export function getGapReadout(
  { actual, plan, delta, percent }: GapAreaRow,
  unit: string,
  valueDigits: number | undefined,
  better: AreaCardOptions['better'],
): AreaReadout {
  if (actual === null) {
    const planDetail =
      plan === null
        ? undefined
        : `план ${withUnitText(formatNumber(plan, valueDigits), unit)}`;
    return {
      value: null,
      status: 'Нет факта',
      compactStatus: planDetail,
      detail: planDetail,
    };
  }
  const value = formatNumber(actual, valueDigits);
  if (delta === null)
    return {
      value,
      status: plan === null ? 'Нет плана' : 'Разница недоступна',
    };
  const difference = formatSigned(delta, valueDigits);
  const absolute = `${withUnitText(
    difference,
    differenceUnit(unit),
  )} к\u00a0плану`;
  const tone = comparisonTone(delta, difference, better);
  if (percent === null) return { value, status: absolute, tone };
  return {
    value,
    status: `${formatNumber(Math.round(percent) || 0)}% плана`,
    detail: absolute,
    tone,
  };
}
