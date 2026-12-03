import type {
  CartesianChartOptions,
  CartesianCurveOptions,
  CartesianCurveSeries,
} from '@ui-kit/components/Charts/model/cartesian/types';

/** Ряд графика с областью. */
export interface AreaChartSeries extends CartesianCurveSeries {
  /** Непрозрачность заливки от 0 до 1. По умолчанию используется fillOpacity графика. */
  fillOpacity?: number;
}

/** График с областями для сравнения объёмов по категориям. */
export interface AreaChartProps
  extends CartesianChartOptions,
    CartesianCurveOptions {
  /** Ряды в порядке отображения. */
  series: readonly AreaChartSeries[];
  /** Непрозрачность заливки по умолчанию от 0 до 1. @default 0.2 */
  fillOpacity?: number;
}
