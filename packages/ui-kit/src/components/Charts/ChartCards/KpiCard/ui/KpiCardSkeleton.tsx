import {
  CardSkeletonBlock,
  CardSkeletonPlot,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { s } from '@ui-kit/constants';
import styled from 'styled-components';

import { resolveKpiLayout } from '../layout';
import { Body, CompactSummary, ValueRow } from '../styled';
import type { KpiCardInputProps } from '../types';

const CompactLayout = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  gap: ${s.x3};
`;

const MetricRow = styled(ValueRow)`
  margin-top: ${s.x4};
`;

export function KpiCardSkeleton(props: KpiCardInputProps) {
  const { compact, hasMetric, plan, spark, bare } = resolveKpiLayout(
    props,
    true,
  );
  const { sparkShape } = props;

  if (compact) {
    return (
      <CompactLayout>
        <CompactSummary data-chart-placeholder="summary">
          <CardSkeletonBlock
            data-chart-placeholder="value"
            width={hasMetric ? '54%' : '45%'}
            height={hasMetric ? s.x12 : s.x8}
          />
          {spark && (
            <CardSkeletonPlot
              data-chart-placeholder="spark"
              width={`min(${sparkShape === 'columns' ? 66 : 72}px, 42%)`}
              height={s.x20}
            />
          )}
        </CompactSummary>
        {plan != null && (
          <CardSkeletonPlot
            data-chart-placeholder="plan"
            width="100%"
            height={s.x6}
          />
        )}
      </CompactLayout>
    );
  }

  return (
    <>
      {hasMetric && bare !== 'big' && (
        <MetricRow>
          <CardSkeletonBlock
            data-chart-placeholder="value"
            width="52%"
            height={s.x20}
          />
        </MetricRow>
      )}
      <Body>
        {!hasMetric && (
          <CardSkeletonBlock
            data-chart-placeholder="value"
            width="47%"
            height={s.x8}
          />
        )}
        {bare === 'big' && (
          <CardSkeletonBlock
            data-chart-placeholder="value"
            width="62%"
            height="52px"
          />
        )}
        {bare === 'bars' && (
          <CardSkeletonPlot
            data-chart-placeholder="compare-bars"
            width="84%"
            height={s.x12}
          />
        )}
        {bare === 'delta' && (
          <CardSkeletonBlock
            data-chart-placeholder="delta"
            width="52%"
            height={s.x12}
          />
        )}
        {spark && (
          <CardSkeletonPlot
            data-chart-placeholder="spark"
            width="100%"
            height={s.x32}
          />
        )}
        {plan != null && (
          <CardSkeletonPlot
            data-chart-placeholder="plan"
            width="100%"
            height={s.x4}
          />
        )}
      </Body>
    </>
  );
}
