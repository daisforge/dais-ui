import { getAxisLabels } from '@ui-kit/components/Charts/utils/axisLabels';
import {
  dataGreen,
  dataRed,
  outlineSolidPrimary,
  textAccent,
  textPrimary,
} from '@ui-kit/tokens';
import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useRef,
} from 'react';
import {
  Area,
  CartesianGrid,
  ComposedChart,
  DefaultZIndexes,
  Line,
  ResponsiveContainer,
  usePlotArea,
  useYAxisScale,
  XAxis,
  YAxis,
  ZIndexLayer,
} from 'recharts';

type Row = Record<string, string | number | null>;
export interface AreaPlotProps {
  title: string;
  height: number;
  motion: boolean;
  data: Row[];
  categoryKey: string;
  series: {
    key: string;
    label: string;
    color: string;
    dash?: string;
    strokeColor?: string;
  }[];
  deviation?: { positive: string; negative: string; zeroLabel?: string };
  gap?: {
    positive: string;
    negative: string;
    fact: string;
    plan: string;
    planLabel?: string;
  };
  strokeWidth?: number;
  curve?: 'monotone' | 'linear';
  opacity?: number;
  grid?: boolean;
  currentIndex: number;
  selectedIndex: number;
  selectMissingPeriods: boolean;
  onSelect: (index: number) => void;
  onHover: (index: number | undefined) => void;
}
const GAP = '__gap';
const X = '__x';
const num = (v: unknown) =>
  typeof v === 'number' && Number.isFinite(v) ? v : undefined;

interface TickInfo {
  labels: { id: string; label: string; isFuture: boolean }[];
  selected?: number;
  current?: number;
  ink: string;
}
const TickContext = createContext<TickInfo | null>(null);
type TickProps = {
  x?: number | string;
  y?: number | string;
  index?: number;
  payload?: { value?: unknown; index?: number };
};
// Подписи месяцев общей раскладкой (charts/shared.tsx): выбранный и текущий жирным голубым
// без подложки, будущие бледнее. Если месяцы не помещаются, кварталы, выбранный месяц
// (он же месяц под курсором) встаёт вместо подписи своего квартала
function FocusTick({ payload, x: tickX, y: tickY }: TickProps) {
  const info = useContext(TickContext);
  const plot = usePlotArea();
  if (!info || !plot) return null;
  const { labels, current, selected, ink } = info;
  const index = Math.floor(Number(payload?.value ?? 0));
  const layout = getAxisLabels(
    labels,
    plot.width / Math.max(1, labels.length),
    labels[current ?? -1]?.id,
    labels[selected ?? -1]?.id,
    undefined,
  );
  const label = layout.find((item) => item.at === index);
  if (!label) return <g />;
  const half = (label.text.length * 12 * 0.62) / 2;
  const x = Math.min(
    plot.x + plot.width - half,
    Math.max(plot.x + half, Number(tickX ?? 0)),
  );
  const y = Number(tickY ?? 0);
  const strong = label.mark === 'selected' || label.mark === 'current';
  const ordinaryOpacity = label.future ? 0.45 : 0.62;
  const look = {
    fill: strong ? textAccent : ink,
    fontWeight: strong ? 600 : 400,
    fillOpacity: strong ? 1 : ordinaryOpacity,
  };
  return (
    <text x={x} y={y + 13} textAnchor="middle" fontSize={12} {...look}>
      {label.text}
    </text>
  );
}
const renderFocusTick = (props: TickProps) => <FocusTick {...props} />;

interface LayerProps {
  labels: TickInfo['labels'];
  mode: 'deviation' | 'gap';
  /** Значения по месяцам: отклонение или факт */
  values: (number | undefined)[];
  /** План по месяцам, только у разрыва */
  plans: (number | undefined)[];
  selected?: number;
  positive: string;
  negative: string;
  accent: string;
  ink: string;
  fill: number;
  uid: string;
  label: string;
  hover: (i: number | undefined) => void;
  select: (i: number) => void;
  interactive: boolean;
  selectMissingPeriods: boolean;
}
// Где по ширине стоит значение месяца, в долях полосы от левого края графика
const at = (mode: LayerProps['mode'], i: number) =>
  mode === 'deviation' ? i + 1 : i + 0.5;

