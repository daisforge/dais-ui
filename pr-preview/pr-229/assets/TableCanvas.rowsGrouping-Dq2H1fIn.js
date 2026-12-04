import{j as o}from"./react-UEdzNlUe.js";import{e3 as t}from"./vendor-BV0gV1VS.js";import{M as e,S as s}from"./WithTooltip-KJL26V4Q-CtG95DRM.js";import{T as p}from"./TableCanvas.rowsGrouping.stories-W0AvL3Wh.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CxzYahXk.js";import"./@tanstack/react-virtual-C8mYwpch.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Ccmmi3QR.js";import"./DocStoryTemplate-CHkIfagq.js";import"./storySourceDoc-DI6d-aYW.js";import"./TableCanvas-CFaAZ6Ev.js";import"./@sddsjs/sdds_finai-Dje_i9XU.js";import"./utils-DZ6wXK3z.js";import"./constants-Cn9HIX1x.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/sdds-finai-D9V7Q0dR.js";import"./@salutejs/plasma-icons-B7bnhNbY.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-B3G5VKdi.js";import"./Box-qMnpo-Hq.js";import"./Collapse-DIY8xFXE.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./TableGlide-kqoE80jU.js";import"./@daisforge/glide-data-grid-CZ85BRXu.js";import"./canvas-hypertxt-DsokSIOX.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableTabs-vSJVsrRw.js";import"./sharedUiSearch-B5_8NFcM.js";import"./TextField-CPdO46IY.js";import"./sharedUtilsInputs-arnGdJXJ.js";import"./Typography-DrlNCYPs.js";import"./ListOfFilters-DLe8qMA4.js";import"./FiltersActions-DB9UBQai.js";import"./IconButton-C1yUaI96.js";import"./Tooltip-DaUGceaW.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-CC7oZjx3.js";import"./NumberFormat-hLQm-iWc.js";import"./EmptyState-BryGHhWL.js";import"./unidentified@3x-CnFfUH1M.js";import"./ErrorPage-_U6Iv6Qb.js";import"./Autocomplete-CFeL2kJJ.js";import"./tableData-DKA5H0bF.js";function n(i){const r={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...t(),...i.components};return o.jsxs(o.Fragment,{children:[o.jsx(e,{of:p,name:"Docs"}),`
`,o.jsx(r.h1,{id:"rowsgrouping-tablecanvas",children:"RowsGrouping (TableCanvas)"}),`
`,o.jsx(r.p,{children:o.jsx(r.strong,{children:"tableConfig.rowsGrouping + columnConfig.rowsGrouping"})}),`
`,o.jsx(r.p,{children:"Группировка строк таблицы по значениям колонок с поддержкой вложенных группировок."}),`
`,o.jsx(r.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,o.jsxs(r.ul,{children:[`
`,o.jsxs(r.li,{children:["Управляемое состояние группировки через ",o.jsx(r.code,{children:"groupByState"})]}),`
`,o.jsx(r.li,{children:"Кнопка с выпадающим списком для выбора группировок в controlBlock"}),`
`,o.jsxs(r.li,{children:["Кастомный рендер сгруппированных строк через ",o.jsx(r.code,{children:"renderGroupCell"})]}),`
`,o.jsxs(r.li,{children:["Кастомные элементы в выпадающем списке через ",o.jsx(r.code,{children:"groupButton.defaultCustomItems"})]}),`
`,o.jsxs(r.li,{children:["Возможность замены данных группированных строк через ",o.jsx(r.code,{children:"groupRowReplaceTo"})]}),`
`]}),`
`,o.jsx(r.h2,{id:"особенности",children:"Особенности"}),`
`,o.jsxs(r.ul,{children:[`
`,o.jsxs(r.li,{children:[o.jsx(r.code,{children:"rowKeyGetter"})," должен возвращать уникальный идентификатор строки"]}),`
`,o.jsxs(r.li,{children:[o.jsx(r.code,{children:"groupedColumnProps"})," позволяет настроить колонку с группировкой (ширину, рендер и т.д.)"]}),`
`,o.jsxs(r.li,{children:["В ",o.jsx(r.code,{children:"columnConfig.rowsGrouping"})," можно указать ",o.jsx(r.code,{children:"groupByColumn: false"})," для исключения колонки из группировки"]}),`
`,o.jsxs(r.li,{children:[o.jsx(r.code,{children:"columnGroupLabel"})," переопределяет лейбл в выпадающем списке (default: ",o.jsx(r.code,{children:"columnConfig.key"}),")"]}),`
`]}),`
`,o.jsx(r.p,{children:"Высота списка «Группировать» ограничена 360 px или половиной высоты окна, если она меньше. При большом числе столбцов список прокручивается."}),`
`,o.jsx(r.p,{children:"В истории «Простая группировка» включите «24 дополнительных столбца» в Controls и нажмите «Группировать». Чтобы открыть тот же список на узкой панели, включите «Узкая панель» и нажмите «… → Группировать». Прокрутите список до «Золотые медали за 2023 год» и выберите этот пункт. Его чекбокс отметится."}),`
`,o.jsxs(r.blockquote,{children:[`
`,o.jsxs(r.p,{children:["Подробнее о типах — ",o.jsx(r.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-rowsgrouping-api--docs",children:"RowsGrouping API"})]}),`
`]}),`
`,o.jsx(s,{})]})}function no(i={}){const{wrapper:r}={...t(),...i.components};return r?o.jsx(r,{...i,children:o.jsx(n,{...i})}):n(i)}export{no as default};
