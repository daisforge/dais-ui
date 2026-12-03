import { chartCardAccents as accents } from '@ui-kit/components/Charts/constants/chartCardAccents';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import { ChartCardState } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { ChartPeriodSelect } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect';
import { cardGlowPercent } from '@ui-kit/components/Charts/shared/styles/cardGlow';
import {
  differenceUnit,
  relativeChange,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';
import {
  surfaceSolidCard,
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
  CompactSummary,
  DifferenceArrow,
  DifferenceCaption,
  DifferenceRow,
  DifferenceUnit,
  Emphasis,
  Footer,
  Header,
  NoData,
  Open,
  Percent,
  Period,
  PlanPercent,
  Subtitle,
  SummaryText,
  Title,
  Unit,
  Value,
  ValueRow,
} from './styled';
import type { KpiCardInputProps, KpiCardProps } from './types';
import { KpiCardSkeleton } from './ui/KpiCardSkeleton';
import {
  CompareBars,
  DotColumns,
  DotProgress,
  MiniSpark,
  TrendArea,
  TrendBar,
} from './ui/KpiIndicators';
import {
  formatKpiDifference as signed,
  formatKpiNumber as format,
} from './utils/format';

const tone = {
  positive: textPositive,
  warning: textWarning,
  negative: textNegative,
  neutral: textSecondary,
};

const toneAccent = {
  positive: accents.green,
  warning: accents.orange,
  negative: accents.red,
};

function getPlanTone(share: number, expected?: number): keyof typeof tone {
  if (expected == null) return share >= 1 ? 'positive' : 'neutral';
  if (share >= expected) return 'positive';
  return expected - share <= 0.1 ? 'warning' : 'negative';
}

function useAnimatedValue(target: number, motion: boolean) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!motion) return undefined;
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.max(0, Math.min(1, (now - start) / 900));
      setShown(target * (1 - (1 - elapsed) ** 3));
      if (elapsed < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, motion]);
  return motion ? shown : target;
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

const defaultWidth = 250;

export const KpiCard: NamedExoticComponent<
  KpiCardInputProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, KpiCardInputProps>((props, ref) => {
  if (isChartCardPending(props)) {
    const {
      className,
      size = 's',
      cardRadius,
      width = defaultWidth,
      title,
      accent = 'blue',
      cardGlow,
      loadState,
      onRetry,
    } = props;
    const compact = size === 'xs';
    return (
      <Card
        className={className}
        aria-label={title}
        $compact={compact}
        $hasPeriodSelect={false}
        $width={width}
        $radius={cardRadius}
        $color={accents[cardGlow === undefined ? 'gray' : accent]}
        $glow={cardGlow === undefined ? 0 : cardGlowPercent(cardGlow)}
        ref={ref}
      >
        <ChartCardState
          compact={compact}
          loadState={loadState}
          onRetry={onRetry}
        >
          <KpiCardSkeleton {...props} />
        </ChartCardState>
      </Card>
    );
  }

  return <ReadyKpiCard {...props} ref={ref} />;
});

