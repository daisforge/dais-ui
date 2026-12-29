import { PointGlow } from '@ui-kit/components/Charts/shared/PointGlow/PointGlow';
import { mCls } from '@ui-kit/utils';
import { type ReactNode, type SVGProps, useId } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  type BarShapeProps,
  ReferenceDot,
  ReferenceLine,
  Scatter,
  ScatterChart,
  type ScatterShapeProps,
  XAxis,
  YAxis,
} from 'recharts';

import { cssVariables } from '../cssVariables';
import type { KpiPoint } from '../types';
import styles from './KpiIndicators.module.css';

/**
 * Блок графика. Recharts не даёт svg выходить за край, поэтому вокруг графика
 * прозрачный запас padding, а блок сдвинут назад отрицательным отступом.
 */
function Plot({
  padding = 0,
  height,
  trend = false,
  children,
}: {
  padding?: number;
  height?: number;
  /** Прозрачный запас под свечение может доходить до нижней строки. */
  trend?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className={mCls(styles.plot, trend && styles.trend)}
      style={cssVariables({
        '--kpi-plot-margin': `${-padding}px`,
        ...(height == null ? {} : { '--kpi-plot-height': `${height}px` }),
      })}
    >
      {children}
    </div>
  );
}

export function DotColumns({
  series,
  color,
  glow,
  extraHeight = 0,
}: {
  series: readonly KpiPoint[];
  color: string;
  glow: number;
  /** Добавка высоты растянутой карточки, px. */
  extraHeight?: number;
}) {
  const id = useId().replace(/:/g, '');
  const last = series.length - 1;
  return (
    <Plot>
      <BarChart
        accessibilityLayer={false}
        width={66}
        height={44 + extraHeight}
        data={series}
        margin={{ top: 2, right: 2, bottom: 0, left: 2 }}
        barCategoryGap="12%"
      >
        <defs>
          <filter id={`d${id}`} x="-1" y="-1" width="3" height="3">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="1.5"
              floodColor={color}
              floodOpacity={glow * 0.9}
            />
          </filter>
        </defs>
        <XAxis dataKey="label" hide />
        <YAxis
          hide
          domain={[
            (min: number) => Math.min(0, min),
            (max: number) => Math.max(0, max),
          ]}
        />
        <Bar
          dataKey="value"
          isAnimationActive={false}
          shape={({ x, y, width: w, height: h, index }: BarShapeProps) => {
            // Между точками столбика заметный зазор 2 px, иначе столбик читается сплошным.
            // Точек столько, сколько целиком помещается в высоту: шаг не сжимается.
            const r = Math.max(0.5, Math.min(w / 2, 3) - 0.5);
            const step = r * 2 + 2;
            const magnitude = Math.abs(h);
            const count = Math.max(1, Math.floor(magnitude / step + 1e-6));
            const spacing = Math.min(step, magnitude / count);
            const zero = y + h;
            const direction = h < 0 ? 1 : -1;
            return (
              <g
                key={index}
                filter={glow > 0 ? `url(#d${id})` : undefined}
                opacity={index === last ? 1 : 0.92}
              >
                {Array.from({ length: count }, (_, i) => (
                  <circle
                    key={i}
                    cx={x + w / 2}
                    cy={zero + direction * spacing * (i + 0.5)}
                    r={r}
                    fill={color}
                  />
                ))}
              </g>
            );
          }}
        />
      </BarChart>
    </Plot>
  );
}

const lineFillOpacity = 0.21;

