import {
  formatNumber,
  formatSigned,
} from '@ui-kit/components/Charts/utils/numberFormat';

const formatters = new Map<number, Intl.NumberFormat>();

export function formatKpiNumber(
  value: number,
  digits = 0,
  valueDigits?: number,
) {
  if (valueDigits !== undefined) return formatNumber(value, valueDigits);
  if (digits === 0) return formatNumber(Math.round(value) || 0);

  let formatter = formatters.get(digits);
  if (!formatter) {
    formatter = new Intl.NumberFormat('ru-RU', {
      useGrouping: true,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    formatters.set(digits, formatter);
  }
  return formatter.format(value || 0);
}

export function formatKpiDifference(
  value: number,
  digits: number,
  valueDigits?: number,
) {
  if (valueDigits !== undefined) return formatSigned(value, valueDigits);
  if (digits === 0) return formatSigned(Math.round(value));
  if (value < 0) return `-${formatKpiNumber(-value, digits)}`;
  const sign = value > 0 ? '+' : '';
  return `${sign}${formatKpiNumber(value, digits)}`;
}
