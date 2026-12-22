import { PointHalo } from '@ui-kit/components/Charts/shared/PointGlow/PointGlow';
import { useTextWidth } from '@ui-kit/components/Charts/shared/useTextWidth';
import { finite } from '@ui-kit/components/Charts/utils/finiteValue';
import {
  type LinePoint,
  lineStartLabelBaseline,
} from '@ui-kit/components/Charts/utils/lineStartLabel';
import {
  dataBlue,
  surfaceTransparentSecondary,
  textPrimary,
  textSecondary,
  textTertiary,
} from '@ui-kit/tokens';
import { type KeyboardEvent, useId, useMemo } from 'react';
import {
  Area,
  ComposedChart,
  DefaultZIndexes,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  useChartHeight,
  usePlotArea,
  useYAxisScale,
  XAxis,
  YAxis,
  ZIndexLayer,
} from 'recharts';

import styles from '../TrendCard.module.css';
import { formatNumber, shortMonthLabel } from '../utils/format';
import {
  endLabelBottomReach,
  endLabelFontSize,
  endLabelGutterEnd,
  endLabelGutterStart,
  EndLabelsLayer,
  type SeriesEnd,
  TopLayer,
} from './ChartLabels';
import { renderFocusTick, TickContext } from './PeriodTicks';
import { EmptyPlot, PlotFrame } from './PlotFrame';

export type Row = Record<string, string | number | null>;

interface LineSeries {
  key: string;
  label: string;
  color: string;
  dash?: string;
  forecast?: boolean;
}

interface Baseline {
  value: number;
  label: string;
  up: string;
  down: string;
}

interface PeriodInteraction {
  onHover?: (index?: number) => void;
  onSelect?: (index: number) => void;
  lastSelectable?: number;
}

interface TrendLineChartProps extends PeriodInteraction {
  selectionText?: string;
  data: Row[];
  categoryKey: string;
  series: LineSeries[];
  valueDigits?: number;
  title: string;
  height: number;
  selectedColor?: string;
  lineWidth?: number;
  fill?: number;
  selectedIndex?: number;
  currentIndex?: number;
  tickEvery?: number;
  tail?: boolean;
  isolatedDots?: boolean;
  valuePad?: readonly [number, number];
  planStartLabel?: boolean;
  endCompare?: boolean;
  highlight?: string;
  onHighlight?: (key?: string, click?: boolean) => void;
  seriesLabels?: 'spread' | 'even';
  baseline?: Baseline;
  rangeLines?: boolean;
}

type DotProps = { cx?: number; cy?: number; index?: number };
const bandIndex = Symbol('bandIndex');
const readBandIndex = (row: Row & { [bandIndex]: number }) => row[bandIndex];

function readBounds(data: Row[], series: LineSeries[]) {
  let low = Infinity;
  let high = -Infinity;
  for (const row of data) {
    for (const line of series) {
      const value = finite(row[line.key]);
      if (value !== null) {
        low = Math.min(low, value);
        high = Math.max(high, value);
      }
    }
  }
  return Number.isFinite(low) ? { low, high } : undefined;
}

function PeriodHits({
  count,
  onHover,
  onSelect,
  lastSelectable,
}: PeriodInteraction & { count: number }) {
  const plot = usePlotArea();
  const height = useChartHeight();
  if (!plot || !height || count === 0) return null;
  const band = plot.width / count;
  return (
    <g className={styles.pointer} onMouseLeave={() => onHover?.()}>
      {Array.from({ length: (lastSelectable ?? count - 1) + 1 }, (_, index) => (
        <rect
          key={index}
          x={plot.x + index * band}
          y={plot.y}
          width={band}
          height={height - plot.y}
          fill="transparent"
          onMouseEnter={() => onHover?.(index)}
          onClick={() => onSelect?.(index)}
        />
      ))}
    </g>
  );
}

// Пунктир от выбранной точки доходит до подписей оси и не обрывается в воздухе,
// даже если нижняя точка лежит у края графика. До подписей остаётся 5 px.
const pointerReach = 16;

const planLabel = 'План';
const planLabelFontSize = 12;