const ReadyKpiCard = forwardRef<HTMLElement, KpiCardProps>(
  (
    {
      className,
      size = 's',
      title,
      subtitle,
      value,
      unit = '',
      digits: precision = 0,
      valueDigits,
      compare: comparison,
      better,
      series,
      sparkShape = 'line',
      plan: target,
      expected,
      note,
      accent = 'blue',
      toneColor = false,
      period,
      periodLabel,
      headerSelect,
      glow = 0.35,
      cardGlow,
      buttonGlow = 0.6,
      pointGlow = 0.15,
      fill = 0.15,
      cardRadius,
      width = defaultWidth,
      motion = false,
      noChart = 'plain',
      onOpen,
      onPeriodClick,
    },
    ref,
  ) => {
    const { compact, actual, compare, plan, spark, bare } = resolveKpiLayout({
      size,
      value,
      compare: comparison,
      plan: target,
      series,
      noChart,
    });
    const headerPeriod = periodLabel ?? period;
    const digits = Math.max(0, Math.min(20, Math.trunc(precision) || 0));
    const share = plan == null ? 0 : (actual ?? 0) / plan;
    const pace =
      expected != null && Number.isFinite(expected)
        ? Math.min(1, Math.max(0, expected))
        : undefined;
    const planState = getPlanTone(share, pace);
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
      toneColor && state !== 'neutral' ? toneAccent[state] : accents[accent];
    const color = actual == null ? accents.gray : selectedColor;
    const relativePercent = compare
      ? relativeChange(difference, compare.base)
      : null;
    const relative =
      relativePercent === null ? undefined : `${signed(relativePercent, 1)}%`;
    const isPercent = unit.trim() === '%';
    const deltaUnit = differenceUnit(unit);
    const differenceLabel = compare
      ? `${withUnit(signed(difference, digits, valueDigits), deltaUnit)} ${
          compare.label
        }`
      : '';
    const shown = useAnimatedValue(actual ?? 0, motion && actual != null);
    const numberText = format(shown, digits, valueDigits);
    const planText =
      plan == null ? '' : withUnit(format(plan, digits, valueDigits), unit);
    const unitText = plan != null && compact ? `из ${planText}` : unit;
    const largeValueSize = numberText.replace(/\D/g, '').length <= 4 ? 56 : 44;
    const innerWidth = Math.max(1, width - 32);

    const numberAt = (
      fontSize: number,
      lineHeight: number,
      large?: boolean,
    ) => (
      <Value $size={fontSize} $lineHeight={lineHeight}>
        {numberText}
        {unitText && (
          <Unit
            $large={large}
            $percent={isPercent && !(plan != null && compact)}
          >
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
    const openButton = onOpen && (
      <Open
        type="button"
        aria-label="Подробнее"
        onClick={() => onOpen()}
        $compact={compact}
        $color={color}
        $glow={actual == null ? 0 : buttonGlow}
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

    const legacyCardGlow = actual == null ? 0 : Math.round(glow * 26);
    const cardProps = {
      className,
      $compact: compact,
      $hasPeriodSelect: Boolean(headerSelect),
      $width: width,
      $radius: cardRadius,
      $color: color,
      $glow:
        cardGlow === undefined ? legacyCardGlow : cardGlowPercent(cardGlow),
      ref,
    };
    const progressProps = {
      share,
      color,
      track: surfaceTransparentSecondary,
      glow,
      width: innerWidth,
      expected: pace,
      tick: textSecondary,
    };

    if (compact) {
      let caption: ReactNode = subtitle ?? note;
      if (compare) {
        caption =
          spark && relative ? (
            <>
              <Percent $color={differenceColor}>
                <Arrow up={difference >= 0} size={13} />
                {relative}
              </Percent>{' '}
              {compare.label}
            </>
          ) : (
            differenceLabel
          );
      }

      return (
        <Card {...cardProps}>
          <Header $compact>
            <Title $compact>{title}</Title>
            {openButton}
            {headerSelect ? (
              <ChartPeriodSelect {...headerSelect} />
            ) : (
              headerPeriod && (
                <Period title={headerPeriod}>
                  <span>{headerPeriod}</span>
                </Period>
              )
            )}
          </Header>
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
              </ValueRow>
              {plan == null && <Caption>{caption}</Caption>}
            </SummaryText>
            {spark &&
              (sparkShape === 'columns' ? (
                <DotColumns
                  series={spark}
                  color={color}
                  glow={glow}
                  motion={motion}
                />
              ) : (
                <MiniSpark
                  series={spark}
                  color={color}
                  glow={glow}
                  fill={fill}
                  shape={sparkShape}
                  motion={motion}
                />
              ))}
            {plan != null && (
              <PlanPercent $color={planColor}>
                {format(share * 100)}%
              </PlanPercent>
            )}
          </CompactSummary>
          {plan != null && <DotProgress {...progressProps} />}
        </Card>
      );
    }

    const compareArrow = (large: boolean) =>
      compare && (
        <DifferenceArrow $color={differenceColor} $large={large}>
          <Arrow up={difference >= 0} diagonal size={large ? 18 : 14} />
        </DifferenceArrow>
      );

    let foot: ReactNode = note;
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
          <Emphasis $color={planColor}>{format(share * 100)}% плана</Emphasis>
          {' из '}
          {planText}
          {pace != null && <>, по темпу {format(pace * 100)}%</>}
        </>
      );
    }
    if (actual == null) foot = null;

    return (
      <Card {...cardProps}>
        <Header>
          <Title>{title}</Title>
          {headerSelect && <ChartPeriodSelect {...headerSelect} />}
          {!headerSelect && headerPeriod && (
            <Period
              as={onPeriodClick ? 'button' : 'span'}
              title={headerPeriod}
              {...(onPeriodClick && { type: 'button', onClick: onPeriodClick })}
            >
              <span>{headerPeriod}</span>
              {onPeriodClick && (
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  aria-hidden="true"
                >
                  <path
                    d="M2 3.5 5 6.5 8 3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.4}
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </Period>
          )}
        </Header>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
        {actual != null && bare !== 'big' && (
          <ValueRow>
            {number}
            {bare !== 'delta' && compareArrow(false)}
          </ValueRow>
        )}
        <Body>
          {actual == null && number}
          {bare === 'big' && (
            <ValueRow>
              {numberAt(largeValueSize, largeValueSize + 4, true)}
              {compareArrow(true)}
            </ValueRow>
          )}
          {bare === 'bars' && compare && actual != null && (
            <CompareBars
              rows={[
                {
                  label: 'Сейчас',
                  value: actual,
                  text: withUnit(format(actual, digits, valueDigits), unit),
                  color,
                },
                {
                  label: 'База',
                  value: compare.base,
                  text: withUnit(
                    format(compare.base, digits, valueDigits),
                    unit,
                  ),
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
                  {signed(difference, digits, valueDigits)}
                </Value>
                <DifferenceUnit>{deltaUnit}</DifferenceUnit>
              </DifferenceRow>
              <DifferenceCaption>
                {relative && (
                  <>
                    <Emphasis $color={differenceColor}>{relative}</Emphasis>{' '}
                  </>
                )}
                {compare.label}
              </DifferenceCaption>
            </div>
          )}
          {spark && (
            <TrendArea
              series={spark}
              color={color}
              ring={surfaceSolidCard}
              glow={glow}
              pointGlow={pointGlow}
              fill={fill}
              motion={motion}
              width={innerWidth}
            />
          )}
          {plan != null && (
            <TrendBar
              {...progressProps}
              ring={surfaceSolidCard}
              motion={motion}
            />
          )}
        </Body>
        <Footer>
          <span>{foot}</span>
          {openButton}
        </Footer>
      </Card>
    );
  },
);

KpiCard.displayName = 'KpiCard';
