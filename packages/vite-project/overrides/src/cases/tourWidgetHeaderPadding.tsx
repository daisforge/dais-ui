import { TourWidget } from '@daisforge/ui';
import styled from 'styled-components';

import type { OverrideCase } from '../kit';

const Wrapper = styled.div`
  .TourWidget__header {
    padding: 0;
  }
`;

export default {
  title: '`.TourWidget__header { padding: 0 }` из обёртки потребителя',
  finding: 'S1',
  View: () => (
    <Wrapper>
      <TourWidget>
        <TourWidget.Header title="Заголовок" description="Описание" />
      </TourWidget>
    </Wrapper>
  ),
  checks: [
    {
      name: 'padding-top шапки',
      target: '.TourWidget__header',
      property: 'padding-top',
      expected: '0px',
    },
    {
      name: 'padding-left шапки',
      target: '.TourWidget__header',
      property: 'padding-left',
      expected: '0px',
    },
  ],
} satisfies OverrideCase;
