import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import { ChartCardState } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { dataGreen, dataRed } from '@ui-kit/tokens';
import {
  forwardRef,
  type NamedExoticComponent,
  type ReactNode,
  type RefAttributes,
  useMemo,
} from 'react';

import { buildBaselineChangeRows, calendarDelta } from './model/calendar';
import { PairCard } from './pairStyled';
import type { TrendCardInputProps } from './types';
import { CardHeading, usePick } from './ui/CardLayout';
import { TrendCardSkeleton } from './ui/TrendCardSkeleton';
import { BaselineChangeCard } from './variants/BaselineChangeCard';
import { EndLabelsCard } from './variants/EndLabelsCard';
import { ForecastCard } from './variants/ForecastCard';
import { RangeScaleCard } from './variants/RangeScaleCard';
import { TrendPairCard } from './variants/TrendPairCard';

export const TrendCard: NamedExoticComponent<
  TrendCardInputProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, TrendCardInputProps>((props, ref) => {
  const {
    size = 's',
    variant = 'pair',
    cardRadius,
    accent,
    cardGlow,
    className,
    headerSelect,
    periodLabel,
    data,
  } = props;
  const changeData = props.variant === 'change' ? props.data : undefined;
  const currentMonth =
    props.variant === 'change' && 'currentMonth' in props
      ? props.currentMonth
      : undefined;
  const rows = useMemo(
    () =>
      changeData
        ? buildBaselineChangeRows(changeData.months, currentMonth)
        : [],
    [changeData, currentMonth],
  );
  const currentIndex = rows.length - 1;
  const selection = usePick(currentIndex, currentIndex, changeData?.year);
  const delta = calendarDelta(
    rows[selection.selectedIndex]?.value ?? null,
    rows[0]?.value ?? null,
  );
  const better =
    props.variant === 'change' && 'better' in props ? props.better : undefined;
  const direction = better === 'down' ? -1 : 1;
  let defaultAccent;
  if (delta !== null) {
    defaultAccent = delta * direction >= 0 ? dataGreen : dataRed;
  }

  let content: ReactNode;
  if (isChartCardPending(props)) {
    content = (
      <ChartCardState
        loadState={props.loadState}
        onRetry={props.onRetry}
        compact={size === 's'}
      >
        <TrendCardSkeleton {...props} />
      </ChartCardState>
    );
  } else {
    switch (props.variant) {
      case 'pair':
        content = <TrendPairCard {...props} />;
        break;
      case 'ends':
        content = <EndLabelsCard {...props} />;
        break;
      case 'forecast':
        content = <ForecastCard {...props} />;
        break;
      case 'change':
        content = (
          <BaselineChangeCard {...props} rows={rows} selection={selection} />
        );
        break;
      case 'scale':
        content = <RangeScaleCard {...props} />;
        break;
    }
  }

  const shortTitle = data && 'shortTitle' in data ? data.shortTitle : undefined;
  const period =
    periodLabel ?? (data && 'year' in data ? data.year : undefined);
  return (
    <PairCard
      ref={ref}
      className={className}
      aria-label={data?.title}
      $size={size}
      $radius={cardRadius}
      $accent={accent}
      $glow={cardGlow}
      $defaultAccent={defaultAccent}
      $solid={variant !== 'pair'}
      $hasPeriodSelect={headerSelect !== undefined}
      data-slot={size}
      data-variant={variant}
    >
      <CardHeading
        title={size === 's' ? shortTitle ?? data?.title : data?.title}
        fullTitle={data?.title}
        period={period}
        headerSelect={headerSelect}
        loading={props.loadState === 'loading'}
      />
      {content}
    </PairCard>
  );
});

TrendCard.displayName = 'TrendCard';
