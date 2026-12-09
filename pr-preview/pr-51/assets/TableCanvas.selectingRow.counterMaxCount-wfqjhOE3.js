import{j as o}from"./react-UEdzNlUe.js";import{e2 as e}from"./vendor-CZrWEE8O.js";import{M as i,S as m}from"./WithTooltip-KJL26V4Q-CClw2CYl.js";import{T as s}from"./TableCanvas.selectingRow.counterMaxCount.stories-Gx8RfbQY.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-ByAByWgw.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./tableData-DKA5H0bF.js";import"./DocStoryTemplate-DHJjnGKl.js";import"./storySourceDoc-DI6d-aYW.js";import"./TableCanvas-D17_5V_b.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./utils-jLvLYJxn.js";import"./constants-l3qHCBZY.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/sdds-finai-DcpuUoX7.js";import"./@salutejs/plasma-icons-gMxe_GlC.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-l7JCb81r.js";import"./Box-BoXglW4y.js";import"./Collapse-CsyVJFAD.js";import"./TableGlide-2aD98hyW.js";import"./@daisforge/glide-data-grid-D3PvCloA.js";import"./canvas-hypertxt-DsokSIOX.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableStateColors-CGhRd5g5.js";import"./lodash.isequal-mFNAsUE8.js";import"./TableTabs-B92M5gM2.js";import"./sharedUiSearch-BydN4M2E.js";import"./TextField-DZGS8q1w.js";import"./sharedUtilsInputs-CGjdpUFP.js";import"./Typography-CdVJdXF-.js";import"./ListOfFilters-gJ64k67R.js";import"./FiltersActions-D4fD3Hog.js";import"./IconButton-kSjI-UYL.js";import"./Tooltip-DXBr5zpC.js";import"./Combobox-Sg8s2khj.js";import"./NumberFormat-CDdGwuTg.js";import"./EmptyState-bEgc85Zz.js";import"./unidentified@3x-Dft7iYeR.js";import"./ErrorPage-Beotugyk.js";import"./Autocomplete-BrQY1lER.js";function r(n){const t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...n.components};return o.jsxs(o.Fragment,{children:[o.jsx(i,{of:s,name:"Docs"}),`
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
