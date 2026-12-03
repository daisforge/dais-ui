// Проект компилируется с ES2020, где тип Intl ещё не описывает режим min2.
const grouping = { useGrouping: 'min2' } as unknown as Intl.NumberFormatOptions;

export const formatNumber = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 2,
  ...grouping,
}).format;

export const formatSigned = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 2,
  signDisplay: 'exceptZero',
  ...grouping,
}).format;

const hanging =
  /(?<=^|[\s\u00a0(«])(в|во|к|ко|и|а|но|да|или|ли|по|на|от|до|за|из|с|со|о|об|обо|у|для|без|при|про|над|под|через|после|перед|между|не|ни|как|что|чем) /giu;

export function withNonBreakingSpaces(text: string) {
  return text
    .replace(hanging, '$1\u00a0')
    .replace(/([+\-−]?\d[\d,.]*%?) (?=[^\s\d])/gu, '$1\u00a0')
    .replace(/ ₽/gu, '\u00a0₽');
}

export function withUnit(value: string, unit: string) {
  if (!unit) return value;
  return unit.startsWith('%') ? `${value}${unit}` : `${value}\u00a0${unit}`;
}

export function differenceUnit(unit = '') {
  return unit.trim() === '%' ? 'п.п.' : unit;
}

export function relativeChange(delta: number, base: number) {
  if (base === 0) return null;
  const percent = (delta / Math.abs(base)) * 100;
  return Number.isFinite(percent) ? percent : null;
}
