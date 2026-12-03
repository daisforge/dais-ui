import{j as e}from"./react-UEdzNlUe.js";import{e3 as o}from"./vendor-BV0gV1VS.js";import{M as s,S as t}from"./WithTooltip-KJL26V4Q-CtG95DRM.js";import{P as c}from"./PieChart.stories-DQaDa1cr.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CxzYahXk.js";import"./@tanstack/react-virtual-C8mYwpch.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Ccmmi3QR.js";import"./getFuncAsString-CE1JH100.js";import"./storySourceDoc-DI6d-aYW.js";import"./PieChart-BtMTWXzE.js";import"./chartCardAccents-CuZ1Mz6r.js";import"./@sddsjs/sdds_finai-CVC5YMFI.js";import"./baseChart-C85yM1b5.js";import"./constants-BFl4eytV.js";import"./recharts-vTQzgzgJ.js";import"./chartUtils-BBp4vsx5.js";function n(i){const r={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...o(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:c,name:"Docs"}),`
`,e.jsx(r.h1,{id:"piechart",children:"PieChart"}),`
`,e.jsx(r.p,{children:"Круговая диаграмма показывает, какую долю общего объёма занимает каждая категория."}),`
`,e.jsx(r.h2,{id:"использование",children:"Использование"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-tsx",children:`import { PieChart } from '@daisforge/ui/components/Charts/BaseCharts/PieChart';
`})}),`
`,e.jsx(r.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:["Передайте категории через ",e.jsx(r.code,{children:"data"}),". Каждой нужен уникальный ",e.jsx(r.code,{children:"id"}),", название и значение."]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.code,{children:"hole"})," задаёт относительный размер отверстия и превращает круг в кольцо. ",e.jsx(r.code,{children:"gap"})," добавляет зазор между секторами, ",e.jsx(r.code,{children:"cornerRadius"})," скругляет углы."]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.code,{children:"labels"})," выводит названия, значения или процентные доли у секторов. ",e.jsx(r.code,{children:"showLegend"})," показывает легенду отдельно."]}),`
`,e.jsxs(r.li,{children:["Цвет категории можно задать через ",e.jsx(r.code,{children:"data[].color"}),". По умолчанию действует тематическая палитра SDDS."]}),`
`,e.jsxs(r.li,{children:["Подсказка показывает исходное значение. Настройте его представление через ",e.jsx(r.code,{children:"formatValue"})," или отдельно через ",e.jsx(r.code,{children:"formatTooltipValue"}),"."]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.code,{children:"motion"})," включает анимацию секторов с учётом системной настройки уменьшения движения."]}),`
`]}),`
`,e.jsx(r.h2,{id:"особенности",children:"Особенности"}),`
`,e.jsxs(r.p,{children:["Нулевая категория занимает ноль градусов и остаётся в легенде, если есть положительные значения. ",e.jsx(r.code,{children:"null"}),", отрицательные и неконечные значения пропускаются. Если положительных значений нет, диаграмма показывает пустое состояние."]}),`
`,e.jsxs(r.p,{children:["Описание типов — в разделе ",e.jsx(r.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B1%D0%B0%D0%B7%D0%BE%D0%B2%D1%8B%D0%B5-piechart-api--docs",children:"API"}),"."]}),`
`,e.jsx(t,{})]})}function R(i={}){const{wrapper:r}={...o(),...i.components};return r?e.jsx(r,{...i,children:e.jsx(n,{...i})}):n(i)}export{R as default};
