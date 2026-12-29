import { ChartFrame } from '@ui-kit/components/Charts/shared/ChartFrame/ChartFrame';
import { axisFontSize } from '@ui-kit/components/Charts/utils/axisLabels';
import { formatNumber } from '@ui-kit/components/Charts/utils/numberFormat';
import { outlineSolidPrimary, textSecondary } from '@ui-kit/tokens';
import {
  type ComponentProps,
  forwardRef,
  type ReactNode,
  useMemo,
} from 'react';
import {
  CartesianGrid,
  Legend,
  type LineChart as RechartsChart,
  Tooltip,
  type TooltipContentProps,
  useChartWidth,
  XAxis,
  YAxis,
} from 'recharts';

import { getSeriesValue, type SeriesKind } from '../../model/cartesian/series';
import type {
  CartesianChartDatum,
  CartesianChartOptions,
  CartesianChartSeries,
  CartesianChartSize,
} from '../../model/cartesian/types';
import styles from './CartesianPlot.module.css';

interface LegendSeries extends CartesianChartSeries {
  color: string;
  legendKind: SeriesKind;
  dash?: string;
}

const chartHeights: Record<CartesianChartSize, number> = {
  s: 180,
  m: 240,
  l: 320,
};
const chartMargin = { left: 8, right: 12, top: 12, bottom: 4 };
const axisTick = { fill: textSecondary, fontSize: axisFontSize };
const fullDomain = ['auto', 'auto'];
const zeroBasedDomain: ComponentProps<typeof YAxis>['domain'] = [
  (min: number) => Math.min(0, min),
  (max: number) => Math.max(0, max),
];
const tooltipCursor = {
  stroke: outlineSolidPrimary,
  strokeOpacity: 0.6,
  strokeDasharray: '3 3',
};

function ChartGrid({
  direction,
  count,
  banded,
}: {
  direction: NonNullable<CartesianChartOptions['gridDirection']>;
  count: number;
  banded: boolean;
}) {
  const width = useChartWidth();
  const sparse = direction === 'soft';
  if (sparse && (width ?? 0) < 360) return null;

  return (
    <CartesianGrid
      stroke={outlineSolidPrimary}
      strokeOpacity={0.3}
      horizontal={direction !== 'vertical'}
      vertical={direction !== 'horizontal'}
      syncWithTicks={sparse}
      verticalCoordinatesGenerator={
        sparse
          ? ({ offset }) => {
              const { left, width: plotWidth } = offset;
              const divisions = Math.max(1, count - (banded ? 0 : 1));
              const coordinates = [];
              for (let index = 3; index < divisions; index += 3) {
                coordinates.push(left + (plotWidth * index) / divisions);
              }
              return coordinates;
            }
          : undefined
      }
    />
  );
}

