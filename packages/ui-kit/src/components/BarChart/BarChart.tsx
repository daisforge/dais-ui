import { TooltipBeta } from '@ui-kit/components/TooltipBeta';
import {
  dataArctic,
  dataBlue,
  dataOrchid,
  dataYellow,
  outlineSolidPrimary,
  textPrimary,
  textSecondary,
} from '@ui-kit/tokens';
import {
  forwardRef,
  Fragment,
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
  XAxis,
  YAxis,
} from 'recharts';

import {
  StyledCaption,
  StyledCategories,
  StyledCategoryButton,
  StyledCategoryInfo,
  StyledGraph,
  StyledReadout,
  StyledReferenceDescription,
  StyledRoot,
} from './styled';
import type { BarChartDatum, BarChartProps, BarChartSeries } from './types';

const palette = [dataBlue, dataArctic, dataOrchid, dataYellow];
const formatNumber = new Intl.NumberFormat('ru-RU').format;
const yAxisWidth = 56;
const xAxisHeight = 28;

function FutureHatch({ id, color }: RechartsFillDefinitionProps) {
  return (
    <pattern
      id={id}
      patternUnits="userSpaceOnUse"
      width={6}
      height={6}
      patternTransform="rotate(45)"
    >
      <line y2={6} stroke={color} strokeWidth={2} />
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
    const label = datum.isFuture ? item.futureLabel ?? item.label : item.label;
    return `${label} ${formatValue(value)}`;
  });
  return [datum.fullLabel ?? datum.label, ...details].join(' · ');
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
        <text x={Math.min(x1, x2)} y={y1 - 7}>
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
      minPointSize = 0,
      mutedOpacity = 0.45,
      showValueLabels = false,
      showGrid = true,
      showYAxis = true,
      showTooltip = true,
      formatValue = formatNumber,
      formatTooltipValue = formatValue,
    },
    ref,
  ) => {
    const [internalSelection, setInternalSelection] =
      useState(defaultSelectedId);
    const [readId, setReadId] = useState<string>();
    const [keyboardReadId, setKeyboardReadId] = useState<string>();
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
      ? selected?.id ?? currentOrFirstId
      : data.find((datum) => datum.id === readId)?.id ?? currentOrFirstId;
    const keyboardDatum = data.find((datum) => datum.id === keyboardReadId);
    const readout =
      !selectable && showTooltip && keyboardDatum
        ? describeDatum(keyboardDatum, series, formatTooltipValue)
        : undefined;
    const planValue = reference?.value;
    const hasReference = planValue !== undefined && Number.isFinite(planValue);
    const planLabel =
      hasReference && reference?.label
        ? `${reference.label} ${formatValue(planValue)}`
        : undefined;
    const hasLabelsBelowBars =
      showValueLabels &&
      data.some((datum) =>
        series.some(({ key }) => (valueOf(datum, key) ?? 0) < 0),
      );
    const margin = {
      top: planLabel || showValueLabels ? 22 : 6,
      bottom: hasLabelsBelowBars ? 14 : 0,
      left: 4,
      right: 6,
    };
    const groupWidth =
      typeof barWidth === 'string'
        ? Math.min(100, Math.max(0, Number.parseFloat(barWidth)))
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
          setKeyboardReadId(nextId);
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
      }
    };

    return (
      <StyledRoot
        ref={ref}
        className={className}
        $height={height}
        role="group"
        aria-label={ariaLabel}
      >
        {hasReference && (
          <StyledReferenceDescription>
            {planLabel ?? `Ориентир ${formatValue(planValue)}`}
          </StyledReferenceDescription>
        )}
        <StyledGraph aria-hidden="true">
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
              <YAxis
                width={yAxisWidth}
                hide={!showYAxis}
                axisLine={false}
                tickLine={false}
                tick={{ fill: textSecondary }}
                tickFormatter={formatValue}
              />
              {series.map((item, index) => {
                const color = item.color ?? palette[index % palette.length];
                const renderBar = (shape: BarShapeProps) => {
                  const { x, y, width, height, value, originalDataIndex } =
                    shape;
                  const datum = data[originalDataIndex];
                  if (!datum || typeof value !== 'number' || width <= 0)
                    return null;
                  const fill = datum.isFuture ? shape.fill : color;
                  return (
                    <g
                      opacity={
                        selected && datum.id !== selected.id ? mutedOpacity : 1
                      }
                    >
                      <Rectangle
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        radius={barRadius}
                        fill={fill}
                      />
                      {showValueLabels && (
                        <text
                          x={x + width / 2}
                          y={y + (value < 0 ? 13 : -5)}
                          textAnchor="middle"
                          fill={textPrimary}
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
                    fill={{ color, definition: FutureHatch }}
                    barSize={
                      typeof barWidth === 'number' ? barWidth : undefined
                    }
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
        </StyledGraph>
        <div ref={tooltipPortal} hidden={!!readout} />
        {readout && <StyledReadout aria-hidden="true">{readout}</StyledReadout>}
        <StyledCategories
          $left={margin.left + (showYAxis ? yAxisWidth : 0)}
          $right={margin.right}
          $top={margin.top}
          onPointerMove={
            readout ? () => setKeyboardReadId(undefined) : undefined
          }
        >
          {data.map((datum, index) => {
            const isSelected = selected?.id === datum.id;
            const isCurrent = datum.id === currentId;
            const tabIndex = datum.id === tabId ? 0 : -1;
            const description = describeDatum(
              datum,
              series,
              formatTooltipValue,
            );
            const caption = (
              <StyledCaption
                aria-hidden="true"
                $selected={isSelected}
                $current={isCurrent}
                $future={!!datum.isFuture}
              >
                {datum.label}
              </StyledCaption>
            );
            const attachCategory = (element: HTMLElement | null) => {
              if (element) categoryElements.current.set(datum.id, element);
              else categoryElements.current.delete(datum.id);
            };
            const target = selectable ? (
              <StyledCategoryButton
                ref={attachCategory}
                aria-current={isCurrent || undefined}
                aria-label={description}
                aria-pressed={isSelected}
                tabIndex={tabIndex}
                type="button"
                onClick={() => select(datum.id)}
                onKeyDown={(event) => navigate(event, index)}
              >
                {caption}
              </StyledCategoryButton>
            ) : (
              <StyledCategoryInfo
                ref={showTooltip ? attachCategory : undefined}
                role="img"
                aria-current={isCurrent || undefined}
                aria-label={description}
                tabIndex={showTooltip ? tabIndex : undefined}
                onFocus={
                  showTooltip
                    ? (event) => {
                        setReadId(datum.id);
                        if (event.currentTarget.matches(':focus-visible'))
                          setKeyboardReadId(datum.id);
                      }
                    : undefined
                }
                onBlur={
                  showTooltip ? () => setKeyboardReadId(undefined) : undefined
                }
                onKeyDown={
                  showTooltip ? (event) => navigate(event, index) : undefined
                }
              >
                {caption}
              </StyledCategoryInfo>
            );
            if (!showTooltip)
              return <Fragment key={datum.id}>{target}</Fragment>;
            return (
              <TooltipBeta
                key={datum.id}
                target={target}
                trigger="hover"
                placement="top"
                portal={tooltipPortal}
                flip
                shift
              >
                {description}
              </TooltipBeta>
            );
          })}
        </StyledCategories>
      </StyledRoot>
    );
  },
);
