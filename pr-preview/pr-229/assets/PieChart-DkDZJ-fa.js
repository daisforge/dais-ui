import{j as e}from"./react-UEdzNlUe.js";import{e3 as o}from"./vendor-CMrD1JJm.js";import{M as s,S as c}from"./WithTooltip-KJL26V4Q-xlBoumld.js";import{P as t}from"./PieChart.stories-BUW53nl7.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-IKYyaUSI.js";import"./@tanstack/react-virtual-CdmqN7rh.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Dcib-yB6.js";import"./getFuncAsString-CE1JH100.js";import"./storySourceDoc-DI6d-aYW.js";import"./PieChart-M6mUwq_2.js";import"./@sddsjs/sdds_finai-CTcnfA4b.js";import"./baseChart-qIyrAQXD.js";import"./constants-C6GWE--G.js";import"./recharts-DQPS5PjI.js";import"./utils-MTCRjxJY.js";import"./sharedUtilsDebug-BX_KjCjW.js";function n(r){const i={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...o(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:t,name:"Docs"}),`
`,e.jsx(i.h1,{id:"piechart",children:"PieChart"}),`
`,e.jsx(i.p,{children:"Круговая диаграмма показывает, какую долю общего объёма занимает каждая категория."}),`
`,e.jsx(i.h2,{id:"использование",children:"Использование"}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`import { PieChart } from '@daisforge/ui/components/PieChart';
`})}),`
`,e.jsx(i.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsxs(i.li,{children:["Передайте категории через ",e.jsx(i.code,{children:"data"}),". Каждой нужен уникальный ",e.jsx(i.code,{children:"id"}),", название и значение."]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.code,{children:"hole"})," задаёт относительный размер отверстия и превращает круг в кольцо. ",e.jsx(i.code,{children:"gap"})," добавляет зазор между секторами, ",e.jsx(i.code,{children:"cornerRadius"})," скругляет углы."]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.code,{children:"labels"})," выводит названия, значения или процентные доли у секторов. ",e.jsx(i.code,{children:"showLegend"})," показывает легенду отдельно."]}),`
`,e.jsxs(i.li,{children:["Цвет категории можно задать через ",e.jsx(i.code,{children:"data[].color"}),". По умолчанию действует тематическая палитра SDDS."]}),`
`,e.jsxs(i.li,{children:["Подсказка показывает исходное значение. Настройте его представление через ",e.jsx(i.code,{children:"formatValue"})," или отдельно через ",e.jsx(i.code,{children:"formatTooltipValue"}),"."]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.code,{children:"motion"})," включает анимацию секторов с учётом системной настройки уменьшения движения."]}),`
`]}),`
`,e.jsx(i.h2,{id:"особенности",children:"Особенности"}),`
`,e.jsxs(i.p,{children:["Нулевая категория занимает ноль градусов и остаётся в легенде, если есть положительные значения. ",e.jsx(i.code,{children:"null"}),", отрицательные и неконечные значения пропускаются. Если положительных значений нет, диаграмма показывает пустое состояние."]}),`
`,e.jsxs(i.p,{children:["Описание типов — в разделе ",e.jsx(i.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B1%D0%B0%D0%B7%D0%BE%D0%B2%D1%8B%D0%B5-piechart-api--docs",children:"API"}),"."]}),`
`,e.jsx(c,{})]})}function R(r={}){const{wrapper:i}={...o(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(n,{...r})}):n(r)}export{R as default};
