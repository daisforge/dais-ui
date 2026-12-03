import { formatNumber, formatSigned } from '@ui-kit/utils/chartNumberFormat';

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
    // Типы ES2020 ещё не описывают группировку только с пяти цифр.
    const grouping = {
      useGrouping: 'min2',
    } as unknown as Intl.NumberFormatOptions;
    formatter = new Intl.NumberFormat('ru-RU', {
      ...grouping,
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
