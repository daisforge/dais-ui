import{j as o}from"./react-UEdzNlUe.js";import{e3 as e}from"./vendor-DVtgO6EE.js";import{M as i,S as m}from"./WithTooltip-KJL26V4Q-pchcsPBA.js";import{T as s}from"./TableCanvas.selectingRow.counterMaxCount.stories-DqS7j3a0.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CRFbvgoA.js";import"./@tanstack/react-virtual-kWOCb7iL.js";import"./preload-helper-ByAByWgw.js";import"./index-Cu4lwwaE.js";import"./index-15Hvy_Jz.js";import"./tableData-DKA5H0bF.js";import"./DocStoryTemplate-B3Uyz8Pt.js";import"./storySourceDoc-DI6d-aYW.js";import"./TableCanvas-ClM_jwnw.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./utils-BEPIkTRC.js";import"./constants-l3qHCBZY.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/sdds-finai-yh3ZtLw6.js";import"./@salutejs/plasma-icons-Ca4eR1WU.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-CFR__Ubw.js";import"./Box-doWUkKox.js";import"./Collapse-B4sgWF_S.js";import"./TableGlide-CorQSoPK.js";import"./@daisforge/glide-data-grid-DkQc1f1_.js";import"./canvas-hypertxt-DsokSIOX.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableStateColors-CGhRd5g5.js";import"./lodash.isequal-mFNAsUE8.js";import"./TableTabs-B2-3bCAv.js";import"./sharedUiSearch--CNd-1NC.js";import"./TextField-CPsZ0uKF.js";import"./sharedUtilsInputs-CErvz1sP.js";import"./Typography-Bls7qGb_.js";import"./ListOfFilters-D3yZFtoQ.js";import"./FiltersActions-O4J_a7Cu.js";import"./IconButton-zf6hxnFt.js";import"./Tooltip-C9j-y4EE.js";import"./Combobox-C5WfWpsv.js";import"./NumberFormat-MGxEDEJh.js";import"./EmptyState-D5PwYz2Y.js";import"./unidentified@3x-Dft7iYeR.js";import"./ErrorPage-B1lsNice.js";import"./Autocomplete--p-JIirF.js";function r(n){const t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...n.components};return o.jsxs(o.Fragment,{children:[o.jsx(i,{of:s,name:"Docs"}),`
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