// Заливка и линия цветом по знаку. Отклонение: граница цвета на нуле, по высоте.
// Разрыв: граница в точках пересечения факта и плана, по ширине
function Paint({
  positive,
  negative,
  mode,
  uid,
  fill,
  values,
  plans,
}: Pick<
  LayerProps,
  'positive' | 'negative' | 'mode' | 'uid' | 'fill' | 'values' | 'plans'
>) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || !yScale) return null;
  const pos = positive;
  const neg = negative;
  if (mode === 'deviation') {
    const z = Math.min(
      1,
      Math.max(0, (Number(yScale(0)) - plot.y) / plot.height),
    );
    const vertical = (id: string, a: number, b: number) => (
      <linearGradient
        id={id}
        gradientUnits="userSpaceOnUse"
        x1={0}
        x2={0}
        y1={plot.y}
        y2={plot.y + plot.height}
      >
        <stop offset={0} stopColor={pos} stopOpacity={a} />
        <stop offset={z} stopColor={pos} stopOpacity={a} />
        <stop offset={z} stopColor={neg} stopOpacity={b} />
        <stop offset={1} stopColor={neg} stopOpacity={b} />
      </linearGradient>
    );
    return (
      <defs>
        {vertical(
          `${uid}-fill`,
          Math.min(1, 0.48 * fill),
          Math.min(1, 0.4 * fill),
        )}
        {vertical(`${uid}-stroke`, 1, 1)}
      </defs>
    );
  }
  // Пересечения факта и плана между соседними месяцами, по прямой между точками
  const n = values.length;
  const diff = values.map((f, i) => {
    const pl = plans[i];
    return f != null && pl != null ? f - pl : undefined;
  });
  const alpha = (color: string) =>
    Math.min(1, (color === pos ? 0.6 : 0.52) * fill);
  const stops: { at: number; color: string }[] = [];
  let side: number | undefined;
  diff.forEach((d, i) => {
    if (d == null) return;
    const s = d >= 0 ? 1 : -1;
    if (side != null && s !== side) {
      const prev = diff[i - 1];
      // После разрыва цвет меняется в начале нового отрезка.
      const t = prev == null ? 1 : prev / (prev - d);
      const x = at('gap', i - 1 + t) / n;
      stops.push(
        { at: x, color: side > 0 ? pos : neg },
        { at: x, color: s > 0 ? pos : neg },
      );
    }
    side = s;
  });
  const first = diff.find((d) => d != null);
  const start = first != null && first >= 0 ? pos : neg;
  const end = side != null && side > 0 ? pos : neg;
  return (
    <defs>
      <linearGradient
        id={`${uid}-fill`}
        gradientUnits="userSpaceOnUse"
        x1={plot.x}
        x2={plot.x + plot.width}
        y1={0}
        y2={0}
      >
        <stop offset={0} stopColor={start} stopOpacity={alpha(start)} />
        {stops.map((s) => (
          <stop
            key={`${s.at}-${s.color}`}
            offset={s.at}
            stopColor={s.color}
            stopOpacity={alpha(s.color)}
          />
        ))}
        <stop offset={1} stopColor={end} stopOpacity={alpha(end)} />
      </linearGradient>
    </defs>
  );
}

// Нулевая линия «По плану» или подпись плана у начала его линии
function Back({
  ink,
  mode,
  values,
  label,
  plans,
}: Pick<LayerProps, 'ink' | 'mode' | 'values' | 'label' | 'plans'>) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || !yScale) return null;
  const text = { fontSize: 12, fill: ink, fillOpacity: 0.62 };
  if (mode === 'deviation') {
    const y0 = Number(yScale(0));
    // Подпись под линией, если год начался выше плана, иначе над ней
    const early = values.slice(0, 3).reduce<number>((s, v) => s + (v ?? 0), 0);
    return (
      <g pointerEvents="none">
        <line
          x1={plot.x}
          x2={plot.x + plot.width}
          y1={y0}
          y2={y0}
          stroke={ink}
          strokeWidth={1.4}
          strokeDasharray="3 4"
        />
        <text x={plot.x} y={early >= 0 ? y0 + 15 : y0 - 6} {...text}>
          {label}
        </text>
      </g>
    );
  }
  const plan0 = plans[0];
  if (plan0 == null) return null;
  return (
    <text
      x={plot.x}
      y={Number(yScale(plan0)) - 10}
      pointerEvents="none"
      {...text}
    >
      {label}
    </text>
  );
}

