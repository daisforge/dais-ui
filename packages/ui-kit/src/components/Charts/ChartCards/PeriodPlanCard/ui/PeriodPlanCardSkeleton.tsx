import {
  CardSkeletonBlock,
  CardSkeletonHeading,
  CardSkeletonPlot,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { s } from '@ui-kit/constants';
import styled from 'styled-components';

import { getActual, getCurrentIndex, getSelectedIndex } from '../model';
import * as Styled from '../styled';
import type { PeriodPlanCardInputProps } from '../types';

const Header = styled(Styled.Header)`
  justify-content: space-between;
`;

const DetailRow = styled.div`
  display: flex;
  align-items: center;
  height: ${s.x16};
  padding-inline: ${s.x3};
`;

export function PeriodPlanCardSkeleton({
  size,
  data,
  headerSelect,
  periodLabel,
  selectedPeriodId,
}: Pick<
  PeriodPlanCardInputProps,
  'size' | 'data' | 'headerSelect' | 'periodLabel' | 'selectedPeriodId'
>) {
  const chart = (
    <Styled.ChartSlot $size={size}>
      <CardSkeletonPlot
        data-chart-placeholder="plot"
        width="100%"
        height="100%"
      />
    </Styled.ChartSlot>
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
      <Header>
        <CardSkeletonHeading
          period={Boolean(headerSelect || (periodLabel ?? data?.periodLabel))}
        />
      </Header>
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
          <Styled.CompactSummary data-chart-placeholder="summary">
            {value}
          </Styled.CompactSummary>
        </>
      )}
      {size === 'm' && (
        <Styled.SideBySide>
          {chart}
          <Styled.SummaryRail data-chart-placeholder="summary">
            {value}
          </Styled.SummaryRail>
        </Styled.SideBySide>
      )}
      {size === 'l' && (
        <>
          <Styled.DetailedSummary data-chart-placeholder="summary">
            <CardSkeletonBlock width="36%" height={s.x24} />
          </Styled.DetailedSummary>
          {chart}
          <div data-chart-placeholder="details">
            {Array.from({ length: detailCount }, (_, index) => (
              <DetailRow key={index}>
                <CardSkeletonBlock
                  width={index === 0 ? '54%' : '74%'}
                  height={s.x6}
                />
              </DetailRow>
            ))}
          </div>
        </>
      )}
    </>
  );
}
