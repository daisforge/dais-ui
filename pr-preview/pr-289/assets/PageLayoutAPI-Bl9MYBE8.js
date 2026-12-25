import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-B-tavXzH.js";import{vi as i,yi as a}from"./vendor-CfTM2FbN.js";import{n as o,t as s}from"./TypeSourceViewer-BexCAEF8.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Layout Organisms/PageLayout/API`}),`
`,(0,u.jsx)(t.h1,{id:`pagelayout-api`,children:`PageLayout API`}),`
`,(0,u.jsx)(t.h2,{id:`pagelayoutprops`,children:`PageLayoutProps`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/PageLayout/PageLayout.types.ts`,typeName:`PageLayoutProps`}),`
`,(0,u.jsx)(t.h2,{id:`css-переменные`,children:`CSS-переменные`}),`
`,(0,u.jsx)(t.p,{children:`Компонент устанавливает CSS-переменные, которые можно переопределить или использовать в дочерних элементах:`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`--global-header-height`}),` — задаётся микрофронтом шапки (fallback 72px). PageLayout использует для `,(0,u.jsx)(t.code,{children:`padding-top`})]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`--global-page-alert-height`}),` — высота PageAlert с `,(0,u.jsx)(t.code,{children:`opened`}),` (`,(0,u.jsx)(t.code,{children:`48px`}),` или `,(0,u.jsx)(t.code,{children:`0px`}),`, fallback `,(0,u.jsx)(t.code,{children:`0px`}),`). PageLayout прибавляет её к `,(0,u.jsx)(t.code,{children:`padding-top`})]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`--page-layout-padding-top`}),` — верхний отступ. По умолчанию `,(0,u.jsx)(t.code,{children:`calc(var(--global-header-height, 72px) + var(--global-page-alert-height, 0px))`})]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`--page-layout-padding-inline`}),` — боковые отступы. <= 1280px: `,(0,u.jsx)(t.code,{children:`24px`}),`, >1280px: `,(0,u.jsx)(t.code,{children:`32px`})]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`--page-layout-padding-bottom`}),` — нижний отступ. <= 1280px: `,(0,u.jsx)(t.code,{children:`24px`}),`, >1280px: `,(0,u.jsx)(t.code,{children:`32px`})]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`стили`,children:`Стили`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-css`,children:`display: flex;
max-width: 1920px;
padding-top: var(--page-layout-padding-top);
margin-inline: auto;
min-height: calc(100dvh - var(--page-layout-padding-top));
padding-inline: var(--page-layout-padding-inline);
padding-bottom: var(--page-layout-padding-bottom);
box-sizing: border-box;
`})})]})}function l(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),i(),r(),o()})))()}d();export{l as default};