// Выбранный месяц. Отклонение: отрезок от точки до нуля цветом знака.
// Разрыв: пунктир от точки вниз, как у линии. Точка с мягким ореолом.
// Сверху прозрачные полосы месяцев: наведение показывает месяц, щелчок закрепляет
function Front({
  labels,
  values,
  selected,
  mode,
  accent,
  positive,
  negative,
  interactive,
  hover,
  selectMissingPeriods,
  select,
}: Pick<
  LayerProps,
  | 'labels'
  | 'values'
  | 'selected'
  | 'mode'
  | 'accent'
  | 'positive'
  | 'negative'
  | 'interactive'
  | 'hover'
  | 'selectMissingPeriods'
  | 'select'
>) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || !yScale) return null;
  const n = values.length;
  const band = plot.width / n;
  const v = selected != null ? values[selected] : undefined;
  let mark = null;
  if (v != null && selected != null) {
    const x = plot.x + at(mode, selected) * band;
    const y = Number(yScale(v));
    const deviationColor = v >= 0 ? positive : negative;
    const color = mode === 'gap' ? accent : deviationColor;
    mark = (
      <g pointerEvents="none">
        {mode === 'deviation' ? (
          <line
            x1={x}
            x2={x}
            y1={y}
            y2={Number(yScale(0))}
            stroke={color}
            strokeWidth={2}
          />
        ) : (
          <line
            x1={x}
            x2={x}
            y1={y}
            y2={plot.y + plot.height}
            stroke={color}
            strokeDasharray="2 3"
          />
        )}
        <circle cx={x} cy={y} r={8} fill={color} fillOpacity={0.22} />
        <circle cx={x} cy={y} r={4} fill={color} />
      </g>
    );
  }
  return (
    <>
      {mark}
      {interactive && (
        <g onMouseLeave={() => hover(undefined)}>
          {values.map((value, i) =>
            value == null && !selectMissingPeriods ? null : (
              <rect
                key={labels[i]?.label}
                className="area-focus-hit"
                x={plot.x + i * band}
                y={plot.y}
                width={band}
                height={plot.height + 24}
                fill="transparent"
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => hover(i)}
                onClick={() => select(i)}
              />
            ),
          )}
        </g>
      )}
    </>
  );
}

const focusMargin = { top: 10, right: 0, bottom: 0, left: 0 };

