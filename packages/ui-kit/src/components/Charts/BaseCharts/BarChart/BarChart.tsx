import { chartPointerFocusClassName } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import {
  axisFontSize,
  getAxisLabels,
} from '@ui-kit/components/Charts/utils/axisLabels';
import { TooltipBeta } from '@ui-kit/components/TooltipBeta';
import { utilityClassNames } from '@ui-kit/styles/utilities';
import {
  dataArctic,
  dataBlue,
  dataOrchid,
  dataYellow,
  outlineSolidPrimary,
  textAccent,
  textPrimary,
  textSecondary,
} from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import {
  type CSSProperties,
  type FocusEvent,
  forwardRef,
  type KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Bar,
  BarChart as RechartsBarChart,
  type BarShapeProps,
  CartesianGrid,
  type RechartsFillDefinitionProps,
  Rectangle,
  ReferenceLine,
  ResponsiveContainer,
  useChartWidth,
  usePlotArea,
  XAxis,
  YAxis,
} from 'recharts';

import styles from './BarChart.module.css';
import { referenceScale } from './referenceScale';
import type { BarChartDatum, BarChartProps, BarChartSeries } from './types';

const palette = [dataBlue, dataArctic, dataOrchid, dataYellow];
const formatNumber = new Intl.NumberFormat('ru-RU').format;
const yAxisWidth = 56;
const defaultXAxisHeight = 38;
const zeroHitHeight = 4;

type CssVariables = Record<`--${string}`, string>;

/** Свечение выбранного столбца: класс и переменные для path recharts. */
function glowProps(glow: number, color: string) {
  if (!(glow > 0)) return {};
  const variables: CssVariables = {
    '--bar-chart-glow-color': color,
    '--bar-chart-glow-mix': `${Math.min(1, glow * 1.4) * 100}%`,
  };
  const style: CSSProperties = { ...variables };
  return { className: styles.glowBar, style };
}

function FutureHatch({ id, color }: RechartsFillDefinitionProps) {
  return (
    <pattern
      id={id}
      patternUnits="userSpaceOnUse"
      width={7}
      height={7}
      patternTransform="rotate(45)"
    >
      <rect width={7} height={7} fill={color} fillOpacity={0.04} />
      <rect width={2.6} height={7} fill={color} fillOpacity={0.3} />
    </pattern>
  );
}

