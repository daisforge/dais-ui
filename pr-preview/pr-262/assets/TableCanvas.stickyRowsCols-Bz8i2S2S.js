import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-B2cKVrXo.js";import{Tn as a,wn as o}from"./vendor-B0eZlUT-.js";import{n as s,t as c}from"./TableCanvas.stickyRowsCols.stories-Da7dKz3J.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`липкие-строки-и-колонки-tablecanvas`,children:`Липкие строки и колонки (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.stickyColumns, tableConfig.stickyRows`})}),`
`,(0,d.jsxs)(t.p,{children:[`Строки и колонки, которые прилипают к краю таблицы при прокрутке, как `,(0,d.jsx)(t.code,{children:`position: sticky`}),` в CSS.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Элемент едет вместе с таблицей, пока не дойдёт до края, затем остаётся на месте.`}),`
`,(0,d.jsx)(t.li,{children:`Следующие липкие встают под ним (строки) или правее него (колонки).`}),`
`,(0,d.jsxs)(t.li,{children:[`В отличие от закреплённых колонок (`,(0,d.jsx)(t.code,{children:`columnsControl.pinnedDefault`}),`), липкая колонка остаётся на своём месте в таблице.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Колонки задаются ключами или предикатом по колонке — порядок колонок и реордер не важны.`}),`
`,(0,d.jsx)(t.li,{children:`Строки задаются предикатом или индексами. Предикат работает с сортировкой и фильтрами, его результаты кешируются (подгрузка чанками проверяет только новые строки). Индексы не требуют прохода по строкам — для таблиц на миллионы строк.`}),`
`,(0,d.jsx)(t.li,{children:`Сочетается с закреплёнными колонками, нумерацией строк, группировкой колонок, итоговыми строками и слитыми ячейками.`}),`
`,(0,d.jsx)(t.li,{children:`Разная высота строк поддерживается.`}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-stickyrowscols-api--docs`,children:`StickyRowsCols API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};