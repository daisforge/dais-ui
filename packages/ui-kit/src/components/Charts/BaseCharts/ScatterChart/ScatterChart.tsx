import { seriesColor } from '@ui-kit/components/Charts/constants/seriesPalette';
import {
  ChartFrame,
  tooltipItemStyle,
} from '@ui-kit/components/Charts/shared/ChartFrame/ChartFrame';
import { formatNumber } from '@ui-kit/components/Charts/utils/numberFormat';
import { textPrimary } from '@ui-kit/tokens';
import { forwardRef, useMemo } from 'react';
import {
  CartesianGrid,
  DefaultLegendContent,
  type DefaultLegendContentProps,
  DefaultTooltipContent,
  LabelList,
  Legend,
  type LegendPayload,
  Scatter,
  ScatterChart as RechartsScatterChart,
  Tooltip,
  type TooltipContentProps,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';

import type {
  ScatterChartDatum,
  ScatterChartProps,
  ScatterChartSeries,
} from './types';

function isFiniteNumber(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function preparePoints(
  data: readonly ScatterChartDatum[],
  series: readonly ScatterChartSeries[] | undefined,
  ungroupedColor: string,
) {
  const definitions = new Map(
    series?.map(({ key, label, color }, index) => [
      key,
      { label, color: color ?? seriesColor(index) },
    ]),
  );
  const groups = new Map<
    string | undefined,
    { label: string; color: string }
  >();
  const hasUngrouped = data.some(
    ({ seriesKey, x, y }) =>
      seriesKey === undefined && isFiniteNumber(x) && isFiniteNumber(y),
  );
  let nextColor = definitions.size + (hasUngrouped ? 1 : 0);
  let largestZ = 0;
  const points = data.flatMap(({ x, y, z, seriesKey }) => {
    if (!isFiniteNumber(x) || !isFiniteNumber(y)) return [];

    let group =
      groups.get(seriesKey) ??
      (seriesKey === undefined
        ? { label: 'Точки', color: ungroupedColor }
        : definitions.get(seriesKey));
    if (!group) {
      group = { label: seriesKey ?? 'Точки', color: seriesColor(nextColor) };
      nextColor += 1;
    }
    groups.set(seriesKey, group);

    const size = isFiniteNumber(z) && z >= 0 ? z : undefined;
    largestZ = Math.max(largestZ, size ?? 0);
    return [
      {
        x,
        y,
        z: size,
        fill: group.color,
        groupLabel: seriesKey === undefined ? undefined : group.label,
      },
    ];
  });

  return { points, groups, largestZ };
}

function ScatterLegend({
  entries,
  ...props
}: DefaultLegendContentProps & { entries: readonly LegendPayload[] }) {
  return <DefaultLegendContent {...props} payload={entries} />;
}

function renderScatterTooltip(props: TooltipContentProps) {
  const groupLabel: unknown = props.payload[0]?.payload?.groupLabel;
  return (
    <DefaultTooltipContent
      {...props}
      label={typeof groupLabel === 'string' ? groupLabel : undefined}
    />
  );
}

export const ScatterChart = forwardRef<HTMLDivElement, ScatterChartProps>(
  (
    {
      data,
      series,
      className,
      ariaLabel = 'Точечная диаграмма',
      height = 240,
      xAxis,
      yAxis,
      zAxis,
      color,
      shape = 'circle',
      opacity = 0.8,
      minPointArea = 25,
      maxPointArea = 320,
      showValueLabels = false,
      showGrid = true,
      showXAxis = true,
      showYAxis = true,
      showLegend = false,
      showTooltip = true,
      motion = false,
    },
    ref,
  ) => {
    const ungroupedColor = color ?? seriesColor(series?.length ?? 0);
    const { points, groups, largestZ } = useMemo(
      () => preparePoints(data, series, ungroupedColor),
      [data, series, ungroupedColor],
    );
    const minArea = isFiniteNumber(minPointArea)
      ? Math.max(1, minPointArea)
      : 25;
    const maxArea = isFiniteNumber(maxPointArea)
      ? Math.max(minArea, maxPointArea)
      : Math.max(minArea, 320);
    const padding = Math.ceil(Math.sqrt(largestZ > 0 ? maxArea : minArea));
    const defaultFormat = (value: number) => formatNumber(value);
    const formatX = xAxis?.formatValue ?? defaultFormat;
    const formatY = yAxis?.formatValue ?? defaultFormat;
    const formatZ = zAxis?.formatValue ?? defaultFormat;
    const xLabel = xAxis?.label;
    const yLabel = yAxis?.label;
    const legend: LegendPayload[] = [...groups.values()].map(
      ({ label, color }) => ({
        value: label,
        type: shape,
        color,
      }),
    );

    return (
      <ChartFrame
        ref={ref}
        className={className}
        ariaLabel={ariaLabel}
        height={height}
      >
        {points.length ? (
          <RechartsScatterChart
            aria-label={ariaLabel}
            role={showTooltip ? 'application' : 'img'}
            data={points}
            accessibilityLayer={showTooltip}
            margin={{
              top: showValueLabels ? 16 : 8,
              right: 12,
              bottom: 8,
              left: 8,
            }}
          >
            {showGrid && <CartesianGrid />}
            <XAxis
              dataKey="x"
              type="number"
              name={xLabel ?? 'X'}
              domain={['auto', 'auto']}
              hide={!showXAxis}
              axisLine={false}
              tickLine={false}
              tickFormatter={formatX}
              height={xLabel ? 44 : 28}
              label={
                xLabel ? { value: xLabel, position: 'insideBottom' } : undefined
              }
              padding={{ left: padding, right: padding }}
            />
            <YAxis
              dataKey="y"
              type="number"
              name={yLabel ?? 'Y'}
              domain={['auto', 'auto']}
              hide={!showYAxis}
              axisLine={false}
              tickLine={false}
              tickFormatter={formatY}
              width="auto"
              label={
                yLabel
                  ? { value: yLabel, angle: -90, position: 'insideLeft' }
                  : undefined
              }
              padding={{ top: padding, bottom: padding }}
            />
            <ZAxis
              dataKey="z"
              name={zAxis?.label ?? 'Z'}
              type="number"
              range={[minArea, maxArea]}
              domain={[0, largestZ || 1]}
            />
            <Scatter
              shape={shape}
              fill={ungroupedColor}
              stroke="none"
              fillOpacity={
                isFiniteNumber(opacity)
                  ? Math.min(1, Math.max(0, opacity))
                  : 0.8
              }
              isAnimationActive={motion ? 'auto' : false}
            >
              {showValueLabels && (
                <LabelList
                  dataKey="z"
                  position="top"
                  fill={textPrimary}
                  pointerEvents="none"
                  formatter={(value) =>
                    typeof value === 'number' ? formatZ(value) : ''
                  }
                />
              )}
            </Scatter>
            {showLegend && (
              <Legend
                itemSorter={null}
                content={<ScatterLegend entries={legend} />}
              />
            )}
            {showTooltip && (
              <Tooltip
                itemStyle={tooltipItemStyle}
                cursor={false}
                isAnimationActive={false}
                separator=": "
                content={renderScatterTooltip}
                formatter={(value, _, item) => {
                  if (typeof value !== 'number') return null;
                  if (item.dataKey === 'x') return formatX(value);
                  if (item.dataKey === 'y') return formatY(value);
                  return formatZ(value);
                }}
              />
            )}
          </RechartsScatterChart>
        ) : null}
      </ChartFrame>
    );
  },
);
