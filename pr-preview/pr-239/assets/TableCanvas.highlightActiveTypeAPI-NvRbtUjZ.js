import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-D6YT14Rt.js";import{Tn as i,wn as a}from"./vendor-CjiLN_Yx.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Локальные компоненты/TableCanvas/HighlightActiveType/API`}),`
`,(0,c.jsx)(t.h1,{id:`highlightactivetype--cellsselectionmode-api`,children:`HighlightActiveType / CellsSelectionMode API`}),`
`,(0,c.jsx)(t.h2,{id:`cellsselectionmode`,children:`CellsSelectionMode`}),`
`,(0,c.jsx)(t.p,{children:`Режим фактического выделения ячеек. По нему работают copy/paste, рамка выделения,
fill-handle, затемнение шапки/нумерации.`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`type CellsSelectionMode = 'cell' | 'range-cell' | 'disabled';
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`'range-cell'`})}),` — выделение диапазона ячеек (по умолчанию)`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`'cell'`})}),` — выделение одной ячейки`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`'disabled'`})}),` — выделение ячеек отключено`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`highlightactivetype`,children:`HighlightActiveType`}),`
`,(0,c.jsx)(t.p,{children:`Чисто визуальная подсветка строки (не влияет на copy/paste).`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`type HighlightActiveType = 'cell' | 'row' | 'range-cell' | 'disabled';
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`'row'`})}),` — подсветка строки активной ячейки`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`'disabled'`})}),` — без подсветки строки (по умолчанию)`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`'cell'`})}),`, `,(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`'range-cell'`})}),` — `,(0,c.jsx)(t.code,{children:`@deprecated`}),`, режим выделения теперь задаётся
через `,(0,c.jsx)(t.code,{children:`cellsSelection.mode`})]}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),a(),r()})))()}l();export{s as default};