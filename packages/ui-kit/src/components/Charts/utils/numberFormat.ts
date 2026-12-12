const defaultNumberFormat = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 2,
  useGrouping: true,
});

const defaultSignedFormat = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 2,
  signDisplay: 'exceptZero',
  useGrouping: true,
});

const numberFormats = new Map<number, Intl.NumberFormat>();
const signedFormats = new Map<number, Intl.NumberFormat>();

function normalizeDigits(digits: number | undefined) {
  return digits !== undefined && Number.isFinite(digits)
    ? Math.max(0, Math.min(20, Math.trunc(digits)))
    : undefined;
}

/** Повторно использует форматтер для значений с одинаковой точностью. */
function fixedFormat(
  formats: Map<number, Intl.NumberFormat>,
  digits: number,
  signDisplay?: Intl.NumberFormatOptions['signDisplay'],
) {
  const cached = formats.get(digits);
  if (cached) return cached;
  const formatter = new Intl.NumberFormat('ru-RU', {
    useGrouping: true,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    signDisplay,
  });
  formats.set(digits, formatter);
  return formatter;
}

/**
 * Intl в ru-RU ставит перед отрицательным числом дефис. По редполитике в числах
 * нужен знак минус U+2212: он одной ширины с плюсом, и столбцы дельт не скачут.
 */
export function withMinusSign(text: string) {
  return text.replace(/^-/u, '\u2212');
}

export function formatNumber(value: number, digits?: number) {
  const precision = normalizeDigits(digits);
  if (precision === undefined)
    return withMinusSign(defaultNumberFormat.format(value));
  const formatter = fixedFormat(numberFormats, precision);
  const threshold = 0.5 / 10 ** precision;
  return withMinusSign(
    formatter.format(Math.abs(value) < threshold ? 0 : value),
  );
}

export function formatSigned(value: number, digits?: number) {
  const precision = normalizeDigits(digits);
  const formatter =
    precision === undefined
      ? defaultSignedFormat
      : fixedFormat(signedFormats, precision, 'exceptZero');
  return withMinusSign(formatter.format(value));
}

const hangingWordGroups =
  /(^|[\s(«])((?:(?:в|во|к|ко|и|а|но|да|или|ли|по|на|от|до|за|из|с|со|о|об|обо|у|для|без|при|про|над|под|через|после|перед|между|не|ни|как|что|чем) )+)/giu;

/**
 * Неразрывные пробелы для текста, который карточка выводит как есть, в том
 * числе из данных: короткие предлоги и союзы держатся за следующее слово,
 * число за единицей, «₽» за числом, а число в конце фразы не остаётся
 * на строке одно («к БП 2026»).
 */
export function withNonBreakingSpaces(text: string) {
  return text
    .replace(
      hangingWordGroups,
      (_, prefix: string, words: string) =>
        prefix + words.replace(/ /g, '\u00a0'),
    )
    .replace(/([+\-−]?\d[\d,.]*%?) (?=[^\s\d])/gu, '$1\u00a0')
    .replace(/ ₽/gu, '\u00a0₽')
    .replace(/ (\d[\d\u00a0,.]*%?)$/u, '\u00a0$1');
}

export function withUnit(value: string, unit: string) {
  if (!unit) return value;
  // Составная единица («млн ₽») не разрывается и не отрывается от числа.
  const solid = unit.replace(/ /gu, '\u00a0');
  return unit.startsWith('%') ? `${value}${solid}` : `${value}\u00a0${solid}`;
}

export function differenceUnit(unit = '') {
  return unit.trim() === '%' ? 'п.п.' : unit;
}

export function relativeChange(delta: number, base: number) {
  if (base === 0) return null;
  const percent = (delta / Math.abs(base)) * 100;
  return Number.isFinite(percent) ? percent : null;
}