function valueOf(datum: BarChartDatum, key: string): number | null {
  const value = datum.values[key];
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function describeDatum(
  datum: BarChartDatum,
  series: readonly BarChartSeries[],
  formatValue: (value: number) => string,
) {
  const details = series.flatMap((item) => {
    const value = valueOf(datum, item.key);
    if (value === null) return [];
    return describeValue(datum, item, formatValue(value));
  });
  return [datum.fullLabel ?? datum.label, ...details].join(' · ');
}

function describeValue(
  datum: BarChartDatum,
  item: BarChartSeries,
  value: string,
) {
  const label = datum.isFuture ? (item.futureLabel ?? item.label) : item.label;
  return `${label} ${value}`;
}

function CategoryAxisLabels({
  data,
  offset,
  currentId,
  selectedId,
  hoveredId,
}: {
  data: readonly BarChartDatum[];
  /** Расстояние от низа столбцов до опорной линии подписи. */
  offset: number;
  currentId?: string;
  selectedId?: string;
  hoveredId?: string;
}) {
  const plot = usePlotArea();
  const chartWidth = useChartWidth();
  if (!plot || !chartWidth || !data.length) return null;

  const spacing = plot.width / data.length;
  const labels = getAxisLabels(data, spacing, currentId, selectedId, hoveredId);
  return (
    <g pointerEvents="none">
      {labels.map(({ at, text, mark, future }) => {
        const strong = mark === 'current' || mark === 'selected';
        const halfWidth = (text.length * axisFontSize * 0.62) / 2 + 1;
        const center = plot.x + (at + 0.5) * spacing;
        const x = Math.min(
          Math.max(center, halfWidth),
          Math.max(halfWidth, chartWidth - halfWidth),
        );
        return (
          <text
            key={data[at]?.id}
            x={x}
            y={plot.y + plot.height + offset}
            dy="0.71em"
            textAnchor="middle"
            fontSize={axisFontSize}
            fontWeight={mark !== 'ordinary' ? 600 : undefined}
            fill={strong ? textAccent : textPrimary}
            fillOpacity={future && mark === 'ordinary' ? 0.45 : undefined}
          >
            {text}
          </text>
        );
      })}
    </g>
  );
}

function CategoryHitAreas({
  data,
  bottomInset,
  onSelect,
}: {
  data: readonly BarChartDatum[];
  bottomInset: number;
  onSelect: (id: string) => void;
}) {
  const plot = usePlotArea();
  if (!plot || !data.length) return null;
  const width = plot.width / data.length;
  return (
    <g fill="transparent" cursor="pointer">
      {data.map(({ id }, index) => (
        <rect
          key={id}
          x={plot.x + index * width}
          y={plot.y}
          width={width}
          height={plot.height + bottomInset}
          onClick={() => onSelect(id)}
        />
      ))}
    </g>
  );
}

function ReferenceShape({
  x1 = 0,
  y1 = 0,
  x2 = 0,
  y2 = 0,
  label,
}: {
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  label?: string;
}) {
  return (
    <g fill={textPrimary} pointerEvents="none">
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={textPrimary}
        strokeDasharray="4 4"
      />
      <circle cx={x1} cy={y1} r={3} />
      <circle cx={x2} cy={y2} r={3} />
      {label && (
        <text x={Math.min(x1, x2) + 4} y={y1 - 9}>
          {label}
        </text>
      )}
    </g>
  );
}

export const BarChart = forwardRef<HTMLDivElement, BarChartProps>(
  (
    {
      data,
      series,
      className,
      ariaLabel = 'Столбчатый график',
      height = 240,
      currentId,
      selectedId,
      defaultSelectedId,
      onSelect,
      onBoundaryNavigate,
      reference,
      barRadius = 4,
      barWidth,
      maxBarSize,
      minPointSize = 0,
      mutedOpacity = 0.45,
      mutedColor,
      selectedGlow = 0,
      showValueLabels = false,
      showGrid = true,
      showYAxis = true,
      showTooltip = true,
      tooltip,
      formatValue = formatNumber,
      formatTooltipValue = formatValue,
    },
    ref,
  ) => {
    const [internalSelection, setInternalSelection] =
      useState(defaultSelectedId);
    const [readId, setReadId] = useState<string>();
    const [keyboardFocus, setKeyboardFocus] = useState<{
      id: string;
      tipRequested: boolean;
    }>();
    const [visibleKeyboardTip, setVisibleKeyboardTip] = useState<{
      datum: BarChartDatum;
      delay: number;
    }>();
    const [hoveredBar, setHoveredBar] = useState<{ id: string; key: string }>();
    const tooltipPortal = useRef<HTMLDivElement>(null);
    const categoryElements = useRef(new Map<string, HTMLElement>());
    const boundaryFocus = useRef<HTMLElement | null>(null);
    const controlled = selectedId !== undefined;
    const requestedId = controlled ? selectedId : internalSelection;
    const selected = data.find((datum) => datum.id === requestedId);
    const selectable =
      controlled || defaultSelectedId !== undefined || !!onSelect;
    const currentOrFirstId =
      data.find((datum) => datum.id === currentId)?.id ?? data[0]?.id;
    const tabId = selectable
      ? (selected?.id ?? currentOrFirstId)
      : (data.find((datum) => datum.id === readId)?.id ?? currentOrFirstId);
    const keyboardReadId = keyboardFocus?.id;
    const keyboardDatum = data.find((datum) => datum.id === keyboardReadId);
    const tooltipEnabled = showTooltip && tooltip !== false;
    const requestedDelay = tooltip === false ? 0 : (tooltip?.showDelay ?? 300);
    const tooltipAnimated = tooltip !== false && (tooltip?.animated ?? true);
    const tooltipDelay =
      Number.isFinite(requestedDelay) && requestedDelay > 0
        ? requestedDelay
        : 0;
    const keyboardTip = useMemo(
      () =>
        tooltipEnabled && keyboardFocus?.tipRequested && keyboardDatum
          ? { datum: keyboardDatum, delay: tooltipDelay }
          : undefined,
      [keyboardDatum, keyboardFocus, tooltipDelay, tooltipEnabled],
    );
    const readout =
      keyboardTip &&
      (keyboardTip.delay === 0 || keyboardTip === visibleKeyboardTip)
        ? describeDatum(keyboardTip.datum, series, formatTooltipValue)
        : undefined;
    const planValue = reference?.value;
    const hasReference = planValue !== undefined && Number.isFinite(planValue);
    const scale = useMemo(() => {
      if (!hasReference) return undefined;
      let low = Math.min(0, planValue);
      let high = Math.max(0, planValue);
      data.forEach((datum) => {
        series.forEach(({ key }) => {
          const value = valueOf(datum, key);
          if (value === null) return;
          low = Math.min(low, value);
          high = Math.max(high, value);
        });
      });
      return referenceScale(low, high);
    }, [data, hasReference, planValue, series]);
    const planLabel =
      hasReference && reference?.label
        ? `${reference.label} ${formatValue(planValue)}`
        : undefined;
    const hasLabelsBelowBars =
      showValueLabels &&
      data.some((datum) =>
        series.some(({ key }) => (valueOf(datum, key) ?? 0) < 0),
      );
    const labelInset = hasLabelsBelowBars ? 14 : 0;
    const defaultTop = showValueLabels ? 22 : 6;
    // Поле сверху нужно только под подпись плана. Без подписи эту высоту
    // получают столбцы: в низкой карточке на счету каждый пиксель.
    const margin = {
      top: planLabel ? 18 : defaultTop,
      bottom: labelInset + (hasReference ? 10 : 0),
      left: 4,
      right: hasReference ? 18 : 6,
    };
    // С планом под столбцами 10 px на свечение выбранного столбца и область
    // щелчка. Подписи начинаются в 12 px от низа столбцов: дальше они
    // отрываются от графика. Кнопки периодов выше подписей на 4 px, чтобы
    // рамка фокуса не касалась текста.
    const xAxisHeight = hasReference ? 20 : defaultXAxisHeight;
    const axisLabelOffset = labelInset + (hasReference ? 14 : 15);
    const categoryHeight = xAxisHeight + (hasReference ? 4 : 0);
    const groupWidth =
      typeof barWidth === 'string'
        ? Math.min(100, Math.max(0, Number.parseFloat(barWidth)))
        : undefined;
    const fixedBarWidth =
      typeof barWidth === 'number'
        ? Math.min(barWidth, maxBarSize ?? barWidth)
        : undefined;
    const chartData = useMemo(() => Array.from(data), [data]);
    const keys = useMemo(
      () =>
        series.map(
          ({ key }) =>
            (datum: BarChartDatum) =>
              valueOf(datum, key),
        ),
      [series],
    );

    useEffect(() => {
      if (!tooltipEnabled) {
        setKeyboardFocus((current) =>
          current?.tipRequested ? { ...current, tipRequested: false } : current,
        );
      }
      if (!keyboardTip?.delay) return undefined;
      const timer = setTimeout(
        () => setVisibleKeyboardTip(keyboardTip),
        keyboardTip.delay,
      );
      return () => clearTimeout(timer);
    }, [keyboardTip, tooltipEnabled]);

    useEffect(() => {
      const previous = boundaryFocus.current;
      boundaryFocus.current = null;
      if (
        previous &&
        tabId !== undefined &&
        (previous === document.activeElement ||
          (!previous.isConnected && document.activeElement === document.body))
      ) {
        categoryElements.current.get(tabId)?.focus();
      }
    }, [tabId]);

    const select = (nextId: string) => {
      if (!controlled) setInternalSelection(nextId);
      onSelect?.(nextId);
    };

    const selectFromPlot = (id: string) => {
      categoryElements.current.get(id)?.focus();
      clearReadout();
      select(id);
    };

    const showKeyboardDatum = (id: string) => {
      setKeyboardFocus({ id, tipRequested: tooltipEnabled });
    };

    const focusCategory = (event: FocusEvent<HTMLElement>, id: string) => {
      if (!selectable) setReadId(id);
      if (event.currentTarget.matches(':focus-visible')) showKeyboardDatum(id);
    };

    const clearReadout = () => setKeyboardFocus(undefined);

    const navigate = (event: KeyboardEvent<HTMLElement>, index: number) => {
      const { key, altKey, ctrlKey, metaKey, shiftKey } = event;
      if (altKey || ctrlKey || metaKey || shiftKey) return;

      let nextIndex: number;
      switch (key) {
        case 'ArrowLeft':
          nextIndex = index - 1;
          break;
        case 'ArrowRight':
          nextIndex = index + 1;
          break;
        case 'Home':
          nextIndex = 0;
          break;
        case 'End':
          nextIndex = data.length - 1;
          break;
        default:
          return;
      }
      event.preventDefault();
      const next = data[nextIndex];
      if (!selectable) {
        const nextId = next?.id ?? data[index]?.id;
        if (nextId !== undefined) {
          categoryElements.current.get(nextId)?.focus();
          showKeyboardDatum(nextId);
        }
        return;
      }
      if (!next) {
        if (onBoundaryNavigate) {
          boundaryFocus.current = event.currentTarget;
          onBoundaryNavigate(nextIndex < 0 ? -1 : 1);
        }
      } else if (index !== nextIndex) {
        select(next.id);
        categoryElements.current.get(next.id)?.focus();
        if (showTooltip) showKeyboardDatum(next.id);
      }
    };

    const heightVariable: CssVariables = {
      '--bar-chart-height': typeof height === 'number' ? `${height}px` : height,
    };
    const rootStyle: CSSProperties = { ...heightVariable };
    // Полоса кнопок категорий повторяет поля recharts: значения считаются
    // в компоненте и приходят переменными
    const categoriesVariables: CssVariables = {
      '--bar-chart-categories-left': `${margin.left + (showYAxis ? yAxisWidth : 0)}px`,
      '--bar-chart-categories-right': `${margin.right}px`,
      '--bar-chart-categories-height': `${categoryHeight}px`,
    };
    const categoriesStyle: CSSProperties = { ...categoriesVariables };

    return (
      <div
        ref={ref}
        className={mCls(styles.root, className)}
        style={rootStyle}
        role="group"
        aria-label={ariaLabel}
        onPointerMove={keyboardReadId ? clearReadout : undefined}
      >
        {hasReference && (
          <span
            className={mCls(
              styles.referenceDescription,
              utilityClassNames.visuallyHidden,
            )}
          >
            {planLabel ?? `Ориентир ${formatValue(planValue)}`}
          </span>
        )}
        <div
          className={mCls(styles.graph, chartPointerFocusClassName)}
          aria-hidden="true"
        >
          <ResponsiveContainer>
            <RechartsBarChart
              data={chartData}
              margin={margin}
              accessibilityLayer={false}
              barGap={4}
              barCategoryGap={
                groupWidth !== undefined ? `${(100 - groupWidth) / 2}%` : '15%'
              }
            >
              {showGrid && (
                <CartesianGrid
                  vertical={false}
                  stroke={outlineSolidPrimary}
                  strokeOpacity={0.2}
                />
              )}
              <XAxis
                dataKey="id"
                height={xAxisHeight}
                tick={false}
                axisLine={false}
                tickLine={false}
              />
              {/* Без allowDataOverflow Recharts не обрезает столбцы по области
                  графика, и свечение выбранного столбца не срезается по низу.
                  Шкала с планом и так включает все значения. */}
              <YAxis
                width={yAxisWidth}
                hide={!showYAxis}
                axisLine={false}
                tickLine={false}
                tick={{ fill: textSecondary }}
                tickFormatter={formatValue}
                domain={scale?.domain}
                ticks={scale?.ticks}
              />
              {selectable && (
                <CategoryHitAreas
                  data={data}
                  bottomInset={margin.bottom}
                  onSelect={selectFromPlot}
                />
              )}
              <CategoryAxisLabels
                data={data}
                offset={axisLabelOffset}
                currentId={currentId}
                selectedId={selected?.id ?? keyboardReadId}
                hoveredId={showTooltip ? hoveredBar?.id : undefined}
              />
              {series.map((item, index) => {
                const color =
                  item.color ?? palette[index % palette.length] ?? dataBlue;
                const renderBar = (shape: BarShapeProps) => {
                  const { x, y, width, height, value, originalDataIndex } =
                    shape;
                  const datum = data[originalDataIndex];
                  if (!datum || typeof value !== 'number' || width <= 0)
                    return null;
                  const isMuted = !!selected && datum.id !== selected.id;
                  const barColor = isMuted ? (mutedColor ?? color) : color;
                  const fill = datum.isFuture
                    ? { color: barColor, definition: FutureHatch }
                    : barColor;
                  const isHovered =
                    hoveredBar?.id === datum.id && hoveredBar.key === item.key;
                  const bar = (
                    <g
                      onPointerEnter={
                        showTooltip
                          ? () => setHoveredBar({ id: datum.id, key: item.key })
                          : undefined
                      }
                      onPointerLeave={
                        showTooltip
                          ? () => {
                              setHoveredBar((active) =>
                                active?.id === datum.id &&
                                active.key === item.key
                                  ? undefined
                                  : active,
                              );
                            }
                          : undefined
                      }
                    >
                      <Rectangle
                        {...glowProps(
                          selected?.id === datum.id ? selectedGlow : 0,
                          barColor,
                        )}
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        radius={barRadius}
                        fill={fill}
                      />
                      {showTooltip && height === 0 && (
                        // Нулевой столбец без minPointSize целиком лежит на оси.
                        // Узкая область у оси сохраняет наведение без видимого столбца.
                        <rect
                          x={x}
                          y={y - zeroHitHeight}
                          width={width}
                          height={zeroHitHeight}
                          fill="transparent"
                        />
                      )}
                    </g>
                  );
                  return (
                    <g
                      opacity={isMuted && !datum.isFuture ? mutedOpacity : 1}
                      cursor={selectable ? 'pointer' : undefined}
                      onClick={
                        selectable ? () => selectFromPlot(datum.id) : undefined
                      }
                    >
                      {tooltipEnabled ? (
                        <TooltipBeta
                          key={datum.id}
                          className={styles.tooltip}
                          data-animated={tooltipAnimated || undefined}
                          hidden={!isHovered}
                          target={bar}
                          trigger="hover"
                          delayOpen={tooltipDelay}
                          placement="top"
                          portal={tooltipPortal}
                          flip
                          shift
                        >
                          {`${datum.fullLabel ?? datum.label} · ${describeValue(
                            datum,
                            item,
                            formatTooltipValue(value),
                          )}`}
                        </TooltipBeta>
                      ) : (
                        bar
                      )}
                      {showValueLabels && (
                        <text
                          x={x + width / 2}
                          y={y + (value < 0 ? 13 : -5)}
                          textAnchor="middle"
                          fill={textPrimary}
                          pointerEvents="none"
                        >
                          {formatValue(value)}
                        </text>
                      )}
                    </g>
                  );
                };
                return (
                  <Bar
                    key={item.key}
                    dataKey={keys[index]}
                    name={item.label}
                    fill={color}
                    barSize={fixedBarWidth}
                    maxBarSize={maxBarSize}
                    minPointSize={minPointSize}
                    isAnimationActive={false}
                    shape={renderBar}
                  />
                );
              })}
              {hasReference && (
                <ReferenceLine
                  y={planValue}
                  ifOverflow="extendDomain"
                  zIndex={400}
                  shape={<ReferenceShape label={planLabel} />}
                />
              )}
            </RechartsBarChart>
          </ResponsiveContainer>
        </div>
        <div ref={tooltipPortal} hidden={!!keyboardTip} />
        {readout && (
          <span
            className={styles.readout}
            data-animated={tooltipAnimated || undefined}
            aria-hidden="true"
          >
            {readout}
          </span>
        )}
        <div className={styles.categories} style={categoriesStyle}>
          {data.map((datum, index) => {
            const isSelected = selected?.id === datum.id;
            const isCurrent = datum.id === currentId;
            const tabIndex = datum.id === tabId ? 0 : -1;
            const description = describeDatum(
              datum,
              series,
              formatTooltipValue,
            );
            const attachCategory = (element: HTMLElement | null) => {
              if (element) categoryElements.current.set(datum.id, element);
              else categoryElements.current.delete(datum.id);
            };
            return selectable ? (
              <button
                key={datum.id}
                className={mCls(styles.category, styles.categoryButton)}
                ref={attachCategory}
                aria-current={isCurrent || undefined}
                aria-label={description}
                aria-pressed={isSelected}
                tabIndex={tabIndex}
                type="button"
                onClick={(event) => {
                  if (event.detail > 0) clearReadout();
                  select(datum.id);
                }}
                onFocus={
                  showTooltip
                    ? (event) => focusCategory(event, datum.id)
                    : undefined
                }
                onBlur={showTooltip ? clearReadout : undefined}
                onKeyDown={(event) => navigate(event, index)}
              />
            ) : (
              // Категория без выбора — изображение со значениями (role="img"),
              // а фокус и стрелки только читают их по очереди (roving
              // tabindex). Роль и обработчики — как в sc-версии, где правило
              // не видело styled-элемент
              // eslint-disable-next-line jsx-a11y-x/no-noninteractive-element-interactions
              <div
                key={datum.id}
                className={mCls(styles.category, styles.categoryInfo)}
                ref={showTooltip ? attachCategory : undefined}
                role="img"
                aria-current={isCurrent || undefined}
                aria-label={description}
                tabIndex={showTooltip ? tabIndex : undefined}
                onFocus={
                  showTooltip
                    ? (event) => focusCategory(event, datum.id)
                    : undefined
                }
                onBlur={showTooltip ? clearReadout : undefined}
                onKeyDown={
                  showTooltip ? (event) => navigate(event, index) : undefined
                }
              />
            );
          })}
        </div>
      </div>
    );
  },
);
