/** Равенство означает, что план выполнен при любом направлении оценки. */
export function getPlanComparisonTone(
  deviation: number | null | undefined,
  better?: 'up' | 'down',
) {
  if (!better || deviation == null || !Number.isFinite(deviation))
    return undefined;
  const meetsPlan = better === 'up' ? deviation >= 0 : deviation <= 0;
  return meetsPlan ? 'positive' : 'negative';
}
