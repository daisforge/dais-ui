import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-B-Q7Ffnm.js";import{Tn as i,wn as a}from"./vendor-D1oX4N9v.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Локальные компоненты/TableCanvas/IsLoading/API`}),`
`,(0,c.jsx)(t.h1,{id:`isloading-api`,children:`IsLoading API`}),`
`,(0,c.jsx)(t.h2,{id:`tableconfigisloading`,children:`tableConfig.isLoading`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`isLoading?: boolean | { boolean: boolean; skeletonRowsCount: number };
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`boolean`})}),` — простой флаг загрузки, количество skeleton-строк определяется автоматически`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`{ boolean, skeletonRowsCount }`})}),` — загрузка с явным указанием количества skeleton-строк`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`tableconfigloadingoverlay`,children:`tableConfig.loadingOverlay`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`loadingOverlay?: {
  active?: boolean; // default: true
  mode?: 'replace' | 'cover'; // default: 'replace'
  spinner?: ReactNode; // default: <Spinner view="secondary" size="l" />
  title?: string; // default: 'Загрузка таблицы', для mode: 'cover' — 'Таблица обновляется'
  subtitle?: string; // default: ''
  showSubtitleDelay?: number; // default: 10000 (10 секунд)
};
`})})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),a(),r()})))()}l();export{s as default};