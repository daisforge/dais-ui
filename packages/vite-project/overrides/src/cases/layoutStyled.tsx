import { Layout } from '@daisforge/ui';
import styled from 'styled-components';

import { type OverrideCase, selectorOf } from '../kit';

const Page = styled(Layout)`
  min-height: 300px;
`;

export default {
  title: '`styled(Layout)` — корень остаётся сеткой',
  finding: 'I2',
  View: () => <Page mainSlot={<div>Содержимое</div>} />,
  checks: [
    {
      name: 'min-height потребителя',
      target: selectorOf(Page),
      property: 'min-height',
      expected: '300px',
    },
    {
      name: 'display корня',
      target: selectorOf(Page),
      property: 'display',
      expected: 'grid',
    },
  ],
} satisfies OverrideCase;
