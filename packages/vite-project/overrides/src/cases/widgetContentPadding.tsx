import { Widget, WidgetContent } from '@daisforge/ui';
import styled from 'styled-components';

import { type OverrideCase, selectorOf } from '../kit';

const FlushContent = styled(WidgetContent)`
  padding-left: 0;
`;

export default {
  title: '`styled(WidgetContent)` с `padding-left: 0`',
  finding: 'S2',
  View: () => (
    <Widget>
      <FlushContent>Содержимое</FlushContent>
    </Widget>
  ),
  checks: [
    {
      name: 'padding-left содержимого',
      target: selectorOf(FlushContent),
      property: 'padding-left',
      expected: '0px',
    },
  ],
} satisfies OverrideCase;
