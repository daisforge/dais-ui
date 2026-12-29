import { differenceUnit } from '@ui-kit/components/Charts/utils/numberFormat';
import { dataBlue } from '@ui-kit/tokens';
import { type ComponentProps, useMemo } from 'react';

import { compareToJanuary } from '../model/calendar';
import { getTrendColor } from '../model/tone';
import type { TrendCalendarMonth, TrendCardProps } from '../types';
import {
  Big,
  Caption,
  Detail,
  Layout,
  lineCardChartHeight,
  NB,
  pctText,
  Tone,
  usePick,
} from '../ui/CardLayout';
import { PlotFrame } from '../ui/PlotFrame';
import { TrendLineChart } from '../ui/TrendLineChart';
import {
  formatNumber,
  formatSigned,
  periodHeading,
  periodTitle,
  shortMonthLabel,
  withUnitText,
} from '../utils/format';

type BaselineChangeCardProps = Extract<
  TrendCardProps,
  { variant: 'change' }
> & {
  rows: readonly TrendCalendarMonth[];
};

export function BaselineChangeCard({
  data,
  size = 's',
  action,
  valueDigits,
  rows: sourceRows,
  better,
}: BaselineChangeCardProps) {
  const { year, title, unit, label } = data;
  const rows = useMemo(
    () =>
      sourceRows.map(({ month, value }) => ({
        month: shortMonthLabel(month),
        value,
      })),
    [sourceRows],
  );
  const series = useMemo<ComponentProps<typeof TrendLineChart>['series']>(
    () => [{ key: 'value', label, color: dataBlue }],
    [label],
  );

  const currentIndex = rows.length - 1;
  const { selectedIndex, onHover, onSelect } = usePick(
    currentIndex,
    currentIndex,
    year,
  );
  const selected = rows[selectedIndex];
  const january = rows[0]?.value ?? null;
  const value = selected?.value ?? null;
  const hasValues = rows.some((row) => row.value !== null);
  const month = hasValues && selected ? periodTitle(selected.month) : undefined;
  const heading =
    hasValues && selected ? periodHeading(selected.month, year) : undefined;
  const num = value === null ? '—' : formatNumber(value, valueDigits);
  const numUnit = value === null ? undefined : unit;
  const { delta, percent } = compareToJanuary(value, january);
  const isPercent = unit.trim() === '%';
  const deltaUnit = differenceUnit(unit);
  let status = 'Сравнение недоступно';
  if (!hasValues) status = 'Нет данных';
  else if (value === null) status = 'Нет значения';
  else if (january === null) status = 'Нет данных за январь';
  const comparisonValue = (change: number, includeUnit: boolean) =>
    withUnitText(
      formatSigned(change, valueDigits),
      includeUnit || isPercent ? deltaUnit : '',
    );
  const comparison = (change: number, withUnit: boolean) => (
    <Tone value={change} better={better}>
      {comparisonValue(change, withUnit)} к{NB}январю
    </Tone>
  );
  let direction: string | undefined;
  if (delta === 0) direction = 'без изменений';
  else if (delta !== null && percent !== null)
    direction = `${delta > 0 ? 'рост' : 'спад'}${NB}${pctText(
      Math.abs(percent),
    )}`;

  return (
    <Layout
      size={size}
      action={action}
      chart={
        hasValues ? (
          <TrendLineChart
            title={title}
            data={rows}
            categoryKey="month"
            series={series}
            height={lineCardChartHeight[size]}
            currentIndex={currentIndex}
            selectedIndex={selectedIndex}
            selectionText={[
              month,
              value === null ? undefined : withUnitText(num, unit),
              delta === null
                ? status
                : `${comparisonValue(delta, true)} к январю`,
            ]
              .filter(Boolean)
              .join(', ')}
            onHover={onHover}
            onSelect={onSelect}
            isolatedDots
            // Под январём место только для подписи «Уровень января»: в L доля
            // от высокого графика опускала ось месяцев на 90 px ниже линии
            valuePad={[size === 'l' ? 0.1 : 0.35, 0.08]}
            baseline={
              january === null
                ? undefined
                : {
                    value: january,
                    label: `Уровень января, ${withUnitText(
                      formatNumber(january, valueDigits),
                      isPercent ? unit : '',
                    )}`,
                    up: getTrendColor(1, better) ?? dataBlue,
                    down: getTrendColor(-1, better) ?? dataBlue,
                  }
            }
          />
        ) : (
          <PlotFrame height={lineCardChartHeight[size]} />
        )
      }
      num={num}
      unit={numUnit}
      cap={
        <>
          {heading && `${heading} · `}
          {delta === null ? status : comparison(delta, true)}
        </>
      }
      side={
        <>
          {heading && <Caption>{heading}</Caption>}
          <Big value={num} unit={numUnit} size={40} />
          <Caption>{delta === null ? status : comparison(delta, true)}</Caption>
          {delta !== null && january !== null && (
            <Detail>
              В{NB}январе{' '}
              {withUnitText(
                formatNumber(january, valueDigits),
                isPercent ? unit : '',
              )}
              {direction && `, ${direction}`}
            </Detail>
          )}
        </>
      }
    />
  );
}
