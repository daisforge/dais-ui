import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{_ as n,d as r,p as i}from"./blocks-GpZbEV-P.js";import{mt as a,pt as o}from"./vendor-D2qwZbwG.js";import{n as s,t as c}from"./TableCanvas.errorState.stories-DNQipEEK.js";function l(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(r,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`tablecanvas-error-state`,children:`TableCanvas Error State`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.errorState`})}),`
`,(0,d.jsx)(t.p,{children:`Состояние ошибки таблицы. Показывается после завершения загрузки, если данные или схема таблицы не были получены корректно.`}),`
`,(0,d.jsx)(t.h2,{id:`что-показывают-сценарии`,children:`Что показывают сценарии`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Default Error State`}),` показывает дефолтный `,(0,d.jsx)(t.code,{children:`ErrorPage`}),` после завершения loading.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Custom Error State`}),` показывает настройку через `,(0,d.jsx)(t.code,{children:`statusCode`}),`, `,(0,d.jsx)(t.code,{children:`customStatuses`}),` и `,(0,d.jsx)(t.code,{children:`buttonHandler`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Grouped Columns Error State`}),` демонстрирует overlay ниже grouped headers.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Full Content Error State Without Headers`}),` имитирует сценарий, когда схема колонок не пришла с бэкенда и error state занимает всю content-область.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Error State With Control Block And Pagination`}),` проверяет совместимость состояния с control block, pagination и настройкой размера строк.`]}),`
`]}),`
`,(0,d.jsx)(i,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),n(),s()})))()}f();export{u as default};