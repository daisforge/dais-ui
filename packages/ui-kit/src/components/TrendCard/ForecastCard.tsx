import { dataBlue, textPrimary } from '@ui-kit/tokens';
import { type ComponentProps, useMemo } from 'react';

import {
  Big,
  Layout,
  lineCardChartHeight,
  NB,
  pctText,
  Tone,
  usePick,
} from './CardLayout';
import { buildForecastRows } from './forecast';
import {
  formatNumber,
  formatSigned,
  periodTitle,
  shortMonthLabel,
  withUnitText,
} from './format';
import { Caption, Detail, FinalDetail } from './styled';
import { TrendLineChart } from './TrendLineChart';
import type { TrendCardProps } from './types';

type ForecastCardProps = Extract<TrendCardProps, { variant: 'forecast' }>;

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
  return <Tone value={value - plan}>{pctText(done)} плана</Tone>;
}

export function ForecastCard({
  data,
  size = 's',
  headerSelect,
  periodLabel,
  action,
  cardRadius,
  appearance,
  motion,
}: ForecastCardProps) {
  // Recharts считает новый массив новыми данными и заново рисует линии.
  const { rows, chartRows, showForecast } = useMemo(() => {
    const rows = buildForecastRows(data);
    const showForecast = rows.some(
      ({ month, fc }) => month > data.currentMonth && fc !== null,
    );
    const chartRows = rows.map((row) => ({
      ...row,
      label: shortMonthLabel(row.month),
    }));
    return { rows, chartRows, showForecast };
  }, [data]);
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
  const num =
    value === null ? '—' : `${forecast ? `≈${NB}` : ''}${formatNumber(value)}`;
  const unit = value === null ? undefined : data.unit;
  const status = planStatus(value, selectedPlan, future);
  const delta =
    value !== null && selectedPlan !== null ? value - selectedPlan : null;

  const december = rows[rows.length - 1];
  const decemberPlan = december?.plan ?? null;
  const yearEndForecast =
    showForecast && december && december.month > data.currentMonth
      ? december.fc
      : null;
  const yearEndDelta =
    yearEndForecast !== null && decemberPlan !== null
      ? yearEndForecast - decemberPlan
      : null;

  return (
    <Layout
      size={size}
      headerSelect={headerSelect}
      action={action}
      cardRadius={cardRadius}
      period={periodLabel ?? data.year}
      title={data.title}
      chart={
        <TrendLineChart
          title={data.title}
          data={chartRows}
          categoryKey="label"
          series={series}
          height={lineCardChartHeight[size]}
          appearance={appearance}
          motion={motion}
          currentIndex={now}
          selectedIndex={sel}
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
          {forecast ? 'прогноз' : month} · {status}
        </>
      }
      side={
        <>
          <Caption>
            {forecast ? `${month}, прогноз` : `${month} ${data.year}`}
          </Caption>
          <Big value={num} unit={unit} size={40} />
          <Caption>{status}</Caption>
          {delta !== null && Number.isFinite(delta) && (
            <Detail>
              {withUnitText(formatSigned(delta), data.unit)} к{NB}плану
            </Detail>
          )}
          {!future && yearEndForecast !== null && (
            <FinalDetail>
              В{NB}декабре прогноз {formatNumber(yearEndForecast)}
              {decemberPlan !== null && `, план ${formatNumber(decemberPlan)}`}
              {yearEndDelta !== null && Number.isFinite(yearEndDelta) && (
                <>
                  {', '}
                  <Tone value={yearEndDelta}>{formatSigned(yearEndDelta)}</Tone>
                </>
              )}
            </FinalDetail>
          )}
        </>
      }
    />
  );
}
