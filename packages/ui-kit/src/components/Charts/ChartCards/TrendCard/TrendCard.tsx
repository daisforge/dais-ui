import { chartCardAccents } from '@ui-kit/components/Charts/constants/chartCardAccents';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import { ChartCardState } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { ChartCardRoot } from '@ui-kit/components/Charts/shared/styles/ChartCardRoot';
import { chartPointerFocusClassName } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import { useTemplateColors } from '@ui-kit/components/Charts/shared/useTemplateColors';
import { dataBlue } from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import {
  forwardRef,
  type NamedExoticComponent,
  type ReactNode,
  type RefAttributes,
  useMemo,
} from 'react';

import { buildBaselineChangeRows, calendarDelta } from './model/calendar';
import { buildForecastRows } from './model/forecast';
import { getTrendColor } from './model/tone';
import styles from './TrendCard.module.css';
import type { TrendCardInputProps, TrendCardProps } from './types';
import { CardHeading } from './ui/CardLayout';
import { TrendCardSkeleton } from './ui/TrendCardSkeleton';
import { BaselineChangeCard } from './variants/BaselineChangeCard';
import { EndLabelsCard } from './variants/EndLabelsCard';
import { ForecastCard } from './variants/ForecastCard';
import { RangeScaleCard } from './variants/RangeScaleCard';
import { TrendPairCard } from './variants/TrendPairCard';

const noSeries: readonly string[] = [];

type CssVariables = Record<`--${string}`, string>;

// Сигнатура для готовых данных допускает выбор календарного варианта переменной.
export const TrendCard: NamedExoticComponent<
  TrendCardProps & RefAttributes<HTMLElement>
> &
  NamedExoticComponent<TrendCardInputProps & RefAttributes<HTMLElement>> =
  forwardRef<HTMLElement, TrendCardInputProps>((props, ref) => {
    const {
      size = 's',
      variant = 'pair',
      accent,
      className,
      headerSelect,
      periodLabel,
      data,
      stretch,
    } = props;
    const changeData = props.variant === 'change' ? props.data : undefined;
    const forecastData = props.variant === 'forecast' ? props.data : undefined;
    const endSeries = props.variant === 'ends' ? props.data?.series : undefined;
    const currentMonth =
      props.variant === 'change' && 'currentMonth' in props
        ? props.currentMonth
        : undefined;
    const changeRows = useMemo(
      () =>
        changeData
          ? buildBaselineChangeRows(changeData.months, currentMonth)
          : [],
      [changeData, currentMonth],
    );
    const forecastRows = useMemo(
      () => (forecastData ? buildForecastRows(forecastData) : []),
      [forecastData],
    );
    const endIds = useMemo(
      () => endSeries?.map(({ id }) => id) ?? noSeries,
      [endSeries],
    );
    const endColors = useTemplateColors(endIds);

    let comparisonColor: string | undefined;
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
          content = <EndLabelsCard {...props} colors={endColors} />;
          break;
        case 'forecast': {
          const current = forecastRows[props.data.currentMonth - 1];
          const delta = calendarDelta(
            current?.fact ?? null,
            current?.plan ?? null,
          );
          comparisonColor = getTrendColor(
            delta,
            props.better,
            true,
            props.valueDigits,
          );
          content = <ForecastCard {...props} rows={forecastRows} />;
          break;
        }
        case 'change': {
          const delta = calendarDelta(
            changeRows[changeRows.length - 1]?.value ?? null,
            changeRows[0]?.value ?? null,
          );
          comparisonColor = getTrendColor(delta, props.better);
          content = <BaselineChangeCard {...props} rows={changeRows} />;
          break;
        }
        case 'scale':
          content = <RangeScaleCard {...props} />;
          break;
      }
    }

    const shortTitle =
      data && 'shortTitle' in data ? data.shortTitle : undefined;
    const period =
      periodLabel ?? (data && 'year' in data ? data.year : undefined);
    const cardStyle: CssVariables = {
      '--trend-accent':
        comparisonColor ?? (accent ? chartCardAccents[accent] : dataBlue),
    };
    return (
      <ChartCardRoot
        ref={ref}
        className={mCls(styles.card, chartPointerFocusClassName, className)}
        style={cardStyle}
        aria-label={data?.title}
        cardAccent="var(--trend-accent)"
        solid={variant !== 'pair'}
        stretch={stretch}
        data-slot={size}
        data-variant={variant}
        data-period-select={headerSelect !== undefined || undefined}
      >
        <CardHeading
          title={size === 's' ? (shortTitle ?? data?.title) : data?.title}
          fullTitle={data?.title}
          titleLines={props.titleLines}
          titleTooltipProps={props.titleTooltipProps}
          period={period}
          headerSelect={headerSelect}
          loading={props.loadState === 'loading'}
        />
        {content}
      </ChartCardRoot>
    );
  });

TrendCard.displayName = 'TrendCard';
