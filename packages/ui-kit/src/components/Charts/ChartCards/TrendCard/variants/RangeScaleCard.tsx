import { differenceUnit } from '@ui-kit/components/Charts/utils/numberFormat';
import { dataBlue } from '@ui-kit/tokens';
import { type ComponentProps, useMemo } from 'react';

import { buildCalendarWindow, calendarDelta } from '../model/calendar';
import { Caption, Detail } from '../styled';
import type { TrendCardProps } from '../types';
import {
  Big,
  Layout,
  lineCardChartHeight,
  NB,
  usePick,
} from '../ui/CardLayout';
import { TrendLineChart } from '../ui/TrendLineChart';
import {
  formatNumber,
  formatSigned,
  periodTitle,
  shortMonthLabel,
  withUnitText,
} from '../utils/format';

type RangeScaleCardProps = Extract<
  TrendCardProps,
  { variant: 'change' | 'scale' }
>;

export function RangeScaleCard({
  data,
  size = 's',
  headerSelect,
  periodLabel,
  action,
  cardRadius,
  accent,
  cardGlow,
  valueDigits,
  currentMonth,
  appearance,
  motion,
}: RangeScaleCardProps) {
  const { title, shortTitle, year, label, unit, months } = data;
  const { rows, currentIndex, hasValues } = useMemo(() => {
    const calendar = buildCalendarWindow(months, currentMonth);
    return {
      currentIndex: calendar.currentIndex,
      hasValues: calendar.rows.some(({ value }) => value !== null),
      rows: calendar.rows.map(({ month, value }) => ({
        month: shortMonthLabel(month),
        value,
      })),
    };
  }, [months, currentMonth]);
  const series = useMemo<ComponentProps<typeof TrendLineChart>['series']>(
    () => [{ key: 'value', label, color: dataBlue }],
    [label],
  );

  const { selectedIndex, onHover, onSelect } = usePick(
    currentIndex,
    currentIndex,
    year,
  );
  const selected = rows[selectedIndex];
  const month = selected ? periodTitle(selected.month) : undefined;
  const value = selected?.value ?? null;
  const previous = rows[selectedIndex - 1]?.value ?? null;
  const january = rows[0]?.value ?? null;
  const monthlyDelta = calendarDelta(value, previous);
  const januaryDelta = calendarDelta(value, january);

  const num = value === null ? '—' : formatNumber(value, valueDigits);
  const numUnit = value === null ? undefined : unit;
  const deltaUnit = unit.trim() === '%' ? differenceUnit(unit) : '';
  let monthlyChange = 'Изменение за месяц недоступно';
  if (!hasValues) monthlyChange = 'Нет данных';
  else if (value === null) monthlyChange = 'Нет значения';
  else if (selectedIndex === 0) monthlyChange = 'Нет данных за декабрь';
  else if (previous === null) monthlyChange = 'Нет данных за прошлый месяц';
  else if (monthlyDelta !== null)
    monthlyChange = `${withUnitText(
      formatSigned(monthlyDelta, valueDigits),
      deltaUnit,
    )} за${NB}месяц`;
  let januaryChange: string | undefined;
  if (value !== null) {
    januaryChange =
      january === null
        ? 'Нет данных за январь'
        : 'Изменение с января недоступно';
    if (januaryDelta !== null)
      januaryChange = `${withUnitText(
        formatSigned(januaryDelta, valueDigits),
        deltaUnit,
      )} с${NB}января`;
  }

  return (
    <Layout
      size={size}
      headerSelect={headerSelect}
      action={action}
      cardRadius={cardRadius}
      accent={accent}
      cardGlow={cardGlow}
      period={periodLabel ?? year}
      title={title}
      short={shortTitle}
      chart={
        <TrendLineChart
          title={title}
          data={rows}
          categoryKey="month"
          series={series}
          valueDigits={valueDigits}
          height={lineCardChartHeight[size]}
          appearance={appearance}
          motion={motion}
          currentIndex={currentIndex}
          selectedIndex={selectedIndex}
          lastSelectable={currentIndex}
          onHover={onHover}
          onSelect={onSelect}
          isolatedDots
          valuePad={[0.45, 0.1]}
          rangeLines
        />
      }
      num={num}
      unit={numUnit}
      cap={
        <>
          {month && `${month} · `}
          {monthlyChange}
        </>
      }
      side={
        <>
          {month && (
            <Caption>
              {month} {year}
            </Caption>
          )}
          <Big value={num} unit={numUnit} size={32} />
          <Caption>{monthlyChange}</Caption>
          {januaryChange && <Detail>{januaryChange}</Detail>}
        </>
      }
    />
  );
}
