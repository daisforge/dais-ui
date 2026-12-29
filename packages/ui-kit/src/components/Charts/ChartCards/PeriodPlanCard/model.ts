import type { PeriodPlanPeriod } from './types';

/** Тон сравнения с планом: цвет подписи и акцент карточки. */
export type Tone = 'positive' | 'negative' | 'neutral';

export function getActual(period?: PeriodPlanPeriod) {
  return period?.actual != null && Number.isFinite(period.actual)
    ? period.actual
    : undefined;
}

export function getCurrentIndex(
  periods: readonly PeriodPlanPeriod[],
  id: string,
) {
  const index = periods.findIndex((period) => period.id === id);
  if (index >= 0) return index;

  for (let index = periods.length - 1; index >= 0; index -= 1) {
    if (getActual(periods[index]) != null) return index;
  }
  return -1;
}

export function getSelectedIndex(
  periods: readonly PeriodPlanPeriod[],
  currentIndex: number,
  requestedId?: string,
) {
  const requestedIndex = periods.findIndex(({ id }) => id === requestedId);
  return requestedIndex < 0 ? Math.max(0, currentIndex) : requestedIndex;
}

/**
 * Подпись периода в сводке, таблице и подсказке начинает фразу, поэтому месяц
 * в ней с заглавной, как в AreaPlanCard. На оси подписи остаются как в данных.
 */
export function getPeriodTitle(period?: PeriodPlanPeriod) {
  const text = period?.fullLabel ?? period?.label ?? '';
  return text.charAt(0).toLocaleUpperCase('ru-RU') + text.slice(1);
}
