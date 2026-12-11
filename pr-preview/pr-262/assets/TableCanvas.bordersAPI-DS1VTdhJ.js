import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-B2cKVrXo.js";import{Tn as i,wn as a}from"./vendor-B0eZlUT-.js";import{n as o,t as s}from"./TypeSourceViewer-1dvnZQ0c.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Локальные компоненты/TableCanvas/Borders/API`}),`
`,(0,u.jsx)(t.h1,{id:`borders-api`,children:`Borders API`}),`
`,(0,u.jsx)(t.h2,{id:`tableconfigborders`,children:`tableConfig.borders`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/types/table-config.type.ts`,typeName:`BordersConfig`}),`
`,(0,u.jsx)(t.h2,{id:`cellbordervisibility`,children:`CellBorderVisibility`}),`
`,(0,u.jsxs)(t.p,{children:[`Стороны рамки одной ячейки, которые возвращает `,(0,u.jsx)(t.code,{children:`getCellBorder`}),`. Для каждой
стороны:`]}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`true`}),` — рисовать линию;`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`false`}),` — не рисовать линию;`]}),`
`,(0,u.jsx)(t.li,{children:`поле не задано — сторона берётся с уровня ниже (настройка колонки, строки или
общая).`}),`
`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/types/table-config.type.ts`,typeName:`CellBorderVisibility`}),`
`,(0,u.jsx)(t.h2,{id:`bordersgetverticalborder`,children:`borders.getVerticalBorder`}),`
`,(0,u.jsxs)(t.p,{children:[`Точечная вертикальная линия справа от колонки. Колбэк получает `,(0,u.jsx)(t.code,{children:`columnKey`}),` и
`,(0,u.jsx)(t.code,{children:`columnIndex`}),` (в порядке отрисовки, закреплённые в начале) и возвращает `,(0,u.jsx)(t.code,{children:`true`}),`
или `,(0,u.jsx)(t.code,{children:`false`}),`, чтобы переопределить общую настройку `,(0,u.jsx)(t.code,{children:`borders.vertical`}),`, или
`,(0,u.jsx)(t.code,{children:`undefined`}),`, чтобы оставить её.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Колбэк зовётся на каждую видимую колонку при каждой перерисовке, поэтому должен
быть быстрым. Если условие зависит от набора колонок, держите этот набор в `,(0,u.jsx)(t.code,{children:`Set`}),`
заранее (вне колбэка) и проверяйте через `,(0,u.jsx)(t.code,{children:`has`}),` — так проверка остаётся дешёвой
и не растёт с числом колонок:`]}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`const COLUMNS_WITHOUT_RIGHT_BORDER = new Set(['priority', 'issueType']);

borders={{
  getVerticalBorder: ({ columnKey }) =>
    COLUMNS_WITHOUT_RIGHT_BORDER.has(columnKey) ? false : undefined,
}}
`})}),`
`,(0,u.jsxs)(t.p,{children:[`Тот же приём подходит и для `,(0,u.jsx)(t.code,{children:`getHorizontalBorder`}),` и `,(0,u.jsx)(t.code,{children:`getCellBorder`}),`: тяжёлые
вычисления и наборы данных готовьте заранее, а в колбэке оставляйте только
быструю проверку.`]})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),a(),r(),o()})))()}d();export{l as default};