function SeriesMark({ series }: { series: LegendSeries }) {
  const { color, dash, legendKind } = series;
  return (
    <svg aria-hidden="true" width={16} height={12}>
      {legendKind === 'bar' || (legendKind === 'area' && !dash) ? (
        <rect x={3} y={2} width={10} height={8} rx={2} fill={color} />
      ) : (
        <line
          x1={1}
          x2={15}
          y1={6}
          y2={6}
          stroke={color}
          strokeWidth={2}
          strokeDasharray={dash}
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

function ChartLegend({ series }: { series: readonly LegendSeries[] }) {
  return (
    // Явная роль сохранена из sc-версии: Safari убирает семантику списка у
    // ul с list-style: none.
    // eslint-disable-next-line jsx-a11y-x/no-redundant-roles
    <ul className={styles.legend} role="list" aria-label="Ряды данных">
      {series.map((item) => (
        <li key={item.key} className={styles.seriesItem}>
          <SeriesMark series={item} />
          {item.label}
        </li>
      ))}
    </ul>
  );
}

function ChartTooltip({
  active,
  label,
  data,
  series,
  formatValue,
}: Partial<TooltipContentProps> & {
  data: ReadonlyMap<string, CartesianChartDatum>;
  series: readonly LegendSeries[];
  formatValue: (value: number) => string;
}) {
  const datum =
    active && typeof label === 'string' ? data.get(label) : undefined;
  const rows = datum
    ? series.flatMap((item) => {
        const value = getSeriesValue(datum, item.key);
        return value === null
          ? []
          : [
              <li key={item.key} className={styles.seriesItem}>
                <SeriesMark series={item} />
                <span>{item.label}</span>
                <span className={styles.tooltipValue}>
                  {formatValue(value)}
                </span>
              </li>,
            ];
      })
    : [];
  return (
    <div role="status" aria-atomic="true">
      {datum && rows.length > 0 && (
        <div className={styles.tooltip}>
          <div className={styles.tooltipTitle}>
            {datum.fullLabel ?? datum.label}
          </div>
          {/* Явная роль — как у легенды: Safari убирает семантику списка у ul с list-style: none. */}
          {/* eslint-disable-next-line jsx-a11y-x/no-redundant-roles */}
          <ul className={styles.tooltipSeries} role="list">
            {rows}
          </ul>
        </div>
      )}
    </div>
  );
}

interface CartesianPlotProps extends CartesianChartOptions {
  engine: typeof RechartsChart;
  ariaLabel: string;
  series: readonly LegendSeries[];
  children: ReactNode;
  includeZero?: boolean;
  banded?: boolean;
}

export function motionProps({
  motion = false,
  animationDuration = 450,
}: CartesianChartOptions) {
  return {
    isAnimationActive: motion ? 'auto' : false,
    animationDuration,
  } satisfies Pick<
    ComponentProps<typeof Tooltip>,
    'isAnimationActive' | 'animationDuration'
  >;
}

export const CartesianPlot = forwardRef<HTMLDivElement, CartesianPlotProps>(
  (
    {
      engine: Engine,
      data,
      series,
      ariaLabel,
      className,
      size = 'm',
      height = chartHeights[size],
      showGrid = true,
      gridDirection = 'soft',
      showXAxis = true,
      showYAxis = true,
      yAxisSide = 'left',
      showTooltip = true,
      showLegend = false,
      legendPosition = 'bottom',
      motion = false,
      formatValue = (value) => formatNumber(value),
      formatTooltipValue = formatValue,
      includeZero = false,
      banded = false,
      children,
    },
    ref,
  ) => {
    const dataById = useMemo(
      () => new Map(data.map((datum) => [datum.id, datum])),
      [data],
    );

    return (
      <ChartFrame
        ref={ref}
        height={height}
        ariaLabel={ariaLabel}
        className={className}
      >
        {data.length && series.length ? (
          <Engine
            data={data}
            margin={chartMargin}
            aria-label={ariaLabel}
            role={showTooltip ? 'application' : 'img'}
            accessibilityLayer={showTooltip}
          >
            {showGrid && (
              <ChartGrid
                direction={gridDirection}
                count={data.length}
                banded={banded}
              />
            )}
            <XAxis
              dataKey="id"
              hide={!showXAxis}
              axisLine={false}
              tickLine={false}
              minTickGap={8}
              tickMargin={7}
              tick={axisTick}
              tickFormatter={(id: string) => dataById.get(id)?.label ?? id}
            />
            <YAxis
              width="auto"
              hide={!showYAxis}
              orientation={yAxisSide}
              axisLine={false}
              tickLine={false}
              tickMargin={8}
              tick={axisTick}
              tickCount={size === 's' ? 4 : 5}
              tickFormatter={formatValue}
              domain={includeZero ? zeroBasedDomain : fullDomain}
            />
            {children}
            {showTooltip && (
              <Tooltip
                cursor={tooltipCursor}
                isAnimationActive={motion ? 'auto' : false}
                content={
                  <ChartTooltip
                    data={dataById}
                    series={series}
                    formatValue={formatTooltipValue}
                  />
                }
              />
            )}
            {showLegend && (
              <Legend
                position={legendPosition}
                content={<ChartLegend series={series} />}
              />
            )}
          </Engine>
        ) : null}
      </ChartFrame>
    );
  },
);

CartesianPlot.displayName = 'CartesianPlot';
