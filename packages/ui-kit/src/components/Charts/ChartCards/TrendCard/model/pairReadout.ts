import {
  differenceUnit,
  formatNumber,
  formatSigned,
  relativeChange,
} from '@ui-kit/components/Charts/utils/numberFormat';

import type { TrendCardSize } from '../types';
import { withUnitText } from '../utils/format';
import { getTrendTone, type TrendBetter } from './tone';

function roundToTenth(value: number) {
  return Math.abs(value) <= Number.MAX_VALUE / 10
    ? Math.round(value * 10) / 10
    : value;
}

/** Собирает основное число и подпись для сравнения выбранной точки с первой точкой ряда. */
export function getPairReadout(
  value: number | null,
  base: number | null,
  baseLabel: string,
  unit: string,
  size: TrendCardSize,
  valueDigits: number | undefined,
  better: TrendBetter,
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

  const absolute = formatSigned(
    valueDigits === undefined ? roundToTenth(delta) : delta,
    valueDigits,
  );
  const deltaUnit = differenceUnit(unit);
  const detail = withUnitText(absolute, deltaUnit);
  const percent = relativeChange(delta, base);
  const relative =
    percent === null ? null : `${formatSigned(roundToTenth(percent))}%`;
  const tone = getTrendTone(delta, better);
  const unavailable = base === 0 ? 'Нулевая база' : 'Процент недоступен';

  if (size === 'l') {
    return {
      primary: current,
      primaryUnit: unit,
      status: relative === null ? detail : `${relative} · ${detail}`,
      context: relative === null ? ` · ${unavailable}` : '',
      detailTone: tone,
    };
  }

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
