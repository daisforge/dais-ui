import{j as r}from"./react-DYHuXpTF.js";import{df as t}from"./vendor-CmnhtPHc.js";import{M as n,S as s}from"./WithTooltip-KJL26V4Q-D7BaHUXL.js";import{T as d}from"./Table.customRenderCell.stories-C9pXJoPF.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CT-rZfBU.js";import"./styled-components-C4DFK53o.js";import"./@tanstack/react-virtual-CC0PM0aV.js";import"./preload-helper-DeA7wft2.js";import"./index-Cu4lwwaE.js";import"./index-BxzKS4Qb.js";import"./tableData-DKA5H0bF.js";import"./DocStoryTemplate-BNCm8F5x.js";import"./storySourceDoc-tVKyHcEN.js";import"./Box-Dyn8hCEr.js";import"./Table-CpirsN3N.js";import"./Switch-mHi81FwB.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./@salutejs/sdds-finai-oCujFLl2.js";import"./Collapse-B79YvYBo.js";import"./utils-BFCYhYJk.js";import"./constants-YnncqoDz.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-0JLgJUlc.js";import"./react-data-grid-D9Z46EKS.js";import"./TableTabs-D-CZaX8q.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-DDAsBwr6.js";import"./sharedUiSearch-4TMg_d_P.js";import"./TextField-DG3Bi3fi.js";import"./sharedUtilsInputs-CMViPoWl.js";import"./Typography-2UMzyIZ1.js";import"./ListOfFilters-BYRFbhG4.js";import"./FiltersActions-DSs5iRKR.js";import"./IconButton-C-dCHwAV.js";import"./Tooltip-DoEwdTl1.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-Drf8RoZP.js";import"./NumberFormat-Cyx7lcoC.js";import"./EmptyState-CgV4fkmf.js";import"./unidentified@3x-iHLYaSSf.js";import"./MassActions-CUrwfNnS.js";import"./Autocomplete-BfGQgu2E.js";function i(o){const e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...t(),...o.components};return r.jsxs(r.Fragment,{children:[r.jsx(n,{of:d,name:"Docs"}),`
`,r.jsx(e.h1,{id:"custom-render",children:"Custom Render"}),`
`,r.jsx(e.p,{children:"Кастомный рендеринг ячеек таблицы."}),`
`,r.jsx(e.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,r.jsxs(e.ul,{children:[`
`,r.jsxs(e.li,{children:[r.jsx(e.code,{children:"renderCell"})," — кастомный рендер ячеек данных (доступны ",r.jsx(e.code,{children:"row"}),", ",r.jsx(e.code,{children:"rowIdx"}),", ",r.jsx(e.code,{children:"column"}),")"]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.code,{children:"renderHeaderCell"})," — кастомный рендер заголовков (",r.jsx(e.code,{children:"name"})," принимает ",r.jsx(e.code,{children:"string | ReactElement"}),")"]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.code,{children:"renderSummaryCell"})," — кастомный рендер итоговых строк"]}),`
`,r.jsxs(e.li,{children:["Контексты: ",r.jsx(e.code,{children:"useRowContext"})," и ",r.jsx(e.code,{children:"useHeaderContext"})," для передачи состояния без лишних ре-рендеров"]}),`
`]}),`
`,r.jsx(e.h2,{id:"особенности",children:"Особенности"}),`
`,r.jsxs(e.ul,{children:[`
`,r.jsxs(e.li,{children:["Контейнер ячейки должен использовать ",r.jsx(e.code,{children:"width: '100%'"})," и ",r.jsx(e.code,{children:"height: '100%'"})]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.code,{children:"headerContextValue"})," предоставляет доступ к состоянию фильтров, сортировки и размера строк"]}),`
`,r.jsxs(e.li,{children:[r.jsx(e.code,{children:"rowContextValue"})," позволяет передавать кастомное состояние в ячейки без перерисовки таблицы"]}),`
`]}),`
`,r.jsxs(e.blockquote,{children:[`
`,r.jsxs(e.p,{children:["Подробнее о типах и пропсах — ",r.jsx(e.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-table-customrender-api--docs",children:"Custom Render API"})]}),`
`]}),`
`,r.jsx(s,{})]})}function rr(o={}){const{wrapper:e}={...t(),...o.components};return e?r.jsx(e,{...o,children:r.jsx(i,{...o})}):i(o)}export{rr as default};
