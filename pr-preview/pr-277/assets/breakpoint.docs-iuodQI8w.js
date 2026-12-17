import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,p as r,v as i}from"./blocks-DCyYL5AQ.js";import{vi as a,yi as o}from"./vendor-BkL9tTI9.js";function s(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(n,{title:`Utils/breakpoint/Docs`}),`
`,(0,l.jsx)(t.h1,{id:`breakpoint--media`,children:`breakpoint / media`}),`
`,(0,l.jsx)(t.p,{children:`Набор утилит для адаптивной вёрстки и работы с медиазапросами.`}),`
`,(0,l.jsx)(t.p,{children:`Используйте:`}),`
`,(0,l.jsxs)(t.ul,{children:[`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`breakP`}),` — границы брейкпоинтов в пикселях для своих `,(0,l.jsx)(t.code,{children:`@media`}),`. Например: `,(0,l.jsx)(t.code,{children:"@media (max-width: ${breakP.m}px)"}),` в CSS-in-JS или значение в CSS-переменной.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`BreakpointProvider`}),` + `,(0,l.jsx)(t.code,{children:`useBreakpoint`}),` — когда адаптивность нужна не только в CSS, но и в логике React-компонента. Например: если экран маленький, не рендерить боковую панель; если `,(0,l.jsx)(t.code,{children:`m`}),` и выше, показать другую кнопку; если mobile, упростить JSX.`]}),`
`]}),`
`,(0,l.jsxs)(t.p,{children:[`Если нужен свой набор брейкпоинтов, можно передать кастомный `,(0,l.jsx)(t.code,{children:`breakpointConfig`}),` в `,(0,l.jsx)(t.code,{children:`BreakpointProvider`}),`.`]}),`
`,(0,l.jsxs)(t.p,{children:[(0,l.jsx)(t.strong,{children:`Устарели:`}),` `,(0,l.jsx)(t.code,{children:`media`}),`, `,(0,l.jsx)(t.code,{children:`MediaProvider`}),`, `,(0,l.jsx)(t.code,{children:`MediaProviderProps`}),` и `,(0,l.jsx)(t.code,{children:`theme.media`}),` — медиазапросы для шаблонов styled-components. Для стилей используйте `,(0,l.jsx)(t.code,{children:`breakP`}),` в своём `,(0,l.jsx)(t.code,{children:`@media`}),`, для логики — `,(0,l.jsx)(t.code,{children:`BreakpointProvider`}),` и `,(0,l.jsx)(t.code,{children:`useBreakpoint`}),`. Будут удалены в следующей major-версии.`]}),`
`,(0,l.jsxs)(t.p,{children:[`Экран шире границы `,(0,l.jsx)(t.code,{children:`xxl`}),` относится к `,(0,l.jsx)(t.code,{children:`xxl`}),`: `,(0,l.jsx)(t.code,{children:`useBreakpoint`}),` возвращает `,(0,l.jsx)(t.code,{children:`'xxl'`}),`, а `,(0,l.jsx)(t.code,{children:`media.only('xxl')`}),` не ограничен сверху.`]}),`
`,(0,l.jsx)(t.h2,{id:`import`,children:`import`}),`
`,(0,l.jsx)(r,{language:`ts`,format:`dedent`,code:`
  import {
    BreakpointProvider,
    useBreakpoint,
  } from '@daisforge/ui/utils';
  import { breakP } from '@daisforge/ui';
`}),`
`,(0,l.jsx)(t.h2,{id:`пример-1-media-устарел`,children:`Пример 1. media (устарел)`}),`
`,(0,l.jsxs)(t.p,{children:[`Вместо `,(0,l.jsx)(t.code,{children:`media`}),` используйте `,(0,l.jsx)(t.code,{children:`breakP`}),` в своём `,(0,l.jsx)(t.code,{children:`@media`}),`: `,(0,l.jsx)(t.code,{children:"@media (max-width: ${breakP.m}px)"}),`.`]}),`
`,(0,l.jsx)(r,{language:`tsx`,format:`dedent`,code:`
  import styled from 'styled-components';
  import { media } from '@daisforge/ui/utils';

  const Card = styled.div\`
    padding: 24px;

    \${media.down('m')\`
      padding: 16px;
    \`}

    \${media.only('xs')\`
      padding: 8px;
    \`}
  \`;

`}),`
`,(0,l.jsx)(t.h2,{id:`пример-2-mediaprovider-устарел`,children:`Пример 2. MediaProvider (устарел)`}),`
`,(0,l.jsxs)(t.p,{children:[`Вместо `,(0,l.jsx)(t.code,{children:`MediaProvider`}),` используйте `,(0,l.jsx)(t.code,{children:`BreakpointProvider`}),` и `,(0,l.jsx)(t.code,{children:`useBreakpoint`}),` (пример 3).`]}),`
`,(0,l.jsx)(r,{language:`tsx`,format:`dedent`,code:`
  import styled from 'styled-components';
  import { MediaProvider } from '@daisforge/ui/utils';

  const Card = styled.div\`
    padding: 24px;

    \${({ theme }) => theme.media.down('m')\`
      padding: 12px;
    \`}
  \`;

  export const App = () => (
    <MediaProvider>
      <Card>Responsive content</Card>
    </MediaProvider>
  );

`}),`
`,(0,l.jsx)(t.h2,{id:`пример-3-breakpointprovider--usebreakpoint`,children:`Пример 3. BreakpointProvider + useBreakpoint`}),`
`,(0,l.jsx)(r,{language:`tsx`,format:`dedent`,code:`
  import React from 'react';
  import {
    BreakpointProvider,
    useBreakpoint,
  } from '@daisforge/ui/utils';

  const ResponsiveBlock = () => {
    const { breakpoint, up, down, only, between } = useBreakpoint();

    return (
      <div>
        <div>current breakpoint: {breakpoint}</div>
        {up('m') && <div>Экран больше чем m</div>}
        {down('l') && <div>Экран меньше чем l</div>}
        {only('xs') && <div>Только mobile breakpoint</div>}
        {between('s', 'xl') && <div>Ширина между s и xl</div>}
      </div>
    );
  };

  export const App = () => (
    <BreakpointProvider>
      <ResponsiveBlock />
    </BreakpointProvider>
  );

`}),`
`,(0,l.jsx)(t.h2,{id:`пример-4-кастомная-конфигурация-брейкпоинтов`,children:`Пример 4. Кастомная конфигурация брейкпоинтов`}),`
`,(0,l.jsx)(r,{language:`tsx`,format:`dedent`,code:`
  import {
    BreakpointProvider,
    type BreakpointConfig,
  } from '@daisforge/ui/utils';

  const customBreakpointConfig: BreakpointConfig = {
    xs: 480,
    s: 768,
    m: 1024,
    l: 1280,
    xl: 1440,
    xxl: 1920,
  };

  export const App = () => (
    <BreakpointProvider breakpointConfig={customBreakpointConfig}>
      <YourComponent />
    </BreakpointProvider>
  );

`})]})}function c(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,l.jsx)(t,{...e,children:(0,l.jsx)(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=t(),a(),i()})))()}u();export{c as default};