import type { AreaChartSeries } from '@ui-kit/components/Charts/BaseCharts/AreaChart/types';
import type {
  CartesianChartOptions,
  CartesianChartSeries,
  CartesianCurveOptions,
  CartesianCurveSeries,
} from '@ui-kit/components/Charts/model/cartesian/types';

/** Ряд столбцов в комбинированном графике. */
export interface ComposedChartBarSeries extends CartesianChartSeries {
  /** Отображать ряд столбцами. */
  kind: 'bar';
  /** Ширина столбца в пикселях. По умолчанию применяется barWidth графика. */
  barWidth?: number;
  /** Радиус скругления столбца в пикселях. По умолчанию применяется barRadius графика. */
  barRadius?: number;
}

/** Ряд с областью в комбинированном графике. */
export interface ComposedChartAreaSeries extends AreaChartSeries {
  /** Отображать ряд областью. */
  kind: 'area';
}

/** Ряд с линией в комбинированном графике. */
export interface ComposedChartLineSeries extends CartesianCurveSeries {
  /** Отображать ряд линией. */
  kind: 'line';
}

/** Вид ряда определяется полем kind. */
export type ComposedChartSeries =
  | ComposedChartBarSeries
  | ComposedChartAreaSeries
  | ComposedChartLineSeries;

/** График со столбцами, областями и линиями на общей шкале. */
export interface ComposedChartProps
  extends CartesianChartOptions,
    CartesianCurveOptions {
  /** Ряды в порядке отображения в легенде и подсказке. */
  series: readonly ComposedChartSeries[];
  /** Радиус скругления столбцов по умолчанию в пикселях. @default 4 */
  barRadius?: number;
  /** Ширина столбца по умолчанию в пикселях. Без значения ширина подбирается автоматически. */
  barWidth?: number;
  /** Непрозрачность заливки областей по умолчанию от 0 до 1. @default 0.2 */
  fillOpacity?: number;
}
