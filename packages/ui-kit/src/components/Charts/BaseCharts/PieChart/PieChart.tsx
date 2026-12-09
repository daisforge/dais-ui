import { seriesColor } from '@ui-kit/components/Charts/constants/seriesPalette';
import {
  ChartFrame,
  tooltipItemStyle,
} from '@ui-kit/components/Charts/shared/ChartFrame/ChartFrame';
import { formatNumber } from '@ui-kit/components/Charts/utils/numberFormat';
import { textPrimary } from '@ui-kit/tokens';
import { forwardRef, useMemo } from 'react';
import {
  Legend,
  matchByDataKey,
  Pie,
  PieChart as RechartsPieChart,
  type PieLabelRenderProps,
  Tooltip,
} from 'recharts';

import type { PieChartDatum, PieChartProps } from './types';

const formatPercent = new Intl.NumberFormat('ru-RU', {
  style: 'percent',
  maximumFractionDigits: 1,
}).format;
const matchCategory = matchByDataKey('id');

function prepareCategories(data: readonly PieChartDatum[]) {
  const categories = data.flatMap(({ id, label, value, color }, index) =>
    value !== null && Number.isFinite(value) && value >= 0
      ? [{ id, label, value, fill: color ?? seriesColor(index) }]
      : [],
  );
  const largest = categories.reduce(
    (max, category) => Math.max(max, category.value),
    0,
  );

  // Масштаб сохраняет доли, когда сумма значений выходит за диапазон number.
  return categories.map((category) => ({
    ...category,
    weight: largest ? category.value / largest : 0,
  }));
}

export const PieChart = forwardRef<HTMLDivElement, PieChartProps>(
  (
    {
      data,
      className,
      ariaLabel = 'Круговая диаграмма',
      height = 240,
      hole = 0,
      gap = 0,
      cornerRadius = 0,
      labels = 'none',
      showLegend = true,
      showTooltip = true,
      motion = false,
      formatValue = formatNumber,
      formatTooltipValue = formatValue,
    },
    ref,
  ) => {
    const categories = useMemo(() => prepareCategories(data), [data]);
    const sectorCount = categories.filter(({ weight }) => weight > 0).length;
    const withLabels = labels !== 'none';
    const outerRadius = withLabels ? 76 : 92;
    const holeRatio = Number.isFinite(hole)
      ? Math.min(0.95, Math.max(0, hole))
      : 0;
    const paddingAngle =
      Number.isFinite(gap) && sectorCount > 1
        ? Math.min(Math.max(0, gap), 180 / sectorCount)
        : 0;

    const label = ({
      index,
      percent,
      x,
      y,
      textAnchor,
    }: PieLabelRenderProps) => {
      const category = categories[index];
      if (!category || category.weight === 0) return null;
      let content = category.label;
      if (labels === 'value') content = formatValue(category.value);
      if (labels === 'percent') content = formatPercent(percent ?? 0);
      return (
        <text
          x={x}
          y={y}
          textAnchor={textAnchor}
          dominantBaseline="central"
          fill={textPrimary}
          pointerEvents="none"
        >
          {content}
        </text>
      );
    };

    return (
      <ChartFrame
        ref={ref}
        className={className}
        ariaLabel={ariaLabel}
        height={height}
      >
        {sectorCount ? (
          <RechartsPieChart
            aria-label={ariaLabel}
            role={showTooltip ? 'application' : 'img'}
            data={categories}
            accessibilityLayer={showTooltip}
            margin={{ top: 8, right: 12, bottom: 8, left: 12 }}
          >
            <Pie
              dataKey="weight"
              nameKey="label"
              startAngle={90}
              endAngle={-270}
              outerRadius={`${outerRadius}%`}
              innerRadius={`${outerRadius * holeRatio}%`}
              paddingAngle={paddingAngle}
              cornerRadius={
                Number.isFinite(cornerRadius) ? Math.max(0, cornerRadius) : 0
              }
              stroke="none"
              label={withLabels ? label : false}
              labelLine={false}
              rootTabIndex={-1}
              isAnimationActive={motion ? 'auto' : false}
              animationMatchBy={matchCategory}
            />
            {showLegend && <Legend iconType="circle" itemSorter={null} />}
            {showTooltip && (
              <Tooltip
                itemStyle={tooltipItemStyle}
                cursor={false}
                isAnimationActive={false}
                separator=": "
                formatter={(_, __, item) => {
                  const value: unknown = item.payload?.value;
                  return typeof value === 'number'
                    ? formatTooltipValue(value)
                    : null;
                }}
              />
            )}
          </RechartsPieChart>
        ) : null}
      </ChartFrame>
    );
  },
);
