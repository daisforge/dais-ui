import{j as i}from"./react-UEdzNlUe.js";import{df as o}from"./vendor-DBQTdBSO.js";import{M as e,S as s}from"./WithTooltip-KJL26V4Q-jZflQJvr.js";import{T as l}from"./Table.filtering.stories-TOlXr90w.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-heZVaJrT.js";import"./@tanstack/react-virtual-zy3BDrqT.js";import"./preload-helper-Dpr2iTW6.js";import"./index-Cu4lwwaE.js";import"./index-gkeHlKcH.js";import"./tableData-DKA5H0bF.js";import"./DocStoryTemplate-Bw502zBp.js";import"./storySourceDoc-tVKyHcEN.js";import"./index-Dgmteq0e.js";import"./index-BFB8ouFt.js";import"./DatePicker-BOx9dM9z.js";import"./sharedUtilsInputs-oAT4eNzA.js";import"./constants-YnncqoDz.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./@salutejs/sdds-finai-CvOd907Z.js";import"./@salutejs/plasma-icons-C4dUV3zq.js";import"./ModalDF-bDQX42C2.js";import"./Container-Stjx62-C.js";import"./utils-DROjJ96j.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./Box-yKO-emEq.js";import"./Table-CcOZpWiu.js";import"./Switch-D05dDasp.js";import"./Collapse-CXfEP7uf.js";import"./react-data-grid-G16pGRxz.js";import"./TableTabs-Bv5HZFyq.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-CcE3pqQe.js";import"./sharedUiSearch-Dor7m6nG.js";import"./TextField-BrFYVUL0.js";import"./Typography-B7jPAAyf.js";import"./ListOfFilters-CazddCmn.js";import"./FiltersActions-y3miIQx4.js";import"./IconButton-CUFdsbxj.js";import"./Tooltip-B26MoNoU.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-CBRdE9gD.js";import"./NumberFormat--o2elbvh.js";import"./EmptyState-CfuEEjqg.js";import"./unidentified@3x-6lV_sJIh.js";import"./MassActions-snZh2nG3.js";import"./Autocomplete-CGOFlCTb.js";function t(n){const r={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",strong:"strong",ul:"ul",...o(),...n.components};return i.jsxs(i.Fragment,{children:[i.jsx(e,{of:l,name:"Docs"}),`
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
