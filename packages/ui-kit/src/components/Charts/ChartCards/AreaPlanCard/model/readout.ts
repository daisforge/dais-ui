import {
  differenceUnit,
  formatNumber,
  formatSigned,
  withUnit as withUnitText,
} from '@ui-kit/components/Charts/utils/numberFormat';

import type { AreaCardOptions } from '../types';
import type { GapAreaRow, PaceAreaData, PaceAreaRow } from './plan';

type Tone = 'positive' | 'negative' | 'accent';
export type AreaReadout = {
  value: string | null;
  status: string;
  detail?: string;
  compactStatus?: string;
  tone?: Tone;
};

function comparisonTone(
  value: number,
  formatted: string,
  better: NonNullable<AreaCardOptions['better']>,
): Tone {
  if (formatted === '0' || formatted.startsWith('0,')) return 'accent';
  const isAbove = value > 0;
  return isAbove === (better === 'up') ? 'positive' : 'negative';
}

export function getPaceReadout(
  { actual, cumulative, gap }: PaceAreaRow,
  data: PaceAreaData,
  wholeDeviation: boolean,
  valueDigits: number | undefined,
  better: NonNullable<AreaCardOptions['better']>,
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
  const status = {
    accent: 'идём по\u00a0плану',
    positive: better === 'down' ? 'ниже планового темпа' : 'опережаем план',
    negative:
      better === 'down' ? 'выше планового темпа' : 'отстаём от\u00a0плана',
  }[tone];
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
  better: NonNullable<AreaCardOptions['better']>,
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
