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
} from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import { useStretchSize } from '@ui-kit/components/Charts/shared/useStretchSize';
import {
  differenceUnit,
  formatNumber as format,
  formatSigned as signed,
  relativeChange,
  withNonBreakingSpaces as nbsp,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';
import { s } from '@ui-kit/constants';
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
import {
  forwardRef,
  type NamedExoticComponent,
  type ReactNode,
  type RefAttributes,
  useEffect,
  useState,
} from 'react';

import { resolveKpiLayout } from './layout';
import {
  ArrowIcon,
  Body,
  Caption,
  Card,
  CompactHeaderSlot,
  CompactPeriodBadge,
  CompactSummary,
  CompactTitle,
  DifferenceArrow,
  DifferenceCaption,
  DifferenceRow,
  DifferenceUnit,
  Emphasis,
  Footer,
  Header,
  kpiCardHeight,
  kpiCardWidth,
  NoData,
  Open,
  Percent,
  PlanPercent,
  Subtitle,
  SummaryText,
  Title,
  Unit,
  Value,
  ValueRow,
} from './styled';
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
    <ArrowIcon
      width={size}
      height={size}
      viewBox="0 0 16 16"
      aria-hidden="true"
      $up={up}
    >
      <path
        d={diagonal ? 'M4 12 12 4M6 4h6v6' : 'M8 13V3M4 7l4-4 4 4'}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </ArrowIcon>
  );
}

const chartGlow = 0.35;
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
      <DifferenceArrow
        $color={differenceColor}
        $top={large && largeValueSize < 56 ? s.x2 : s.x3}
      >
        <Arrow up={difference >= 0} diagonal size={large ? 18 : 14} />
      </DifferenceArrow>
    );

  const numberAt = (
    fontSize: number,
    lineHeight: number,
    large?: boolean,
    arrow?: ReactNode,
  ) => (
    <Value $size={fontSize} $lineHeight={lineHeight}>
      {numberText}
      {(unitText || arrow) && (
        <Unit $large={large} $percent={isPercent && !(plan != null && compact)}>
          {arrow}
          {unitText}
        </Unit>
      )}
    </Value>
  );
  const number =
    actual == null ? (
      <NoData $compact={compact}>Нет данных</NoData>
    ) : (
      numberAt(compact ? 28 : 40, compact ? 34 : 46)
    );
  const openButton = action && (
    <Open
      type="button"
      aria-label={action.label}
      onClick={() => action.onClick()}
      $compact={compact}
      $color={color}
      $glow={actual == null ? 0 : 0.6}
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
    </Open>
  );

  const cardProps = {
    className,
    $compact: compact,
    $hasPeriodSelect: Boolean(headerSelect),
    $color: pending ? dataGray : color,
    $glow: pending || actual == null ? 0 : undefined,
    $stretch: stretch,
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
      as={compact ? CompactTitle : Title}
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
    <Header $compact>
      {heading}
      {skeletonHeading && (
        <CompactHeaderSlot $grow>{skeletonHeading}</CompactHeaderSlot>
      )}
      {!pending && openButton}
      {periodSelect ? (
        <CompactHeaderSlot>{periodSelect}</CompactHeaderSlot>
      ) : (
        headerPeriod && <CompactPeriodBadge period={headerPeriod} />
      )}
    </Header>
  ) : (
    <Header>
      {heading}
      {skeletonHeading}
      {periodSelect ||
        (headerPeriod && <ChartPeriodBadge period={headerPeriod} />)}
    </Header>
  );

  if (pending) {
    return (
      <Card {...cardProps} aria-label={title}>
        {header}
        <ChartCardState
          compact={compact}
          loadState={props.loadState}
          onRetry={props.onRetry}
        >
          <KpiCardSkeleton {...props} />
        </ChartCardState>
      </Card>
    );
  }

  if (compact) {
    let caption: ReactNode = nbsp(subtitle ?? note ?? '');
    if (compare) {
      caption =
        spark && relative ? (
          <>
            <Percent $color={differenceColor}>
              <Arrow up={difference >= 0} size={13} />
              {relative}
            </Percent>{' '}
            {nbsp(compare.label)}
          </>
        ) : (
          differenceLabel
        );
    }

    // При единице «%» и плане 100 доля плана равна самому числу, второй раз её не пишем.
    const planShare = plan != null && !(isPercent && plan === 100) && (
      <PlanPercent $color={planColor}>{format(share * 100, 0)}%</PlanPercent>
    );

    return (
      <Card {...cardProps}>
        {header}
        <CompactSummary>
          <SummaryText>
            <ValueRow>
              {number}
              {relative && !spark && (
                <Percent $color={differenceColor} $large>
                  <Arrow up={difference >= 0} />
                  {relative}
                </Percent>
              )}
              {planShare}
            </ValueRow>
            {plan == null && <Caption>{caption}</Caption>}
          </SummaryText>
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
        </CompactSummary>
        {plan != null && <DotProgress {...progressProps} />}
      </Card>
    );
  }

  let foot: ReactNode = note && nbsp(note);
  if (compare && bare !== 'delta') {
    foot = (
      <>
        {relative && (
          <>
            <Emphasis $color={differenceColor}>{relative}</Emphasis>{' '}
          </>
        )}
        {differenceLabel}
      </>
    );
  }
  if (plan != null) {
    foot = (
      <>
        <Emphasis $color={planColor}>
          {format(share * 100, 0)}%{'\u00a0'}плана
        </Emphasis>
        {' из\u00a0'}
        {planText}
        {pace != null && `, по\u00a0темпу\u00a0${format(pace * 100, 0)}%`}
      </>
    );
  }
  if (actual == null) foot = null;

  return (
    <Card {...cardProps}>
      {header}
      <Subtitle>{subtitle && nbsp(subtitle)}</Subtitle>
      {actual != null && bare !== 'big' && (
        <ValueRow>
          {numberAt(40, 46, false, bare !== 'delta' && compareArrow(false))}
        </ValueRow>
      )}
      <Body ref={spark ? setSparkBody : undefined}>
        {actual == null && number}
        {bare === 'big' && (
          <ValueRow>
            {numberAt(
              largeValueSize,
              largeValueSize + 4,
              true,
              compareArrow(true),
            )}
          </ValueRow>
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
            <DifferenceRow $color={differenceColor}>
              <Arrow up={difference >= 0} diagonal size={20} />
              <Value as="span" $size={28} $lineHeight={32}>
                {signed(difference, valueDigits)}
              </Value>
              <DifferenceUnit>{deltaUnit}</DifferenceUnit>
            </DifferenceRow>
            <DifferenceCaption>
              {relative && (
                <>
                  <Emphasis $color={differenceColor}>{relative}</Emphasis>{' '}
                </>
              )}
              {nbsp(compare.label)}
            </DifferenceCaption>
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
      </Body>
      <Footer>
        <span>{foot}</span>
        {openButton}
      </Footer>
    </Card>
  );
});

KpiCard.displayName = 'KpiCard';