export function MiniSpark({
  series,
  color,
  ring,
  shape,
  extraHeight = 0,
}: {
  series: readonly KpiPoint[];
  color: string;
  ring: string;
  shape: 'dots' | 'line';
  /** Добавка высоты растянутой карточки, px. */
  extraHeight?: number;
}) {
  const id = useId().replace(/:/g, '');
  const last = series.length - 1;
  const pad = 16;
  return (
    <Plot padding={pad}>
      <AreaChart
        accessibilityLayer={false}
        width={72 + pad * 2}
        height={44 + extraHeight + pad * 2}
        data={series}
        margin={{ top: 4 + pad, right: 4 + pad, bottom: 4 + pad, left: pad }}
      >
        <defs>
          <linearGradient id={`m${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity={lineFillOpacity} />
            <stop offset="1" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="label" hide />
        <YAxis hide domain={['dataMin', 'dataMax']} />
        <Area
          type="monotone"
          dataKey="value"
          stroke={shape === 'line' ? color : 'none'}
          strokeWidth={2}
          fill={shape === 'line' ? `url(#m${id})` : 'none'}
          isAnimationActive={false}
          activeDot={false}
          dot={(p: { cx?: number; cy?: number; index?: number }) => {
            const isLast = p.index === last;
            if (isLast) {
              return (
                <PointGlow
                  key={p.index}
                  cx={p.cx}
                  cy={p.cy}
                  color={color}
                  ring={ring}
                  r={3.5}
                />
              );
            }
            if (shape === 'line') return <g key={p.index} />;
            return (
              <circle
                key={p.index}
                cx={p.cx}
                cy={p.cy}
                r={2.4}
                fill={color}
                opacity={0.85}
              />
            );
          }}
        />
      </AreaChart>
    </Plot>
  );
}

export function DotProgress({
  share,
  color,
  track,
  glow,
  width,
  expected,
  tick,
}: {
  share: number;
  color: string;
  track: string;
  glow: number;
  width: number;
  expected?: number;
  tick: string;
}) {
  const id = useId().replace(/:/g, '');
  const total = 20;
  const filled = Math.round(Math.max(0, Math.min(share, 1)) * total);
  // Каждая точка 5% плана. Точки рисует Recharts: точечный график по номеру точки, ось X от 0 до 19.
  // Recharts не даёт svg выходить за край, поэтому вокруг запас под свечение и отметку темпа,
  // а сам блок сдвинут назад: точки стоят там же, где без запаса
  const data = Array.from({ length: total }, (_, i) => ({ i, y: 0 }));
  const pad = 6;
  return (
    <Plot padding={pad} height={12 + pad * 2}>
      <ScatterChart
        accessibilityLayer={false}
        width={width + pad * 2}
        height={12 + pad * 2}
        margin={{ top: pad, right: 6 + pad, bottom: pad, left: 6 + pad }}
      >
        <defs>
          <filter id={`p${id}`} x="-1" y="-1" width="3" height="3">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="1.5"
              floodColor={color}
              floodOpacity={glow * 0.9}
            />
          </filter>
        </defs>
        <XAxis type="number" dataKey="i" domain={[0, total - 1]} hide />
        <YAxis type="number" dataKey="y" domain={[-1, 1]} hide />
        <Scatter
          data={data}
          isAnimationActive={false}
          shape={({ cx, cy, index }: ScatterShapeProps) => {
            const on = index < filled;
            return (
              <circle
                cx={cx}
                cy={cy}
                r={4}
                fill={on ? color : track}
                filter={on && glow > 0 ? `url(#p${id})` : undefined}
              />
            );
          }}
        />
        {expected != null && (
          <ReferenceLine
            x={expected * (total - 1)}
            ifOverflow="visible"
            shape={({ x1 = 0, y1 = 0, y2 = 0 }: SVGProps<SVGLineElement>) => {
              // Recharts отдаёт концы снизу вверх, поэтому верх и низ берём по меньшему и большему
              const top = Math.min(Number(y1), Number(y2));
              const bottom = Math.max(Number(y1), Number(y2));
              return (
                <line
                  x1={x1}
                  x2={x1}
                  y1={top - 3}
                  y2={bottom + 3}
                  stroke={tick}
                  strokeWidth={1.5}
                  strokeLinecap="round"
                />
              );
            }}
          />
        )}
      </ScatterChart>
    </Plot>
  );
}

function trendAreaDomain([min, max]: readonly [number, number]): [
  number,
  number,
] {
  const isFlat = min === max;
  const valuePad = isFlat ? Math.abs(min) * 0.1 || 1 : (max - min) * 0.1;
  return [min - valuePad, isFlat ? max + valuePad : max];
}

export function TrendArea({
  series,
  color,
  ring,
  glow,
  width,
  height,
}: {
  series: readonly KpiPoint[];
  color: string;
  ring: string;
  glow: number;
  width: number;
  height: number;
}) {
  const id = useId().replace(/:/g, '');
  const last = series.length - 1;
  // Recharts не даёт svg выходить за край, поэтому вокруг графика прозрачный запас
  // под свечение, а сам блок сдвинут назад: линия стоит там же, где без запаса
  const pad = 16;
  const top = 12;
  const bottom = 2;
  if (height <= top + bottom) return null;
  return (
    <Plot padding={pad} trend>
      <AreaChart
        accessibilityLayer={false}
        width={width + pad * 2}
        height={height + pad * 2}
        data={series.map((point, index) => ({ ...point, index }))}
        margin={{
          top: top + pad,
          right: 10 + pad,
          bottom: bottom + pad,
          left: pad,
        }}
      >
        <defs>
          <linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity={lineFillOpacity} />
            <stop offset="1" stopColor={color} stopOpacity={0} />
          </linearGradient>
          <filter id={`g${id}`} x="-0.2" y="-1" width="1.4" height="3">
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="3"
              floodColor={color}
              floodOpacity={glow * 0.9}
            />
          </filter>
        </defs>
        <XAxis dataKey="index" hide />
        <YAxis hide domain={trendAreaDomain} />
        {/* Пунктир цветом линии без прозрачности: полупрозрачный терялся на фоне, особенно в тёмной теме */}
        <ReferenceLine
          x={last}
          stroke={color}
          strokeWidth={1.5}
          strokeDasharray="2 3"
        />
        {glow > 0 && (
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            fill="none"
            filter={`url(#g${id})`}
            isAnimationActive={false}
            activeDot={false}
            dot={false}
          />
        )}
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          fill={`url(#f${id})`}
          isAnimationActive={false}
          activeDot={false}
          dot={false}
        />
        <ReferenceDot
          x={last}
          y={series[last]?.value}
          r={4}
          ifOverflow="visible"
          shape={(dot: { cx?: number; cy?: number }) => (
            <PointGlow cx={dot.cx} cy={dot.cy} color={color} ring={ring} />
          )}
        />
      </AreaChart>
    </Plot>
  );
}

export function TrendBar({
  share,
  color,
  track,
  ring,
  glow,
  expected,
  tick,
  width,
}: {
  share: number;
  color: string;
  track: string;
  ring: string;
  glow: number;
  expected?: number;
  tick: string;
  width: number;
}) {
  const id = useId().replace(/:/g, '');
  const value = Math.max(0, Math.min(share, 1)) * 100;
  // Доля плана полосой от нуля, бегунок на конце, отметка темпа на сегодня. Полосу рисует Recharts:
  // одна строка BarChart в горизонтальной раскладке, шкала 0-100%, серая дорожка через background.
  // Вокруг запас под свечение, бегунок и отметку, сам блок сдвинут назад
  const h = 10;
  const pad = 16;
  return (
    <Plot padding={pad} height={h + pad * 2}>
      <BarChart
        accessibilityLayer={false}
        layout="vertical"
        width={width + pad * 2}
        height={h + pad * 2}
        data={[{ k: 'plan', value }]}
        // Строка на 2 px выше полосы: если столбик занимает строку целиком, Recharts ужимает его до 90%
        margin={{ top: pad - 1, right: pad, bottom: pad - 1, left: pad }}
        barCategoryGap="0%"
      >
        <defs>
          <linearGradient id={`t${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop
              offset="0"
              className={mCls(styles.stop, styles.faded)}
              style={cssVariables({ '--kpi-tone': color })}
            />
            <stop
              offset="1"
              className={styles.stop}
              style={cssVariables({ '--kpi-tone': color })}
            />
          </linearGradient>
          <filter id={`h${id}`} x="-0.5" y="-3" width="2" height="7">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation={9 * glow}
              floodColor={color}
              floodOpacity={0.7 * glow}
            />
          </filter>
          <filter id={`k${id}`} x="-2" y="-2" width="5" height="5">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation={7 * glow}
              floodColor={color}
              floodOpacity={0.8 * glow}
            />
          </filter>
        </defs>
        <XAxis type="number" domain={[0, 100]} hide />
        <YAxis type="category" dataKey="k" hide />
        <Bar
          dataKey="value"
          barSize={h}
          background={{ fill: track, radius: h / 2 }}
          isAnimationActive={false}
          shape={({ x, y, width: w, height: bh }: BarShapeProps) => (
            <g>
              <rect
                x={x}
                y={y}
                width={Math.max(0, w)}
                height={bh}
                rx={bh / 2}
                fill={`url(#t${id})`}
                filter={glow > 0 ? `url(#h${id})` : undefined}
              />
              <circle
                cx={x + Math.max(0, w)}
                cy={y + bh / 2}
                r={6}
                fill={color}
                stroke={ring}
                strokeWidth={2}
                filter={glow > 0 ? `url(#k${id})` : undefined}
              />
            </g>
          )}
        />
        {expected != null && (
          <ReferenceLine
            x={expected * 100}
            ifOverflow="visible"
            shape={({ x1 = 0, y1 = 0, y2 = 0 }: SVGProps<SVGLineElement>) => {
              const top = Math.min(Number(y1), Number(y2));
              return (
                <rect
                  x={Number(x1) - 1}
                  y={top - 4}
                  width={2}
                  height={Math.abs(Number(y2) - Number(y1)) + 8}
                  fill={tick}
                >
                  <title>Темп на сегодня</title>
                </rect>
              );
            }}
          />
        )}
      </BarChart>
    </Plot>
  );
}

// У каждой строки свой BarChart. Общая шкала включает ноль и оба значения,
// чтобы полоски начинались в одной точке и шли в сторону своего знака.
export function CompareBars({
  rows,
  width,
}: {
  rows: { label: string; value: number; text: string; color: string }[];
  width: number;
}) {
  const values = rows.map((row) => row.value);
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const domain: [number, number] = [min, min === max ? 1 : max];
  const h = 8;
  return (
    <div className={styles.compareRows}>
      {rows.map((r) => (
        <div key={r.label}>
          <div className={styles.compareLabel}>
            <span>{r.label}</span>
            <span>{r.text}</span>
          </div>
          {/* Строка на 2 px выше полоски и сдвинута назад: если столбик занимает строку целиком, Recharts ужимает его до 90% */}
          <div className={styles.comparePlot} aria-hidden="true">
            <BarChart
              accessibilityLayer={false}
              layout="vertical"
              width={width}
              height={h + 2}
              data={[{ k: r.label, value: r.value }]}
              margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
              barCategoryGap="0%"
            >
              <XAxis type="number" domain={domain} hide />
              <YAxis type="category" dataKey="k" hide />
              <Bar
                dataKey="value"
                barSize={h}
                radius={h / 2}
                fill={r.color}
                isAnimationActive={false}
              />
            </BarChart>
          </div>
        </div>
      ))}
    </div>
  );
}
