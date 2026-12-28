import { PeriodPlanCard } from '@daisforge/ui';
import styled from 'styled-components';

import { type OverrideCase, selectorOf } from '../kit';

const WideCard = styled(PeriodPlanCard)`
  width: 100%;
`;

const data = {
  title: 'Заявки',
  unit: 'шт.',
  targetPerPeriod: 50,
  currentPeriodId: 'tue',
  periods: [
    { id: 'mon', label: 'Пн', actual: 46 },
    { id: 'tue', label: 'Вт', actual: 58 },
  ],
};

export default {
  title: '`styled(PeriodPlanCard)` с `width: 100%` при `size="m"`',
  finding: 'S1',
  View: () => (
    <div style={{ width: 800 }}>
      <WideCard size="m" data={data} />
    </div>
  ),
  checks: [
    {
      name: 'width карточки',
      target: selectorOf(WideCard),
      property: 'width',
      expected: '800px',
    },
  ],
} satisfies OverrideCase;
