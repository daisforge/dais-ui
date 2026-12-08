import type { PeriodPlanPeriod } from './types';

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
