import { Button } from '@ui-kit/components/Button';
import { TypographyWithAutoTooltip } from '@ui-kit/components/Typography';
import { s } from '@ui-kit/constants';
import { IconArrowRight } from '@ui-kit/icons';
import { ChartPeriodSelect } from '@ui-kit/shared/ui/ChartPeriodSelect';
import { dataBlue, dataGreen, dataRed, textPrimary } from '@ui-kit/tokens';
import { cardGlowPercent } from '@ui-kit/utils/chartCardState/cardGlow';
import {
  CardSkeletonBlock,
  CardSkeletonHeading,
  CardSkeletonPlot,
  ChartCardState,
  isChartCardPending,
} from '@ui-kit/utils/chartCardState/ChartCardState';
import {
  differenceUnit,
  formatNumber,
  formatSigned,
  withUnit as withUnitText,
} from '@ui-kit/utils/chartNumberFormat';
import { useMemo, useState } from 'react';

import { AreaPlot, type AreaPlotProps } from './AreaPlot';
import { buildGapRows, buildPaceRows } from './model';
import { Card } from './styled';
import {
  type AreaCardOptions,
  type AreaPlanCardInputProps,
  type AreaSize,
  defaultAreaAppearance,
  type GapAreaCardProps,
  type PaceAreaCardProps,
} from './types';

type Tone = 'positive' | 'negative' | 'accent';
type Readout = {
  value: string | null;
  status: string;
  detail?: string;
  compactStatus?: string;
  tone?: Tone;
};
type AreaPeriod = { month: number; fullLabel: string };
type Plot = Pick<AreaPlotProps, 'data' | 'series' | 'deviation' | 'gap'>;

const chartHeight: Record<AreaSize, number> = { s: 132, m: 186, l: 322 };
const text = textPrimary;
const upColors = { positive: dataGreen, negative: dataRed };
const downColors = { positive: dataRed, negative: dataGreen };

function comparisonTone(
  value: number,
  formatted: string,
  better: NonNullable<AreaCardOptions['better']>,
): Tone {
  if (formatted === '0' || formatted.startsWith('0,')) return 'accent';
  const isAbove = value > 0;
  return isAbove === (better === 'up') ? 'positive' : 'negative';
}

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
  readout: (row: Period) => Readout;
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
  const percentUnit = data.unit.trim() === '%' ? data.unit : '';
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
      readout={({ actual, cumulative, gap }) => {
        if (cumulative === null) {
          return {
            value: null,
            status: actual === null ? 'Нет факта' : 'Нет накопленного факта',
            compactStatus: actual === null ? undefined : 'Нет накопления',
            detail:
              actual === null
                ? undefined
                : 'Факт за месяц есть, накопление недоступно',
          };
        }
        if (gap === null) {
          return {
            value: null,
            status: Number.isFinite(data.annualPlan)
              ? 'Отклонение недоступно'
              : 'Нет годового плана',
            detail: `накоплено ${withUnitText(
              formatNumber(cumulative, valueDigits),
              data.unit,
            )}`,
          };
        }
        const value = wholeDeviation
          ? formatSigned(Math.round(gap))
          : formatSigned(gap, valueDigits);
        const tone = comparisonTone(gap, value, better);
        const status = {
          accent: 'идём по\u00a0плану',
          positive:
            better === 'down' ? 'ниже планового темпа' : 'опережаем план',
          negative:
            better === 'down'
              ? 'выше планового темпа'
              : 'отстаём от\u00a0плана',
        }[tone];
        return {
          value,
          status,
          tone,
          detail: `накоплено ${withUnitText(
            formatNumber(cumulative, valueDigits),
            percentUnit,
          )} из\u00a0${withUnitText(
            formatNumber(data.annualPlan, valueDigits),
            percentUnit,
          )}`,
        };
      }}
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
      readout={({ actual, plan, delta, percent }) => {
        if (actual === null) {
          const planDetail =
            plan === null
              ? undefined
              : `план ${withUnitText(
                  formatNumber(plan, valueDigits),
                  data.unit,
                )}`;
          return {
            value: null,
            status: 'Нет факта',
            compactStatus: planDetail,
            detail: planDetail,
          };
        }
        const value = formatNumber(actual, valueDigits);
        if (delta === null)
          return {
            value,
            status: plan === null ? 'Нет плана' : 'Разница недоступна',
          };
        const difference = formatSigned(delta, valueDigits);
        const absolute = `${withUnitText(
          difference,
          differenceUnit(data.unit),
        )} к\u00a0плану`;
        const tone = comparisonTone(delta, difference, better);
        if (percent === null) return { value, status: absolute, tone };
        return {
          value,
          status: `${formatNumber(Math.round(percent) || 0)}% плана`,
          detail: absolute,
          tone,
        };
      }}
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
