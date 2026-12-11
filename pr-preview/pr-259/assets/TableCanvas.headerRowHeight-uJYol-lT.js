import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DpUyW564.js";import{Tn as a,wn as o}from"./vendor-gP4HEvQ1.js";import{n as s,t as c}from"./TableCanvas.headerRowHeight.stories-D0chSakE.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`headerrowheight-tablecanvas`,children:`HeaderRowHeight (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.headerRowHeight`})}),`
`,(0,d.jsxs)(t.p,{children:[`Настройка высоты ряда шапки таблицы. Одно число задаёт высоту заголовков. По умолчанию `,(0,d.jsx)(t.code,{children:`33`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Фиксированная высота ряда шапки (`,(0,d.jsx)(t.code,{children:`number`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Значение задаётся один раз в `,(0,d.jsx)(t.code,{children:`tableConfig`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Применяется ко всем уровням объединённой (групповой) шапки одинаково; свою высоту уровням групп задаёт `,(0,d.jsx)(t.code,{children:`groupHeaderRowHeight`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`tableconfigheaderrowheight`,children:`tableConfig.headerRowHeight`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`number`})}),` — высота одного ряда шапки в пикселях`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`по умолчанию`}),` — `,(0,d.jsx)(t.code,{children:`33`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`поведение-с-объединёнными-шапками`,children:`Поведение с объединёнными шапками`}),`
`,(0,d.jsxs)(t.p,{children:[`Без `,(0,d.jsx)(t.code,{children:`groupHeaderRowHeight`}),` значение применяется к `,(0,d.jsx)(t.strong,{children:`каждому`}),` уровню шапки: и к листовому (нижнему) ряду
колонок, и к каждому уровню объединённых заголовков. Поэтому при `,(0,d.jsx)(t.code,{children:`N`}),` уровнях
группировки итоговая высота шапки считается так:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{children:`итоговая высота = headerRowHeight * (1 + число уровней групп)
`})}),`
`,(0,d.jsx)(t.h2,{id:`tableconfiggroupheaderrowheight`,children:`tableConfig.groupHeaderRowHeight`}),`
`,(0,d.jsxs)(t.p,{children:[`Высота `,(0,d.jsx)(t.strong,{children:`каждого уровня`}),` объединённых (групповых) заголовков. По умолчанию равна
`,(0,d.jsx)(t.code,{children:`headerRowHeight`}),`. Нужна, когда нижний ряд шапки выше уровней групп, например при
переносе названий колонок на несколько строк:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{children:`итоговая высота = headerRowHeight + groupHeaderRowHeight * число уровней групп
`})}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-api-tableconfig--api`,children:`API tableConfig`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};