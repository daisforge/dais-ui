import { PointGlow } from '@ui-kit/components/Charts/shared/PointGlow/PointGlow';
import { getAxisLabels } from '@ui-kit/components/Charts/utils/axisLabels';
import {
  type LinePoint,
  lineStartLabelBaseline,
} from '@ui-kit/components/Charts/utils/lineStartLabel';
import {
  dataBlue,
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
  Curve,
  DefaultZIndexes,
  Line,
  ResponsiveContainer,
  usePlotArea,
  useXAxisScale,
  useYAxisScale,
  XAxis,
  YAxis,
  ZIndexLayer,
} from 'recharts';

type Row = Record<string, string | number | null>;
interface DeviationColors {
  positive: string;
  negative: string;
  matched?: string;
}
export interface AreaPlotProps {
  title: string;
  height: number;
  motion?: boolean;
  data: Row[];
  categoryKey: string;
  series: {
    key: string;
    label: string;
    color: string;
    dash?: string;
    strokeColor?: string;
  }[];
  deviation?: DeviationColors & { zeroLabel?: string };
  gap?: DeviationColors & {
    fact: string;
    plan: string;
    planLabel?: string;
    /** Заливки разрыва без дополнительной прозрачности. По умолчанию positive и negative с прозрачностью. */
    fills?: { positive: string; negative: string };
  };
  grid?: boolean;
  /** График карточки S: под линиями меньше пустого места, подписи оси ближе к графику. */
  compact?: boolean;
  currentIndex: number;
  selectedIndex: number;
  selectMissingPeriods: boolean;
  onSelect: (index: number) => void;
  onHover: (index: number | undefined) => void;
}
const X = '__x';
const curve = 'monotone';
const ring = 'var(--chart-card-point-ring)';
const factLineWidth = 2;
// Насколько пунктир выбранного месяца без сетки уходит ниже графика: до подписей оси остаётся 5 px
const pointerReach = 5;
const labelFontSize = 12;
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
// Если месяцы не помещаются, показываем кварталы. Выбранный месяц занимает место своего квартала.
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
    // Подпись целиком, с хвостами «р» и «ф», помещается в высоту оси 24 px
    <text x={x} y={y + 11} textAnchor="middle" fontSize={12} {...look}>
      {label.text}
    </text>
  );
}
const renderFocusTick = (props: TickProps) => <FocusTick {...props} />;

interface LayerProps extends DeviationColors {
  labels: TickInfo['labels'];
  mode: 'deviation' | 'gap';
  /** Значения по месяцам: отклонение или факт */
  values: (number | undefined)[];
  /** План по месяцам, только у разрыва */
  plans: (number | undefined)[];
  selected?: number;
  accent: string;
  ink: string;
  uid: string;
  label: string;
  hover: (i: number | undefined) => void;
  select: (i: number) => void;
  interactive: boolean;
  selectMissingPeriods: boolean;
}
// Где по ширине стоит значение месяца, в долях полосы от левого края графика:
// в середине месяца, над его подписью на оси. У отклонения есть ещё точка нуля
// в начале года на левом краю.
const at = (i: number) => i + 0.5;

// У отклонения граница цветов проходит через ноль.
function DeviationPaint({
  positive,
  negative,
  uid,
  values,
}: Pick<LayerProps, 'positive' | 'negative' | 'uid' | 'values'>) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || !yScale) return null;
  const offset = (shift: number) =>
    Math.min(
      1,
      Math.max(0, (Number(yScale(0)) + shift - plot.y) / plot.height),
    );
  // Линия начинается в нуле, и круглый конец с половиной обводки у старта
  // окрашивался цветом другой стороны. У обводки граница уходит на полтолщины
  // туда, куда идёт отклонение.
  const lean = Math.sign(
    values.find((value) => value != null && value !== 0) ?? 0,
  );
  const vertical = (id: string, a: number, b: number, zero = offset(0)) => (
    <linearGradient
      id={id}
      gradientUnits="userSpaceOnUse"
      x1={0}
      x2={0}
      y1={plot.y}
      y2={plot.y + plot.height}
    >
      <stop offset={0} stopColor={positive} stopOpacity={a} />
      <stop offset={zero} stopColor={positive} stopOpacity={a} />
      <stop offset={zero} stopColor={negative} stopOpacity={b} />
      <stop offset={1} stopColor={negative} stopOpacity={b} />
    </linearGradient>
  );
  return (
    <defs>
      {vertical(`${uid}-fill`, 0.24, 0.2)}
      {vertical(`${uid}-stroke`, 1, 1, offset((lean * factLineWidth) / 2))}
    </defs>
  );
}

