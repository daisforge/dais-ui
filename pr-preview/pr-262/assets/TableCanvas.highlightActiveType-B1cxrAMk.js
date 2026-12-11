import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-B2cKVrXo.js";import{Tn as a,wn as o}from"./vendor-B0eZlUT-.js";import{n as s,t as c}from"./TableCanvas.highlightActiveType.stories-DMM3iT1H.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`highlight-active-type`,children:`Highlight Active Type`}),`
`,(0,d.jsx)(t.p,{children:`Две независимые оси:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`tableConfig.cellsSelection.mode`})}),` — режим фактического выделения ячеек. По нему
работают copy/paste, рамка, fill-handle, затемнение шапки/нумерации.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`tableConfig.highlightActiveType`})}),` — чисто визуальная подсветка строки.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`cellsselectionmode`,children:`cellsSelection.mode`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`'range-cell'`}),` — выделение диапазона ячеек (по умолчанию)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`'cell'`}),` — выделение одной ячейки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`'disabled'`}),` — выделение ячеек отключено`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`highlightactivetype`,children:`highlightActiveType`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`'row'`}),` — подсветка строки активной ячейки (залипает на строке клика; стрелки
двигают выделение, подсветка остаётся; перекрывается выделением на активной
ячейке)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`'disabled'`}),` — без подсветки строки (по умолчанию)`]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Deprecated:`}),` значения `,(0,d.jsx)(t.code,{children:`highlightActiveType`}),` `,(0,d.jsx)(t.code,{children:`'cell'`}),` и `,(0,d.jsx)(t.code,{children:`'range-cell'`}),`
устарели — режим выделения теперь задаётся через `,(0,d.jsx)(t.code,{children:`cellsSelection.mode`}),`. Для
`,(0,d.jsx)(t.code,{children:`highlightActiveType`}),` используйте только `,(0,d.jsx)(t.code,{children:`'row'`}),` / `,(0,d.jsx)(t.code,{children:`'disabled'`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Оси независимы: можно `,(0,d.jsx)(t.code,{children:`cellsSelection.mode='range-cell'`}),` + `,(0,d.jsx)(t.code,{children:`highlightActiveType='row'`}),`.`]}),`
`,(0,d.jsx)(t.li,{children:`Работает совместно с row markers и различными размерами строк.`}),`
`,(0,d.jsx)(t.li,{children:`Режимы переключаются динамически.`}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-highlightactivetype-api--docs`,children:`HighlightActiveType API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};