function LineAnnotations({
  count,
  selected,
  tail,
  uid,
  value,
  color,
  planStart,
  baseline,
  baselineShift = 0,
}: {
  count: number;
  selected?: number;
  tail: boolean;
  uid: string;
  value: number | null;
  color: string;
  /** Линии графика для подписи «План» у начала линии плана, anchor — линия плана. */
  planStart?: { lines: (number | null)[][]; anchor: number };
  baseline?: Baseline;
  /** Сдвиг границы цветов от базовой линии в px, см. getBaselineShift. */
  baselineShift?: number;
}) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || !yScale || !count) return null;
  const band = plot.width / count;
  const cut =
    selected === undefined
      ? plot.x + plot.width
      : plot.x + (selected + 0.5) * band;
  const valueY = value === null ? plot.y : Number(yScale(value)) + 6;
  const baselineY = baseline ? Number(yScale(baseline.value)) : 0;
  const firstPoint = plot.x + band / 2;
  const toPoints = (values: (number | null)[]): LinePoint[] =>
    values.map((point, index) => ({
      x: plot.x + (index + 0.5) * band,
      y: point === null ? null : Number(yScale(point)),
    }));
  // Подпись с зазором от всех линий, с той стороны линии плана, где нет соседей
  const planY =
    planStart &&
    lineStartLabelBaseline({
      lines: planStart.lines.map(toPoints),
      anchor: planStart.anchor,
      left: plot.x,
      width: planLabel.length * planLabelFontSize * 0.62 + 2,
      top: 1,
      bottom: plot.y + plot.height,
    });
  return (
    <g pointerEvents="none">
      {tail && (
        <clipPath id={`${uid}-past`}>
          <rect
            x={plot.x - 40}
            y={plot.y - 40}
            width={cut - plot.x + 40}
            height={plot.height + 80}
          />
        </clipPath>
      )}
      {selected !== undefined && (
        <line
          x1={cut}
          x2={cut}
          y1={tail ? plot.y : valueY}
          y2={plot.y + plot.height + pointerReach}
          stroke={tail ? textPrimary : color}
          strokeDasharray="2 3"
          strokeOpacity={tail ? 0.4 : 0.6}
        />
      )}
      {planY !== undefined && (
        <text
          x={plot.x}
          y={planY}
          fontSize={planLabelFontSize}
          fill={textSecondary}
        >
          {planLabel}
        </text>
      )}
      {baseline && (
        <>
          <defs>
            <linearGradient
              id={`${uid}-baseline-line`}
              gradientUnits="userSpaceOnUse"
              x1={0}
              x2={0}
              y1={baselineY + baselineShift - 0.5}
              y2={baselineY + baselineShift + 0.5}
            >
              <stop offset={0} stopColor={baseline.up} />
              <stop offset={0.5} stopColor={baseline.up} />
              <stop offset={0.5} stopColor={baseline.down} />
              <stop offset={1} stopColor={baseline.down} />
            </linearGradient>
            <linearGradient
              id={`${uid}-baseline-fill`}
              href={`#${uid}-baseline-line`}
            />
          </defs>
          <line
            x1={firstPoint}
            x2={plot.x + plot.width}
            y1={baselineY}
            y2={baselineY}
            stroke={textTertiary}
          />
          <text
            x={firstPoint - 4}
            y={baselineY + 16}
            fontSize={12}
            fill={textSecondary}
          >
            {baseline.label}
          </text>
        </>
      )}
    </g>
  );
}

/**
 * Первая точка факта лежит на базовой линии, и без сдвига часть обводки у её
 * начала окрашивалась цветом другой стороны. Граница цветов уходит на полтолщины
 * линии (с запасом на утолщение при подсветке) туда, куда ряд идёт от базы.
 */
function getBaselineShift(
  data: Row[],
  key: string | undefined,
  baseline: Baseline | undefined,
  lineWidth: number,
) {
  if (!baseline || key === undefined) return 0;
  const first = data
    .map((row) => finite(row[key]))
    .find((value) => value !== null && value !== baseline.value);
  if (first == null) return 0;
  return (Math.sign(first - baseline.value) * lineWidth * 1.3) / 2;
}

