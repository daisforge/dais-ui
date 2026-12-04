import { seriesPalette } from '@ui-kit/components/Charts/constants/seriesPalette';
import {
  formatNumber,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';
import { dataGray } from '@ui-kit/tokens';

import type { CompositionCardItem } from './types';

export interface CompositionPart {
  key: string;
  name: string;
  value: number;
  color: string;
  fraction: number;
  share: number;
  members?: string[];
}

const shareFormats = {
  0: new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }),
  1: new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }),
};

export function formatShare(share: number, digits: 0 | 1) {
  if (share === 0) return digits ? '<0,1%' : '<1%';
  return `${shareFormats[digits].format(share)}%`;
}

export function mutedPartColor(color: string) {
  return `color-mix(in oklch, ${color} 34%, transparent)`;
}

export function visibleParts(maxParts = 5) {
  return Number.isFinite(maxParts)
    ? Math.max(2, Math.min(6, Math.trunc(maxParts)))
    : 5;
}

function isPositivePartValue(value: number) {
  return value > 0 && Number.isFinite(value);
}

export function visiblePartCount(
  items: readonly CompositionCardItem[],
  maxParts: number,
) {
  const ids = new Set<string>();
  for (const { id, value } of items) {
    if (isPositivePartValue(value)) ids.add(id);
    if (ids.size === maxParts) break;
  }
  return ids.size;
}

function sum(values: readonly number[]) {
  return values.reduce((total, value) => total + value, 0);
}

// Метод наибольшего остатка сохраняет сумму показанных долей в 100%.
function roundShares(fractions: number[], digits: 0 | 1) {
  const scale = 10 ** digits;
  const units = 100 * scale;
  const exact = fractions.map((fraction) => fraction * units);
  const rounded = exact.map(Math.floor);
  const byRemainder = exact
    .map((value, index) => ({ index, remainder: value - Math.floor(value) }))
    .sort((a, b) => b.remainder - a.remainder);
  for (const { index } of byRemainder.slice(0, units - sum(rounded))) {
    rounded[index] = (rounded[index] ?? 0) + 1;
  }
  return rounded.map((value) => value / scale);
}

/** Готовит категории для кольца, полос и мозаики. Объединяет записи с одинаковым id, мелкие доли собирает в «Прочее». */
export function prepareParts(
  items: readonly CompositionCardItem[],
  maxParts: number,
  digits: 0 | 1,
): CompositionPart[] {
  const categories = new Map<
    string,
    Omit<CompositionPart, 'share' | 'fraction' | 'color'> & {
      weight: number;
      color?: string;
    }
  >();
  const positiveValues = items
    .map(({ value }) => value)
    .filter(isPositivePartValue);
  // Масштабируем только при переполнении, чтобы веса сохраняли пропорции.
  const scale = Number.isFinite(sum(positiveValues))
    ? 1
    : positiveValues.reduce((largest, value) => Math.max(largest, value), 0);
  items.forEach((item) => {
    if (!isPositivePartValue(item.value)) return;
    const key = `item:${item.id}`;
    const previous = categories.get(key);
    if (previous) {
      previous.value += item.value;
      previous.weight += item.value / scale;
      return;
    }
    categories.set(key, {
      key,
      name: item.name,
      value: item.value,
      weight: item.value / scale,
      color: item.color,
    });
  });
  const ranked = [...categories.values()].sort((a, b) => b.weight - a.weight);
  const limit = ranked.length > maxParts ? maxParts - 1 : maxParts;
  const kept = ranked.slice(0, limit);
  const rest = ranked.slice(limit);
  if (rest.length) {
    const restKeys = new Set(rest.map(({ key }) => key));
    kept.push({
      key: 'other',
      name: 'Прочее',
      value: sum(rest.map(({ value }) => value)),
      weight: sum(rest.map(({ weight }) => weight)),
      color: dataGray,
      members: [...categories.values()]
        .filter(({ key }) => restKeys.has(key))
        .map(({ name }) => name),
    });
  }
  const totalWeight = sum(kept.map(({ weight }) => weight));
  const fractions = kept.map(({ weight }) => weight / totalWeight);
  const shares = roundShares(fractions, digits);
  const explicitColors = new Set(kept.map(({ color }) => color));
  const availableColors = seriesPalette
    .filter((color) => !explicitColors.has(color))
    .values();
  return kept.map(({ weight: _weight, color, ...part }, index) => ({
    ...part,
    color: color ?? availableColors.next().value ?? dataGray,
    fraction: fractions[index] ?? 0,
    share: shares[index] ?? 0,
  }));
}

export function partLabel(
  part: CompositionPart,
  digits: 0 | 1,
  unit?: string,
  valueDigits?: number,
) {
  return `${part.name}, ${formatShare(part.share, digits)}, ${withUnit(
    formatNumber(part.value, valueDigits),
    unit ?? '',
  )}`;
}
