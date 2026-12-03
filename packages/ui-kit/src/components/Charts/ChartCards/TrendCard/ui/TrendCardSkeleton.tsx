import {
  CardSkeletonBlock,
  CardSkeletonHeading,
  CardSkeletonPlot,
  CardSkeletonStack,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { finite } from '@ui-kit/components/Charts/utils/finiteValue';
import { s } from '@ui-kit/constants';
import styled from 'styled-components';

import { buildForecastRows, getYearEndForecast } from '../model/forecast';
import { Header } from '../styled';
import type { TrendCardInputProps } from '../types';
import {
  CardLayoutBody,
  lineCardChartHeight,
  pairCardChartHeight,
} from './CardLayout';
import { getEndLabelCapacity } from './ChartLabels';
import { getTrendPlotHeight } from './TrendLineChart';

const CompactSummary = styled(CardSkeletonStack)`
  width: 154px;
  max-width: 100%;
`;

const SideSummary = styled(CardSkeletonStack)`
  width: 220px;
  max-width: 100%;
`;

const EndPlot = styled.div`
  display: flex;
  align-items: center;
  gap: ${s.x4};
`;

const EndLabels = styled(CardSkeletonStack)`
  flex: 1;
  gap: ${s.x4};
`;

export function TrendCardSkeleton(props: TrendCardInputProps) {
  const {
    size = 's',
    variant: requestedVariant,
    data,
    periodLabel,
    headerSelect,
  } = props;
  const variant = requestedVariant ?? 'pair';
  const period =
    periodLabel ??
    (variant === 'pair' ? data && 'period' in data && data.period : true);
  const heading = (
    <Header>
      <CardSkeletonHeading period={Boolean(headerSelect || period)} />
    </Header>
  );
  if (variant === 'pair') {
    return (
      <>
        {heading}
        <div className="trend-pair-body">
          <div className="trend-pair-plot">
            <CardSkeletonPlot
              data-chart-placeholder="plot"
              width="100%"
              height={pairCardChartHeight[size]}
            />
          </div>
          <div className="trend-pair-readout" data-chart-placeholder="summary">
            <div
              className="trend-pair-series-list"
              data-chart-placeholder="series"
            >
              {[0, 1].map((index) => (
                <CardSkeletonBlock
                  key={index}
                  width="86%"
                  height={size === 's' ? s.x12 : s.x16}
                />
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }

  const chartHeight = lineCardChartHeight[size];
  const endData = requestedVariant === 'ends' ? data : undefined;
  const validSeries = endData?.series.filter(({ values }) =>
    values.some(
      (value, index) =>
        index < endData.periods.length && finite(value) !== null,
    ),
  );
  const labelCount = Math.min(
    validSeries?.length ?? 3,
    getEndLabelCapacity(getTrendPlotHeight(chartHeight)),
  );
  const showEndLabels = variant === 'ends' && labelCount > 0;
  const forecastData = requestedVariant === 'forecast' ? data : undefined;
  const showForecastDetail =
    variant === 'forecast' &&
    size !== 's' &&
    (!forecastData ||
      (forecastData.currentMonth >= 1 &&
        getYearEndForecast(
          buildForecastRows(forecastData),
          forecastData.currentMonth,
        ) !== null));
  const chart = showEndLabels ? (
    <EndPlot>
      <CardSkeletonPlot
        data-chart-placeholder="plot"
        width="75%"
        height={chartHeight}
      />
      <EndLabels data-chart-placeholder="end-labels">
        {Array.from({ length: labelCount }, (_, index) => (
          <CardSkeletonBlock
            key={index}
            width={index % 2 === 0 ? '100%' : '70%'}
            height={s.x6}
          />
        ))}
      </EndLabels>
    </EndPlot>
  ) : (
    <CardSkeletonPlot
      data-chart-placeholder="plot"
      width="100%"
      height={chartHeight}
    />
  );

  return (
    <>
      {heading}
      <CardLayoutBody
        size={size}
        chart={chart}
        compactSummary={
          <CompactSummary data-chart-placeholder="summary">
            <CardSkeletonBlock width="64%" height={s.x16} />
          </CompactSummary>
        }
        side={
          <SideSummary data-chart-placeholder="summary">
            <CardSkeletonBlock
              width="70%"
              height={variant === 'scale' ? s.x16 : s.x20}
            />
            {showForecastDetail && (
              <CardSkeletonBlock
                data-chart-placeholder="forecast-detail"
                width="87%"
                height={s.x8}
              />
            )}
          </SideSummary>
        }
        corner={null}
      />
    </>
  );
}
