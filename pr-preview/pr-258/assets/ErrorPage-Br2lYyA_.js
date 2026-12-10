import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DdhsKf2a.js";import{Tn as a,wn as o}from"./vendor-e8FhYJ9d.js";import{n as s,t as c}from"./ErrorPage.stories-DsE8k6fy.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`errorpage`,children:`ErrorPage`}),`
`,(0,d.jsxs)(t.p,{children:[`Компонент для отображения страниц ошибок. Предполагается использовать при ошибках основных запросов на странице (например, в `,(0,d.jsx)(t.code,{children:`onError`}),` RTKQuery) и при ошибках на уровне всего приложения (например, в `,(0,d.jsx)(t.code,{children:`ErrorBoundary`}),`).`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Встроенные описания для статусов: 400, 401, 403, 404, 500, 502, 503`}),`
`,(0,d.jsxs)(t.li,{children:[`При неизвестном статусе или `,(0,d.jsx)(t.code,{children:`'unknown'`}),` / `,(0,d.jsx)(t.code,{children:`undefined`}),` показывается общее описание`]}),`
`,(0,d.jsxs)(t.li,{children:[`Поддержка кастомных статусов через `,(0,d.jsx)(t.code,{children:`customStatuses`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Переопределение описания неизвестных ошибок через `,(0,d.jsx)(t.code,{children:`unknownStatus`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Отображение кода статуса (`,(0,d.jsx)(t.code,{children:`showStatusCode`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомизация контейнера через `,(0,d.jsx)(t.code,{children:`containerProps`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Размерная сетка `,(0,d.jsx)(t.code,{children:`size`}),`: `,(0,d.jsx)(t.code,{children:`l`}),` (по умолчанию), `,(0,d.jsx)(t.code,{children:`m`}),`, `,(0,d.jsx)(t.code,{children:`s`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Картинки подставляются в зависимости от статуса на продуктовых сборках. В Storybook при смене вариантов картинка не меняется`}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`buttonHandler`}),` вызывается с текущим `,(0,d.jsx)(t.code,{children:`statusCode`}),` и объектом статуса — можно реализовать кастомную навигацию`]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%B7%D0%B8%D1%86%D0%B8%D0%B8-errorpage-%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%B8%D1%86%D1%8B-%D0%BE%D1%88%D0%B8%D0%B1%D0%BE%D0%BA-api--docs`,children:`ErrorPage API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};