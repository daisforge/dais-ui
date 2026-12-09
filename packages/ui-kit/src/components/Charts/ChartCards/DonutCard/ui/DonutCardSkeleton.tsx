import { visiblePartCount } from '@ui-kit/components/Charts/model/composition/parts';
import {
  CardSkeletonBlock,
  CardSkeletonStack,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { s } from '@ui-kit/constants';
import styled from 'styled-components';

import { resolveDonutLayout } from '../layout';
import {
  ChartBody,
  CompactHeader,
  CompactLegend,
  Legend,
  RingBox,
  RowLayout,
} from '../styled';
import type { DonutCardProps } from '../types';

const RingSlot = styled(RingBox)`
  display: grid;
  place-items: center;
`;

const RingPlaceholder = styled(CardSkeletonBlock)<{ $hole: number }>`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({ $hole }) => $hole}%,
    currentColor ${({ $hole }) => $hole + 1}%
  );
`;

const Total = styled.div`
  flex: 1;
  min-width: 0;
`;

const RingTotal = styled(CardSkeletonStack)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`;

const Category = styled.div<{ $size: number }>`
  display: flex;
  align-items: center;
  height: ${({ $size }) => $size}px;
`;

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
  const ring = (
    <RingSlot $size={chartSize} data-chart-placeholder="ring">
      <RingPlaceholder
        $hole={(1 - thickness / radius) * 100}
        width={radius * 2}
        height={radius * 2}
      />
      {!smallList && (
        <RingTotal data-chart-placeholder="ring-total">
          <CardSkeletonBlock width={s.x32} height={s.x12} />
        </RingTotal>
      )}
    </RingSlot>
  );
  const categories = Array.from({ length: count }, (_, index) => (
    <Category key={index} $size={caps || compact ? 20 : 22}>
      <CardSkeletonBlock
        width={index % 2 === 0 ? '85%' : '70%'}
        height={s.x4}
      />
    </Category>
  ));

  let content = ring;
  if (smallList) {
    content = (
      <>
        <CompactHeader>
          {ring}
          <Total data-chart-placeholder="total">
            <CardSkeletonBlock width="74%" height={s.x16} />
          </Total>
        </CompactHeader>
        <CompactLegend data-chart-placeholder="legend">
          {categories}
        </CompactLegend>
      </>
    );
  } else if (!compact) {
    content = (
      <RowLayout $gap={caps ? 16 : 20}>
        {ring}
        <Legend data-chart-placeholder="legend">{categories}</Legend>
      </RowLayout>
    );
  }

  return <ChartBody>{content}</ChartBody>;
}
