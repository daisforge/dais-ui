import {
  formatNumber,
  withMinusSign,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';

export {
  formatNumber,
  formatSigned,
} from '@ui-kit/components/Charts/utils/numberFormat';

const compact = new Intl.NumberFormat('ru-RU', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

/**
 * Подпись деления на оси. До миллиона целиком с разрядами («14 000»),
 * с миллиона сокращённо («1,2 млн», «3 млрд»), чтобы ось оставалась узкой.
 * Не число (категория на оси) возвращаем как есть.
 */
export function formatAxisTick(value: unknown): string {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return value == null ? '' : String(value);
  }
  return Math.abs(value) >= 1_000_000
    ? withMinusSign(compact.format(value))
    : formatNumber(value);
}

/** Число с единицей: процент слитно («15%»), остальное через неразрывный пробел («58 млн ₽»). */
export function withUnitText(text: string, unit?: string) {
  return withUnit(text, unit ?? '');
}

// Месяцы по редполитике: сокращения без точки «янв, фев», полностью с большой буквы в заголовке
const monthShort = [
  'янв',
  'фев',
  'мар',
  'апр',
  'май',
  'июн',
  'июл',
  'авг',
  'сен',
  'окт',
  'ноя',
  'дек',
];
const monthFull = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
];
/** Подпись месяца на оси по номеру 1–12. */
export function shortMonthLabel(month: number) {
  return monthShort[month - 1] ?? '';
}
/** Номер месяца 0-11 по подписи «янв» или «след. янв», иначе -1 */
export function monthIndex(label: unknown) {
  const word =
    String(label ?? '')
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .pop() ?? '';
  return monthShort.indexOf(word.replace(/\.$/, ''));
}
/** Заголовок подсказки: месяц полностью с большой буквы («ноя» в «Ноябрь»), остальное как есть */
export function periodTitle(label: unknown) {
  const month = monthIndex(label);
  return month >= 0 ? monthFull[month] : String(label ?? '');
}

/** Текст из данных в начале фразы: с большой буквы, остальное как есть. */
export function capitalized(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Подпись периода над главным числом. Месяц: «Май 2027», без года «Май».
 * Дата «31 окт» получает год: «31 окт 2026». Другой период из данных
 * («Нед. 6») как есть, с большой буквы.
 */
export function periodHeading(label: string, year?: number) {
  const month = monthFull[monthShort.indexOf(label.trim().toLowerCase())];
  if (month !== undefined)
    return year === undefined ? month : `${month} ${year}`;
  const dayMonth = /^\d{1,2}\s+(\S+)$/u.exec(label.trim())?.[1]?.toLowerCase();
  if (year !== undefined && dayMonth && monthShort.includes(dayMonth))
    return `${label} ${year}`;
  return capitalized(label);
}

/** Разворачивает только отдельное сокращение месяца, сохраняя пользовательский текст. */
export function exactPeriodTitle(label: string) {
  const month = monthShort.indexOf(label);
  return month >= 0 ? monthFull[month] : label;
}
