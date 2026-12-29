import { chartCardAccents as accents } from '@ui-kit/components/Charts/constants/chartCardAccents';
import { getPlanComparisonTone } from '@ui-kit/components/Charts/model/getPlanComparisonTone';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import {
  CardSkeletonHeading,
  ChartCardState,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { ChartPeriodSelect } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect';
import {
  ChartCardTitle,
  ChartPeriodBadge,
  chartTitleClassName,
} from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import {
  type ChartCardGlowSpace,
  ChartCardRoot,
} from '@ui-kit/components/Charts/shared/styles/ChartCardRoot';
import { chartPointerFocusClassName } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import { useStretchSize } from '@ui-kit/components/Charts/shared/useStretchSize';
import {
  differenceUnit,
  formatNumber as format,
  formatSigned as signed,
  relativeChange,
  withNonBreakingSpaces as nbsp,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';
import {
  dataGray,
  dataGreen,
  dataOrange,
  dataRed,
  surfaceTransparentSecondary,
  textNegative,
  textPositive,
  textPrimary,
  textSecondary,
  textTertiary,
  textWarning,
} from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import {
  forwardRef,
  type NamedExoticComponent,
  type ReactNode,
  type RefAttributes,
  useEffect,
  useState,
} from 'react';

import { kpiCardHeight, kpiCardWidth, openGlow } from './constants';
import { cssVariables } from './cssVariables';
import styles from './KpiCard.module.css';
import { resolveKpiLayout } from './layout';
import type { KpiCardInputProps } from './types';
import { KpiCardSkeleton } from './ui/KpiCardSkeleton';
import {
  CompareBars,
  DotColumns,
  DotProgress,
  MiniSpark,
  TrendArea,
  TrendBar,
} from './ui/KpiIndicators';

const tone = {
  positive: textPositive,
  warning: textWarning,
  negative: textNegative,
  neutral: textSecondary,
};

const toneAccent = {
  positive: dataGreen,
  warning: dataOrange,
  negative: dataRed,
};

function getPlanTone(
  share: number,
  expected: number | undefined,
  better: KpiCardInputProps['better'],
): keyof typeof tone {
  const deviation = share - (expected ?? 1);
  const comparisonTone = getPlanComparisonTone(deviation, better);
  if (comparisonTone !== 'negative') return comparisonTone ?? 'neutral';
  if (expected == null) return better === 'down' ? 'negative' : 'neutral';
  return Math.abs(deviation) <= 0.1 + Number.EPSILON ? 'warning' : 'negative';
}

function Arrow({
  up,
  diagonal,
  size = 14,
}: {
  up: boolean;
  diagonal?: boolean;
  size?: number;
}) {
  return (
    <svg
      className={mCls(styles.arrowIcon, !up && styles.down)}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path
        d={diagonal ? 'M4 12 12 4M6 4h6v6' : 'M8 13V3M4 7l4-4 4 4'}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const valueSize = (fontSize: number, lineHeight: number) =>
  cssVariables({
    '--kpi-value-size': `${fontSize}px`,
    '--kpi-value-line-height': `${lineHeight}px`,
  });

const chartGlow = 0.35;
const glowSpace: ChartCardGlowSpace = 'oklch';
const pointRing = 'var(--chart-card-point-ring)';

export const KpiCard: NamedExoticComponent<
  KpiCardInputProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, KpiCardInputProps>((props, ref) => {
  const {
    className,
    size = 's',
    title,
    subtitle,
    value,
    unit = '',
    valueDigits,
    compare: comparison,
    better,
    series,
    sparkShape = 'line',
    plan: target,
    expected,
    note,
    accent = 'blue',
    periodLabel,
    headerSelect,
    layout = 'plain',
    action,
    stretch = false,
  } = props;
  const pending = isChartCardPending(props);
  const { compact, actual, compare, plan, spark, bare } = resolveKpiLayout({
    size,
    value,
    compare: comparison,
    plan: target,
    series,
    layout,
  });
  const [rootRef, cardWidth, cardHeight] = useStretchSize(
    { width: kpiCardWidth, height: kpiCardHeight(compact) },
    stretch,
    ref,
  );
  // Добавку высоты растянутой карточки забирает мини-график, текст не растёт.
  const extraHeight = Math.max(0, cardHeight - kpiCardHeight(compact));
  const [sparkBody, setSparkBody] = useState<HTMLDivElement | null>(null);
  const [sparkBodyHeight, setSparkBodyHeight] = useState<number>();
  const maxSparkHeight = 64 + extraHeight;
  const sparkHeight = Math.min(
    maxSparkHeight,
    sparkBodyHeight ?? maxSparkHeight,
  );

  useEffect(() => {
    if (!sparkBody || typeof ResizeObserver === 'undefined') return undefined;
    // Подпись и нижняя строка могут занимать больше одной строки.
    const update = () => setSparkBodyHeight(sparkBody.clientHeight);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(sparkBody);
    return () => observer.disconnect();
  }, [sparkBody]);

  const headerPeriod = periodLabel;
  const share = plan == null ? 0 : (actual ?? 0) / plan;
  const pace =
    expected != null && Number.isFinite(expected)
      ? Math.min(1, Math.max(0, expected))
      : undefined;
  const planState = getPlanTone(share, pace, better);
  const planColor = planState === 'neutral' ? textPrimary : tone[planState];
  const difference = compare ? (actual ?? 0) - compare.base : 0;
  let compareState: keyof typeof tone = 'neutral';
  if (better && difference !== 0) {
    const increases = difference > 0;
    compareState = increases === (better === 'up') ? 'positive' : 'negative';
  }
  const differenceColor = tone[compareState];
  const differenceTone = cssVariables({ '--kpi-tone': differenceColor });
  const state = plan == null ? compareState : planState;
  const selectedColor =
    state === 'neutral' ? accents[accent] : toneAccent[state];
  const color = actual == null ? dataGray : selectedColor;
  const relativePercent = compare
    ? relativeChange(difference, compare.base)
    : null;
  const relative =
    relativePercent === null ? undefined : `${signed(relativePercent, 1)}%`;
  const isPercent = unit.trim() === '%';
  const deltaUnit = differenceUnit(unit);
  const differenceLabel = compare
    ? nbsp(
        `${withUnit(signed(difference, valueDigits), deltaUnit)} ${
          compare.label
        }`,
      )
    : '';
  const numberText = format(actual ?? 0, valueDigits);
  const planDigits = isPercent || !Number.isInteger(plan) ? valueDigits : 0;
  const planText = plan == null ? '' : withUnit(format(plan, planDigits), unit);
  const unitText = plan != null && compact ? `из ${planText}` : unit;
  const largeValueSize = numberText.replace(/\D/g, '').length <= 4 ? 56 : 44;
  const innerWidth = cardWidth - 32;

  // Стрелка сравнения в S стоит над единицей, у верхнего края цифр.
  const compareArrow = (large: boolean) =>
    compare && (
      <span
        className={mCls(
          styles.differenceArrow,
          large && largeValueSize < 56 && styles.raised,
        )}
        style={differenceTone}
      >
        <Arrow up={difference >= 0} diagonal size={large ? 18 : 14} />
      </span>
    );

  const numberAt = (
    fontSize: number,
    lineHeight: number,
    large?: boolean,
    arrow?: ReactNode,
  ) => (
    <div className={styles.value} style={valueSize(fontSize, lineHeight)}>
      {numberText}
      {(unitText || arrow) && (
        <span
          className={mCls(
            styles.unit,
            large && styles.large,
            isPercent && !(plan != null && compact) && styles.percentUnit,
          )}
        >
          {arrow}
          {unitText}
        </span>
      )}
    </div>
  );
  const number =
    actual == null ? (
      <div className={mCls(styles.noData, compact && styles.compact)}>
        Нет данных
      </div>
    ) : (
      numberAt(compact ? 28 : 40, compact ? 34 : 46)
    );
  const openButtonGlow = actual == null ? 0 : openGlow;
  const openButton = action && (
    <button
      type="button"
      className={mCls(
        styles.open,
        compact && styles.compact,
        !compact && openButtonGlow > 0 && styles.glowing,
      )}
      style={cssVariables({ '--kpi-tone': color })}
      aria-label={action.label}
      onClick={() => action.onClick()}
    >
      {compact ? (
        <Arrow up diagonal />
      ) : (
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M3 8h10M9 4l4 4-4 4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );

  const cardProps = {
    className: mCls(
      styles.card,
      chartPointerFocusClassName,
      headerSelect && styles.withSelect,
      className,
    ),
    'data-slot': size,
    cardAccent: pending ? dataGray : color,
    glow: pending || actual == null ? 0 : undefined,
    glowSpace,
    stretch,
    ref: rootRef,
  };
  const progressProps = {
    share,
    color,
    track: surfaceTransparentSecondary,
    glow: chartGlow,
    width: innerWidth,
    expected: pace,
    tick: textSecondary,
  };

  const heading = title && (
    <ChartCardTitle
      // Шрифт XS меньше при той же ширине карточки: обрезку по словам нужно
      // пересчитать, а она следит только за шириной. Новый узел пересчитывает
      // её, как раньше смена компонента заголовка
      key={compact ? 'compact' : 'regular'}
      as="h4"
      className={mCls(
        chartTitleClassName,
        styles.title,
        compact && styles.compact,
      )}
      text={title}
      titleLines={props.titleLines}
      titleTooltipProps={props.titleTooltipProps}
    />
  );
  const skeletonHeading = !title && props.loadState === 'loading' && (
    <CardSkeletonHeading compact={compact} />
  );
  const periodSelect = headerSelect && <ChartPeriodSelect {...headerSelect} />;
  const header = compact ? (
    <header className={mCls(styles.header, styles.compact)}>
      {heading}
      {skeletonHeading && (
        <div className={mCls(styles.headerSlot, styles.grow)}>
          {skeletonHeading}
        </div>
      )}
      {!pending && openButton}
      {periodSelect ? (
        <div className={styles.headerSlot}>{periodSelect}</div>
      ) : (
        headerPeriod && (
          <ChartPeriodBadge
            className={styles.compactBadge}
            period={headerPeriod}
          />
        )
      )}
    </header>
  ) : (
    <header className={styles.header}>
      {heading}
      {skeletonHeading}
      {periodSelect ||
        (headerPeriod && <ChartPeriodBadge period={headerPeriod} />)}
    </header>
  );

  if (pending) {
    return (
      <ChartCardRoot {...cardProps} aria-label={title}>
        {header}
        <ChartCardState
          compact={compact}
          loadState={props.loadState}
          onRetry={props.onRetry}
        >
          <KpiCardSkeleton {...props} />
        </ChartCardState>
      </ChartCardRoot>
    );
  }

  if (compact) {
    let caption: ReactNode = nbsp(subtitle ?? note ?? '');
    if (compare) {
      caption =
        spark && relative ? (
          <>
            <span className={styles.percent} style={differenceTone}>
              <Arrow up={difference >= 0} size={13} />
              {relative}
            </span>{' '}
            {nbsp(compare.label)}
          </>
        ) : (
          differenceLabel
        );
    }

    // При единице «%» и плане 100 доля плана равна самому числу, второй раз её не пишем.
    const planShare = plan != null && !(isPercent && plan === 100) && (
      <span
        className={styles.planPercent}
        style={cssVariables({ '--kpi-tone': planColor })}
      >
        {format(share * 100, 0)}%
      </span>
    );

    return (
      <ChartCardRoot {...cardProps}>
        {header}
        <div className={styles.compactSummary}>
          <div className={styles.summaryText}>
            <div className={styles.valueRow}>
              {number}
              {relative && !spark && (
                <span
                  className={mCls(styles.percent, styles.large)}
                  style={differenceTone}
                >
                  <Arrow up={difference >= 0} />
                  {relative}
                </span>
              )}
              {planShare}
            </div>
            {plan == null && <p className={styles.caption}>{caption}</p>}
          </div>
          {spark &&
            (sparkShape === 'columns' ? (
              <DotColumns
                series={spark}
                color={color}
                glow={chartGlow}
                extraHeight={extraHeight}
              />
            ) : (
              <MiniSpark
                series={spark}
                color={color}
                ring={pointRing}
                shape={sparkShape}
                extraHeight={extraHeight}
              />
            ))}
        </div>
        {plan != null && <DotProgress {...progressProps} />}
      </ChartCardRoot>
    );
  }

  let foot: ReactNode = note && nbsp(note);
  if (compare && bare !== 'delta') {
    foot = (
      <>
        {relative && (
          <>
            <b className={styles.emphasis} style={differenceTone}>
              {relative}
            </b>{' '}
          </>
        )}
        {differenceLabel}
      </>
    );
  }
  if (plan != null) {
    foot = (
      <>
        <b
          className={styles.emphasis}
          style={cssVariables({ '--kpi-tone': planColor })}
        >
          {format(share * 100, 0)}%{'\u00a0'}плана
        </b>
        {' из\u00a0'}
        {planText}
        {pace != null && `, по\u00a0темпу\u00a0${format(pace * 100, 0)}%`}
      </>
    );
  }
  if (actual == null) foot = null;

  return (
    <ChartCardRoot {...cardProps}>
      {header}
      <p className={mCls(styles.caption, styles.subtitle)}>
        {subtitle && nbsp(subtitle)}
      </p>
      {actual != null && bare !== 'big' && (
        <div className={styles.valueRow}>
          {numberAt(40, 46, false, bare !== 'delta' && compareArrow(false))}
        </div>
      )}
      <div className={styles.body} ref={spark ? setSparkBody : undefined}>
        {actual == null && number}
        {bare === 'big' && (
          <div className={styles.valueRow}>
            {numberAt(
              largeValueSize,
              largeValueSize + 4,
              true,
              compareArrow(true),
            )}
          </div>
        )}
        {bare === 'bars' && compare && actual != null && (
          <CompareBars
            rows={[
              {
                label: 'Сейчас',
                value: actual,
                text: withUnit(format(actual, valueDigits), unit),
                color,
              },
              {
                label: 'База',
                value: compare.base,
                text: withUnit(format(compare.base, valueDigits), unit),
                color: textTertiary,
              },
            ]}
            width={innerWidth}
          />
        )}
        {bare === 'delta' && compare && (
          <div>
            <div className={styles.differenceRow} style={differenceTone}>
              <Arrow up={difference >= 0} diagonal size={20} />
              <span className={styles.value} style={valueSize(28, 32)}>
                {signed(difference, valueDigits)}
              </span>
              <span className={styles.differenceUnit}>{deltaUnit}</span>
            </div>
            <p className={mCls(styles.caption, styles.differenceCaption)}>
              {relative && (
                <>
                  <b className={styles.emphasis} style={differenceTone}>
                    {relative}
                  </b>{' '}
                </>
              )}
              {nbsp(compare.label)}
            </p>
          </div>
        )}
        {spark && (
          <TrendArea
            series={spark}
            color={color}
            ring={pointRing}
            glow={chartGlow}
            width={innerWidth}
            height={sparkHeight}
          />
        )}
        {plan != null && <TrendBar {...progressProps} ring={pointRing} />}
      </div>
      <footer className={styles.footer}>
        <span>{foot}</span>
        {openButton}
      </footer>
    </ChartCardRoot>
  );
});

KpiCard.displayName = 'KpiCard';