function GapClips({
  uid,
  values,
  plans,
}: Pick<LayerProps, 'uid' | 'values' | 'plans'>) {
  const plot = usePlotArea();
  const xScale = useXAxisScale();
  const yScale = useYAxisScale();
  if (!plot || !xScale || !yScale) return null;
  // Пересекаем заливки до нижнего края с областями над другой кривой.
  // Recharts строит линии и маски одной интерполяцией, включая разрывы в данных.
  const above = (points: (number | undefined)[]) => (
    <Curve
      type={curve}
      layout="horizontal"
      points={points.map((value, index) => ({
        x: xScale(at(index)) ?? null,
        y: value == null ? null : (yScale(value) ?? null),
      }))}
      baseLine={plot.y}
    />
  );
  return (
    <defs>
      <clipPath id={`${uid}-above-fact`}>{above(values)}</clipPath>
      <clipPath id={`${uid}-above-plan`}>{above(plans)}</clipPath>
    </defs>
  );
}

// Нулевая линия плана у отклонения и подпись «План» у начала линии плана
function Back({
  ink,
  mode,
  values,
  label,
  plans,
}: Pick<LayerProps, 'ink' | 'mode' | 'values' | 'label' | 'plans'>) {
  const plot = usePlotArea();
  const xScale = useXAxisScale();
  const yScale = useYAxisScale();
  // Без плана января подпись у левого края не к чему привязать
  if (!plot || !xScale || !yScale || (mode === 'gap' && plans[0] == null))
    return null;
  const text = { fontSize: labelFontSize, fill: ink, fillOpacity: 0.62 };
  const line = (row: (number | undefined)[]): LinePoint[] =>
    row.map((value, index) => ({
      x: Number(xScale(at(index))),
      y: value == null ? null : Number(yScale(value)),
    }));
  const y0 = Number(yScale(0));
  const lines =
    mode === 'deviation'
      ? [
          [
            { x: plot.x, y: y0 },
            { x: plot.x + plot.width, y: y0 },
          ],
          [{ x: Number(xScale(0)), y: y0 }, ...line(values)],
        ]
      : [line(plans), line(values)];
  const baseline = lineStartLabelBaseline({
    lines,
    anchor: 0,
    left: plot.x,
    width: label.length * labelFontSize * 0.62 + 2,
    top: 1,
    bottom: plot.y + plot.height,
  });
  return (
    <g pointerEvents="none">
      {mode === 'deviation' && (
        <line
          x1={plot.x}
          x2={plot.x + plot.width}
          y1={y0}
          y2={y0}
          stroke={ink}
          strokeWidth={1.4}
          strokeDasharray="3 4"
        />
      )}
      <text x={plot.x} y={baseline} {...text}>
        {label}
      </text>
    </g>
  );
}

// Выбранный месяц. Отклонение: отрезок от точки до нуля цветом знака.
// Разрыв: пунктир от точки вниз, как у линии. Точка с мягким ореолом.
// Сверху прозрачные полосы месяцев: наведение показывает месяц, щелчок закрепляет
function Front({
  labels,
  values,
  plans,
  selected,
  mode,
  accent,
  positive,
  negative,
  matched,
  interactive,
  hover,
  selectMissingPeriods,
  select,
  grid,
}: Pick<
  LayerProps,
  | 'labels'
  | 'values'
  | 'plans'
  | 'selected'
  | 'mode'
  | 'accent'
  | 'positive'
  | 'negative'
  | 'matched'
  | 'interactive'
  | 'hover'
  | 'selectMissingPeriods'
  | 'select'
> & { grid: boolean }) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || !yScale) return null;
  const n = values.length;
  const band = plot.width / n;
  const v = selected != null ? values[selected] : undefined;
  let mark = null;
  if (v != null && selected != null) {
    const x = plot.x + at(selected) * band;
    const y = Number(yScale(v));
    const plan = plans[selected];
    let delta: number | null = v;
    if (mode === 'gap') delta = plan === undefined ? null : v - plan;
    let color = accent;
    if (delta !== null && Number.isFinite(delta)) {
      if (delta > 0) color = positive;
      else if (delta < 0) color = negative;
      else color = matched ?? accent;
    }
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
            // С сеткой пунктир кончается на её нижней линии. Без сетки доходит
            // до подписей оси, иначе обрывается в воздухе
            y2={plot.y + plot.height + (grid ? 0 : pointerReach)}
            stroke={color}
            strokeDasharray="2 3"
          />
        )}
        <PointGlow cx={x} cy={y} color={color} ring={ring} />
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

const focusMargin = { top: 16, right: 6, bottom: 0, left: 6 };
const gridRows = 4;

