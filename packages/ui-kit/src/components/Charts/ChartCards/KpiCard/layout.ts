import type { KpiCardInputProps } from './types';

/** Выбирает компоновку KPI для отображения данных и скелетона. */
export function resolveKpiLayout(
  {
    size = 's',
    value,
    compare: comparison,
    plan: target,
    series,
    noChart = 'plain',
  }: Pick<
    KpiCardInputProps,
    'size' | 'value' | 'compare' | 'plan' | 'series' | 'noChart'
  >,
  loading = false,
) {
  const compact = size === 'xs';
  const actual = value != null && Number.isFinite(value) ? value : null;
  const hasMetric = actual !== null || (loading && value === undefined);
  const compare =
    hasMetric && comparison && Number.isFinite(comparison.base)
      ? comparison
      : undefined;
  const plan =
    hasMetric && target != null && Number.isFinite(target) && target > 0
      ? target
      : undefined;
  const spark =
    hasMetric && plan == null && series && series.length >= 3
      ? series
      : undefined;
  const compareLayout = compare ? noChart : 'big';
  const bare =
    compact || !hasMetric || plan != null || spark || noChart === 'plain'
      ? 'plain'
      : compareLayout;
  return { compact, actual, hasMetric, compare, plan, spark, bare };
}
