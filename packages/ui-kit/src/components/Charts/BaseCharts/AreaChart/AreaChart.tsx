import {
  curveProps,
  useCartesianSeries,
} from '@ui-kit/components/Charts/model/cartesian/series';
import {
  CartesianPlot,
  motionProps,
} from '@ui-kit/components/Charts/shared/CartesianPlot/CartesianPlot';
import { forwardRef } from 'react';
import { Area, AreaChart as RechartsAreaChart } from 'recharts';

import type { AreaChartProps } from './types';

export const AreaChart = forwardRef<HTMLDivElement, AreaChartProps>(
  (
    { ariaLabel = 'График с областями', series, fillOpacity = 0.2, ...options },
    ref,
  ) => {
    const items = useCartesianSeries(series, 'area');
    const motion = motionProps(options);

    return (
      <CartesianPlot
        {...options}
        ref={ref}
        ariaLabel={ariaLabel}
        engine={RechartsAreaChart}
        series={items}
        includeZero
      >
        {items.map((item) => (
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
        ))}
      </CartesianPlot>
    );
  },
);

AreaChart.displayName = 'AreaChart';