// Одиночное значение между пропусками не соединяется линией и без точки не видно
function isolatedDot(values: (number | undefined)[], color: string) {
  return ({ index, cx, cy }: { index?: number; cx?: number; cy?: number }) => {
    const isolated =
      index !== undefined &&
      values[index] != null &&
      values[index - 1] == null &&
      values[index + 1] == null;
    return isolated && cx != null && cy != null ? (
      <circle key={index} cx={cx} cy={cy} r={3} fill={color} />
    ) : (
      <g key={index} />
    );
  };
}

export function AreaPlot({
  data,
  categoryKey,
  series,
  title,
  height,
  motion = true,

  // В «Фокусе» сетки по умолчанию нет. В большой карточке её включают свойством grid
  grid = false,
  compact = false,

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
  const { positive, negative, matched } = deviation ??
    gap ?? { positive: dataBlue, negative: dataBlue };
  const n = data.length;

  // Ряды для Recharts. Отклонение: точка нуля в начале года, дальше значение на конце месяца.
  // Разрыв: значение в середине месяца, область между планом и фактом парой [низ, верх]
  const rows = useMemo(() => {
    if (mode === 'deviation')
      return [
        { [X]: 0, [valueKey]: 0 } as Row,
        ...data.map((r, i) => ({ ...r, [X]: at(i) })),
      ];
    return data.map((r, i) => ({ ...r, [X]: at(i) }));
  }, [data, mode, valueKey]);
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

  // Шкала по данным с запасом: у отклонения ноль всегда внутри. В S запас
  // снизу меньше: иначе подписи оси далеко от линий и кажутся подписями числа
  const domain = useMemo<[number, number]>(() => {
    const vals = (mode === 'deviation' ? values : [...values, ...plans]).filter(
      (v): v is number => v != null,
    );
    if (!vals.length) return [0, 1];
    if (mode === 'deviation') {
      const lo = Math.min(0, ...vals);
      const hi = Math.max(0, ...vals);
      const pad = (hi - lo) * 0.18 || 1;
      return [lo - pad * (compact ? 0.35 : 1), hi + pad];
    }
    const lo = Math.min(...vals);
    const hi = Math.max(...vals);
    const pad = (hi - lo) * 0.2 || Math.abs(lo) * 0.2 || 1;
    return [lo - pad * (compact ? 0.3 : 1.6), hi + pad];
  }, [compact, mode, values, plans]);

  const horizontalValues = useMemo(
    () =>
      Array.from(
        { length: gridRows + 1 },
        (_, row) => domain[0] + ((domain[1] - domain[0]) * row) / gridRows,
      ),
    [domain],
  );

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
    matched,
    accent,
    ink,
    uid,
    label: (deviation ? deviation.zeroLabel : gap?.planLabel) ?? 'План',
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
            {/* Сетка только по свойству grid: бледная, по кварталам, в графике шире 360 px.
                Горизонтали делят высоту поровну, а не идут по делениям шкалы:
                у шкалы с запасом по краям крайний ряд короче остальных */}
            {grid && (
              <CartesianGrid
                stroke={outlineSolidPrimary}
                strokeOpacity={0.3}
                verticalValues={[3, 6, 9]}
                horizontalValues={horizontalValues}
              />
            )}
            {mode === 'deviation' ? (
              <DeviationPaint {...layer} />
            ) : (
              <GapClips {...layer} />
            )}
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
                strokeWidth={factLineWidth}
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
                  dataKey={valueKey}
                  type={curve}
                  baseValue={domain[0]}
                  clipPath={`url(#${uid}-above-plan)`}
                  fill={gap?.fills?.positive ?? positive}
                  fillOpacity={gap?.fills ? 1 : 0.3}
                  stroke="none"
                  dot={false}
                  activeDot={false}
                  legendType="none"
                  tooltipType="none"
                  {...motionProps}
                />
                <Area
                  dataKey={planKey}
                  type={curve}
                  baseValue={domain[0]}
                  clipPath={`url(#${uid}-above-fact)`}
                  fill={gap?.fills?.negative ?? negative}
                  fillOpacity={gap?.fills ? 1 : 0.26}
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
                  dot={isolatedDot(plans, ink)}
                  activeDot={false}
                  legendType="none"
                  {...motionProps}
                />
                <Line
                  dataKey={valueKey}
                  name={factSeries?.label ?? valueKey}
                  type={curve}
                  stroke={accent}
                  strokeWidth={factLineWidth}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  dot={isolatedDot(values, accent)}
                  activeDot={false}
                  legendType="none"
                  {...motionProps}
                />
              </>
            )}
            <ZIndexLayer zIndex={DefaultZIndexes.label + 1}>
              <Front {...layer} grid={grid} />
            </ZIndexLayer>
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </TickContext.Provider>
  );
}
