import { visiblePartCount } from '@ui-kit/components/Charts/model/composition/parts';
import {
  CardSkeletonBlock,
  CardSkeletonStack,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { s } from '@ui-kit/constants';
import type { CSSProperties } from 'react';

import styles from '../DonutCard.module.css';
import { resolveDonutLayout } from '../layout';
import type { DonutCardProps } from '../types';
import { RingBox } from './RingBox';

type CssVariables = Record<`--${string}`, string>;

export function DonutCardSkeleton({
  data,
  size,
  layout,
  maxParts,
}: Pick<Partial<DonutCardProps>, 'data' | 'size' | 'layout' | 'maxParts'>) {
  const { compact, caps, smallList, max, chartSize, radius, thickness } =
    resolveDonutLayout({ size, layout, maxParts });
  const availableParts = data ? visiblePartCount(data.items, max) : max;
  const count = availableParts || max;
  const holeVariables: CssVariables = {
    '--donut-ring-hole': `${(1 - thickness / radius) * 100}%`,
  };
  const holeStyle: CSSProperties = holeVariables;
  const ring = (
    <RingBox
      className={styles.ringSlot}
      size={chartSize}
      data-chart-placeholder="ring"
    >
      <CardSkeletonBlock
        className={styles.ringPlaceholder}
        style={holeStyle}
        width={radius * 2}
        height={radius * 2}
      />
      {!smallList && (
        <CardSkeletonStack
          className={styles.ringTotal}
          data-chart-placeholder="ring-total"
        >
          <CardSkeletonBlock width={s.x32} height={s.x12} />
        </CardSkeletonStack>
      )}
    </RingBox>
  );
  const categories = Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      className={styles.category}
      data-sums={(!caps && !compact) || undefined}
    >
      <CardSkeletonBlock
        width={index % 2 === 0 ? '85%' : '70%'}
        height={s.x4}
      />
    </div>
  ));

  let content = ring;
  if (smallList) {
    content = (
      <>
        <div className={styles.compactHeader}>
          {ring}
          <div className={styles.total} data-chart-placeholder="total">
            <CardSkeletonBlock width="74%" height={s.x16} />
          </div>
        </div>
        <div className={styles.compactLegend} data-chart-placeholder="legend">
          {categories}
        </div>
      </>
    );
  } else if (!compact) {
    content = (
      <div className={styles.row} data-gap={caps ? 16 : 20}>
        {ring}
        <div className={styles.legend} data-chart-placeholder="legend">
          {categories}
        </div>
      </div>
    );
  }

  return <div className={styles.body}>{content}</div>;
}
