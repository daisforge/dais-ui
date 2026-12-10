import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-CuDsc-c9.js";import{Tn as a,wn as o}from"./vendor-ByV3uNCx.js";import{n as s,t as c}from"./PageLoader.stories-CViVaaL0.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`pageloader`,children:`PageLoader`}),`
`,(0,d.jsx)(t.p,{children:`Компонент первоначальной загрузки страницы. Показывается, пока данные ещё не получены.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Заменяет контент страницы на время первоначальной загрузки.`}),`
`,(0,d.jsx)(t.li,{children:`Занимает свободное место во flex-контейнере и центрирует спиннер и текст. Размер области задаёт родитель.`}),`
`,(0,d.jsxs)(t.li,{children:[`Показывает описание, если передана непустая строка `,(0,d.jsx)(t.code,{children:`subtitle`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Использует `,(0,d.jsx)(t.code,{children:`role="status"`}),` для обозначения статуса загрузки.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Подходит для `,(0,d.jsx)(t.code,{children:`fallback`}),` в `,(0,d.jsx)(t.code,{children:`Suspense`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`первоначальная-загрузка`,children:`Первоначальная загрузка`}),`
`,(0,d.jsx)(t.p,{children:`Заголовок страницы, приветствие и навигацию размещайте выше условного рендера,
чтобы они оставались видимыми.`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { Box, PageLoader, PageTitle } from '@daisforge/ui';

<Box display="flex" flexDirection="column" height="480px" gap="24px">
  <PageTitle title="Отчёты" />
  {isInitialLoading ? <PageLoader /> : <Reports />}
</Box>;
`})}),`
`,(0,d.jsx)(t.p,{children:`При повторном запросе с уже полученными данными оставляйте контент смонтированным
и показывайте локальный индикатор обновления. Ошибку запроса обрабатывайте отдельно.`}),`
`,(0,d.jsx)(t.h2,{id:`suspense`,children:`Suspense`}),`
`,(0,d.jsxs)(t.p,{children:[`Чтобы центрировать fallback, разместите `,(0,d.jsx)(t.code,{children:`Suspense`}),` во flex-контейнере с заданной
высотой.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { Box, PageLoader } from '@daisforge/ui';
import { Suspense } from 'react';

<Box display="flex" flexDirection="column" height="480px">
  <Suspense fallback={<PageLoader />}>
    <Reports />
  </Suspense>
</Box>;
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%B7%D0%B8%D1%86%D0%B8%D0%B8-pageloader-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};