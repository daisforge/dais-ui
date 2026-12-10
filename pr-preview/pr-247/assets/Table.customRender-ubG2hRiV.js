import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DGhozW34.js";import{Tn as a,wn as o}from"./vendor-CG32sp_e.js";import{n as s,t as c}from"./Table.customRenderCell.stories-CjbFQy23.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`custom-render`,children:`Custom Render`}),`
`,(0,d.jsx)(t.p,{children:`Кастомный рендеринг ячеек таблицы.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`renderCell`}),` — кастомный рендер ячеек данных (доступны `,(0,d.jsx)(t.code,{children:`row`}),`, `,(0,d.jsx)(t.code,{children:`rowIdx`}),`, `,(0,d.jsx)(t.code,{children:`column`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`renderHeaderCell`}),` — кастомный рендер заголовков (`,(0,d.jsx)(t.code,{children:`name`}),` принимает `,(0,d.jsx)(t.code,{children:`string | ReactElement`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`renderSummaryCell`}),` — кастомный рендер итоговых строк`]}),`
`,(0,d.jsxs)(t.li,{children:[`Контексты: `,(0,d.jsx)(t.code,{children:`useRowContext`}),` и `,(0,d.jsx)(t.code,{children:`useHeaderContext`}),` для передачи состояния без лишних ре-рендеров`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Контейнер ячейки должен использовать `,(0,d.jsx)(t.code,{children:`width: '100%'`}),` и `,(0,d.jsx)(t.code,{children:`height: '100%'`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`headerContextValue`}),` предоставляет доступ к состоянию фильтров, сортировки и размера строк`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`rowContextValue`}),` позволяет передавать кастомное состояние в ячейки без перерисовки таблицы`]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-table-customrender-api--docs`,children:`Custom Render API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};