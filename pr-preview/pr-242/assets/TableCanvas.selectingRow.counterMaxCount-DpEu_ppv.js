import{j as o}from"./react-UEdzNlUe.js";import{e2 as e}from"./vendor-CZrWEE8O.js";import{M as i,S as m}from"./WithTooltip-KJL26V4Q-ykIPC0m4.js";import{T as s}from"./TableCanvas.selectingRow.counterMaxCount.stories-3cPdFvb3.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-CJcH1IIV.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./tableData-DKA5H0bF.js";import"./DocStoryTemplate-CzjjSaGI.js";import"./storySourceDoc-DI6d-aYW.js";import"./TableCanvas-CBogWzaK.js";import"./@sddsjs/sdds_finai-CAt7x2Yy.js";import"./utils-CGy2SqDy.js";import"./constants-B_vwEq3S.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/sdds-finai-TQ1noU9v.js";import"./@salutejs/plasma-icons-CnF5H68z.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-C5OlrZtA.js";import"./Box-BoXglW4y.js";import"./Collapse-BO4fsaIr.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./TableGlide-Dq3Tw9SS.js";import"./@daisforge/glide-data-grid-M5JuSIDU.js";import"./canvas-hypertxt-DsokSIOX.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableTabs-Dv--7KLp.js";import"./sharedUiSearch-D-NC1UyJ.js";import"./TextField-D7If8C2i.js";import"./sharedUtilsInputs-CHBBoKDm.js";import"./Typography-DknQ4Vqe.js";import"./ListOfFilters-DFW2cxPb.js";import"./FiltersActions-BcKprIVn.js";import"./IconButton-D1ilzaaU.js";import"./Tooltip-CsnoqR-B.js";import"./UsefulKnowledgeButton-CNBYiXpP.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-t3RHfroy.js";import"./NumberFormat-DGc5IF5l.js";import"./EmptyState-nsucfBS6.js";import"./unidentified@3x-DQtXNFoa.js";import"./ErrorPage-D90mbYdv.js";import"./Autocomplete-BbeyjUHs.js";function n(r){const t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...r.components};return o.jsxs(o.Fragment,{children:[o.jsx(i,{of:s,name:"Docs"}),`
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
`,o.jsx(m,{})]})}function eo(r={}){const{wrapper:t}={...e(),...r.components};return t?o.jsx(t,{...r,children:o.jsx(n,{...r})}):n(r)}export{eo as default};
