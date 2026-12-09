import{j as r}from"./react-UEdzNlUe.js";import{e3 as o}from"./vendor-DVtgO6EE.js";import{M as t,S as s}from"./WithTooltip-KJL26V4Q-pchcsPBA.js";import{A as p}from"./TableCanvas.appearance.stories-BbjEt2Mw.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CRFbvgoA.js";import"./@tanstack/react-virtual-kWOCb7iL.js";import"./preload-helper-ByAByWgw.js";import"./index-Cu4lwwaE.js";import"./index-15Hvy_Jz.js";import"./tableData-DKA5H0bF.js";import"./DocStoryTemplate-B3Uyz8Pt.js";import"./storySourceDoc-DI6d-aYW.js";import"./Select-DKrE9qD5.js";import"./sharedUtilsInputs-CErvz1sP.js";import"./constants-l3qHCBZY.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./@salutejs/sdds-finai-yh3ZtLw6.js";import"./@salutejs/plasma-icons-Ca4eR1WU.js";import"./Switch-CFR__Ubw.js";import"./TableCanvas-ClM_jwnw.js";import"./utils-BEPIkTRC.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Box-doWUkKox.js";import"./Collapse-B4sgWF_S.js";import"./TableGlide-CorQSoPK.js";import"./@daisforge/glide-data-grid-DkQc1f1_.js";import"./canvas-hypertxt-DsokSIOX.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableStateColors-CGhRd5g5.js";import"./lodash.isequal-mFNAsUE8.js";import"./TableTabs-B2-3bCAv.js";import"./sharedUiSearch--CNd-1NC.js";import"./TextField-CPsZ0uKF.js";import"./Typography-Bls7qGb_.js";import"./ListOfFilters-D3yZFtoQ.js";import"./FiltersActions-O4J_a7Cu.js";import"./IconButton-zf6hxnFt.js";import"./Tooltip-C9j-y4EE.js";import"./Combobox-C5WfWpsv.js";import"./NumberFormat-MGxEDEJh.js";import"./EmptyState-D5PwYz2Y.js";import"./unidentified@3x-Dft7iYeR.js";import"./ErrorPage-B1lsNice.js";import"./Autocomplete--p-JIirF.js";function i(e){const n={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...o(),...e.components};return r.jsxs(r.Fragment,{children:[r.jsx(t,{of:p,name:"Docs"}),`
`,r.jsx(n.h1,{id:"appearance-tablecanvas",children:"Appearance (TableCanvas)"}),`
`,r.jsx(n.p,{children:r.jsx(n.strong,{children:"tableConfig.appearance"})}),`
`,r.jsx(n.p,{children:"Готовые варианты внешнего вида таблицы: «чистый» вид и зебра."}),`
`,r.jsx(n.pre,{children:r.jsx(n.code,{className:"language-tsx",children:`<TableCanvas
  tableConfig={{
    appearance: { variant: 'clean', zebra: true },
  }}
/>
`})}),`
`,r.jsxs(n.p,{children:["Все поля необязательные. Без ",r.jsx(n.code,{children:"appearance"}),` таблица выглядит как обычно:
`,r.jsx(n.code,{children:"variant"})," по умолчанию ",r.jsx(n.code,{children:"'default'"}),", ",r.jsx(n.code,{children:"zebra"})," по умолчанию ",r.jsx(n.code,{children:"false"}),"."]}),`
`,r.jsxs(n.h2,{id:"чистый-вид--variant-clean",children:["Чистый вид — ",r.jsx(n.code,{children:"variant: 'clean'"})]}),`
`,r.jsx(n.p,{children:`Таблица без линий сетки и внешних рамок. Шапка на белом фоне с серым текстом.
Остальное выглядит как в обычном виде.`}),`
`,r.jsxs(n.h2,{id:"зебра--zebra-true",children:["Зебра — ",r.jsx(n.code,{children:"zebra: true"})]}),`
`,r.jsx(n.p,{children:`Строки через одну окрашены серым. Работает в любом варианте, по умолчанию
выключена.`}),`
`,r.jsx(n.h2,{id:"как-чистый-вид-работает-с-другими-настройками",children:"Как чистый вид работает с другими настройками"}),`
`,r.jsxs(n.ul,{children:[`
`,r.jsxs(n.li,{children:[r.jsx(n.strong,{children:r.jsx(n.code,{children:"borders"})}),` — линии сетки выключены. Если нужно вернуть отдельные линии,
задайте их в `,r.jsx(n.code,{children:"borders"})," явно."]}),`
`,r.jsxs(n.li,{children:[r.jsx(n.strong,{children:"Наведение и выделение"}),` работают как обычно. Нумерация и чекбоксы
подсвечиваются вместе со строкой.`]}),`
`,r.jsxs(n.li,{children:[r.jsx(n.strong,{children:"Отмеченные и выбранные строки"}),` красятся своим цветом, в том числе поверх
зебры.`]}),`
`,r.jsxs(n.li,{children:[r.jsx(n.strong,{children:"Итоговые строки"}),` остаются голубыми, как в обычном виде. Зебра на них не
распространяется.`]}),`
`]}),`
`,r.jsxs(n.blockquote,{children:[`
`,r.jsxs(n.p,{children:["Типы — ",r.jsx(n.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-appearance-api--docs",children:"Appearance API"})]}),`
`]}),`
`,r.jsx(s,{})]})}function or(e={}){const{wrapper:n}={...o(),...e.components};return n?r.jsx(n,{...e,children:r.jsx(i,{...e})}):i(e)}export{or as default};
