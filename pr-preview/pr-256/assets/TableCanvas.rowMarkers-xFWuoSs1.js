import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-xh4wf6Ng.js";import{Tn as a,wn as o}from"./vendor-Dag4UjK7.js";import{n as s,t as c}from"./TableCanvas.rowMarkers.stories-D0-dcFqn.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`rowmarkers-tablecanvas`,children:`RowMarkers (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.rowMarkers`})}),`
`,(0,d.jsxs)(t.p,{children:[`Сервисный столбец с нумерацией строк. Frozen, вставляется первым, исключён из reorder/pin/hide/sort/grouping. Поддерживает плоский и древовидный (`,(0,d.jsx)(t.code,{children:`subRows`}),`) режимы любой глубины вложенности.`]}),`
`,(0,d.jsx)(t.h2,{id:`быстрый-старт`,children:`Быстрый старт`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TableCanvas
  tableConfig={{
    rowMarkers: {
      startIndex: 1,
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>
`})}),`
`,(0,d.jsxs)(t.h2,{id:`flatindex-vs-rowindex`,children:[(0,d.jsx)(t.code,{children:`flatIndex`}),` vs `,(0,d.jsx)(t.code,{children:`rowIndex`})]}),`
`,(0,d.jsxs)(t.p,{children:[`Если ветка свернута, но нужно сохранить «сквозные» номера — используйте `,(0,d.jsx)(t.code,{children:`flatIndex`}),`.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`полностью раскрыто: `,(0,d.jsx)(t.code,{children:`1, 2, 3, 4, 5`})]}),`
`,(0,d.jsxs)(t.li,{children:[`после сворачивания середины: `,(0,d.jsx)(t.code,{children:`1, 2, 5`}),` (а не `,(0,d.jsx)(t.code,{children:`1, 2, 3`}),`)`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`rowIndex`}),` зависит только от видимых строк — номера будут «прыгать».`]}),`
`,(0,d.jsx)(t.h2,{id:`частичная-перерисовка`,children:`Частичная перерисовка`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`getRowMarker`}),` должна быть чистой функцией. Вызывается не только при полной отрисовке таблицы, но и при ховере/скролле — для одной ячейки. Не используйте внешние переменные-счётчики — используйте аргументы (`,(0,d.jsx)(t.code,{children:`siblingPath`}),`, `,(0,d.jsx)(t.code,{children:`flatIndex`}),`, `,(0,d.jsx)(t.code,{children:`siblingIndex`}),`, `,(0,d.jsx)(t.code,{children:`parentKey`}),`), они всегда актуальны.`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-rowmarkers-api--docs`,children:`RowMarkers API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};