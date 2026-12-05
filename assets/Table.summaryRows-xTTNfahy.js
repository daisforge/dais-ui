import{j as o}from"./react-DYHuXpTF.js";import{e3 as i}from"./vendor-CaCP_DZ2.js";import{M as t,S as s}from"./WithTooltip-KJL26V4Q-B7x59LQ7.js";import{T as m}from"./Table.summaryRows.stories-CAmsS_Gc.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CT-rZfBU.js";import"./styled-components-CLO3DtMU.js";import"./@tanstack/react-virtual-Bu8qv1jj.js";import"./preload-helper-DeA7wft2.js";import"./index-Cu4lwwaE.js";import"./index-Dz4tsNGN.js";import"./tableData-DKA5H0bF.js";import"./DocStoryTemplate-qFnfY3jJ.js";import"./storySourceDoc-DI6d-aYW.js";import"./index-BmaccWcy.js";import"./index-BFB8ouFt.js";import"./Table-Cxu64Gtd.js";import"./Switch-8bn2lTpR.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./@salutejs/sdds-finai-D91-XRRK.js";import"./Box-D9KGzXhL.js";import"./Collapse-R58Ye1LI.js";import"./utils-Dr-pGeBJ.js";import"./constants-l3qHCBZY.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-B7SY6gSV.js";import"./react-data-grid-BaSEVdBA.js";import"./TableTabs-MmUISIAm.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-TeknidX1.js";import"./sharedUiSearch-BB1gwca5.js";import"./TextField-DyjrvdAo.js";import"./sharedUtilsInputs-CyKJ_Y13.js";import"./Typography-M4g0lzxv.js";import"./ListOfFilters-DO4Zda-u.js";import"./FiltersActions-CH5xgZ26.js";import"./IconButton-Bx8g2X0k.js";import"./Tooltip-CWoNjp8E.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-D0TKLIXu.js";import"./NumberFormat-BDb3lzt4.js";import"./EmptyState-BPBzePtZ.js";import"./unidentified@3x-iHLYaSSf.js";import"./MassActions-DXXWqR5Y.js";import"./Autocomplete-DNOxIYba.js";function e(n){const r={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...i(),...n.components};return o.jsxs(o.Fragment,{children:[o.jsx(t,{of:m,name:"Docs"}),`
`,o.jsx(r.h1,{id:"summary-rows",children:"Summary Rows"}),`
`,o.jsx(r.p,{children:o.jsx(r.strong,{children:"tableConfig.summaryRows"})}),`
`,o.jsx(r.p,{children:"Итоговые строки в верхней и/или нижней части таблицы."}),`
`,o.jsx(r.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,o.jsxs(r.ul,{children:[`
`,o.jsxs(r.li,{children:["Отображение итогов через ",o.jsx(r.code,{children:"topSummaryRows"})," и ",o.jsx(r.code,{children:"bottomSummaryRows"})," пропсы"]}),`
`,o.jsxs(r.li,{children:["Кнопка переключения видимости в control block (",o.jsx(r.code,{children:"showInControl: true"}),")"]}),`
`,o.jsxs(r.li,{children:["Кастомный рендер через ",o.jsx(r.code,{children:"renderSummaryCell"})," в ",o.jsx(r.code,{children:"columnConfig"})]}),`
`,o.jsxs(r.li,{children:["Колбэк ",o.jsx(r.code,{children:"onChange(checked)"}),": вызывается, когда пользователь переключает тогл «Итоговые строки» в настройках таблицы. Не вызывается при монтировании"]}),`
`]}),`
`,o.jsx(r.h2,{id:"сохранение-выбора-пользователя",children:"Сохранение выбора пользователя"}),`
`,o.jsxs(r.p,{children:["Сохраните значение в ",o.jsx(r.code,{children:"onChange"})," и передайте его обратно в ",o.jsx(r.code,{children:"showDefault"}),":"]}),`
`,o.jsx(r.pre,{children:o.jsx(r.code,{className:"language-tsx",children:`const STORAGE_KEY = 'my-table:summary-rows';

const [showSummary] = useState(
  () => localStorage.getItem(STORAGE_KEY) !== 'false',
);

<Table
  tableConfig={{
    summaryRows: {
      showDefault: showSummary,
      showInControl: true,
      onChange: (checked) =>
        localStorage.setItem(STORAGE_KEY, String(checked)),
    },
  }}
  ...
/>;
`})}),`
`,o.jsxs(r.blockquote,{children:[`
`,o.jsxs(r.p,{children:[o.jsx(r.code,{children:"showDefault"})," читается только при монтировании таблицы. Если поменять его позже, текущее состояние тогла не изменится."]}),`
`]}),`
`,o.jsx(r.h2,{id:"особенности",children:"Особенности"}),`
`,o.jsxs(r.ul,{children:[`
`,o.jsx(r.li,{children:"Количество элементов массива = количество итоговых строк"}),`
`,o.jsx(r.li,{children:"Пустой массив — итоговые строки не отображаются"}),`
`,o.jsxs(r.li,{children:[o.jsx(r.code,{children:"renderSummaryCell"})," получает ",o.jsx(r.code,{children:"RenderSummaryCellProps"})," с данными итоговой строки"]}),`
`]}),`
`,o.jsxs(r.blockquote,{children:[`
`,o.jsxs(r.p,{children:["Подробнее о типах и пропсах — ",o.jsx(r.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-table-summaryrows-api--docs",children:"Summary Rows API"})]}),`
`]}),`
`,o.jsx(s,{})]})}function no(n={}){const{wrapper:r}={...i(),...n.components};return r?o.jsx(r,{...n,children:o.jsx(e,{...n})}):e(n)}export{no as default};
