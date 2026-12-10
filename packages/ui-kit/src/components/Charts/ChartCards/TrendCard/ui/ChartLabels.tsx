import { useChartTextTooltip } from '@ui-kit/components/Charts/shared/ChartText/useChartTextTooltip';
import { withNonBreakingSpaces } from '@ui-kit/components/Charts/utils/numberFormat';
import {
  textAccent as accentText,
  textTertiary as tertiaryText,
} from '@ui-kit/tokens';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import { useChartWidth, usePlotArea, useYAxisScale } from 'recharts';

import { LabelName, LabelText, LabelValue, SeriesHit } from '../styled';
import { formatAxisTick, formatNumber } from '../utils/format';

export const textWidth = (text: string, size = 12) => text.length * size * 0.58;
export const endLabelFontSize = 12;
const endLabelRowHeight = 16;
export const endLabelGutterStart = 21;
export const endLabelGutterEnd = 4;

export function getEndLabelCapacity(plotHeight: number) {
  return Math.max(0, Math.floor(plotHeight / endLabelRowHeight));
}

/** Раздвижка подписей по высоте: не ближе gap, в пределах lo-hi, порядок как у концов линий */
function spread<T extends { y: number }>(
  items: T[],
  lo: number,
  hi: number,
  gap: number,
) {
  const placed = items.map((item) => ({
    ...item,
    labelY: Math.min(hi, Math.max(lo, item.y)),
  }));
  let bottom = lo - gap;
  for (const point of placed) {
    point.labelY = Math.max(point.labelY, bottom + gap);
    bottom = point.labelY;
  }
  let top = hi + gap;
  for (const point of [...placed].reverse()) {
    point.labelY = Math.min(point.labelY, top - gap);
    top = point.labelY;
  }
  return placed;
}

export interface SeriesEnd {
  key: string;
  name: string;
  color: string;
  at: number;
  period?: string;
  value: number;
}

interface EndLabelsLayerProps {
  items: SeriesEnd[];
  mode: 'even' | 'spread';
  count: number;
  valueDigits?: number;
  highlight?: string;
  onEnter?: (key: string) => void;
  onClick?: (key: string) => void;
  onLeave?: () => void;
}

export function EndLabelsLayer({
  items,
  mode,
  count,
  valueDigits,
  highlight,
  onEnter,
  onClick,
  onLeave,
}: EndLabelsLayerProps) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  const chartWidth = useChartWidth();
  if (!plot || !yScale || !chartWidth || count === 0 || !items.length)
    return null;

  const halfRow = endLabelRowHeight / 2;
  const top = plot.y + halfRow;
  const bottom = plot.y + plot.height - halfRow;
  const right = plot.x + plot.width;
  const textWidthAvailable = Math.max(
    0,
    chartWidth - right - endLabelGutterStart - endLabelGutterEnd,
  );
  const points = items
    .map((item) => {
      const formattedValue = formatNumber(item.value, valueDigits);
      return {
        ...item,
        x: plot.x + ((item.at + 0.5) * plot.width) / count,
        y: Number(yScale(item.value)),
        formattedValue,
        title: [item.name, formattedValue, item.period]
          .filter(Boolean)
          .join(' · '),
      };
    })
    .sort((a, b) => a.y - b.y);

  // Пока места хватает, подписываем каждый ряд. При нехватке места оставляем
  // точки всех рядов и отдаём одну из видимых строк выделенному ряду.
  const capacity =
    textWidthAvailable > 0 ? getEndLabelCapacity(plot.height) : 0;
  let visible = points;
  if (capacity === 0) {
    visible = [];
  } else if (points.length > capacity) {
    const indices = Array.from({ length: capacity }, (_, i) =>
      capacity === 1
        ? 0
        : Math.round((i * (points.length - 1)) / (capacity - 1)),
    );
    const active = points.findIndex((point) => point.key === highlight);
    if (active >= 0 && !indices.includes(active)) {
      const nearest = indices.reduce(
        (best, index, i) =>
          Math.abs(index - active) < Math.abs((indices[best] ?? 0) - active)
            ? i
            : best,
        0,
      );
      indices[nearest] = active;
    }
    visible = indices.flatMap((index) => points.slice(index, index + 1));
  }
  const placed = spread(visible, top, bottom, endLabelRowHeight);
  if (mode === 'even' && placed.length > 1) {
    placed.forEach((point, index) => {
      point.labelY = top + (index * (bottom - top)) / (placed.length - 1);
    });
  }

  const labelKeys = new Set(placed.map((point) => point.key));
  const colorOf = (point: SeriesEnd) =>
    highlight == null || highlight === point.key ? point.color : tertiaryText;
  // Наведение подсвечивает ряд только на самой линии и её точке. Подпись у
  // конца линии работает как пункт легенды: щелчок и клавиатура, без подсветки.
  const hit = (point: SeriesEnd, title: string, hover: boolean) => ({
    role: 'button',
    'aria-label': title,
    onMouseEnter: hover && onEnter ? () => onEnter(point.key) : undefined,
    onMouseLeave: hover ? onLeave : undefined,
    onFocus: onEnter && (() => onEnter(point.key)),
    onBlur: onLeave,
    onClick: onClick && (() => onClick(point.key)),
    onKeyDown:
      onClick &&
      ((event: KeyboardEvent) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        onClick(point.key);
      }),
  });
  return (
    <g>
      {points.map((point) => (
        <SeriesHit
          key={point.key}
          className="series-end-point"
          {...hit(point, point.title, true)}
          aria-hidden={labelKeys.has(point.key) || undefined}
          tabIndex={onClick && !labelKeys.has(point.key) ? 0 : undefined}
        >
          <title>{point.title}</title>
          {onClick && (
            <circle cx={point.x} cy={point.y} r={6} fill="transparent" />
          )}
          <circle cx={point.x} cy={point.y} r={3.5} fill={colorOf(point)} />
        </SeriesHit>
      ))}
      {placed.map((point) => {
        const dim = highlight != null && highlight !== point.key;
        const displayValue =
          valueDigits === undefined &&
          textWidth(point.formattedValue) > textWidthAvailable - 12
            ? formatAxisTick(point.value)
            : point.formattedValue;
        return (
          <EndLabel
            key={point.key}
            hit={hit(point, point.title, false)}
            tabIndex={onClick ? 0 : undefined}
            tooltip={point.title}
            x={right}
            y={point.labelY}
            width={chartWidth - right}
            textWidth={textWidthAvailable}
            color={colorOf(point)}
            dim={dim}
            value={displayValue}
            name={point.name}
          />
        );
      })}
    </g>
  );
}

