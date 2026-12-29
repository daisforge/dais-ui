import { useChartTextTooltip } from '@ui-kit/components/Charts/shared/ChartText/useChartTextTooltip';
import { withNonBreakingSpaces } from '@ui-kit/components/Charts/utils/numberFormat';
import {
  textAccent as accentText,
  textTertiary as tertiaryText,
} from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import type {
  FocusEvent,
  KeyboardEvent,
  ReactNode,
  SVGAttributes,
} from 'react';
import { useChartWidth, usePlotArea, useYAxisScale } from 'recharts';

import styles from '../TrendCard.module.css';
import { formatAxisTick, formatNumber } from '../utils/format';

type CssVariables = Record<`--${string}`, string>;

export const textWidth = (text: string, size = 12) => text.length * size * 0.58;
export const endLabelFontSize = 12;
const endLabelRowHeight = 16;
/**
 * От конца линии до центра точки подписи. Одно расстояние во всех размерах:
 * раньше подпись стояла от края графика, и в L уходила от линий на 43 px.
 */
const endLabelDotGap = 16;
const endLabelDotRadius = 3;
/** От центра точки подписи до текста: радиус точки и зазор s.x2. */
const endLabelTextGap = endLabelDotRadius + 4;
export const endLabelGutterStart = endLabelDotGap + endLabelTextGap;
export const endLabelGutterEnd = 4;
/**
 * Подписи у концов линий могут опускаться ниже графика: справа под ними пусто,
 * до подписей оси остаётся 5 px, как у пунктира от выбранной точки.
 */
export const endLabelBottomReach = 16;
const endLabelMaxLines = 2;

/** Ширина текста шрифтом карточки, см. useTextWidth. */
export type MeasureText = (
  text: string,
  size?: number,
  weight?: number,
) => number;

const estimateText: MeasureText = (text, size = endLabelFontSize) =>
  textWidth(text, size);

/** Сколько однострочных подписей помещается в область высотой areaHeight. */
export function getEndLabelCapacity(areaHeight: number) {
  return Math.max(0, Math.floor(areaHeight / endLabelRowHeight));
}

interface Stacked {
  /** Желаемая высота первой строки подписи: конец своей линии. */
  y: number;
  lines: number;
  top: number;
}

const heightOf = ({ lines }: Pick<Stacked, 'lines'>) =>
  lines * endLabelRowHeight;

/** Раздвижка подписей по высоте без наложений, в пределах lo-hi, порядок как у концов линий */
function spread<T extends Stacked>(items: T[], lo: number, hi: number) {
  const half = endLabelRowHeight / 2;
  items.forEach((item) => {
    item.top = Math.min(hi - heightOf(item), Math.max(lo, item.y - half));
  });
  let bottom = lo;
  for (const item of items) {
    item.top = Math.max(item.top, bottom);
    bottom = item.top + heightOf(item);
  }
  let top = hi;
  for (const item of [...items].reverse()) {
    item.top = Math.min(item.top, top - heightOf(item));
    top = item.top;
  }
}