function colorAroundBaseline(
  baseline: Baseline,
  value: number,
  neutral: string,
) {
  if (value === baseline.value) return neutral;
  return value > baseline.value ? baseline.up : baseline.down;
}

function rangeLabel(value: number, offset: number, valueDigits?: number) {
  return ({ viewBox }: { viewBox?: { x?: number; y?: number } }) => (
    <text
      x={viewBox?.x ?? 0}
      y={(viewBox?.y ?? 0) + offset}
      fontSize={12}
      fill={textSecondary}
      pointerEvents="none"
    >
      {formatNumber(value, valueDigits)}
    </text>
  );
}

const plotTop = 18;
const ring = 'var(--chart-card-point-ring)';
const plotBottom = 10;
const periodAxisHeight = 30;

export function getTrendPlotHeight(height: number) {
  return height - plotTop - plotBottom - periodAxisHeight;
}

/** Высота, в которой стоят подписи у концов линий, см. EndLabelsLayer. */
export function getEndLabelAreaHeight(height: number) {
  return plotTop + getTrendPlotHeight(height) + endLabelBottomReach;
}

/**
 * Свечения выбранных точек отдельным слоем под точками: иначе свечение второго
 * ряда ложится на точку первого и окрашивает её кольцо.
 */
function SelectedHalos({
  count,
  selected,
  points,
}: {
  count: number;
  selected?: number;
  points: { key: string; value: number; color: string }[];
}) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || !yScale || !count || selected === undefined) return null;
  const cx = plot.x + ((selected + 0.5) * plot.width) / count;
  return (
    <g>
      {points.map(({ key, value, color }) => (
        <PointHalo key={key} cx={cx} cy={Number(yScale(value))} color={color} />
      ))}
    </g>
  );
}

function collectEnds(
  data: Row[],
  series: LineSeries[],
  labels: string[],
): SeriesEnd[] {
  return series.flatMap(({ key, color, label }) => {
    for (let at = data.length - 1; at >= 0; at -= 1) {
      const value = finite(data[at]?.[key]);
      if (value !== null)
        return [{ at, color, key, name: label, period: labels[at], value }];
    }
    return [];
  });
}

