import { Button } from '@ui-kit/components/Button';
import {
  type ChartCardAccent,
  chartCardAccents,
} from '@ui-kit/components/Charts/constants/chartCardAccents';
import { getPlanComparisonTone } from '@ui-kit/components/Charts/model/getPlanComparisonTone';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import {
  CardSkeletonBlock,
  CardSkeletonPlot,
  ChartCardState,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { ChartPeriodSelect } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect';
import {
  ChartCardTitle,
  ChartPeriodBadge,
  chartTitleClassName,
} from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import { TruncatedText } from '@ui-kit/components/Charts/shared/ChartText/TruncatedText';
import { ChartCardRoot } from '@ui-kit/components/Charts/shared/styles/ChartCardRoot';
import { chartPointerFocusClassName } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import {
  differenceUnit,
  withUnit as withUnitText,
} from '@ui-kit/components/Charts/utils/numberFormat';
import { s } from '@ui-kit/constants';
import { IconArrowRight } from '@ui-kit/icons';
import {
  dataBlue,
  dataBlueTransparentHover,
  dataGreen,
  dataGreenTransparentHover,
  dataRed,
  dataRedTransparentHover,
  textPrimary,
} from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import { type CSSProperties, forwardRef, useMemo, useState } from 'react';

import styles from './AreaPlanCard.module.css';
import { chartHeight } from './constants';
import {
  buildGapRows,
  buildPaceRows,
  type GapAreaRow,
  type PaceAreaRow,
} from './model/plan';
import {
  type AreaReadout,
  getGapReadout,
  getPaceReadout,
} from './model/readout';
import {
  type AreaPlanCardInputProps,
  type AreaPlanCardOptions,
  type GapAreaCardProps,
  type PaceAreaCardProps,
} from './types';
import { AreaPlot, type AreaPlotProps } from './ui/AreaPlot';

type CssVariables = Record<`--${string}`, string>;
type AreaPeriod = { month: number; fullLabel: string };
type Plot = Pick<AreaPlotProps, 'data' | 'series' | 'deviation' | 'gap'>;

const text = textPrimary;
const upColors = { positive: dataGreen, negative: dataRed };
const downColors = { positive: dataRed, negative: dataGreen };
const neutralColors = { positive: dataBlue, negative: dataBlue };

function deviationColors(better: AreaPlanCardOptions['better']) {
  if (!better) return neutralColors;
  return better === 'down' ? downColors : upColors;
}

// Узкие заливки между планом и фактом. Прозрачные токены данных в тёмных темах
// ярче и плотнее, чем основной цвет с прозрачностью, и заливку видно на тёмном
// фоне. В светлых темах вид почти прежний.
const upFills = {
  positive: dataGreenTransparentHover,
  negative: dataRedTransparentHover,
};
const downFills = {
  positive: dataRedTransparentHover,
  negative: dataGreenTransparentHover,
};
const neutralFills = {
  positive: dataBlueTransparentHover,
  negative: dataBlueTransparentHover,
};

function deviationFills(better: AreaPlanCardOptions['better']) {
  if (!better) return neutralFills;
  return better === 'down' ? downFills : upFills;
}

/** Цвет оценки плана, а без оценки — цвет семейства карточки. */
function accentStyle(
  accent: ChartCardAccent = 'blue',
  comparisonColor?: string,
): CSSProperties {
  const variables: CssVariables = {
    '--area-accent': comparisonColor ?? chartCardAccents[accent],
  };
  return variables;
}

function AreaCard<Period extends AreaPeriod>({
  size = 's',
  action,
  headerSelect,
  title,
  unit,
  year,
  currentMonth,
  rows,
  plot,
  empty,
  readout,
}: AreaPlanCardOptions & {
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
  const compact = size === 's';
  const {
    value,
    status,
    detail,
    compactStatus = status,
    tone,
  } = readout(selected);
  return (
    <div className={styles.body}>
      {plot ? (
        <div
          className={styles.plot}
          role="slider"
          tabIndex={0}
          aria-label="Месяц графика"
          aria-valuemin={1}
          aria-valuemax={rows.length}
          aria-valuenow={selected.month}
          aria-valuetext={[
            selected.fullLabel,
            value === null ? undefined : withUnitText(value, unit),
            status,
            detail,
          ]
            .filter(Boolean)
            .join(', ')}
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
            compact={compact}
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
        <div className={mCls(styles.plot, styles.empty)}>{empty}</div>
      )}
      {/* В разметке только сводка своего размера: скрытая стилями вторая
          попадала в текст карточки, и статус читался дважды подряд */}
      <div className={styles.readout}>
        {!compact && (
          <TruncatedText
            className={styles.period}
            text={`${selected.fullLabel} ${year}`}
          />
        )}
        <div className={styles.value}>
          <TruncatedText
            text={value ?? '—'}
            tooltip={value === null ? '—' : withUnitText(value, unit)}
          />
          {value !== null && unit && (
            <TruncatedText as="small" text={withUnitText('', unit)} />
          )}
        </div>
        {compact ? (
          <span className={mCls(styles.status, styles.compactStatus)}>
            <span>{selected.fullLabel}</span>{' '}
            <span data-tone={tone}>{compactStatus}</span>
          </span>
        ) : (
          <TruncatedText
            className={styles.status}
            data-tone={tone}
            text={status}
            lines={2}
          />
        )}
        {!compact && detail && (
          <TruncatedText className={styles.detail} text={detail} />
        )}
      </div>
      {action && (
        <Button
          className={styles.open}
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
  );
}

function PaceAreaCard({
  data,
  wholeDeviation = false,
  valueDigits,
  better,
  rows,
  ...options
}: PaceAreaCardProps & { rows: PaceAreaRow[] }) {
  const chartData = useMemo(
    () => rows.map(({ label, gap }) => ({ label, gap })),
    [rows],
  );
  const colors = deviationColors(better);
  const plot: Plot | null = rows.some(({ gap }) => gap !== null)
    ? {
        data: chartData,
        series: [
          { key: 'gap', label: 'Отклонение от темпа', color: colors.positive },
        ],
        deviation: { ...colors, ...(better && { matched: dataGreen }) },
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
      empty="Нет данных"
      readout={(row) =>
        getPaceReadout(row, data, wholeDeviation, valueDigits, better)
      }
    />
  );
}

function GapAreaCard({
  data,
  valueDigits,
  better,
  rows,
  ...options
}: GapAreaCardProps & { rows: GapAreaRow[] }) {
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
          ...deviationColors(better),
          ...(better && { matched: dataGreen }),
          fills: deviationFills(better),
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
      empty="Нет данных"
      readout={(row) => getGapReadout(row, data.unit, valueDigits, better)}
    />
  );
}

export const AreaPlanCard = forwardRef<HTMLElement, AreaPlanCardInputProps>(
  (props, ref) => {
    const {
      size = 's',
      className,
      accent,
      headerSelect,
      periodLabel,
      data,
      stretch,
    } = props;
    const pace = props.variant === 'pace' ? props.data : undefined;
    const gap = props.variant === 'gap' ? props.data : undefined;
    const paceRows = useMemo(() => (pace ? buildPaceRows(pace) : []), [pace]);
    const gapRows = useMemo(() => (gap ? buildGapRows(gap) : []), [gap]);
    const pending = isChartCardPending(props);
    const currentMonth = data?.currentMonth;
    const deviation =
      props.variant === 'pace'
        ? paceRows.find(({ month }) => month === currentMonth)?.gap
        : gapRows.find(({ month }) => month === currentMonth)?.delta;
    const tone = pending
      ? undefined
      : getPlanComparisonTone(deviation, props.better);
    const comparisonColor = tone && (tone === 'positive' ? dataGreen : dataRed);
    const title = data?.title;
    const period = periodLabel ?? (data ? String(data.year) : undefined);
    let body;
    if (pending) {
      body = (
        <ChartCardState loadState={props.loadState} onRetry={props.onRetry}>
          <div className={styles.body}>
            <div className={styles.plot}>
              <CardSkeletonPlot
                data-chart-placeholder="plot"
                width="100%"
                height={chartHeight[size]}
              />
            </div>
            <div className={styles.readout} data-chart-placeholder="summary">
              <CardSkeletonBlock
                width={size === 's' ? '42%' : '70%'}
                height={size === 's' ? s.x16 : s.x20}
              />
            </div>
          </div>
        </ChartCardState>
      );
    } else {
      body =
        props.variant === 'pace' ? (
          <PaceAreaCard {...props} rows={paceRows} />
        ) : (
          <GapAreaCard {...props} rows={gapRows} />
        );
    }
    return (
      <ChartCardRoot
        ref={ref}
        className={mCls(styles.card, chartPointerFocusClassName, className)}
        style={accentStyle(accent, comparisonColor)}
        cardAccent="var(--area-accent)"
        stretch={stretch}
        aria-label={title}
        data-slot={size}
        data-period-select={headerSelect !== undefined || undefined}
      >
        <header className={styles.head}>
          {title !== undefined && (
            <ChartCardTitle
              as="h4"
              className={mCls(chartTitleClassName, styles.title)}
              text={size === 's' ? (data?.shortTitle ?? title) : title}
              fullText={title}
              titleLines={props.titleLines}
              titleTooltipProps={props.titleTooltipProps}
            />
          )}
          {title === undefined && props.loadState === 'loading' && (
            <CardSkeletonBlock
              aria-hidden="true"
              data-chart-placeholder="title"
              width="58%"
              height={s.x10}
            />
          )}
          {headerSelect ? (
            <ChartPeriodSelect {...headerSelect} />
          ) : (
            period && <ChartPeriodBadge period={period} />
          )}
        </header>
        {body}
      </ChartCardRoot>
    );
  },
);

AreaPlanCard.displayName = 'AreaPlanCard';
