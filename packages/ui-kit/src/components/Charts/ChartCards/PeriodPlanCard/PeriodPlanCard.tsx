import { Button } from '@ui-kit/components/Button';
import {
  BarChart,
  type BarChartSeries,
} from '@ui-kit/components/Charts/BaseCharts/BarChart';
import { chartCardAccents } from '@ui-kit/components/Charts/constants/chartCardAccents';
import { getPlanComparisonTone } from '@ui-kit/components/Charts/model/getPlanComparisonTone';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import {
  CardSkeletonBlock,
  ChartCardState,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { ChartPeriodSelect } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect';
import {
  ChartCardTitle,
  ChartPeriodBadge,
  chartTitleClassName,
} from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import { ChartCardRoot } from '@ui-kit/components/Charts/shared/styles/ChartCardRoot';
import {
  differenceUnit,
  formatNumber,
  formatSigned,
  withNonBreakingSpaces,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';
import { BodyS, BodyXS, H1, H2, TextXS } from '@ui-kit/components/Typography';
import { s } from '@ui-kit/constants';
import { IconArrowRight } from '@ui-kit/icons';
import { dataBlue, dataGray, dataGreen, dataRed } from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import {
  type CSSProperties,
  forwardRef,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  getActual,
  getCurrentIndex,
  getPeriodTitle,
  getSelectedIndex,
  type Tone,
} from './model';
import styles from './PeriodPlanCard.module.css';
import {
  initialPeriodPlanCardAppearance,
  type PeriodPlanCardInputProps,
  type PeriodPlanCardProps,
} from './types';
import { PeriodPlanCardSkeleton } from './ui/PeriodPlanCardSkeleton';

const compactPeriodCount = 6;
const series: BarChartSeries[] = [
  { key: 'actual', label: 'Факт', futureLabel: 'План', color: dataBlue },
];

const toneAccent = { positive: dataGreen, negative: dataRed };

function getTone(
  deviation: number | undefined,
  better?: 'up' | 'down',
  valueDigits?: number,
): Tone {
  if (
    deviation &&
    formatSigned(deviation, valueDigits) === formatSigned(0, valueDigits)
  ) {
    return 'neutral';
  }
  return getPlanComparisonTone(deviation, better) ?? 'neutral';
}

function getCompactStart(length: number, current: number, selected: number) {
  const start = Math.max(0, Math.min(length - compactPeriodCount, current));
  return Math.max(Math.min(start, selected), selected - compactPeriodCount + 1);
}

function Details({
  label,
  actual,
  target,
  deviation,
  completion,
  tone,
  unit,
  valueDigits,
}: {
  label: string;
  actual?: number;
  target: number;
  deviation?: number;
  completion?: number;
  tone: Tone;
  unit: string;
  valueDigits?: number;
}) {
  const rows: { name: string; value: string; tone?: Tone }[] = [
    {
      name: 'Факт',
      value:
        actual == null
          ? 'ещё нет'
          : withUnit(formatNumber(actual, valueDigits), unit),
    },
    { name: 'План', value: withUnit(formatNumber(target, valueDigits), unit) },
  ];
  if (deviation != null) {
    rows.push({
      name: 'Отклонение',
      value: withUnit(
        formatSigned(deviation, valueDigits),
        differenceUnit(unit),
      ),
      tone,
    });
  }
  // Исполнение окрашено, как «108% плана» в S и M.
  if (completion != null)
    rows.push({ name: 'Исполнение', value: `${completion}%`, tone });

  return (
    <table className={styles.detailTable} aria-label="Исполнение плана">
      <thead>
        <tr>
          <th scope="col">
            <BodyXS as="span" bold>
              {label}
            </BodyXS>
          </th>
          <th scope="col">
            <BodyXS as="span" bold>
              Значение
            </BodyXS>
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, value, tone: valueTone }) => (
          <tr key={name}>
            <th scope="row">
              <BodyS as="span">{name}</BodyS>
            </th>
            <td>
              <BodyS
                as="span"
                className={styles.detailValue}
                data-tone={valueTone}
              >
                {value}
              </BodyS>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Карточка показателя со столбчатым графиком факта и линией плана. */
export const PeriodPlanCard = forwardRef<HTMLElement, PeriodPlanCardInputProps>(
  (props, ref) => {
    const {
      size = 's',
      className,
      action,
      accent = 'blue',
      data,
      better,
      headerSelect,
      periodLabel,
      valueDigits,
      stretch,
    } = props;
    const pending = isChartCardPending(props);
    const title = data?.title;
    const currentIndex = data
      ? getCurrentIndex(data.periods, data.currentPeriodId)
      : -1;
    const currentActual = getActual(data?.periods[currentIndex]);
    const currentDeviation =
      !pending && data && currentActual != null
        ? currentActual - data.targetPerPeriod
        : undefined;
    const currentTone = getTone(currentDeviation, better, valueDigits);
    const color =
      currentTone === 'neutral'
        ? chartCardAccents[accent]
        : toneAccent[currentTone];
    const accentVariable: Record<`--${string}`, string> = {
      '--period-plan-accent': color,
    };
    const cardStyle: CSSProperties = { ...accentVariable };

    return (
      <ChartCardRoot
        ref={ref}
        className={mCls(styles.card, className)}
        style={cardStyle}
        cardAccent="var(--period-plan-accent)"
        glow={action ? undefined : 0}
        glowSpace="oklch"
        stretch={stretch}
        aria-label={title}
        data-slot={size}
      >
        <header className={styles.header}>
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
            <div className={styles.headerControl}>
              <ChartPeriodSelect {...headerSelect} />
            </div>
          ) : (
            periodLabel && <ChartPeriodBadge period={periodLabel} />
          )}
        </header>
        {pending ? (
          <ChartCardState loadState={props.loadState} onRetry={props.onRetry}>
            <PeriodPlanCardSkeleton {...props} size={size} />
          </ChartCardState>
        ) : (
          <ReadyPeriodPlanCard
            {...props}
            currentIndex={currentIndex}
            size={size}
          />
        )}
      </ChartCardRoot>
    );
  },
);

PeriodPlanCard.displayName = 'PeriodPlanCard';

function ReadyPeriodPlanCard({
  data,
  better,
  currentIndex,
  size = 's',
  headerSelect,
  action,
  valueDigits,
  appearance: { labels = initialPeriodPlanCardAppearance.labels } = {},
  tooltip,
  selectedPeriodId,
  onSelectedPeriodChange,
  stretch,
}: PeriodPlanCardProps & { currentIndex: number }) {
  const { title, targetPerPeriod, periods } = data;
  const scope = headerSelect?.value;
  const controlled = selectedPeriodId !== undefined;
  const [picked, setPicked] = useState<{
    scope: string | undefined;
    id: string;
  }>();

  const pickedId = picked?.scope === scope ? picked?.id : undefined;
  const hasPickedPeriod =
    pickedId !== undefined && periods.some(({ id }) => id === pickedId);
  useEffect(() => {
    if (picked && !hasPickedPeriod) setPicked(undefined);
  }, [picked, hasPickedPeriod]);

  const uncontrolledId = hasPickedPeriod ? pickedId : undefined;
  const requestedId = controlled ? selectedPeriodId : uncontrolledId;
  const selectedIndex = getSelectedIndex(periods, currentIndex, requestedId);
  const selected = periods[selectedIndex];
  const current = periods[currentIndex];
  const compact = size === 's';
  const detailed = size === 'l';
  const start = compact
    ? getCompactStart(periods.length, currentIndex, selectedIndex)
    : 0;
  const chartData = useMemo(() => {
    const visible = compact
      ? periods.slice(start, start + compactPeriodCount)
      : periods;
    return visible.map((period, index) => {
      const actual = getActual(period);
      const isFuture =
        currentIndex >= 0 && start + index > currentIndex && actual == null;
      return {
        id: period.id,
        label: period.label,
        fullLabel: getPeriodTitle(period),
        isFuture,
        values: { actual: isFuture ? targetPerPeriod : actual },
      };
    });
  }, [compact, currentIndex, periods, start, targetPerPeriod]);

  const choosePeriod = (id: string) => {
    if (id === requestedId) return;
    if (!controlled) setPicked({ scope, id });
    onSelectedPeriodChange?.(id);
  };

  const label = withNonBreakingSpaces(getPeriodTitle(selected));
  const unit = withNonBreakingSpaces(data.unit);
  const formatValue = (point: number) => formatNumber(point, valueDigits);
  const actual = getActual(selected);
  const deviation = actual == null ? undefined : actual - targetPerPeriod;
  const deviationText =
    deviation == null
      ? undefined
      : withNonBreakingSpaces(
          `${withUnit(
            formatSigned(deviation, valueDigits),
            differenceUnit(unit),
          )} к плану`,
        );
  const completion =
    actual != null && targetPerPeriod !== 0
      ? Math.round((actual / targetPerPeriod) * 100)
      : undefined;
  const tone = getTone(deviation, better, valueDigits);
  const metric = formatValue(actual ?? targetPerPeriod);
  const Metric = detailed ? H1 : H2;

  const period = (
    <div className={styles.periodLine}>
      <TextXS as="span">{label}</TextXS>
      {current && current.id !== selected?.id && (
        <button
          className={styles.returnButton}
          type="button"
          onClick={() => choosePeriod(current.id)}
        >
          {withNonBreakingSpaces(
            detailed ? 'к текущему периоду' : 'к текущему',
          )}
        </button>
      )}
    </div>
  );
  const value = (
    <div
      className={styles.valueLine}
      data-has-actual={actual != null || undefined}
    >
      <Metric as="span" bold={false}>
        {metric}
      </Metric>
      <BodyS as="span" className={styles.unit}>
        {actual == null ? `${unit}, план` : unit}
      </BodyS>
    </div>
  );
  const planInfo =
    actual == null ? (
      <TextXS as="span" className={styles.caption}>
        факта ещё нет
      </TextXS>
    ) : (
      completion != null && (
        <TextXS as="span" medium className={styles.caption} data-tone={tone}>
          {withNonBreakingSpaces(`${completion}% плана`)}
        </TextXS>
      )
    );
  const actionButton = action && (
    <Button
      className={styles.openButton}
      aria-label={action.label}
      contentLeft={<IconArrowRight size="xs" aria-hidden="true" />}
      onClick={() => action.onClick()}
      pin="circle-circle"
      size="xs"
      square
      type="button"
      view="accent"
    />
  );
  if (periods.length === 0)
    return (
      <>
        <div className={styles.empty} role="status">
          Нет данных
        </div>
        {actionButton && (
          <footer className={styles.cardFooter}>{actionButton}</footer>
        )}
      </>
    );

  const chart = (
    <div
      className={styles.chartSlot}
      data-size={size}
      data-stretch={stretch || undefined}
    >
      <BarChart
        ariaLabel={title}
        data={chartData}
        series={series}
        height="100%"
        currentId={current?.id}
        selectedId={selected?.id ?? null}
        onSelect={choosePeriod}
        onBoundaryNavigate={
          compact
            ? (direction) => {
                const next =
                  periods[start + (direction < 0 ? -1 : chartData.length)];
                if (next) choosePeriod(next.id);
              }
            : undefined
        }
        reference={{
          value: targetPerPeriod,
          label: compact ? undefined : 'План',
        }}
        barRadius={8}
        barWidth="64%"
        maxBarSize={32}
        minPointSize={4}
        mutedColor={dataGray}
        selectedGlow={0.35}
        mutedOpacity={0.28}
        showValueLabels={labels}
        showGrid={false}
        showYAxis={false}
        tooltip={tooltip}
        formatValue={formatValue}
        formatTooltipValue={(point) => withUnit(formatValue(point), unit)}
      />
    </div>
  );

  return (
    <>
      {compact && (
        <>
          {Number.isFinite(targetPerPeriod) && (
            <div className={styles.planLegend}>
              <TextXS as="span">
                {'План\u00a0'}
                <TextXS as="span" bold className={styles.planLegendValue}>
                  {formatValue(targetPerPeriod)}
                </TextXS>
              </TextXS>
            </div>
          )}
          {chart}
          <div className={styles.compactSummary}>
            {value}
            {actionButton}
            <div className={styles.compactCaption}>
              {period}
              {deviationText && targetPerPeriod === 0 ? (
                <TextXS
                  as="span"
                  medium
                  className={styles.caption}
                  data-tone={tone}
                >
                  {deviationText}
                </TextXS>
              ) : (
                planInfo
              )}
            </div>
          </div>
        </>
      )}
      {detailed && (
        <>
          <div className={styles.detailedSummary}>
            {period}
            {value}
          </div>
          {chart}
          <Details
            label={label}
            actual={actual}
            target={targetPerPeriod}
            deviation={deviation}
            completion={completion}
            tone={tone}
            unit={unit}
            valueDigits={valueDigits}
          />
          {actionButton && (
            <footer className={styles.cardFooter}>{actionButton}</footer>
          )}
        </>
      )}
      {size === 'm' && (
        <div className={styles.sideBySide}>
          {chart}
          <div className={styles.summaryRail}>
            {period}
            {value}
            <div>
              {planInfo}
              {deviationText && (
                <TextXS className={styles.caption}>{deviationText}</TextXS>
              )}
            </div>
            {actionButton && (
              <footer className={styles.cardFooter}>{actionButton}</footer>
            )}
          </div>
        </div>
      )}
    </>
  );
}
