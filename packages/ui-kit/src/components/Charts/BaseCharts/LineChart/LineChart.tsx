import {
  curveProps,
  useCartesianSeries,
} from '@ui-kit/components/Charts/model/cartesian/series';
import {
  CartesianPlot,
  motionProps,
} from '@ui-kit/components/Charts/shared/CartesianPlot/CartesianPlot';
import { forwardRef } from 'react';
import { Line, LineChart as RechartsLineChart } from 'recharts';

import type { LineChartProps } from './types';

export const LineChart = forwardRef<HTMLDivElement, LineChartProps>(
  ({ ariaLabel = 'Линейный график', series, ...options }, ref) => {
    const items = useCartesianSeries(series);
    const motion = motionProps(options);

    return (
      <CartesianPlot
        {...options}
        ref={ref}
        ariaLabel={ariaLabel}
        engine={RechartsLineChart}
        series={items}
      >
        {items.map((item) => (
          <Line
            key={item.key}
            dataKey={item.value}
            name={item.label}
            {...curveProps(item, options)}
            {...motion}
          />
        ))}
      </CartesianPlot>
    );
  },
);

LineChart.displayName = 'LineChart';
