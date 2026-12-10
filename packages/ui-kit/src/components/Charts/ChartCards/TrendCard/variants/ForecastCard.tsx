import { differenceUnit } from '@ui-kit/components/Charts/utils/numberFormat';
import { dataBlue, textPrimary } from '@ui-kit/tokens';
import { type ComponentProps, useMemo } from 'react';

import { calendarDelta } from '../model/calendar';
import { type buildForecastRows, getYearEndForecast } from '../model/forecast';
import { getTrendColor } from '../model/tone';
import { Caption, Detail, FinalDetail } from '../styled';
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
  periodHeading,
  periodTitle,
  shortMonthLabel,
  withUnitText,
} from '../utils/format';

type ForecastCardProps = Extract<TrendCardProps, { variant: 'forecast' }> & {
  rows: ReturnType<typeof buildForecastRows>;
};

function planStatus(
  value: number | null,
  plan: number | null,
  future: boolean,
) {
  if (value === null) return future ? 'Нет прогноза' : 'Нет факта';
  if (plan === null) return 'Нет плана';
  if (plan === 0) return 'Нулевой план';
  const done = (value / plan) * 100;
  if (!Number.isFinite(done)) return 'Процент недоступен';
  return `${pctText(done)} плана`;
}

export function ForecastCard({
  data,
  size = 's',
  action,
  valueDigits,
  better,
  rows,
}: ForecastCardProps) {
  // Recharts считает новый массив новыми данными и заново рисует линии.
  const chartRows = useMemo(
    () => rows.map((row) => ({ ...row, label: shortMonthLabel(row.month) })),
    [rows],
  );
  const showForecast = rows.some(
    ({ month, fc }) => month > data.currentMonth && fc !== null,
  );
  const series = useMemo<
    ComponentProps<typeof TrendLineChart>['series']
  >(() => {
    const items: ComponentProps<typeof TrendLineChart>['series'] = [
      { key: 'fact', label: data.actualLabel ?? 'Факт', color: dataBlue },
      { key: 'plan', label: 'План', color: textPrimary, dash: '3 4' },
    ];
    if (showForecast)
      items.push({
        key: 'fc',
        label: 'Прогноз',
        color: dataBlue,
        dash: '1 6',
        forecast: true,
      });
    return items;
  }, [data.actualLabel, showForecast]);

  const now = rows.findIndex(({ month }) => month === data.currentMonth);
  const {
    selectedIndex: sel,
    onHover,
    onSelect,
  } = usePick(Math.max(0, now), rows.length - 1, data.year);
  const selected = rows[sel];
  const selectedPlan = selected?.plan ?? null;
  const future = selected !== undefined && selected.month > data.currentMonth;
  const value = (future ? selected?.fc : selected?.fact) ?? null;
  const forecast = future && value !== null;
  const month = periodTitle(chartRows[sel]?.label);
  const heading = periodHeading(chartRows[sel]?.label ?? '', data.year);
  const num =
    value === null
      ? '—'
      : `${forecast ? `≈${NB}` : ''}${formatNumber(value, valueDigits)}`;
  const unit = value === null ? undefined : data.unit;
  const delta = calendarDelta(value, selectedPlan);
  const statusText = planStatus(value, selectedPlan, future);
  const status =
    delta === null || selectedPlan === 0 ? (
      statusText
    ) : (
      <Tone value={delta} better={better} target valueDigits={valueDigits}>
        {statusText}
      </Tone>
    );
  const deltaUnit = differenceUnit(data.unit);
  const absolute =
    delta === null ? undefined : (
      <Tone value={delta} better={better} target valueDigits={valueDigits}>
        {withUnitText(formatSigned(delta, valueDigits), deltaUnit)} к{NB}плану
      </Tone>
    );
  const percentUnit = data.unit.trim() === '%' ? data.unit : '';

  const december = rows[rows.length - 1];
  const decemberPlan = december?.plan ?? null;
  const yearEndForecast = getYearEndForecast(rows, data.currentMonth);
  const yearEndDelta = calendarDelta(yearEndForecast, decemberPlan);

  return (
    <Layout
      size={size}
      action={action}
      chart={
        <TrendLineChart
          title={data.title}
          data={chartRows}
          categoryKey="label"
          series={series}
          valueDigits={valueDigits}
          height={lineCardChartHeight[size]}
          selectedColor={getTrendColor(delta, better, true, valueDigits)}
          currentIndex={now}
          selectedIndex={sel}
          selectionText={[
            month,
            value === null ? undefined : withUnitText(num, unit),
            forecast ? 'прогноз' : undefined,
            statusText,
          ]
            .filter(Boolean)
            .join(', ')}
          onHover={onHover}
          onSelect={onSelect}
          isolatedDots
          valuePad={[0.25, 0.08]}
          planStartLabel={rows[0]?.plan != null}
          endCompare={yearEndForecast !== null && decemberPlan !== null}
        />
      }
      num={num}
      unit={unit}
      cap={
        <>
          {heading} · {status}
          {selectedPlan === 0 && absolute && <> · {absolute}</>}
        </>
      }
      side={
        <>
          <Caption>{forecast ? `${heading}, прогноз` : heading}</Caption>
          <Big value={num} unit={unit} size={40} />
          <Caption>{status}</Caption>
          {absolute && <Detail>{absolute}</Detail>}
          {!future && yearEndForecast !== null && (
            <FinalDetail>
              В{NB}декабре прогноз{' '}
              {withUnitText(
                formatNumber(yearEndForecast, valueDigits),
                percentUnit,
              )}
              {decemberPlan !== null &&
                `, план ${withUnitText(
                  formatNumber(decemberPlan, valueDigits),
                  percentUnit,
                )}`}
              {yearEndDelta !== null && (
                <>
                  {', '}
                  <Tone
                    value={yearEndDelta}
                    better={better}
                    target
                    valueDigits={valueDigits}
                  >
                    {withUnitText(
                      formatSigned(yearEndDelta, valueDigits),
                      differenceUnit(percentUnit),
                    )}
                  </Tone>
                </>
              )}
            </FinalDetail>
          )}
        </>
      }
    />
  );
}
