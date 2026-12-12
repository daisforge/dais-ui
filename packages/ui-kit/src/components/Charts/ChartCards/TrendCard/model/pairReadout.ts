import {
  differenceUnit,
  formatNumber,
  formatSigned,
  relativeChange,
} from '@ui-kit/components/Charts/utils/numberFormat';

import { withUnitText } from '../utils/format';
import { getTrendTone, type TrendBetter } from './tone';

function roundToTenth(value: number) {
  return Math.abs(value) <= Number.MAX_VALUE / 10
    ? Math.round(value * 10) / 10
    : value;
}

function changeOf(value: number | null, base: number | null) {
  if (value === null || base === null) return null;
  const delta = value - base;
  if (!Number.isFinite(delta)) return null;
  return { delta, percent: relativeChange(delta, base) };
}

/**
 * Знаков после запятой у изменений обоих рядов поровну: «+5,0%» рядом
 * с «+3,2%», а не «+5%». Без valueDigits изменения округляются до десятых.
 */
export function getPairDigits(
  pairs: readonly (readonly [number | null, number | null])[],
) {
  const percents: number[] = [];
  const deltas: number[] = [];
  for (const [value, base] of pairs) {
    const change = changeOf(value, base);
    if (change) deltas.push(change.delta);
    if (change && change.percent !== null) percents.push(change.percent);
  }
  const digits = (values: number[]) =>
    values.some((item) => !Number.isInteger(roundToTenth(item))) ? 1 : 0;
  return { percent: digits(percents), delta: digits(deltas) };
}

/** Собирает основное число и подпись для сравнения выбранной точки с первой точкой ряда. */
export function getPairReadout(
  value: number | null,
  base: number | null,
  baseLabel: string,
  unit: string,
  valueDigits: number | undefined,
  better: TrendBetter,
  digits?: ReturnType<typeof getPairDigits>,
) {
  if (value === null) return { primary: '—', status: 'Нет значения' };
  const current = formatNumber(value, valueDigits);
  if (base === null)
    return { primary: current, primaryUnit: unit, status: 'Нет базы' };
  const delta = value - base;
  if (!Number.isFinite(delta))
    return {
      primary: current,
      primaryUnit: unit,
      status: 'Разница недоступна',
    };

  const absolute =
    valueDigits === undefined
      ? formatSigned(roundToTenth(delta), digits?.delta)
      : formatSigned(delta, valueDigits);
  const deltaUnit = differenceUnit(unit);
  const detail = withUnitText(absolute, deltaUnit);
  const percent = relativeChange(delta, base);
  const relative =
    percent === null
      ? null
      : `${formatSigned(roundToTenth(percent), digits?.percent)}%`;
  const tone = getTrendTone(delta, better);
  const unavailable = base === 0 ? 'Нулевая база' : 'Процент недоступен';

  // Во всех размерах крупно изменение, как в S и M. Раньше L показывал значение.
  const context = baseLabel ? ` с\u00a0${baseLabel}` : '';
  if (relative === null) {
    return {
      primary: absolute,
      primaryUnit: deltaUnit,
      status: unavailable,
      title: detail + context,
      primaryTone: tone,
    };
  }

  return {
    primary: relative,
    status: detail,
    context,
    detailTone: tone,
  };
}
