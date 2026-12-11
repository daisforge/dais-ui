import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-DGhozW34.js";import{Tn as i,wn as a}from"./vendor-CG32sp_e.js";import{n as o,t as s}from"./TypeSourceViewer-Bhdja16x.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Локальные компоненты/TableCanvas/CellsSelection/API`}),`
`,(0,u.jsx)(t.h1,{id:`cellsselection-api`,children:`CellsSelection API`}),`
`,(0,u.jsx)(t.h2,{id:`cellsselectionmode`,children:`CellsSelectionMode`}),`
`,(0,u.jsxs)(t.p,{children:[`Режим фактического (нативного) выделения ячеек — `,(0,u.jsx)(t.code,{children:`tableConfig.cellsSelection.mode`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableGlide/types.ts`,typeName:`CellsSelectionMode`}),`
`,(0,u.jsx)(t.h2,{id:`controlled-режим`,children:`Controlled-режим`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`tableConfig.cellsSelection.state`}),` — внешний (controlled) контроль нативного выделения,
`,(0,u.jsx)(t.code,{children:`state`}),`-кортеж `,(0,u.jsx)(t.code,{children:`[GridSelection, setter]`}),`:`]}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-ts`,children:`cellsSelection?: {
  state?: [
    GridSelection,
    React.Dispatch<React.SetStateAction<GridSelection>>
  ];
};
`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[`Сброс: `,(0,u.jsx)(t.code,{children:`setter({ current: undefined, rows: CompactSelection.empty(), columns: CompactSelection.empty() })`}),`.`]}),`
`,(0,u.jsx)(t.li,{children:`Контролирует нативное выделение (ячейки/диапазон/смежные строки и колонки).
Несмежный Ctrl-выбор колонок/строк — внутренний.`}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`CompactSelection`}),` (значение) и `,(0,u.jsx)(t.code,{children:`GridSelection`}),` (тип) реэкспортируются из
`,(0,u.jsx)(t.code,{children:`@daisforge/ui/components/TableCanvas`}),`.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`cellsselectionconfig`,children:`CellsSelectionConfig`}),`
`,(0,u.jsxs)(t.p,{children:[`Конфиг выделения колонок (`,(0,u.jsx)(t.code,{children:`tableConfig.cellsSelection`}),`).`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/types/table-config.type.ts`,typeName:`CellsSelectionConfig`})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),a(),r(),o()})))()}d();export{l as default};