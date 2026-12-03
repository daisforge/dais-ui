import type {
  CartesianChartOptions,
  CartesianCurveOptions,
  CartesianCurveSeries,
} from '@ui-kit/components/Charts/model/cartesian/types';

/** Описание ряда линейного графика. */
export type LineChartSeries = CartesianCurveSeries;

/** Линейный график для сравнения динамики нескольких рядов. */
export interface LineChartProps
  extends CartesianChartOptions,
    CartesianCurveOptions {
  /** Ряды в порядке отображения. */
  series: readonly LineChartSeries[];
}