/** Подпись у конца линии. Обрезанное название раскрывает подсказка ДС, а не системная. */
function EndLabel({
  hit,
  tabIndex,
  tooltip,
  x,
  y,
  width,
  textWidth: available,
  color,
  dim,
  value,
  name,
}: {
  hit: ComponentProps<typeof SeriesHit>;
  tabIndex?: number;
  tooltip: string;
  x: number;
  y: number;
  width: number;
  textWidth: number;
  color: string;
  dim: boolean;
  value: string;
  name: string;
}) {
  const popup = useChartTextTooltip<HTMLSpanElement>(tooltip);
  const halfRow = endLabelRowHeight / 2;
  return (
    <SeriesHit
      className="series-end-label"
      {...hit}
      tabIndex={tabIndex}
      onMouseEnter={popup.onMouseEnter}
      onMouseLeave={popup.onMouseLeave}
    >
      <rect
        x={x + 6}
        y={y - halfRow}
        width={width - 6}
        height={endLabelRowHeight}
        fill="transparent"
      />
      <circle cx={x + 13} cy={y} r={3} fill={color} />
      <foreignObject
        x={x + endLabelGutterStart}
        y={y - halfRow}
        width={available}
        height={endLabelRowHeight}
        color={tertiaryText}
        pointerEvents="none"
      >
        <LabelText>
          <LabelValue $dim={dim}>{value}</LabelValue>
          <LabelName ref={popup.ref} $dim={dim}>
            {withNonBreakingSpaces(name)}
          </LabelName>
        </LabelText>
      </foreignObject>
      {popup.tooltip}
    </SeriesHit>
  );
}

interface TopLayerProps {
  count: number;
  selected?: number;
  ink: string;
  paper: string;
  accent: string;
  valueDigits?: number;
  compare?: { forecast: number; plan: number };
  baseRing?: { value: number; color: string };
}
export function TopLayer({
  count,
  selected,
  compare,
  ink,
  paper,
  accent,
  valueDigits,
  baseRing,
}: TopLayerProps) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || !yScale || count === 0) return null;
  const band = plot.width / count;
  const xc = (i: number) => plot.x + (i + 0.5) * band;
  const yv = (v: number) => Number(yScale(v));
  const right = plot.x + plot.width;
  const out: ReactNode[] = [];
  if (compare) {
    const i = count - 1;
    const yf = yv(compare.forecast);
    const yp = yv(compare.plan);
    const high = yf <= yp;
    out.push(<circle key="pd" cx={xc(i)} cy={yp} r={3} fill={ink} />);
    if (selected !== i)
      out.push(
        <circle
          key="fr"
          cx={xc(i)}
          cy={yf}
          r={4.5}
          fill={paper}
          stroke={accent}
          strokeWidth={2}
        />,
      );
    out.push(
      <text
        key="ft"
        x={right}
        y={high ? yf - 10 : yf + 18}
        textAnchor="end"
        fontSize={12}
        fontWeight={600}
        fill={accentText}
      >
        ≈ {formatNumber(compare.forecast, valueDigits)}
      </text>,
      <text
        key="pt"
        x={right}
        y={high ? yp + 18 : yp - 10}
        textAnchor="end"
        fontSize={12}
        fontWeight={600}
        fill={ink}
      >
        {formatNumber(compare.plan, valueDigits)}
      </text>,
    );
  }
  if (baseRing && selected !== 0)
    out.push(
      <circle
        key="br"
        cx={xc(0)}
        cy={yv(baseRing.value)}
        r={3.5}
        fill={paper}
        stroke={baseRing.color}
        strokeWidth={2}
      />,
    );
  return <g>{out}</g>;
}
