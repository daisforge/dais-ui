import {
  visiblePartCount,
  visibleParts,
} from '@ui-kit/components/Charts/model/composition/parts';
import { CardSkeletonBlock } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import {
  useCompositionBodyHeight,
  useCompositionBodyWidth,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCardFrame';
import {
  Columns,
  Totals,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionSummary';
import { widePlotWidth } from '@ui-kit/components/Charts/shared/CompositionCard/constants';
import { s } from '@ui-kit/constants';

import { legendColumns } from '../layout';
import styles from '../ShareBarsCard.module.css';
import type { ShareBarsCardProps } from '../types';
import { ChartColumn, Dots } from './ShareBarsLayout';

export function ShareBarsCardSkeleton({
  data,
  size,
  maxParts,
}: Pick<Partial<ShareBarsCardProps>, 'data' | 'size' | 'maxParts'>) {
  const max = visibleParts(maxParts);
  const availableParts = data ? visiblePartCount(data.items, max) : max;
  const count = availableParts || max;
  const plotWidth = widePlotWidth(useCompositionBodyWidth());
  const bodyHeight = useCompositionBodyHeight();

  if (size === 'm') {
    return (
      <Columns>
        <ChartColumn data-chart-placeholder="share-bars" width={plotWidth}>
          {Array.from({ length: count }, (_, index) => (
            <div key={index} className={styles.skeletonRow}>
              <CardSkeletonBlock
                width={index % 2 === 0 ? '92%' : '72%'}
                height={s.x6}
              />
            </div>
          ))}
        </ChartColumn>
        <Totals data-chart-placeholder="total">
          <CardSkeletonBlock width="72%" height={s.x20} />
        </Totals>
      </Columns>
    );
  }

  return (
    <div className={styles.body}>
      <CardSkeletonBlock
        data-chart-placeholder="total"
        width="48%"
        height={s.x16}
      />
      <div className={styles.strip}>
        <CardSkeletonBlock
          data-chart-placeholder="share-strip"
          width="100%"
          height={s.x6}
        />
      </div>
      <Dots
        data-chart-placeholder="legend"
        columns={legendColumns(count, bodyHeight)}
      >
        {Array.from({ length: count }, (_, index) => (
          <div key={index} className={styles.skeletonCategory}>
            <CardSkeletonBlock
              width={index % 2 === 0 ? s.x24 : s.x20}
              height={s.x4}
            />
          </div>
        ))}
      </Dots>
    </div>
  );
}
