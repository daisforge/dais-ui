import { GlobalStyle } from '@daisforge/ui';
import styled, { createGlobalStyle } from 'styled-components';

import { type OverrideCase, selectorOf } from '../kit';

const ConsumerTokens = createGlobalStyle`
  :root {
    --text-primary: #010203;
  }
`;

const Scroller = styled.div`
  width: 200px;
  height: 100px;
  overflow: scroll;

  &::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }
`;

export default {
  title: 'Токены и скроллбар потребителя поверх `GlobalStyle`',
  finding: 'B2',
  View: () => (
    <>
      <GlobalStyle theme="light" />
      <ConsumerTokens />
      <Scroller>
        <div style={{ width: 500, height: 500 }} />
      </Scroller>
    </>
  ),
  checks: [
    {
      name: '--text-primary',
      target: ':root',
      property: '--text-primary',
      expected: '#010203',
    },
    {
      name: 'ширина скроллбара',
      target: selectorOf(Scroller),
      pseudo: '::-webkit-scrollbar',
      property: 'width',
      expected: '4px',
    },
  ],
} satisfies OverrideCase;
