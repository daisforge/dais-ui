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
  widePlotWidth,
} from '@ui-kit/components/Charts/shared/CompositionCard/summaryStyled';
import { s } from '@ui-kit/constants';
import styled from 'styled-components';

import {
  Body,
  ChartColumn,
  Dots,
  legendColumns,
  rowHeight,
  Strip,
} from '../styled';
import type { ShareBarsCardProps } from '../types';

const Row = styled.div`
  display: flex;
  align-items: center;
  height: ${rowHeight}px;
`;

const Category = styled.div`
  display: flex;
  align-items: center;
  height: ${s.x8};
`;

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
        <ChartColumn data-chart-placeholder="share-bars" $width={plotWidth}>
          {Array.from({ length: count }, (_, index) => (
            <Row key={index}>
              <CardSkeletonBlock
                width={index % 2 === 0 ? '92%' : '72%'}
                height={s.x6}
              />
            </Row>
          ))}
        </ChartColumn>
        <Totals data-chart-placeholder="total">
          <CardSkeletonBlock width="72%" height={s.x20} />
        </Totals>
      </Columns>
    );
  }

  return (
    <Body>
      <CardSkeletonBlock
        data-chart-placeholder="total"
        width="48%"
        height={s.x16}
      />
      <Strip>
        <CardSkeletonBlock
          data-chart-placeholder="share-strip"
          width="100%"
          height={s.x6}
        />
      </Strip>
      <Dots
        data-chart-placeholder="legend"
        $columns={legendColumns(count, bodyHeight)}
      >
        {Array.from({ length: count }, (_, index) => (
          <Category key={index}>
            <CardSkeletonBlock
              width={index % 2 === 0 ? s.x24 : s.x20}
              height={s.x4}
            />
          </Category>
        ))}
      </Dots>
    </Body>
  );
}
