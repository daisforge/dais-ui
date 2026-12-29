import {
  CardSkeletonBlock,
  CardSkeletonPlot,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { s } from '@ui-kit/constants';
import { mCls } from '@ui-kit/utils';

import cardStyles from '../KpiCard.module.css';
import { resolveKpiLayout } from '../layout';
import type { KpiCardInputProps } from '../types';
import styles from './KpiCardSkeleton.module.css';

export function KpiCardSkeleton(props: KpiCardInputProps) {
  const { compact, hasMetric, plan, spark, bare } = resolveKpiLayout(
    props,
    true,
  );
  const { sparkShape } = props;

  if (compact) {
    return (
      <div className={styles.compactLayout}>
        <div
          className={cardStyles.compactSummary}
          data-chart-placeholder="summary"
        >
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
        </div>
        {plan != null && (
          <CardSkeletonPlot
            data-chart-placeholder="plan"
            width="100%"
            height={s.x6}
          />
        )}
      </div>
    );
  }

  return (
    <>
      {hasMetric && bare !== 'big' && (
        <div className={mCls(cardStyles.valueRow, styles.metricRow)}>
          <CardSkeletonBlock
            data-chart-placeholder="value"
            width="52%"
            height={s.x20}
          />
        </div>
      )}
      <div className={cardStyles.body}>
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
      </div>
    </>
  );
}
