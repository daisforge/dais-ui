import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { PeriodPlanCard } from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
import {
  GridDND,
  GridDNDClassNames,
  type GridDNDItems,
} from '@ui-kit/components/GridDND';
import { useState } from 'react';
import styled from 'styled-components';

const ScrollableGrid = styled.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  .${GridDNDClassNames.gridItem} {
    background: transparent;
    box-shadow: none;
    overflow: visible;
  }
`;

const slotGap = 10;
const pairGap = 10;
const minColumnWidth = 250;
const minGridWidth = 2 * minColumnWidth + slotGap;
const threeColumnWidth = 3 * minColumnWidth + 2 * slotGap;
const maxGridWidth = 3 * 300 + 2 * slotGap;
const rowHeight = 280;
const items: GridDNDItems[] = [
  { id: 'summary', type: 's' },
  { id: 'periods', type: 'm' },
];
const periodOptions = [
  { value: 'current', label: 'Эта неделя' },
  { value: 'previous', label: 'Прошлая неделя' },
];
const report = [
  { id: 'mon', label: 'Пн', current: 46, previous: 38 },
  { id: 'tue', label: 'Вт', current: 58, previous: 51 },
  { id: 'wed', label: 'Ср', current: 52, previous: 47 },
];

export function AnalyticsGrid({ onDetails }: { onDetails: () => void }) {
  const [week, setWeek] = useState('current');
  const source = week === 'previous' ? 'previous' : 'current';
  const periods = report.map((day) => ({
    id: day.id,
    label: day.label,
    actual: day[source],
  }));
  const total = periods.reduce((sum, day) => sum + day.actual, 0);

  return (
    <ScrollableGrid>
      <GridDND
        items={items}
        containerStyle={{
          minWidth: minGridWidth,
          maxWidth: maxGridWidth,
          marginInline: 'auto',
        }}
        breakpoints={{ lg: threeColumnWidth - 1, xxs: 0 }}
        cols={{ lg: 3, xxs: 2 }}
        rowHeights={{ lg: rowHeight, xxs: rowHeight }}
        margin={[slotGap, slotGap]}
        containerPadding={[0, 0]}
        compactType={null}
        smartCompact={false}
        isDraggable={false}
        isResizable={false}
      >
        {({ id }) =>
          id === 'summary' ? (
            <div
              style={{
                display: 'grid',
                gridTemplateRows: 'repeat(2, minmax(0, 1fr))',
                gap: pairGap,
                height: '100%',
              }}
            >
              <KpiCard
                size="xs"
                stretch
                title="Итого за период"
                value={total}
                unit="шт."
              />
              <KpiCard
                size="xs"
                stretch
                title="Среднее за день"
                value={total / periods.length}
                unit="шт."
              />
            </div>
          ) : (
            <PeriodPlanCard
              size="m"
              stretch
              data={{
                title: 'Показатель по дням',
                unit: 'шт.',
                targetPerPeriod: 50,
                currentPeriodId: 'wed',
                periods,
              }}
              headerSelect={{
                label: 'Период',
                value: week,
                options: periodOptions,
                onChange: setWeek,
              }}
              action={{ label: 'Подробнее', onClick: onDetails }}
            />
          )
        }
      </GridDND>
    </ScrollableGrid>
  );
}
