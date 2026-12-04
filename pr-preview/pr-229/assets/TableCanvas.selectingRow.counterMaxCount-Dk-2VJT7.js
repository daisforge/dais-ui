import{j as o}from"./react-UEdzNlUe.js";import{e3 as e}from"./vendor-BV0gV1VS.js";import{M as i,S as m}from"./WithTooltip-KJL26V4Q-CtG95DRM.js";import{T as s}from"./TableCanvas.selectingRow.counterMaxCount.stories-Cw4HrwDp.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CxzYahXk.js";import"./@tanstack/react-virtual-C8mYwpch.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Ccmmi3QR.js";import"./tableData-DKA5H0bF.js";import"./DocStoryTemplate-CHkIfagq.js";import"./storySourceDoc-DI6d-aYW.js";import"./TableCanvas-C4Rcw9b0.js";import"./@sddsjs/sdds_finai-DP4jjeRt.js";import"./utils-4p6Ab23D.js";import"./constants-21JrdrBx.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/sdds-finai-CNBf-rgQ.js";import"./@salutejs/plasma-icons-B7bnhNbY.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-4GTnQqga.js";import"./Box-qMnpo-Hq.js";import"./Collapse-D0-RtPiC.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./TableGlide-nNvdZrQI.js";import"./@daisforge/glide-data-grid-CZ85BRXu.js";import"./canvas-hypertxt-DsokSIOX.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableTabs-4yHK-sA_.js";import"./sharedUiSearch-DYuPSeiF.js";import"./TextField-D9Z7bL_6.js";import"./sharedUtilsInputs-g_sA5wGL.js";import"./Typography-DrFrIBqH.js";import"./ListOfFilters-CWOaoHde.js";import"./FiltersActions-B_YBzhTz.js";import"./IconButton-J-dBm5Jp.js";import"./Tooltip-Cyh4u6vO.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-B82qDk5v.js";import"./NumberFormat-BLPGh9l4.js";import"./EmptyState-D3y-BAOy.js";import"./unidentified@3x-CnFfUH1M.js";import"./ErrorPage-DBqZDvSV.js";import"./Autocomplete-DxLvcPHK.js";function r(n){const t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...n.components};return o.jsxs(o.Fragment,{children:[o.jsx(i,{of:s,name:"Docs"}),`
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
