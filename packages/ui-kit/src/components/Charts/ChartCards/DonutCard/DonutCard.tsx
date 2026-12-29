import {
  type CompositionPart,
  formatShare,
  mutedPartColor,
  partLabel,
  partTooltip,
} from '@ui-kit/components/Charts/model/composition/parts';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import { ChartCardState } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { useChartTextTooltip } from '@ui-kit/components/Charts/shared/ChartText/useChartTextTooltip';
import {
  CompositionCardFrame,
  partInteractions,
  useCompositionBodyHeight,
  useCompositionBodyWidth,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCardFrame';
import {
  CompositionArrow,
  ellipsisClassName,
  Empty,
  partButtonClassName,
  PartDot,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCardParts';
import { useCompositionParts } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionParts';
import { useCompositionSelection } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionSelection';
import { useTextWidth } from '@ui-kit/components/Charts/shared/useTextWidth';
import {
  formatNumber,
  withNonBreakingSpaces,
} from '@ui-kit/components/Charts/utils/numberFormat';
import { mCls } from '@ui-kit/utils';
import {
  type CSSProperties,
  forwardRef,
  type MouseEvent as ReactMouseEvent,
  type NamedExoticComponent,
  type RefAttributes,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import type { PieLabelRenderProps } from 'recharts';

import { cls } from './classNames';
import styles from './DonutCard.module.css';
import {
  fitDonutLayout,
  layoutRingLabels,
  resolveDonutLayout,
  ringGapAngle,
} from './layout';
import type { DonutCardInputProps, DonutCardProps } from './types';
import { DonutCardSkeleton } from './ui/DonutCardSkeleton';
import { Ring } from './ui/Ring';
import { RingReadout } from './ui/RingReadout';

type CssVariables = Record<`--${string}`, string>;

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

function labelAnchor(horizontal: number): 'start' | 'middle' | 'end' {
  if (horizontal > 0.3) return 'start';
  if (horizontal < -0.3) return 'end';
  return 'middle';
}

const anchorOffsets = { start: 0, middle: 0.5, end: 1 };
const bubbleOffsets = { start: -4, middle: 0, end: 4 };
/** Кегль подписи доли у дуги. */
const labelSize = 12;
/** Половина высоты цифр подписи: по ней считается зазор сверху и снизу от дуги. */
const labelHalfHeight = labelSize * 0.36;
/** Место под круглую стрелку в правом нижнем углу графика. */
const arrowRoom = 40;

export const DonutCard: NamedExoticComponent<
  DonutCardInputProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, DonutCardInputProps>((props, ref) => {
  const {
    className,
    data,
    headerSelect,
    periodLabel,
    accent,
    size = 's',
    stretch,
  } = props;
  const pending = isChartCardPending(props);
  const chartLayout = resolveDonutLayout(props);
  const parts = useCompositionParts(
    pending ? undefined : props.data.items,
    chartLayout.max,
    props.shareDigits ?? 0,
  );
  return (
    <CompositionCardFrame
      ref={ref}
      className={mCls(cls.root, className)}
      size={size}
      title={size === 's' ? (data?.shortTitle ?? data?.title) : data?.title}
      fullTitle={data?.title}
      titleLines={props.titleLines}
      titleTooltipProps={props.titleTooltipProps}
      period={periodLabel ?? data?.period}
      headerSelect={headerSelect}
      accent={accent}
      loadState={props.loadState}
      ring
      stretch={stretch}
    >
      {pending ? (
        <ChartCardState loadState={props.loadState} onRetry={props.onRetry}>
          <DonutCardSkeleton
            data={data}
            size={size}
            layout={props.layout}
            maxParts={props.maxParts}
          />
        </ChartCardState>
      ) : (
        <ReadyDonutCard {...props} parts={parts} chartLayout={chartLayout} />
      )}
    </CompositionCardFrame>
  );
});

DonutCard.displayName = 'DonutCard';

function ReadyDonutCard({
  data,
  action,
  shareDigits: digits = 0,
  valueDigits,
  parts,
  chartLayout,
}: DonutCardProps & {
  parts: CompositionPart[];
  chartLayout: ReturnType<typeof resolveDonutLayout>;
}) {
  const bodyWidth = useCompositionBodyWidth();
  const { compact, caps, smallList, chartSize, radius, thickness } =
    fitDonutLayout(chartLayout, useCompositionBodyHeight(), bodyWidth);
  const selection = useCompositionSelection(parts, undefined, 90);
  const { active, clearHover, pinnedKey } = selection;
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  const { ref: body, measure: textWidth } = useTextWidth<HTMLDivElement>();
  const ringSpacing = smallList ? 3 : 4;
  // Проценты у дуг рисуются только в S: в M те же доли уже есть в легенде.
  const labelled = caps && compact;
  const ringLabels = labelled
    ? layoutRingLabels({
        labels: parts.map((part) => ({
          key: part.key,
          fraction: part.fraction,
          width:
            part.share >= 4
              ? textWidth(formatShare(part.share, digits), labelSize)
              : 0,
        })),
        size: chartSize,
        radius,
        gap: ringGapAngle(parts.length, radius, thickness, ringSpacing),
        bodyWidth,
        textHalfHeight: labelHalfHeight,
      })
    : undefined;
  const ringOffset = ringLabels?.offset ?? 0;
  // Границы области графика в координатах кольца, которое сдвинуто на ringOffset.
  const minX = -ringOffset;
  const maxX = bodyWidth - ringOffset;
  const rightEdge = (bottom: number) =>
    action && bottom > chartSize - arrowRoom ? maxX - arrowRoom : maxX;

  const stopTrackingRef = useRef<() => void>();
  const stopTracking = useCallback(() => {
    stopTrackingRef.current?.();
    stopTrackingRef.current = undefined;
  }, []);
  useEffect(() => stopTracking, [stopTracking]);

  const clearBodyHover = () => {
    stopTracking();
    clearHover();
  };

  const trackMouse = ({ currentTarget }: ReactMouseEvent<HTMLDivElement>) => {
    if (stopTrackingRef.current) return;
    const { ownerDocument } = currentTarget;

    // Подписываемся до того, как Recharts заменит дугу и потеряет mouseout.
    const clearIfOutside = (event: MouseEvent) => {
      if (!event.composedPath().includes(currentTarget)) clearBodyHover();
    };
    ownerDocument.addEventListener('mouseover', clearIfOutside, true);
    ownerDocument.addEventListener('mousemove', clearIfOutside, true);
    stopTrackingRef.current = () => {
      ownerDocument.removeEventListener('mouseover', clearIfOutside, true);
      ownerDocument.removeEventListener('mousemove', clearIfOutside, true);
    };
  };

  const placeLabel = (part: CompositionPart) => {
    const placed = ringLabels?.labels.get(part.key);
    if (!placed) return undefined;
    const half = placed.width / 2;
    return {
      anchor: labelAnchor(placed.dirX),
      half,
      share: formatShare(part.share, digits),
      x: clamp(
        placed.x,
        minX + half,
        rightEdge(placed.y + labelHalfHeight) - half,
      ),
      y: placed.y,
      interaction: {
        onMouseEnter: () => selection.hover(part.key),
        onMouseLeave: selection.leave,
        onClick: () => selection.toggle(part.key),
      },
    };
  };

  // Пузырёк выбранной доли считается заранее: подписи под ним прячутся целиком,
  // чтобы из-под пузырька не торчали обрезки соседних процентов.
  const bubbleFor = (part: CompositionPart) => {
    const label = placeLabel(part);
    if (!label) return undefined;
    const centerX = chartSize / 2;
    const centerY = chartSize / 2;
    const { anchor, half, share } = label;
    // Пузырёк с названием начинается от края подписи со стороны дуги.
    const edgeX = label.x + half * (anchorOffsets[anchor] * 2 - 1);
    const boldShareWidth = textWidth(share, 12, 600);
    const maxNameWidth = bodyWidth - arrowRoom - boldShareWidth - 22;
    let { name } = part;
    if (textWidth(name) > maxNameWidth) {
      while (name && textWidth(`${name}…`) > maxNameWidth)
        name = name.slice(0, -1);
      name = `${name.trimEnd()}…`;
    }
    const width = textWidth(name) + boldShareWidth + 22;
    const height = 24;
    const start = edgeX - width * anchorOffsets[anchor] + bubbleOffsets[anchor];
    let y = clamp(label.y - height / 2, 0, chartSize - height);
    let x = clamp(start, minX, rightEdge(y + height) - width);
    if (
      Math.hypot(
        clamp(centerX, x, x + width) - centerX,
        clamp(centerY, y, y + height) - centerY,
      ) <
      radius - thickness + 2
    ) {
      y = label.y < centerY ? 0 : chartSize - height;
      x = clamp(start, minX, rightEdge(y + height) - width);
    }
    return { x, y, width, height, name, share, label };
  };
  const bubble = labelled && active ? bubbleFor(active) : undefined;
  const underBubble = (label: NonNullable<ReturnType<typeof placeLabel>>) =>
    bubble !== undefined &&
    label.x + label.half > bubble.x &&
    label.x - label.half < bubble.x + bubble.width &&
    label.y + labelHalfHeight > bubble.y &&
    label.y - labelHalfHeight < bubble.y + bubble.height;

  const drawBubble = () => {
    if (!bubble) return null;
    const { x, y, width, height, name, share, label } = bubble;
    return (
      <g className={styles.bubble} {...label.interaction}>
        <rect x={x} y={y} width={width} height={height} rx={8} />
        <text x={x + 8} y={y + 16}>
          {name}
          <tspan dx={6} fontWeight={600}>
            {share}
          </tspan>
        </text>
      </g>
    );
  };

  const drawLabel = ({ payload }: PieLabelRenderProps) => {
    const part = parts.find(({ key }) => key === payload?.key);
    const label = part && placeLabel(part);
    if (!part || !label) return <g />;
    const percent = label.half > 0 && (
      <text
        className={styles.percentage}
        x={label.x}
        y={label.y}
        textAnchor="middle"
        dominantBaseline="central"
        data-hidden={
          active?.key === part.key || underBubble(label) || undefined
        }
        {...label.interaction}
      >
        {label.share}
      </text>
    );
    // Пузырёк выбранной доли рисуется с подписью последней дуги, поверх всех подписей.
    const last = part.key === parts[parts.length - 1]?.key;
    return (
      <g>
        {percent}
        {last && drawBubble()}
      </g>
    );
  };

  // В M выбранная доля видна в центре кольца, подписей у дуг там нет.
  const centerPart = !compact ? active : undefined;
  const center = !smallList && (
    <RingReadout
      size={chartSize}
      hole={radius - thickness}
      active={centerPart}
      total={total}
      unit={data.unit}
      digits={digits}
      valueDigits={valueDigits}
      measure={textWidth}
    />
  );
  const ring = (
    <Ring
      parts={parts}
      size={chartSize}
      radius={radius}
      thickness={thickness}
      spacing={ringSpacing}
      selection={selection}
      center={center}
      label={labelled ? drawLabel : undefined}
      offset={ringOffset}
    />
  );
  const compactShareWidth = smallList
    ? Math.max(
        0,
        ...parts.map((part) =>
          textWidth(formatShare(part.share, digits), 14, 600),
        ),
      ) + 2
    : undefined;
  const shareVariables: CssVariables = {};
  if (compactShareWidth !== undefined)
    shareVariables['--donut-share-width'] = `${compactShareWidth}px`;
  const shareStyle: CSSProperties = shareVariables;
  const percentUnit = data.unit?.trim() === '%' ? '%' : '';
  const legend = () =>
    parts.map((part) => {
      const chosen = active?.key === part.key;
      const share = (
        <b
          className={styles.share}
          style={shareStyle}
          data-fixed={compactShareWidth !== undefined || undefined}
        >
          {formatShare(part.share, digits)}
        </b>
      );
      return (
        <button
          key={part.key}
          className={mCls(partButtonClassName, styles.legendItem)}
          type="button"
          aria-label={partLabel(part, digits, data.unit, valueDigits)}
          aria-pressed={pinnedKey === part.key}
          data-active={chosen || undefined}
          data-sums={(!compact && !caps) || undefined}
          data-compact={compact || undefined}
          {...partInteractions(selection, part.key)}
        >
          <PartDot
            color={active && !chosen ? mutedPartColor(part.color) : part.color}
          />
          <LegendName part={part} active={chosen} compact={compact} />
          {share}
          {!compact && !caps && (
            <span className={styles.sum}>
              {formatNumber(part.value, valueDigits)}
              {percentUnit}
            </span>
          )}
        </button>
      );
    });

  const legendTop = caps
    ? Math.max(
        0,
        Math.min(
          (chartSize - parts.length * 20) / 2,
          chartSize - 36 - parts.length * 20,
        ),
      )
    : undefined;
  const legendBottom = caps
    ? undefined
    : Math.max(0, parts.length * 22 + 72 - chartSize);
  const legendVariables: CssVariables = {};
  if (legendTop !== undefined)
    legendVariables['--donut-legend-top'] = `${legendTop}px`;
  if (legendBottom !== undefined)
    legendVariables['--donut-legend-bottom'] = `${legendBottom}px`;
  const legendStyle: CSSProperties = legendVariables;

  const hasParts = parts.length > 0;
  return (
    <div
      className={styles.body}
      ref={body}
      onMouseOverCapture={trackMouse}
      onMouseLeave={clearBodyHover}
    >
      {!hasParts && <Empty role="status">Нет данных</Empty>}
      {hasParts && !compact && (
        <div className={styles.row} data-gap={caps ? 16 : 20}>
          {ring}
          <div
            className={styles.legend}
            style={legendStyle}
            data-align={legendTop === undefined ? undefined : 'start'}
          >
            {legend()}
          </div>
        </div>
      )}
      {hasParts && compact && caps && (
        <>
          {ring}
          {parts.map((part) => (
            <button
              className={mCls(
                partButtonClassName,
                ellipsisClassName,
                styles.keyboardButton,
              )}
              type="button"
              key={part.key}
              aria-pressed={pinnedKey === part.key}
              {...partInteractions(selection, part.key)}
            >
              {partLabel(part, digits, data.unit, valueDigits)}
            </button>
          ))}
        </>
      )}
      {hasParts && smallList && (
        <>
          <div className={styles.compactHeader}>
            {ring}
            <div>
              <div className={mCls(ellipsisClassName, styles.caption)}>
                Всего
              </div>
              <div className={mCls(ellipsisClassName, styles.value)}>
                {formatNumber(total, valueDigits)}
                {percentUnit}
              </div>
              {data.unit && !percentUnit && (
                <div className={mCls(ellipsisClassName, styles.caption)}>
                  {data.unit}
                </div>
              )}
            </div>
          </div>
          <div className={styles.compactLegend}>{legend()}</div>
        </>
      )}
      {hasParts && <CompositionArrow action={action} />}
    </div>
  );
}

function LegendName({
  part,
  active,
  compact,
}: {
  part: CompositionPart;
  active: boolean;
  compact: boolean;
}) {
  const popup = useChartTextTooltip<HTMLSpanElement>(partTooltip(part), {
    always: Boolean(part.members),
  });
  return (
    <span
      className={mCls(ellipsisClassName, styles.name)}
      data-active={active || undefined}
      data-compact={compact || undefined}
      ref={popup.ref}
      onMouseEnter={popup.onMouseEnter}
      onMouseLeave={popup.onMouseLeave}
    >
      {withNonBreakingSpaces(part.name)}
      {popup.tooltip}
    </span>
  );
}