/** Ровный шаг по высоте графика. Если подписям тесно, область растёт поровну вверх и вниз. */
function distribute<T extends Stacked>(
  items: T[],
  plotTop: number,
  plotBottom: number,
  areaTop: number,
  areaBottom: number,
) {
  const total = items.reduce((sum, item) => sum + heightOf(item), 0);
  const extra = Math.max(0, total - (plotBottom - plotTop));
  let lo = plotTop - extra / 2;
  let hi = plotBottom + extra / 2;
  if (hi > areaBottom) {
    lo -= hi - areaBottom;
    hi = areaBottom;
  }
  if (lo < areaTop) {
    hi = Math.min(areaBottom, hi + areaTop - lo);
    lo = areaTop;
  }
  const gap = items.length > 1 ? (hi - lo - total) / (items.length - 1) : 0;
  let top = lo;
  for (const item of items) {
    item.top = top;
    top += heightOf(item) + Math.max(0, gap);
  }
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
  measure?: MeasureText;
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
  measure = estimateText,
  onEnter,
  onClick,
  onLeave,
}: EndLabelsLayerProps) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  const chartWidth = useChartWidth();
  if (!plot || !yScale || !chartWidth || count === 0 || !items.length)
    return null;

  const areaTop = 0;
  const areaBottom = plot.y + plot.height + endLabelBottomReach;
  const lineEnd = (at: number) => plot.x + ((at + 0.5) * plot.width) / count;
  // Подписи стоят столбцом от самого правого конца линии
  const labelX =
    Math.max(...items.map(({ at }) => lineEnd(at))) +
    endLabelDotGap -
    endLabelDotRadius;
  const textWidthAvailable = Math.max(
    0,
    chartWidth - labelX - 2 * endLabelDotRadius - 4 - endLabelGutterEnd,
  );
  const points = items
    .map((item) => {
      const formattedValue = formatNumber(item.value, valueDigits);
      const displayValue =
        valueDigits === undefined &&
        measure(formattedValue, endLabelFontSize, 600) > textWidthAvailable - 12
          ? formatAxisTick(item.value)
          : formattedValue;
      const width =
        measure(displayValue, endLabelFontSize, 600) +
        4 +
        measure(withNonBreakingSpaces(item.name), endLabelFontSize);
      // Название целиком, при нехватке ширины в две строки, но не больше.
      // В S колонка подписей узкая, и вторая строка всё равно не спасает название.
      const lines =
        width <= textWidthAvailable || mode === 'even' ? 1 : endLabelMaxLines;
      return {
        ...item,
        x: lineEnd(item.at),
        y: Number(yScale(item.value)),
        top: 0,
        lines,
        overflow: width - textWidthAvailable,
        displayValue,
        title: [item.name, formattedValue, item.period]
          .filter(Boolean)
          .join(' · '),
      };
    })
    .sort((a, b) => a.y - b.y);

  // Пока места хватает, подписываем каждый ряд. Если по высоте тесно, сначала
  // в одну строку уходят названия, которым не хватило меньше всего ширины.
  // Если и так не помещаются все, отдаём одну из видимых строк выделенному ряду.
  const areaHeight = areaBottom - areaTop;
  let rows = points.reduce((sum, point) => sum + point.lines, 0);
  for (const point of [...points]
    .filter(({ lines }) => lines > 1)
    .sort((a, b) => a.overflow - b.overflow)) {
    if (rows * endLabelRowHeight <= areaHeight) break;
    rows -= point.lines - 1;
    point.lines = 1;
  }
  const capacity = textWidthAvailable > 0 ? getEndLabelCapacity(areaHeight) : 0;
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
  if (mode === 'even' && visible.length > 1)
    distribute(visible, plot.y, plot.y + plot.height, areaTop, areaBottom);
  else spread(visible, areaTop, areaBottom);

  const labelKeys = new Set(visible.map((point) => point.key));
  const colorOf = (point: SeriesEnd) =>
    highlight == null || highlight === point.key ? point.color : tertiaryText;
  // Наведение подсвечивает ряд только на самой линии. Подпись у конца линии
  // работает как пункт легенды: щелчок и клавиатура, без подсветки.
  const activate = (key: string) => {
    // Фокус остаётся на подписи и после нажатия. Снимаем предварительный выбор.
    onLeave?.();
    onClick?.(key);
  };
  const hit = (point: SeriesEnd, title: string, hover: boolean) => ({
    role: 'button',
    'aria-label': title,
    onMouseEnter: hover && onEnter ? () => onEnter(point.key) : undefined,
    onMouseLeave: hover ? onLeave : undefined,
    onFocus:
      onEnter &&
      ((event: FocusEvent<SVGGElement>) => {
        if (event.currentTarget.matches(':focus-visible')) onEnter(point.key);
      }),
    onBlur: onLeave,
    onClick: onClick && (() => activate(point.key)),
    onKeyDown:
      onClick &&
      ((event: KeyboardEvent) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        activate(point.key);
      }),
  });
  return (
    <g>
      {/* Точек на концах линий нет: направление видно по самой линии. Ряд без
          подписи выбирается щелчком и с клавиатуры по невидимой цели у конца. */}
      {onClick &&
        points
          .filter((point) => !labelKeys.has(point.key))
          .map((point) => (
            <g
              key={point.key}
              className={mCls(styles.pointer, 'series-end-point')}
              {...hit(point, point.title, true)}
              tabIndex={0}
            >
              <circle cx={point.x} cy={point.y} r={6} fill="transparent" />
            </g>
          ))}
      {visible.map((point) => (
        <EndLabel
          key={point.key}
          hit={hit(point, point.title, false)}
          tabIndex={onClick ? 0 : undefined}
          tooltip={point.title}
          x={labelX}
          top={point.top}
          width={chartWidth - labelX}
          lines={point.lines}
          color={colorOf(point)}
          dim={highlight != null && highlight !== point.key}
          value={point.displayValue}
          name={point.name}
        />
      ))}
    </g>
  );
}

/** Подпись у конца линии. Обрезанное название раскрывает подсказка ДС, а не системная. */
function EndLabel({
  hit,
  tabIndex,
  tooltip,
  x,
  top,
  width,
  lines,
  color,
  dim,
  value,
  name,
}: {
  hit: SVGAttributes<SVGGElement>;
  tabIndex?: number;
  tooltip: string;
  x: number;
  top: number;
  width: number;
  lines: number;
  color: string;
  dim: boolean;
  value: string;
  name: string;
}) {
  const popup = useChartTextTooltip<HTMLSpanElement>(tooltip, { lines });
  const height = lines * endLabelRowHeight;
  const multiline = lines > 1;
  const linesStyle: CssVariables = { '--trend-label-lines': String(lines) };
  return (
    <g
      className={mCls(styles.pointer, 'series-end-label')}
      {...hit}
      tabIndex={tabIndex}
      onMouseEnter={popup.onMouseEnter}
      onMouseLeave={popup.onMouseLeave}
    >
      <rect
        x={x - endLabelDotRadius}
        y={top}
        width={width + endLabelDotRadius}
        height={height}
        fill="transparent"
      />
      <foreignObject
        x={x}
        y={top}
        width={width}
        height={height}
        color={tertiaryText}
        pointerEvents="none"
      >
        <div className={styles.labelText}>
          <svg
            width={2 * endLabelDotRadius}
            height={2 * endLabelDotRadius}
            aria-hidden="true"
          >
            <circle
              cx={endLabelDotRadius}
              cy={endLabelDotRadius}
              r={endLabelDotRadius}
              fill={color}
            />
          </svg>
          <span
            className={mCls(styles.ellipsis, styles.labelValue)}
            data-dim={dim || undefined}
          >
            {value}
          </span>
          <span
            ref={popup.ref}
            className={mCls(styles.ellipsis, styles.labelName)}
            style={multiline ? linesStyle : undefined}
            data-dim={dim || undefined}
            data-multiline={multiline || undefined}
          >
            {withNonBreakingSpaces(name)}
          </span>
        </div>
      </foreignObject>
      {popup.tooltip}
    </g>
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
