import { surfaceSolidCard } from '@ui-kit/tokens';
import { seriesColor } from '@ui-kit/utils/baseChart/palette';
import { useMemo } from 'react';

import type {
  CartesianChartDatum,
  CartesianChartSeries,
  CartesianCurveOptions,
  CartesianCurveSeries,
} from './types';

export function getSeriesValue({ values }: CartesianChartDatum, key: string) {
  const value = values[key];
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

export type SeriesKind = 'line' | 'area' | 'bar';

export function useCartesianSeries<
  Series extends CartesianChartSeries & { kind?: SeriesKind },
>(series: readonly Series[], defaultKind: SeriesKind = 'line') {
  return useMemo(
    () =>
      series.map((item, index) => ({
        ...item,
        color: item.color ?? seriesColor(index),
        legendKind: item.kind ?? defaultKind,
        value: (datum: CartesianChartDatum) => getSeriesValue(datum, item.key),
      })),
    [series, defaultKind],
  );
}

export function curveProps(
  series: CartesianCurveSeries & { color: string },
  options: CartesianCurveOptions,
) {
  return {
    type: series.curve ?? options.curve ?? 'monotone',
    stroke: series.color,
    strokeWidth: series.strokeWidth ?? options.strokeWidth ?? 3,
    strokeDasharray: series.dash,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    dot:
      series.showDots ?? options.showDots
        ? { r: 3, fill: series.color, stroke: surfaceSolidCard, strokeWidth: 1 }
        : false,
    connectNulls: series.connectNulls ?? options.connectNulls ?? false,
  } as const;
}
