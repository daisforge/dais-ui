import { Button } from '@ui-kit/components/Button';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import {
  CardSkeletonBlock,
  CardSkeletonHeading,
  CardSkeletonPlot,
  ChartCardState,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { ChartPeriodSelect } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect';
import { cardGlowPercent } from '@ui-kit/components/Charts/shared/styles/cardGlow';
import {
  differenceUnit,
  withUnit as withUnitText,
} from '@ui-kit/components/Charts/utils/numberFormat';
import { TypographyWithAutoTooltip } from '@ui-kit/components/Typography';
import { s } from '@ui-kit/constants';
import { IconArrowRight } from '@ui-kit/icons';
import { dataBlue, dataGreen, dataRed, textPrimary } from '@ui-kit/tokens';
import { useMemo, useState } from 'react';

import { buildGapRows, buildPaceRows } from './model/plan';
import {
  type AreaReadout,
  getGapReadout,
  getPaceReadout,
} from './model/readout';
import { Card } from './styled';
import {
  type AreaCardOptions,
  type AreaPlanCardInputProps,
  type AreaSize,
  defaultAreaAppearance,
  type GapAreaCardProps,
  type PaceAreaCardProps,
} from './types';
import { AreaPlot, type AreaPlotProps } from './ui/AreaPlot';

type AreaPeriod = { month: number; fullLabel: string };
type Plot = Pick<AreaPlotProps, 'data' | 'series' | 'deviation' | 'gap'>;

const chartHeight: Record<AreaSize, number> = { s: 132, m: 186, l: 322 };
const text = textPrimary;
const upColors = { positive: dataGreen, negative: dataRed };
const downColors = { positive: dataRed, negative: dataGreen };

function AreaCard<Period extends AreaPeriod>({
  size,
  action,
  periodLabel,
  headerSelect,
  cardRadius,
  accent,
  cardGlow,
  appearance,
  motion = true,
  title,
  unit,
  year,
  currentMonth,
  rows,
  plot,
  empty,
  readout,
}: AreaCardOptions & {
  title: string;
  unit: string;
  year: number;
  currentMonth: number;
  rows: readonly Period[];
  plot: Plot | null;
  empty: string;
  readout: (row: Period) => AreaReadout;
}) {
  const [pinnedMonth, setPinnedMonth] = useState<number>();
  const [hoveredMonth, setHoveredMonth] = useState<number>();
  const periodId = headerSelect?.value;
  const [previousPeriod, setPreviousPeriod] = useState({ year, periodId });
  if (previousPeriod.year !== year || previousPeriod.periodId !== periodId) {
    setPreviousPeriod({ year, periodId });
    setPinnedMonth(undefined);
    setHoveredMonth(undefined);
  }
  const currentIndex = Math.max(
    0,
    rows.findIndex((row) => row.month === currentMonth),
  );
  const activeMonth = hoveredMonth ?? pinnedMonth ?? rows[currentIndex]?.month;
  const selectedIndex = rows.findIndex((row) => row.month === activeMonth);
  const selected = rows[selectedIndex];
  if (!selected) return null;
  const {
    value,
    status,
    detail,
    compactStatus = status,
    tone,
  } = readout(selected);
  const { glow, curve, stroke, fill } = {
    ...defaultAreaAppearance,
    ...appearance,
  };
  return (
    <Card
      aria-label={title}
      data-slot={size}
      $radius={cardRadius}
      $accent={accent}
      $glow={
        cardGlow === undefined
          ? Math.round(glow * 26)
          : cardGlowPercent(cardGlow)
      }
      $hasPeriodSelect={Boolean(headerSelect)}
    >
      <header className="av-card-head">
        <div className="av-title">
          <TypographyWithAutoTooltip
            variant="BodyM"
            bold
            lines={1}
            role="heading"
            aria-level={4}
            tooltipText={title}
          >
            {title}
          </TypographyWithAutoTooltip>
        </div>
        {headerSelect ? (
          <ChartPeriodSelect {...headerSelect} />
        ) : (
          periodLabel !== '' && (
            <span className="av-card-year" title={periodLabel}>
              {periodLabel ?? year}
            </span>
          )
        )}
      </header>
      <div className="av-card-body">
        {plot ? (
          <div
            className="av-card-plot"
            role="slider"
            tabIndex={0}
            aria-label="Месяц графика"
            aria-valuemin={1}
            aria-valuemax={rows.length}
            aria-valuenow={selected.month}
            aria-valuetext={selected.fullLabel}
            onKeyDown={(event) => {
              const next = {
                ArrowLeft: selectedIndex - 1,
                ArrowRight: selectedIndex + 1,
                Home: 0,
                End: rows.length - 1,
              }[event.key as 'ArrowLeft' | 'ArrowRight' | 'Home' | 'End'];
              if (next === undefined || !plot) return;
              event.preventDefault();
              setHoveredMonth(undefined);
              setPinnedMonth(
                rows[Math.max(0, Math.min(rows.length - 1, next))]?.month,
              );
            }}
          >
            <AreaPlot
              {...plot}
              title={title}
              categoryKey="label"
              height={chartHeight[size]}
              grid={size === 'l'}
              motion={motion}
              curve={curve === 'smooth' ? 'monotone' : 'linear'}
              strokeWidth={stroke}
              opacity={fill}
              currentIndex={currentIndex}
              selectedIndex={selectedIndex}
              selectMissingPeriods
              onSelect={(index) => setPinnedMonth(rows[index]?.month)}
              onHover={(index) =>
                setHoveredMonth(
                  index === undefined ? undefined : rows[index]?.month,
                )
              }
            />
          </div>
        ) : (
          <div className="av-card-plot av-card-empty">{empty}</div>
        )}
        <div className="av-card-readout">
          <span
            className="av-card-period"
            title={`${selected.fullLabel} ${year}`}
          >
            {selected.fullLabel} {year}
          </span>
          <div
            className="av-card-value"
            title={value === null ? undefined : withUnitText(value, unit)}
          >
            <span>{value ?? '—'}</span>
            {value !== null && unit && <small>{withUnitText('', unit)}</small>}
          </div>
          <span className="av-card-status" title={status}>
            <span data-tone={tone}>{status}</span>
          </span>
          <span
            className="av-card-status av-card-compact-status"
            title={[selected.fullLabel, status, detail]
              .filter(Boolean)
              .join(', ')}
          >
            <span>{selected.fullLabel}</span>{' '}
            <span data-tone={tone}>{compactStatus}</span>
          </span>
          {detail && (
            <span className="av-card-detail" title={detail}>
              {detail}
            </span>
          )}
        </div>
        {action && (
          <Button
            className="av-card-open"
            type="button"
            size="xs"
            view="accent"
            square
            pin="circle-circle"
            aria-label={action.label}
            onClick={() => action.onClick()}
            contentLeft={<IconArrowRight size="xs" aria-hidden="true" />}
          />
        )}
      </div>
    </Card>
  );
}

function PaceAreaCard({
  data,
  wholeDeviation = false,
  valueDigits,
  better = 'up',
  ...options
}: PaceAreaCardProps) {
  const rows = useMemo(() => buildPaceRows(data), [data]);
  const chartData = useMemo(
    () => rows.map(({ label, gap }) => ({ label, gap })),
    [rows],
  );
  const colors = better === 'down' ? downColors : upColors;
  const plot: Plot | null = rows.some(({ gap }) => gap !== null)
    ? {
        data: chartData,
        series: [
          { key: 'gap', label: 'Отклонение от темпа', color: colors.positive },
        ],
        deviation: colors,
      }
    : null;

  return (
    <AreaCard
      {...options}
      title={data.title}
      unit={differenceUnit(data.unit)}
      year={data.year}
      currentMonth={data.currentMonth}
      rows={rows}
      plot={plot}
      empty="Нет данных для расчёта темпа"
      readout={(row) =>
        getPaceReadout(row, data, wholeDeviation, valueDigits, better)
      }
    />
  );
}

function GapAreaCard({
  data,
  valueDigits,
  better = 'up',
  ...options
}: GapAreaCardProps) {
  const rows = useMemo(() => buildGapRows(data), [data]);
  const chartData = useMemo(
    () => rows.map(({ label, actual, plan }) => ({ label, actual, plan })),
    [rows],
  );
  const plot: Plot | null = rows.some(
    ({ actual, plan }) => actual !== null || plan !== null,
  )
    ? {
        data: chartData,
        series: [
          { key: 'actual', label: 'Факт', color: dataBlue },
          { key: 'plan', label: 'План', color: text, dash: '3 4' },
        ],
        gap: {
          fact: 'actual',
          plan: 'plan',
          ...(better === 'down' ? downColors : upColors),
        },
      }
    : null;

  return (
    <AreaCard
      {...options}
      title={data.title}
      unit={data.unit}
      year={data.year}
      currentMonth={data.currentMonth}
      rows={rows}
      plot={plot}
      empty={'Нет факта и\u00a0плана'}
      readout={(row) => getGapReadout(row, data.unit, valueDigits, better)}
    />
  );
}

export function AreaPlanCard(props: AreaPlanCardInputProps) {
  if (isChartCardPending(props)) {
    const {
      size,
      cardRadius,
      accent,
      cardGlow,
      appearance,
      headerSelect,
      periodLabel,
      loadState,
      onRetry,
    } = props;
    const compact = size === 's';
    return (
      <Card
        data-slot={size}
        $radius={cardRadius}
        $accent={accent}
        $glow={
          cardGlow === undefined
            ? Math.round((appearance?.glow ?? defaultAreaAppearance.glow) * 26)
            : cardGlowPercent(cardGlow)
        }
        $hasPeriodSelect={false}
      >
        <ChartCardState loadState={loadState} onRetry={onRetry}>
          <header className="av-card-head">
            <CardSkeletonHeading
              period={Boolean(headerSelect) || periodLabel !== ''}
            />
          </header>
          <div className="av-card-body">
            <div className="av-card-plot">
              <CardSkeletonPlot
                data-chart-placeholder="plot"
                width="100%"
                height={chartHeight[size]}
              />
            </div>
            <div className="av-card-readout" data-chart-placeholder="summary">
              <CardSkeletonBlock
                width={compact ? '42%' : '70%'}
                height={compact ? s.x16 : s.x20}
              />
            </div>
          </div>
        </ChartCardState>
      </Card>
    );
  }
  const { variant } = props;
  return variant === 'pace' ? (
    <PaceAreaCard {...props} />
  ) : (
    <GapAreaCard {...props} />
  );
}
