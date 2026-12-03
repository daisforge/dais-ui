import{j as o}from"./react-UEdzNlUe.js";import{e3 as e}from"./vendor-CMrD1JJm.js";import{M as i,S as m}from"./WithTooltip-KJL26V4Q-xlBoumld.js";import{T as s}from"./TableCanvas.selectingRow.counterMaxCount.stories-Cku0_rI1.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-IKYyaUSI.js";import"./@tanstack/react-virtual-CdmqN7rh.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Dcib-yB6.js";import"./tableData-DKA5H0bF.js";import"./DocStoryTemplate-8rkNpI2H.js";import"./storySourceDoc-DI6d-aYW.js";import"./TableCanvas-Dvy_trLC.js";import"./@sddsjs/sdds_finai-CTcnfA4b.js";import"./utils-DxN9DEGO.js";import"./constants-C6GWE--G.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/sdds-finai-0eFQVzMO.js";import"./@salutejs/plasma-icons-C-jbBKBg.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-iwJiQNeE.js";import"./Box-idiOoiL8.js";import"./Collapse-D0NwYeYB.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./TableGlide-DUGlQAda.js";import"./@daisforge/glide-data-grid-CvFP0n06.js";import"./canvas-hypertxt-DsokSIOX.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableTabs-C1QqfUOQ.js";import"./sharedUiSearch-CtQd4-e6.js";import"./TextField-PKJQMlVL.js";import"./sharedUtilsInputs-CHcfxe-9.js";import"./Typography-BTBvH1BH.js";import"./ListOfFilters-D27jF2r_.js";import"./FiltersActions-i7uhQRCC.js";import"./IconButton-BaaDZr_L.js";import"./Tooltip-DkvF8DAe.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-C6OLjbly.js";import"./NumberFormat-n6woT-n5.js";import"./EmptyState-CLM5SvKc.js";import"./unidentified@3x-CnFfUH1M.js";import"./ErrorPage-Df4Z4WSj.js";import"./Autocomplete-BKGPLKJD.js";function r(n){const t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...n.components};return o.jsxs(o.Fragment,{children:[o.jsx(i,{of:s,name:"Docs"}),`
`,o.jsx(t.h1,{id:"selectingrow--ограничение-счётчика-99",children:"SelectingRow — ограничение счётчика (99+)"}),`
`,o.jsx(t.p,{children:o.jsx(t.strong,{children:"tableConfig.selecting.summaryCounterMaxCount"})}),`
`,o.jsx(t.p,{children:`Ограничивает максимальное отображаемое число в счётчике выбранных строк — и в шапке
таблицы, и в панели массовых действий. Если выбрано больше — счётчик показывает «N+».`}),`
`,o.jsx(t.p,{children:`Не ограничивает само выделение (выбрать можно сколько угодно), влияет только на
отображение числа.`}),`
`,o.jsx(t.h2,{id:"использование",children:"Использование"}),`
`,o.jsx(t.pre,{children:o.jsx(t.code,{className:"language-tsx",children:`<TableCanvas
  tableConfig={{
    selecting: {
      state: selectingRowState,
      rowKeyGetter: (r) => r.id,
      // при > 99 выбранных счётчик покажет «99+»
      summaryCounterMaxCount: 99,
    },
  }}
  columnConfig={columns}
  rows={rows}
/>
`})}),`
`,o.jsx(t.h2,{id:"поведение",children:"Поведение"}),`
`,o.jsxs(t.ul,{children:[`
`,o.jsxs(t.li,{children:[o.jsx(t.code,{children:"selectedCount <= summaryCounterMaxCount"})," — показывается точное число."]}),`
`,o.jsxs(t.li,{children:[o.jsx(t.code,{children:"selectedCount > summaryCounterMaxCount"})," — показывается ",o.jsx(t.code,{children:"«summaryCounterMaxCount+»"}),`
(например, `,o.jsx(t.code,{children:"99+"}),")."]}),`
`,o.jsx(t.li,{children:"Поле опционально: без него счётчик показывает точное число без ограничения."}),`
`]}),`
`,o.jsxs(t.blockquote,{children:[`
`,o.jsxs(t.p,{children:["Типы SelectingRow — ",o.jsx(t.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-selectingrow-api--docs",children:"SelectingRow API"})]}),`
`]}),`
`,o.jsx(m,{})]})}function ro(n={}){const{wrapper:t}={...e(),...n.components};return t?o.jsx(t,{...n,children:o.jsx(r,{...n})}):r(n)}export{ro as default};
