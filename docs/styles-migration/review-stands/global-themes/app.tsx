import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import styled, { createGlobalStyle } from 'styled-components';
import { GlobalStyle } from 'GLOBAL_STYLE_MODULE';

// код потребителя: определён после импорта библиотеки
const ConsumerTokens = createGlobalStyle`:root{--text-primary: rgb(1, 2, 3);}`;
const ConsumerScroll = styled.div`
  width: 200px; height: 100px; overflow: scroll;
  &::-webkit-scrollbar { width: 4px; height: 4px; }
  &::-webkit-scrollbar-thumb { background: rgb(9, 9, 9); border-radius: 0; }
`;
const App = () => (
  <>
    <GlobalStyle theme="light" />
    <ConsumerTokens />
    <ConsumerScroll id="scroll" className="x"><div style={{ height: 500, width: 500 }} /></ConsumerScroll>
  </>
);
flushSync(() => createRoot(document.getElementById('root')!).render(<App />));
requestAnimationFrame(() => {
  const el = document.getElementById('scroll')!;
  (window as any).RESULT = {
    textPrimary: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim(),
    scrollbarWidthPx: el.offsetWidth - el.clientWidth,
    pseudoWidth: getComputedStyle(el, '::-webkit-scrollbar').width,
    thumbBg: getComputedStyle(el, '::-webkit-scrollbar-thumb').backgroundColor,
    head: [...document.head.children].map((n) => n.tagName + (n.getAttribute('data-styled') ? '[sc]' : '') + (n.getAttribute('data-global-css') ? '[global:' + n.getAttribute('data-global-css') + ']' : '') + (n.id ? '#' + n.id : '')),
  };
});