export function TrendLineChart({
  data,
  categoryKey,
  series,
  valueDigits,
  title,
  height,
  selectedColor,
  lineWidth = 2.5,
  fill = 0.1,
  selectedIndex,
  selectionText,
  currentIndex,
  tickEvery,
  tail = false,
  isolatedDots = false,
  valuePad = [0.08, 0.08],
  planStartLabel,
  endCompare,
  highlight,
  onHighlight,
  seriesLabels,
  baseline,
  rangeLines,
  lastSelectable,
  onHover,
  onSelect,
}: TrendLineChartProps) {
  const uid = useId().replace(/:/g, '');
  const { ref: frame, measure } = useTextWidth<HTMLDivElement>();
  const chartRows = useMemo(
    () => data.map((row, index) => ({ ...row, [bandIndex]: index })),
    [data],
  );
  const labels = useMemo(
    () => data.map((row) => String(row[categoryKey] ?? '')),
    [data, categoryKey],
  );
  const bounds = useMemo(() => readBounds(data, series), [data, series]);
  const seriesEnds = useMemo(
    () => (seriesLabels ? collectEnds(data, series, labels) : []),
    [data, labels, series, seriesLabels],
  );
  const selected =
    selectedIndex !== undefined &&
    selectedIndex >= 0 &&
    selectedIndex < data.length
      ? selectedIndex
      : undefined;
  const selectable = onSelect
    ? Math.min(lastSelectable ?? data.length - 1, data.length - 1)
    : -1;
  // До шести месяцев на оси месяцы, кварталы только у длинного ряда
  const quarterTicks =
    !tail &&
    data.length > 6 &&
    (!seriesLabels ||
      (labels.length <= 12 &&
        labels.every((label, index) => label === shortMonthLabel(index + 1))));
  const tickInfo = useMemo(
    () => ({
      selected,
      current: currentIndex,
      count: data.length,
      labels,
      longest: labels.reduce(
        (longest, label) => Math.max(longest, label.length),
        1,
      ),
      every: tickEvery,
      quarters: quarterTicks,
      endSeries: !!seriesLabels,
      lastSelectable,
      onTickHover: quarterTicks ? undefined : onHover,
      onTickSelect: quarterTicks ? undefined : onSelect,
    }),
    [
      currentIndex,
      data.length,
      labels,
      lastSelectable,
      onHover,
      onSelect,
      quarterTicks,
      selected,
      seriesLabels,
      tickEvery,
    ],
  );
  const widest = seriesEnds.reduce(
    (width, item) =>
      Math.max(
        width,
        measure(formatNumber(item.value, valueDigits), endLabelFontSize, 600) +
          4 +
          measure(item.name, endLabelFontSize),
      ),
    0,
  );
  const right =
    widest === 0
      ? 0
      : Math.min(
          seriesLabels === 'even' ? 124 : 170,
          Math.max(
            92,
            Math.ceil(widest) + endLabelGutterStart + endLabelGutterEnd,
          ),
        );
  const [padLow, padHigh] = valuePad;
  const low = bounds?.low ?? 0;
  const high = bounds?.high ?? 1;
  const span = high - low || Math.abs(high) || 1;
  if (!Number.isFinite(span)) {
    return (
      <EmptyPlot height={height}>
        Диапазон значений слишком велик для шкалы
      </EmptyPlot>
    );
  }
  const paddedLow = Math.max(-Number.MAX_VALUE, low - span * padLow);
  const paddedHigh = Math.min(Number.MAX_VALUE, high + span * padHigh);
  const domain: [number, number] = Number.isFinite(paddedHigh - paddedLow)
    ? [paddedLow, paddedHigh]
    : [low, high];
  const fact = series[0];
  const planLine = series.find((line) => line.dash && !line.forecast);
  const forecastLine = series.find((line) => line.forecast);
  const read = (rowIndex: number | undefined, key?: string) =>
    rowIndex === undefined || key === undefined
      ? null
      : finite(data[rowIndex]?.[key]);
  const accent = fact?.color ?? dataBlue;
  const factAtSelected = read(selected, fact?.key);
  const selectedValue = factAtSelected ?? read(selected, forecastLine?.key);
  const color =
    baseline && selectedValue !== null
      ? colorAroundBaseline(baseline, selectedValue, accent)
      : (selectedColor ?? accent);
  const planStart =
    planStartLabel && planLine && read(0, planLine.key) !== null
      ? {
          lines: series.map((line) => data.map((row) => finite(row[line.key]))),
          anchor: series.indexOf(planLine),
        }
      : undefined;
  const lastPlan = read(data.length - 1, planLine?.key);
  const lastForecast = read(data.length - 1, forecastLine?.key);
  const compare =
    endCompare && lastPlan !== null && lastForecast !== null
      ? { plan: lastPlan, forecast: lastForecast }
      : undefined;
  const shape = tail ? 'linear' : 'monotone';
  const fillId = baseline ? `${uid}-baseline-fill` : `${uid}-fill`;
  const rhythm = {
    isAnimationActive: 'auto',
    animationDuration: 700,
    animationEasing: 'ease-out',
  } as const;
  const clipId = tail ? `${uid}-past` : undefined;

  const active = Math.max(
    0,
    Math.min(selectable, selected ?? currentIndex ?? 0),
  );

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowLeft':
        onSelect?.(Math.max(0, active - 1));
        break;
      case 'ArrowUp':
      case 'ArrowRight':
        onSelect?.(Math.min(selectable, active + 1));
        break;
      case 'Home':
        onSelect?.(0);
        break;
      case 'End':
        onSelect?.(selectable);
        break;
      default:
        return;
    }
    event.preventDefault();
    onHover?.();
  }

  function glowColor(line: LineSeries) {
    return line === fact || line.forecast ? color : line.color;
  }

  // Те же условия, что у выбранной точки в renderDot
  const halos =
    selected === undefined
      ? []
      : series.flatMap((line) => {
          const value = read(selected, line.key);
          if (value === null) return [];
          if (line.forecast && factAtSelected !== null) return [];
          if (line.dash && !line.forecast) return [];
          return [{ key: line.key, value, color: glowColor(line) }];
        });

  function lineColor(line: LineSeries) {
    return highlight !== undefined && highlight !== line.key
      ? textTertiary
      : line.color;
  }

  function renderDot(line: LineSeries, { index, cx, cy }: DotProps) {
    if (cx == null || cy == null || index == null) return <g key={index} />;
    const value = read(index, line.key);
    if (value === null) return <g key={index} />;
    if (index === selected) {
      if (line.forecast && factAtSelected !== null) return <g key={index} />;
      if (line.dash && !line.forecast) {
        return compare ? (
          <g key={index} />
        ) : (
          <circle
            key={index}
            cx={cx}
            cy={cy}
            r={3.5}
            fill={ring}
            stroke={line.color}
            strokeWidth={2}
          />
        );
      }
      return (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r={4.5}
          fill={glowColor(line)}
          stroke={ring}
          strokeWidth={2}
          pointerEvents="none"
        />
      );
    }

    const isolated =
      isolatedDots &&
      read(index - 1, line.key) === null &&
      read(index + 1, line.key) === null;
    const isEnd = seriesEnds.some(
      (end) => end.key === line.key && end.at === index,
    );
    const forecastAnchor = line.forecast && value === read(index, fact?.key);
    const compared =
      compare &&
      index === data.length - 1 &&
      (line === planLine || line === forecastLine);
    if (!isolated || isEnd || forecastAnchor || compared)
      return <g key={index} />;
    let pointColor = lineColor(line);
    if (line === fact && baseline)
      pointColor = colorAroundBaseline(baseline, value, pointColor);

    return (
      <circle
        key={index}
        cx={cx}
        cy={cy}
        r={3}
        fill={line.forecast ? ring : pointColor}
        stroke={line.forecast ? line.color : undefined}
        strokeWidth={line.forecast ? 1.5 : undefined}
        pointerEvents={onHighlight ? undefined : 'none'}
        className={onHighlight ? 'trend-series-hit' : undefined}
        onMouseEnter={onHighlight && (() => onHighlight(line.key))}
        onMouseLeave={onHighlight && (() => onHighlight())}
        onClick={onHighlight && (() => onHighlight(line.key, true))}
      />
    );
  }

  return (
    <PlotFrame
      ref={frame}
      height={height}
      clipId={clipId}
      role={selectable >= 0 ? 'slider' : 'group'}
      aria-valuemin={selectable >= 0 ? 1 : undefined}
      aria-valuemax={selectable >= 0 ? selectable + 1 : undefined}
      aria-valuenow={selectable >= 0 ? active + 1 : undefined}
      aria-valuetext={
        selectable >= 0 ? (selectionText ?? labels[active]) : undefined
      }
      aria-label={title}
      tabIndex={selectable >= 0 ? 0 : undefined}
      onKeyDown={selectable >= 0 ? navigate : undefined}
    >
      <TickContext.Provider value={tickInfo}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartRows}
            accessibilityLayer={false}
            margin={{ top: plotTop, right, bottom: plotBottom, left: 0 }}
            onMouseLeave={() => {
              onHover?.();
              onHighlight?.();
            }}
          >
            <defs>
              <linearGradient id={`${uid}-fill`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={accent} stopOpacity={fill} />
                <stop offset="1" stopColor={accent} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              height={periodAxisHeight}
              axisLine={false}
              tickLine={false}
              tickMargin={9}
              dataKey={readBandIndex}
              scale="band"
              tick={renderFocusTick}
              interval={0}
            />
            <YAxis type="number" domain={domain} hide />
            <LineAnnotations
              count={data.length}
              selected={selected}
              tail={tail}
              uid={uid}
              value={selectedValue}
              color={color}
              planStart={planStart}
              baseline={baseline}
              baselineShift={getBaselineShift(
                data,
                fact?.key,
                baseline,
                lineWidth,
              )}
            />
            {rangeLines && bounds && (
              <>
                <ReferenceLine
                  y={high}
                  stroke={surfaceTransparentSecondary}
                  strokeWidth={1}
                  label={rangeLabel(high, -5, valueDigits)}
                />
                {low !== high && (
                  <ReferenceLine
                    y={low}
                    stroke={surfaceTransparentSecondary}
                    strokeWidth={1}
                    label={rangeLabel(low, 15, valueDigits)}
                  />
                )}
              </>
            )}
            {fill > 0 && fact && (
              <Area
                dataKey={fact.key}
                type={shape}
                stroke="none"
                // Шкала по данным: заливка до нижней линии сетки, а не до края графика
                baseValue={rangeLines && bounds ? low : baseline?.value}
                fill={`url(#${fillId})`}
                fillOpacity={baseline ? fill : 1}
                activeDot={false}
                dot={false}
                {...rhythm}
              />
            )}
            {tail &&
              series.map((line) => (
                <Line
                  key={`${line.key}-rest`}
                  dataKey={line.key}
                  type={shape}
                  stroke={textPrimary}
                  strokeOpacity={0.28}
                  strokeWidth={lineWidth}
                  activeDot={false}
                  dot={false}
                  {...rhythm}
                />
              ))}
            {series.map((line) => (
              <Line
                key={line.key}
                dataKey={line.key}
                type={shape}
                name={line.label}
                stroke={
                  line === fact && baseline
                    ? `url(#${uid}-baseline-line)`
                    : lineColor(line)
                }
                strokeWidth={
                  line.dash && !line.forecast
                    ? 1.25
                    : lineWidth * (highlight === line.key ? 1.3 : 1)
                }
                strokeDasharray={line.dash}
                strokeLinecap={line.forecast ? 'round' : undefined}
                legendType="line"
                className={tail ? 'trend-colored-tail' : undefined}
                activeDot={false}
                dot={
                  selected !== undefined || isolatedDots
                    ? (props: DotProps) => renderDot(line, props)
                    : false
                }
                {...rhythm}
              />
            ))}
            {onHighlight &&
              series.map((line) => (
                <Line
                  key={`${line.key}-hit`}
                  className="trend-series-hit"
                  dataKey={line.key}
                  type={shape}
                  stroke="transparent"
                  strokeWidth={14}
                  dot={false}
                  activeDot={false}
                  isAnimationActive={false}
                  onMouseEnter={() => onHighlight(line.key)}
                  onMouseLeave={() => onHighlight()}
                  onClick={() => onHighlight(line.key, true)}
                />
              ))}
            {!!halos.length && (
              <ZIndexLayer zIndex={DefaultZIndexes.scatter - 1}>
                <SelectedHalos
                  count={data.length}
                  selected={selected}
                  points={halos}
                />
              </ZIndexLayer>
            )}
            {(compare || baseline) && (
              <ZIndexLayer zIndex={1300}>
                <TopLayer
                  count={data.length}
                  selected={selected}
                  ink={textPrimary}
                  paper={ring}
                  accent={accent}
                  valueDigits={valueDigits}
                  compare={compare}
                  baseRing={
                    baseline && { value: baseline.value, color: textSecondary }
                  }
                />
              </ZIndexLayer>
            )}
            {seriesLabels && !!seriesEnds.length && (
              <ZIndexLayer zIndex={1300}>
                <EndLabelsLayer
                  items={seriesEnds}
                  mode={seriesLabels}
                  count={data.length}
                  valueDigits={valueDigits}
                  highlight={highlight}
                  measure={measure}
                  onEnter={onHighlight && ((key) => onHighlight(key))}
                  onClick={onHighlight && ((key) => onHighlight(key, true))}
                  onLeave={onHighlight && (() => onHighlight())}
                />
              </ZIndexLayer>
            )}
            {selectable >= 0 && (
              <ZIndexLayer
                zIndex={DefaultZIndexes.label + (quarterTicks ? 1 : -1)}
              >
                <PeriodHits
                  count={data.length}
                  lastSelectable={selectable}
                  onHover={onHover}
                  onSelect={onSelect}
                />
              </ZIndexLayer>
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </TickContext.Provider>
    </PlotFrame>
  );
}
