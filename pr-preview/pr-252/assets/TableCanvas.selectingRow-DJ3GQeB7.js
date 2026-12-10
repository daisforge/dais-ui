import{j as e}from"./react-UEdzNlUe.js";import{e3 as n}from"./vendor-DVtgO6EE.js";import{M as t,S as s}from"./WithTooltip-KJL26V4Q-CLymiG9u.js";import{S as c}from"./TableCanvas.selectingRow.simple.stories-CP_h9TBA.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CRFbvgoA.js";import"./@tanstack/react-virtual-kWOCb7iL.js";import"./preload-helper-DACs2kHr.js";import"./index-Cu4lwwaE.js";import"./index-15Hvy_Jz.js";import"./tableData-DKA5H0bF.js";import"./DocStoryTemplate-BKHNSEj-.js";import"./storySourceDoc-DI6d-aYW.js";import"./TableCanvas-Cqj7OqTb.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./utils-BEPIkTRC.js";import"./constants-l3qHCBZY.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/sdds-finai-yh3ZtLw6.js";import"./@salutejs/plasma-icons-Ca4eR1WU.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-CFR__Ubw.js";import"./Box-doWUkKox.js";import"./Collapse-B4sgWF_S.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./TableGlide-CdFNYBDZ.js";import"./@daisforge/glide-data-grid-tx-WVjdT.js";import"./canvas-hypertxt-DsokSIOX.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableTabs-B2-3bCAv.js";import"./sharedUiSearch--CNd-1NC.js";import"./TextField-CPsZ0uKF.js";import"./sharedUtilsInputs-CErvz1sP.js";import"./Typography-BnOvh24m.js";import"./ListOfFilters-BMWJF7S6.js";import"./FiltersActions-DJndy4II.js";import"./IconButton-zf6hxnFt.js";import"./Tooltip-C9j-y4EE.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-C5WfWpsv.js";import"./NumberFormat-MGxEDEJh.js";import"./EmptyState-cb1mu6Pn.js";import"./unidentified@3x-B_ELrMrP.js";import"./ErrorPage-Ce8Nfb3I.js";import"./Autocomplete--p-JIirF.js";function r(o){const i={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...n(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{of:c,name:"Docs"}),`
`,e.jsx(i.h1,{id:"selecting-row",children:"Selecting Row"}),`
`,e.jsx(i.p,{children:e.jsx(i.strong,{children:"tableConfig.selecting"})}),`
`,e.jsx(i.p,{children:"Выбор строк таблицы с помощью чекбоксов."}),`
`,e.jsx(i.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsxs(i.li,{children:["Управляемое состояние через ",e.jsx(i.code,{children:"ReadonlySet<string | number>"})]}),`
`,e.jsxs(i.li,{children:["Кнопка переключения видимости в control block (",e.jsx(i.code,{children:"showInControl: true"}),")"]}),`
`,e.jsxs(i.li,{children:["Контроль на уровне строк: ",e.jsx(i.code,{children:"rowCheckboxDisabled"}),", ",e.jsx(i.code,{children:"rowShowCheckbox"})]}),`
`,e.jsxs(i.li,{children:["Поддержка иерархических таблиц через ",e.jsx(i.code,{children:"selectingRules.levels"})]}),`
`,e.jsxs(i.li,{children:["Кастомизация summary-чекбокса через ",e.jsx(i.code,{children:"summaryChecked"})]}),`
`,e.jsxs(i.li,{children:["Ограничение числа в счётчике выбранных — ",e.jsx(i.code,{children:"summaryCounterMaxCount"})," (при превышении показывает «N+», например ",e.jsx(i.code,{children:"99+"}),"). См. ",e.jsx(i.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-selectingrow-countermaxcount--docs",children:"Ограничение счётчика (99+)"})]}),`
`]}),`
`,e.jsx(i.h2,{id:"особенности",children:"Особенности"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsxs(i.li,{children:[e.jsx(i.code,{children:"rowKeyGetter"})," должен возвращать уникальный идентификатор строки"]}),`
`,e.jsxs(i.li,{children:["В иерархических таблицах ",e.jsx(i.code,{children:"selectingRules.levels"})," определяет, на каких уровнях доступен выбор"]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.code,{children:"rowGetStates"})," позволяет полностью переопределить логику чекбоксов (checked, indeterminate, disabled)"]}),`
`,e.jsx(i.li,{children:"Accent-кнопки в mass action panel всегда видимы при компрессии"}),`
`]}),`
`,e.jsxs(i.blockquote,{children:[`
`,e.jsxs(i.p,{children:["Подробнее о типах и пропсах — ",e.jsx(i.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-selecting-api--docs",children:"Selecting API"})]}),`
`]}),`
`,e.jsx(s,{})]})}function re(o={}){const{wrapper:i}={...n(),...o.components};return i?e.jsx(i,{...o,children:e.jsx(r,{...o})}):r(o)}export{re as default};
