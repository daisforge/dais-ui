import{j as i}from"./react-UEdzNlUe.js";import{e3 as o}from"./vendor-BV0gV1VS.js";import{M as e,S as s}from"./WithTooltip-KJL26V4Q-CtG95DRM.js";import{T as l}from"./Table.filtering.stories-Z26rpKBf.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CxzYahXk.js";import"./@tanstack/react-virtual-C8mYwpch.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Ccmmi3QR.js";import"./tableData-DKA5H0bF.js";import"./DocStoryTemplate-CHkIfagq.js";import"./storySourceDoc-DI6d-aYW.js";import"./index-Dgmteq0e.js";import"./index-BFB8ouFt.js";import"./DatePicker-Dr2KQXwU.js";import"./sharedUtilsInputs-BYFjvgO_.js";import"./constants-Cmpxmn6w.js";import"./@sddsjs/sdds_finai-InENm507.js";import"./@salutejs/sdds-finai-C1wcwZ11.js";import"./@salutejs/plasma-icons-B7bnhNbY.js";import"./ModalDF-zdw0pZWw.js";import"./Container-Cvf08hxN.js";import"./utils-CB21QyCd.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./Box-qMnpo-Hq.js";import"./Table-CsoYAs5b.js";import"./Switch-cZlf227Y.js";import"./Collapse-oqWvtZFk.js";import"./react-data-grid-CUA79IjB.js";import"./TableTabs-KmYzAt7Z.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-BkIn_is2.js";import"./sharedUiSearch-DWG9_d_L.js";import"./TextField-C05ZO-cU.js";import"./Typography-Cet-BQdv.js";import"./ListOfFilters-Bxy64NY8.js";import"./FiltersActions-D7Rs2xhS.js";import"./IconButton-BXQZB_xd.js";import"./Tooltip-D82BQky3.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-DuRhjGRM.js";import"./NumberFormat-CqiJ3xJJ.js";import"./EmptyState-DC5cUuEW.js";import"./unidentified@3x-CnFfUH1M.js";import"./MassActions-DvHy1HS_.js";import"./Autocomplete-CTr5vxco.js";function t(n){const r={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",strong:"strong",ul:"ul",...o(),...n.components};return i.jsxs(i.Fragment,{children:[i.jsx(e,{of:l,name:"Docs"}),`
`,i.jsx(r.h1,{id:"filtering",children:"Filtering"}),`
`,i.jsx(r.p,{children:i.jsx(r.strong,{children:"tableConfig.filtering"})}),`
`,i.jsx(r.p,{children:"Фильтрация данных таблицы с поддержкой автоматического и ручного режимов."}),`
`,i.jsx(r.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,i.jsxs(r.ul,{children:[`
`,i.jsxs(r.li,{children:["Три типа фильтров: ",i.jsx(r.code,{children:"input"}),", ",i.jsx(r.code,{children:"select"}),", ",i.jsx(r.code,{children:"custom"})]}),`
`,i.jsxs(r.li,{children:["Автоматическая фильтрация по умолчанию, ручная через ",i.jsx(r.code,{children:"manualFiltering: true"})]}),`
`,i.jsx(r.li,{children:"Отображение активных фильтров в виде chip-элементов"}),`
`,i.jsx(r.li,{children:"Фильтрация через sidebar с настройкой порядка и глобальных фильтров"}),`
`]}),`
`,i.jsx(r.h2,{id:"типы-фильтров",children:"Типы фильтров"}),`
`,i.jsx(r.h3,{id:"input",children:"Input"}),`
`,i.jsxs(r.p,{children:["Текстовый фильтр с режимами: ",i.jsx(r.code,{children:"'includes'"}),", ",i.jsx(r.code,{children:"'startWith'"}),", ",i.jsx(r.code,{children:"'equal'"})," или кастомная функция."]}),`
`,i.jsx(r.h3,{id:"select",children:"Select"}),`
`,i.jsx(r.p,{children:"Фильтр выбором из списка. Поддержка одиночного и множественного выбора."}),`
`,i.jsx(r.h3,{id:"custom",children:"Custom"}),`
`,i.jsxs(r.p,{children:["Полностью кастомный компонент фильтра через ",i.jsx(r.code,{children:"customRender"}),"."]}),`
`,i.jsx(r.h2,{id:"особенности",children:"Особенности"}),`
`,i.jsxs(r.ul,{children:[`
`,i.jsxs(r.li,{children:["При ",i.jsx(r.code,{children:"manualFiltering: true"})," таблица не фильтрует данные — ожидается внешняя логика"]}),`
`,i.jsxs(r.li,{children:[i.jsx(r.code,{children:"sidebarConfig"})," позволяет добавлять глобальные фильтры, не привязанные к колонкам"]}),`
`,i.jsxs(r.li,{children:[i.jsx(r.code,{children:"filtersInfo"})," задаёт лейблы и значения по умолчанию для каждого фильтра"]}),`
`]}),`
`,i.jsxs(r.blockquote,{children:[`
`,i.jsxs(r.p,{children:["Подробнее о типах и пропсах — ",i.jsx(r.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-table-filtering-api--docs",children:"Filtering API"})]}),`
`]}),`
`,i.jsx(s,{})]})}function ei(n={}){const{wrapper:r}={...o(),...n.components};return r?i.jsx(r,{...n,children:i.jsx(t,{...n})}):t(n)}export{ei as default};
