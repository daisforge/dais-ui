import {
  CardSkeletonBlock,
  CardSkeletonPlot,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { s } from '@ui-kit/constants';

import { getActual, getCurrentIndex, getSelectedIndex } from '../model';
import styles from '../PeriodPlanCard.module.css';
import type { PeriodPlanCardInputProps } from '../types';

export function PeriodPlanCardSkeleton({
  size = 's',
  data,
  selectedPeriodId,
}: Pick<PeriodPlanCardInputProps, 'size' | 'data' | 'selectedPeriodId'>) {
  const chart = (
    <div className={styles.chartSlot} data-size={size}>
      <CardSkeletonPlot
        data-chart-placeholder="plot"
        width="100%"
        height="100%"
      />
    </div>
  );
  const value = (
    <CardSkeletonBlock
      width={size === 's' ? '46%' : '72%'}
      height={size === 'l' ? s.x24 : s.x16}
    />
  );
  const hasPlan = !data || Number.isFinite(data.targetPerPeriod);
  let detailCount = 5;
  if (size === 'l' && data) {
    const currentIndex = getCurrentIndex(data.periods, data.currentPeriodId);
    const selectedIndex = getSelectedIndex(
      data.periods,
      currentIndex,
      selectedPeriodId,
    );
    const actual = getActual(data.periods[selectedIndex]);
    if (actual === undefined) detailCount = 3;
    else if (data.targetPerPeriod === 0) detailCount = 4;
  }

  return (
    <>
      {size === 's' && (
        <>
          {hasPlan && (
            <CardSkeletonBlock
              data-chart-placeholder="plan-legend"
              width="44%"
              height={s.x8}
            />
          )}
          {chart}
          <div
            className={styles.compactSummary}
            data-chart-placeholder="summary"
          >
            {value}
          </div>
        </>
      )}
      {size === 'm' && (
        <div className={styles.sideBySide}>
          {chart}
          <div className={styles.summaryRail} data-chart-placeholder="summary">
            {value}
          </div>
        </div>
      )}
      {size === 'l' && (
        <>
          <div
            className={styles.detailedSummary}
            data-chart-placeholder="summary"
          >
            <CardSkeletonBlock width="36%" height={s.x24} />
          </div>
          {chart}
          <div data-chart-placeholder="details">
            {Array.from({ length: detailCount }, (_, index) => (
              <div key={index} className={styles.detailRow}>
                <CardSkeletonBlock
                  width={index === 0 ? '54%' : '74%'}
                  height={s.x6}
                />
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
