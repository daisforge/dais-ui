import {
  curveProps,
  useCartesianSeries,
} from '@ui-kit/components/Charts/model/cartesian/series';
import {
  CartesianPlot,
  motionProps,
} from '@ui-kit/components/Charts/shared/CartesianPlot/CartesianPlot';
import { forwardRef } from 'react';
import {
  Area,
  Bar,
  ComposedChart as RechartsComposedChart,
  Line,
} from 'recharts';

import type { ComposedChartProps } from './types';

export const ComposedChart = forwardRef<HTMLDivElement, ComposedChartProps>(
  (
    {
      ariaLabel = 'Комбинированный график',
      series,
      barRadius = 4,
      barWidth,
      fillOpacity = 0.2,
      ...options
    },
    ref,
  ) => {
    const items = useCartesianSeries(series);
    const motion = motionProps(options);
    const banded = items.some(({ kind }) => kind === 'bar');

    return (
      <CartesianPlot
        {...options}
        ref={ref}
        ariaLabel={ariaLabel}
        engine={RechartsComposedChart}
        series={items}
        banded={banded}
        includeZero={items.some(({ kind }) => kind !== 'line')}
      >
        {items.map((item) => {
          if (item.kind === 'bar') {
            return (
              <Bar
                key={item.key}
                dataKey={item.value}
                name={item.label}
                fill={item.color}
                radius={item.barRadius ?? barRadius}
                barSize={item.barWidth ?? barWidth}
                maxBarSize={item.barWidth ?? barWidth ?? 24}
                {...motion}
              />
            );
          }

          if (item.kind === 'area') {
            return (
              <Area
                key={item.key}
                dataKey={item.value}
                name={item.label}
                fill={item.color}
                fillOpacity={item.fillOpacity ?? fillOpacity}
                baseValue={0}
                {...curveProps(item, options)}
                {...motion}
              />
            );
          }

          return (
            <Line
              key={item.key}
              dataKey={item.value}
              name={item.label}
              {...curveProps(item, options)}
              {...motion}
            />
          );
        })}
      </CartesianPlot>
    );
  },
);

ComposedChart.displayName = 'ComposedChart';
