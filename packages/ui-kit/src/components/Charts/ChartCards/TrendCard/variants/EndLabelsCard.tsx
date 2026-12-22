import { TruncatedText } from '@ui-kit/components/Charts/shared/ChartText/TruncatedText';
import { finite } from '@ui-kit/components/Charts/utils/finiteValue';
import {
  differenceUnit,
  relativeChange,
} from '@ui-kit/components/Charts/utils/numberFormat';
import { dataBlue } from '@ui-kit/tokens';
import { useCallback, useEffect, useMemo, useState } from 'react';

import type { TrendCardProps } from '../types';
import {
  Big,
  Caption,
  Detail,
  Layout,
  lineCardChartHeight,
  NB,
  pctText,
  summaryLabelClassName,
  Tone,
} from '../ui/CardLayout';
import { PlotFrame } from '../ui/PlotFrame';
import { type Row, TrendLineChart } from '../ui/TrendLineChart';
import {
  capitalized,
  formatNumber,
  formatSigned,
  periodHeading,
  withUnitText,
} from '../utils/format';

type EndLabelsCardProps = Extract<TrendCardProps, { variant: 'ends' }> & {
  colors: ReadonlyMap<string, string>;
};

function chartKey(id: string) {
  // Recharts трактует точки и скобки в ключах как путь к вложенному полю.
  return `series_${id.replace(
    /[^A-Za-z0-9]/gu,
    (char) => `_${char.codePointAt(0)?.toString(16)}_`,
  )}`;
}

function totalOf(values: readonly (number | null)[]) {
  if (!values.length) return null;
  let total = 0;
  for (const value of values) {
    if (value === null) return null;
    total += value;
  }
  return finite(total);
}

export function EndLabelsCard({
  data,
  size = 's',
  action,
  valueDigits,
  better,
  colors,
}: EndLabelsCardProps) {
  const [hoveredId, setHoveredId] = useState<string>();
  const [pinnedId, setPinnedId] = useState<string>();
  const series = useMemo(
    () =>
      data.series.map(({ id, label }) => ({
        id,
        key: chartKey(id),
        label,
        color: colors.get(id) ?? dataBlue,
      })),
    [colors, data.series],
  );
  const rows = useMemo<Row[]>(
    () =>
      data.periods.map((period, index) => ({
        period,
        ...Object.fromEntries(
          series.map(({ key }, i) => [
            key,
            finite(data.series[i]?.values[index]),
          ]),
        ),
      })),
    [data.periods, data.series, series],
  );

  useEffect(() => {
    const ids = new Set(series.map(({ id }) => id));
    setHoveredId((id) => (id !== undefined && ids.has(id) ? id : undefined));
    setPinnedId((id) => (id !== undefined && ids.has(id) ? id : undefined));
  }, [series]);

  const highlight = useCallback(
    (key: string | undefined, click?: boolean) => {
      const id =
        key === undefined
          ? undefined
          : series.find((item) => item.key === key)?.id;
      if (!click) setHoveredId(id);
      else if (id !== undefined)
        setPinnedId((pinned) => (pinned === id ? undefined : id));
    },
    [series],
  );

  const selected =
    series.find(({ id }) => id === hoveredId) ??
    series.find(({ id }) => id === pinnedId);
  const currentIndex = rows.length - 1;
  const current = rows[currentIndex];
  const currentValues = series.map(({ key }) => finite(current?.[key]));
  const total = totalOf(currentValues);
  const value = selected ? finite(current?.[selected.key]) : total;
  const base = selected
    ? finite(rows[0]?.[selected.key])
    : totalOf(series.map(({ key }) => finite(rows[0]?.[key])));
  const delta = value !== null && base !== null ? finite(value - base) : null;
  const change =
    delta !== null && base !== null ? relativeChange(delta, base) : null;
  const share =
    selected &&
    value !== null &&
    total !== null &&
    total > 0 &&
    currentValues.every((v) => v !== null && v >= 0)
      ? (value / total) * 100
      : null;
  const hasReadings = rows.some((row) =>
    series.some(({ key }) => row[key] !== null),
  );
  const period = data.periods[currentIndex];
  // Сумма рядов за последний период, а не итог с начала года: «Май 2027».
  // Чья это сумма или какой ряд выбран, говорит строка под числом.
  const readoutLabel = periodHeading(period ?? '', data.year);
  const who = capitalized(selected?.label ?? data.totalLabel ?? 'Итого');
  const num = value === null ? '—' : formatNumber(value, valueDigits);
  const unit = value === null ? undefined : data.unit;
  const comparisonLabel = (data.comparisonLabel ?? 'с начала периода').replace(
    /^с /,
    `с${NB}`,
  );
  const deltaUnit = differenceUnit(data.unit);
  const absolute =
    delta !== null && (change === null || data.unit.trim() === '%')
      ? withUnitText(formatSigned(delta, valueDigits), deltaUnit)
      : undefined;
  const relative =
    change === null ? undefined : `${formatSigned(Math.round(change))}%`;
  const difference = [relative, absolute].filter(Boolean).join(' · ');
  const comparison =
    delta === null ? undefined : (
      <>
        <Tone value={delta} better={better}>
          {difference}
        </Tone>
        {comparisonLabel && ` ${comparisonLabel}`}
      </>
    );
  const missingStatus = hasReadings ? 'Нет значения' : 'Нет данных';
  const status = value === null ? missingStatus : comparison;

  return (
    <Layout
      size={size}
      action={action}
      chart={
        hasReadings ? (
          <TrendLineChart
            title={data.title}
            data={rows}
            categoryKey="period"
            series={series}
            valueDigits={valueDigits}
            height={lineCardChartHeight[size]}
            lineWidth={2.5 * 0.85}
            fill={0}
            currentIndex={currentIndex}
            valuePad={[0.08, 0.06]}
            isolatedDots
            highlight={selected?.key}
            onHighlight={highlight}
            seriesLabels={size === 's' ? 'even' : 'spread'}
          />
        ) : (
          <PlotFrame height={lineCardChartHeight[size]} />
        )
      }
      num={num}
      unit={unit}
      cap={
        hasReadings ? (
          <>
            {who}
            {status && <> · {status}</>}
          </>
        ) : (
          status
        )
      }
      side={
        <>
          {hasReadings && readoutLabel && (
            <TruncatedText
              as="div"
              className={summaryLabelClassName}
              text={readoutLabel}
            />
          )}
          <Big value={num} unit={unit} size={40} />
          {hasReadings ? (
            <Caption>
              {who}
              {status && <> · {status}</>}
            </Caption>
          ) : (
            status && <Caption>{status}</Caption>
          )}
          {share !== null && (
            <Detail>
              {pctText(share)} {data.shareLabel ?? 'от суммы'}
            </Detail>
          )}
        </>
      }
    />
  );
}
