import { differenceUnit } from '@ui-kit/components/Charts/utils/numberFormat';
import { dataBlue, dataGreen, dataRed } from '@ui-kit/tokens';
import { type ComponentProps, useMemo } from 'react';

import { buildBaselineChangeRows, compareToJanuary } from '../model/calendar';
import { Caption, Detail, PlotFrame } from '../styled';
import type { TrendCardProps } from '../types';
import {
  Big,
  Layout,
  lineCardChartHeight,
  NB,
  pctText,
  Tone,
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

type BaselineChangeCardProps = Extract<
  TrendCardProps,
  { variant: 'change' | 'scale' }
>;

function baselineColor(value: number) {
  return value >= 0 ? dataGreen : dataRed;
}

export function BaselineChangeCard({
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
}: BaselineChangeCardProps) {
  const { year, title, shortTitle, unit, label, months } = data;
  const rows = useMemo(
    () =>
      buildBaselineChangeRows(months, currentMonth).map(({ month, value }) => ({
        month: shortMonthLabel(month),
        value,
      })),
    [months, currentMonth],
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
  const num = value === null ? '—' : formatNumber(value, valueDigits);
  const numUnit = value === null ? undefined : unit;
  const { delta, percent } = compareToJanuary(value, january);
  const isPercent = unit.trim() === '%';
  const deltaUnit = differenceUnit(unit);
  const defaultAccent = delta === null ? undefined : baselineColor(delta);
  let status = 'Сравнение недоступно';
  if (!hasValues) status = 'Нет данных';
  else if (value === null) status = 'Нет значения';
  else if (january === null) status = 'Нет данных за январь';
  const comparison = (change: number, withUnit: boolean) => (
    <Tone value={change}>
      {withUnitText(
        formatSigned(change, valueDigits),
        withUnit || isPercent ? deltaUnit : '',
      )}{' '}
      к{NB}январю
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
      headerSelect={headerSelect}
      action={action}
      cardRadius={cardRadius}
      accent={accent}
      cardGlow={cardGlow}
      period={periodLabel ?? year}
      title={title}
      short={shortTitle}
      defaultAccent={defaultAccent}
      chart={
        hasValues ? (
          <TrendLineChart
            title={title}
            data={rows}
            categoryKey="month"
            series={series}
            height={lineCardChartHeight[size]}
            appearance={appearance}
            motion={motion}
            currentIndex={currentIndex}
            selectedIndex={selectedIndex}
            onHover={onHover}
            onSelect={onSelect}
            isolatedDots
            valuePad={[0.35, 0.08]}
            baseline={
              january === null
                ? undefined
                : {
                    value: january,
                    label: `Уровень января, ${withUnitText(
                      formatNumber(january, valueDigits),
                      isPercent ? unit : '',
                    )}`,
                    up: dataGreen,
                    down: dataRed,
                  }
            }
          />
        ) : (
          <PlotFrame $height={lineCardChartHeight[size]} />
        )
      }
      num={num}
      unit={numUnit}
      cap={
        <>
          {month && `${month} · `}
          {delta === null ? status : comparison(delta, false)}
        </>
      }
      side={
        <>
          {month && (
            <Caption>
              {month} {year}
            </Caption>
          )}
          <Big value={num} unit={numUnit} size={40} />
          <Caption>{delta === null ? status : comparison(delta, true)}</Caption>
          {delta !== null && january !== null && (
            <Detail>
              в{NB}январе{' '}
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
