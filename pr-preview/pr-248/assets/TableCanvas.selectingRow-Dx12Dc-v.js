import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-BmjT8g3F.js";import{Tn as a,wn as o}from"./vendor-DNEARJQY.js";import{n as s,t as c}from"./TableCanvas.selectingRow.simple.stories-DqzLTuug.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`selecting-row`,children:`Selecting Row`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.selecting`})}),`
`,(0,d.jsx)(t.p,{children:`Выбор строк таблицы с помощью чекбоксов.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Управляемое состояние через `,(0,d.jsx)(t.code,{children:`ReadonlySet<string | number>`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Кнопка переключения видимости в control block (`,(0,d.jsx)(t.code,{children:`showInControl: true`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Контроль на уровне строк: `,(0,d.jsx)(t.code,{children:`rowCheckboxDisabled`}),`, `,(0,d.jsx)(t.code,{children:`rowShowCheckbox`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Поддержка иерархических таблиц через `,(0,d.jsx)(t.code,{children:`selectingRules.levels`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомизация summary-чекбокса через `,(0,d.jsx)(t.code,{children:`summaryChecked`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Ограничение числа в счётчике выбранных — `,(0,d.jsx)(t.code,{children:`summaryCounterMaxCount`}),` (при превышении показывает «N+», например `,(0,d.jsx)(t.code,{children:`99+`}),`). См. `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-selectingrow-countermaxcount--docs`,children:`Ограничение счётчика (99+)`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`rowKeyGetter`}),` должен возвращать уникальный идентификатор строки`]}),`
`,(0,d.jsxs)(t.li,{children:[`В иерархических таблицах `,(0,d.jsx)(t.code,{children:`selectingRules.levels`}),` определяет, на каких уровнях доступен выбор`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`rowGetStates`}),` позволяет полностью переопределить логику чекбоксов (checked, indeterminate, disabled)`]}),`
`,(0,d.jsx)(t.li,{children:`Accent-кнопки в mass action panel всегда видимы при компрессии`}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-selecting-api--docs`,children:`Selecting API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};