export function AreaPlot({
  data,
  categoryKey,
  series,
  title,
  height,
  motion,

  // В «Фокусе» сетки по умолчанию нет. В большой карточке её включают свойством grid
  grid = false,

  strokeWidth = 2,
  curve = 'monotone',
  opacity = 0.5,
  deviation,
  gap,
  selectedIndex,
  onSelect,
  onHover,
  currentIndex,
  selectMissingPeriods = false,
}: AreaPlotProps) {
  const uid = useId().replace(/:/g, '');
  const mode = deviation ? 'deviation' : 'gap';
  const valueKey = gap?.fact ?? series[0]?.key ?? '';
  const planKey = gap?.plan;
  const ink = textPrimary;
  const factSeries = series.find((s) => s.key === valueKey);
  const accent = factSeries?.strokeColor ?? factSeries?.color ?? ink;
  const { positive, negative } = deviation ??
    gap ?? { positive: dataGreen, negative: dataRed };
  const n = data.length;

  // Ряды для Recharts. Отклонение: точка нуля в начале года, дальше значение на конце месяца.
  // Разрыв: значение в середине месяца, область между планом и фактом парой [низ, верх]
  const rows = useMemo(() => {
    if (mode === 'deviation')
      return [
        { [X]: 0, [valueKey]: 0 } as Row,
        ...data.map((r, i) => ({ ...r, [X]: i + 1 })),
      ];
    return data.map((r, i) => {
      const f = num(r[valueKey]);
      const pl = num(r[planKey ?? '']);
      return {
        ...r,
        [X]: i + 0.5,
        [GAP]: f != null && pl != null ? [pl, f] : null,
      };
    });
  }, [data, mode, valueKey, planKey]);
  const values = useMemo(
    () => data.map((r) => num(r[valueKey])),
    [data, valueKey],
  );
  const plans = useMemo(
    () => data.map((r) => num(r[planKey ?? ''])),
    [data, planKey],
  );
  const labels = useMemo(
    () =>
      data.map((r, i) => ({
        id: String(i),
        label: String(r[categoryKey] ?? ''),
        isFuture: currentIndex !== undefined && i > currentIndex,
      })),
    [data, categoryKey, currentIndex],
  );
  const xDomain = useMemo<[number, number]>(() => [0, n], [n]);
  const xTicks = useMemo(
    () => Array.from({ length: n }, (_, i) => i + 0.5),
    [n],
  );

  // Шкала по данным с запасом: у отклонения ноль всегда внутри
  const domain = useMemo<[number, number]>(() => {
    const vals = (mode === 'deviation' ? values : [...values, ...plans]).filter(
      (v): v is number => v != null,
    );
    if (!vals.length) return [0, 1];
    if (mode === 'deviation') {
      const lo = Math.min(0, ...vals);
      const hi = Math.max(0, ...vals);
      const pad = (hi - lo) * 0.18 + 2;
      return [lo - pad, hi + pad];
    }
    const lo = Math.min(...vals);
    const hi = Math.max(...vals);
    const pad = (hi - lo) * 0.2 || 1;
    return [lo - pad * 1.6, hi + pad];
  }, [mode, values, plans]);

  const selected =
    selectedIndex != null &&
    selectedIndex >= 0 &&
    selectedIndex < n &&
    (selectMissingPeriods || values[selectedIndex] != null)
      ? selectedIndex
      : undefined;
  const current =
    currentIndex != null && currentIndex >= 0 && currentIndex < n
      ? currentIndex
      : undefined;

  const tickInfo = useMemo<TickInfo>(
    () => ({
      labels,
      selected,
      current,
      ink,
    }),
    [labels, selected, current, ink],
  );

  const ref = useRef({ onSelect, onHover });
  ref.current = { onSelect, onHover };
  const hover = useCallback(
    (i: number | undefined) => ref.current.onHover?.(i),
    [],
  );
  const select = useCallback((i: number) => ref.current.onSelect?.(i), []);

  const layer: LayerProps = {
    labels,
    mode,
    values,
    plans,
    selected,
    positive,
    negative,
    accent,
    ink,
    fill: opacity,
    uid,
    label: deviation
      ? deviation.zeroLabel ?? 'По плану'
      : gap?.planLabel ?? 'План',
    hover,
    select,
    interactive: !!(onSelect || onHover),
    selectMissingPeriods,
  };
  const motionProps = {
    isAnimationActive: motion ? ('auto' as const) : false,
    animationDuration: 700,
  };

  return (
    <TickContext.Provider value={tickInfo}>
      <div style={{ height, width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            accessibilityLayer={false}
            data={rows}
            margin={focusMargin}
            aria-label={title}
          >
            <XAxis
              type="number"
              dataKey={X}
              domain={xDomain}
              ticks={xTicks}
              interval={0}
              axisLine={false}
              tickLine={false}
              tickMargin={4}
              height={24}
              tick={renderFocusTick}
            />
            <YAxis hide domain={domain} />
            {/* Сетка только по свойству grid: бледная, по кварталам, в графике шире 360 px */}
            {grid && (
              <CartesianGrid
                stroke={outlineSolidPrimary}
                strokeOpacity={0.3}
                verticalValues={[3, 6, 9]}
              />
            )}
            <Paint {...layer} />
            <Back {...layer} />
            {mode === 'deviation' ? (
              <Area
                dataKey={valueKey}
                name={factSeries?.label ?? valueKey}
                type={curve}
                baseValue={0}
                fill={`url(#${uid}-fill)`}
                fillOpacity={1}
                stroke={`url(#${uid}-stroke)`}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                dot={false}
                activeDot={false}
                legendType="none"
                {...motionProps}
              />
            ) : (
              <>
                <Area
                  dataKey={GAP}
                  type={curve}
                  fill={`url(#${uid}-fill)`}
                  fillOpacity={1}
                  stroke="none"
                  dot={false}
                  activeDot={false}
                  legendType="none"
                  tooltipType="none"
                  {...motionProps}
                />
                <Line
                  dataKey={planKey}
                  name="План"
                  type={curve}
                  stroke={ink}
                  strokeWidth={1.4}
                  strokeDasharray="3 4"
                  dot={false}
                  activeDot={false}
                  legendType="none"
                  {...motionProps}
                />
                <Line
                  dataKey={valueKey}
                  name={factSeries?.label ?? valueKey}
                  type={curve}
                  stroke={accent}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  dot={false}
                  activeDot={false}
                  legendType="none"
                  {...motionProps}
                />
              </>
            )}
            <ZIndexLayer zIndex={DefaultZIndexes.label + 1}>
              <Front {...layer} />
            </ZIndexLayer>
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </TickContext.Provider>
  );
}
