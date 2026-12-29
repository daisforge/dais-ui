import type { CompositionPart } from '@ui-kit/components/Charts/model/composition/parts';
import {
  formatShare,
  mutedPartColor,
  partLabel,
  partTooltip,
} from '@ui-kit/components/Charts/model/composition/parts';
import { useChartTextTooltip } from '@ui-kit/components/Charts/shared/ChartText/useChartTextTooltip';
import {
  partInteractions,
  useCompositionBodyWidth,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCardFrame';
import {
  ellipsisClassName,
  partButtonClassName,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCardParts';
import { widePlotWidth } from '@ui-kit/components/Charts/shared/CompositionCard/constants';
import type { CompositionSelection } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionSelection';
import {
  formatNumber,
  withNonBreakingSpaces,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';
import { mCls } from '@ui-kit/utils';
import { type CSSProperties, useMemo } from 'react';
import {
  Bar,
  BarChart,
  type BarShapeProps,
  Rectangle,
  XAxis,
  YAxis,
} from 'recharts';

import { amountWidth, columnNameWidth } from '../layout';
import styles from '../ShareBarsCard.module.css';

type CssVariables = Record<`--${string}`, string>;

const zeroMargin = { top: 0, right: 0, bottom: 0, left: 0 };
const barHeight = 10;
const stripHeight = 22;
const gap = 3;
const minPartWidth = 4;

function colorOf(part: CompositionPart, active?: CompositionPart) {
  return active && part.key !== active.key
    ? mutedPartColor(part.color)
    : part.color;
}

// Делаем очень малые доли видимыми, сохраняя общую ширину полосы и зазоры.
function segmentWidths(parts: CompositionPart[], stripWidth: number) {
  let free = stripWidth - gap * (parts.length - 1);
  let value = parts.reduce((sum, part) => sum + part.fraction, 0);
  const widths = Array<number>(parts.length).fill(0);
  const bySize = parts
    .map(({ fraction }, index) => ({ fraction, index }))
    .sort((a, b) => a.fraction - b.fraction);
  for (const { fraction, index } of bySize) {
    if ((fraction / value) * free >= minPartWidth) break;
    widths[index] = minPartWidth;
    free -= minPartWidth;
    value -= fraction;
  }
  return parts.map(
    ({ fraction }, index) => widths[index] || (fraction / value) * free,
  );
}

const HideShape = () => <g />;
const partKey = (index: number) => `part${index}`;
const gapKey = (index: number) => `gap${index}`;

interface ShareBarsPlotProps {
  parts: CompositionPart[];
  selection: CompositionSelection;
}

function StripPartShape({
  part,
  selection,
  x,
  y = 0,
  width = 0,
  height = 0,
}: Partial<Pick<BarShapeProps, 'x' | 'y' | 'width' | 'height'>> & {
  part: CompositionPart;
  selection: CompositionSelection;
}) {
  if (!(width > 0) || !(height > 0)) return null;
  return (
    <g
      onMouseEnter={() => selection.hover(part.key)}
      onClick={() => selection.toggle(part.key)}
      cursor="pointer"
    >
      <rect x={x} y={y} width={width} height={height} fill="transparent" />
      <Rectangle
        className={styles.shape}
        x={x}
        y={y + (stripHeight - barHeight) / 2}
        width={width}
        height={barHeight}
        radius={Math.min(width / 2, barHeight / 2)}
        fill={colorOf(part, selection.active)}
      />
    </g>
  );
}

export function ShareStrip({ parts, selection }: ShareBarsPlotProps) {
  const stripWidth = useCompositionBodyWidth();
  const rows = useMemo(() => {
    const row: Record<string, number | string> = { row: 'share' };
    segmentWidths(parts, stripWidth).forEach((width, index) => {
      row[partKey(index)] = width;
      if (index < parts.length - 1) row[gapKey(index)] = gap;
    });
    return [row];
  }, [parts, stripWidth]);
  return (
    <div
      className={styles.strip}
      onMouseLeave={selection.leave}
      aria-hidden="true"
    >
      <BarChart
        width={stripWidth}
        height={stripHeight}
        data={rows}
        layout="vertical"
        stackOffset="expand"
        margin={zeroMargin}
        barCategoryGap={0}
        accessibilityLayer={false}
      >
        <XAxis type="number" domain={[0, 1]} hide />
        <YAxis type="category" dataKey="row" hide />
        {parts.flatMap((part, index) => {
          const bar = (
            <Bar
              key={partKey(index)}
              dataKey={partKey(index)}
              stackId="shares"
              shape={<StripPartShape part={part} selection={selection} />}
              animationDuration={700}
            />
          );
          if (index === parts.length - 1) return [bar];
          return [
            bar,
            <Bar
              key={gapKey(index)}
              dataKey={gapKey(index)}
              stackId="shares"
              shape={HideShape}
              animationDuration={700}
            />,
          ];
        })}
      </BarChart>
    </div>
  );
}

export function ShareList({
  parts,
  selection,
  unit,
  digits,
  valueDigits,
  pitch,
}: ShareBarsPlotProps & {
  unit?: string;
  digits: 0 | 1;
  valueDigits?: number;
  /** Шаг строк, px. */
  pitch: number;
}) {
  const plotWidth = widePlotWidth(useCompositionBodyWidth());
  const percentageWidth = digits ? 44 : 36;
  const maximum = Math.max(1, ...parts.map(({ share }) => share));
  const shape = ({ x, y, width, height, index }: BarShapeProps) => {
    const part = parts[index];
    if (!part) return null;
    return (
      <Rectangle
        className={styles.shape}
        x={x}
        y={y}
        width={width}
        height={height}
        radius={barHeight / 2}
        fill={colorOf(part, selection.active)}
      />
    );
  };
  return (
    <div className={styles.listPlot}>
      <BarChart
        width={plotWidth}
        height={pitch * parts.length}
        data={parts}
        layout="vertical"
        margin={{
          top: 0,
          bottom: 0,
          left: columnNameWidth,
          right: percentageWidth + amountWidth + 8,
        }}
        barSize={barHeight}
        accessibilityLayer={false}
        aria-hidden="true"
      >
        <XAxis type="number" domain={[0, maximum]} hide />
        <YAxis type="category" dataKey="key" hide />
        <Bar
          dataKey="share"
          shape={shape}
          minPointSize={barHeight}
          animationDuration={700}
        />
      </BarChart>
      <div className={styles.rowButtons}>
        {parts.map((part) => (
          <ShareRow
            key={part.key}
            part={part}
            selection={selection}
            shareWidth={percentageWidth}
            height={pitch}
            unit={unit}
            digits={digits}
            valueDigits={valueDigits}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Строка полос M. Наведение только показывает подсказку со значением и ничего
 * не подсвечивает: название, число и полоса уже видны в строке. Щелчок
 * и выбор с клавиатуры закрепляют часть, как в легенде.
 */
function ShareRow({
  part,
  selection,
  shareWidth,
  height,
  unit,
  digits,
  valueDigits,
}: {
  part: CompositionPart;
  selection: CompositionSelection;
  shareWidth: number;
  height: number;
  unit?: string;
  digits: 0 | 1;
  valueDigits?: number;
}) {
  const percentUnit = unit?.trim() === '%' ? '%' : '';
  const share = formatShare(part.share, digits);
  const popup = useChartTextTooltip<HTMLButtonElement>(
    [
      partTooltip(part),
      share,
      withUnit(formatNumber(part.value, valueDigits), unit ?? ''),
    ].join(' · '),
    { always: true },
  );
  const rowVariables: CssVariables = {
    '--share-row-height': `${height}px`,
    '--share-percent-width': `${shareWidth}px`,
  };
  const rowStyle: CSSProperties = rowVariables;
  return (
    <button
      ref={popup.ref}
      type="button"
      className={mCls(partButtonClassName, styles.rowButton)}
      style={rowStyle}
      data-active={selection.active?.key === part.key || undefined}
      aria-label={partLabel(part, digits, unit, valueDigits)}
      aria-pressed={selection.pinnedKey === part.key}
      onMouseEnter={popup.onMouseEnter}
      onMouseLeave={popup.onMouseLeave}
      {...partInteractions(selection, part.key)}
    >
      <span className={ellipsisClassName}>
        {withNonBreakingSpaces(part.name)}
      </span>
      <b>{share}</b>
      <span>
        {formatNumber(part.value, valueDigits)}
        {percentUnit}
      </span>
      {popup.tooltip}
    </button>
  );
}
