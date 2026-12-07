import{j as i}from"./react-DYHuXpTF.js";import{e2 as t}from"./vendor-8m66ESat.js";import{M as e,C as d,b as c,S as l}from"./WithTooltip-KJL26V4Q-5n83aOke.js";import{D as h,P as o}from"./DonutCard.stories-Ds4Sp3Pv.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CT-rZfBU.js";import"./styled-components-ESRxc3qb.js";import"./@tanstack/react-virtual-BrWaSKwy.js";import"./preload-helper-DeA7wft2.js";import"./index-Cu4lwwaE.js";import"./index-fVGtGkAl.js";import"./storySourceDoc-DI6d-aYW.js";import"./index-BmaccWcy.js";import"./index-BFB8ouFt.js";import"./DonutCard-tB2NSiGI.js";import"./compositionChart-BSCgIvmE.js";import"./chartCardState-CqowChjz.js";import"./EmptyState-BD1n-h3L.js";import"./utils-0axC0rt4.js";import"./constants-l3qHCBZY.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./unidentified@3x-iHLYaSSf.js";import"./@salutejs/sdds-finai-Iq9PsQYe.js";import"./chartPeriodSelect-Da40COWo.js";import"./Select-BGkgviGf.js";import"./sharedUtilsInputs-Tg1OkF1t.js";import"./@salutejs/plasma-icons-C_P_v-eY.js";import"./chartUtils-CRArHKaZ.js";import"./chartPresentation-CnnlFK5C.js";import"./chartColors-CIuw3P3n.js";import"./recharts-72uke3Hx.js";import"./loadStatesSourceDoc-C4ZU0Agf.js";import"./showTemplateAction-CsdmAz_s.js";import"./compositionData-C3amJPhH.js";import"./CompositionShowcase-CFY9dP1x.js";import"./compositionSource-DDG87Ucz.js";function s(n){const r={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...t(),...n.components};return i.jsxs(i.Fragment,{children:[i.jsx(e,{of:h,name:"Docs"}),`
`,i.jsx(r.h1,{id:"donutcard",children:"DonutCard"}),`
`,i.jsx(r.p,{children:"Кольцевая диаграмма с итогом и разбивкой по категориям."}),`
`,i.jsx(r.h2,{id:"когда-использовать",children:"Когда использовать"}),`
`,i.jsxs(r.p,{children:[`Показывайте состав одного итога за выбранный период, например расходы по статьям
или обращения по каналам. Если доли близки и их нужно сравнить по длине полос,
используйте `,i.jsx(r.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-sharebarscard--docs",children:"ShareBarsCard"}),"."]}),`
`,i.jsx(r.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,i.jsxs(r.ul,{children:[`
`,i.jsx(r.li,{children:"S (250 × 250 px) подходит для ячейки дашборда. M (510 × 250 px) добавляет список справа от кольца."}),`
`,i.jsxs(r.li,{children:[i.jsx(r.code,{children:'layout="caps"'})," подписывает доли рядом с дугами. ",i.jsx(r.code,{children:'layout="list"'})," выводит доли в списке, а в M добавляет к ним абсолютные значения."]}),`
`]}),`
`,i.jsx(r.h2,{id:"данные",children:"Данные"}),`
`,i.jsxs(r.p,{children:["Передайте ",i.jsx(r.code,{children:"data.title"})," и массив ",i.jsx(r.code,{children:"data.items"}),`. Для каждой категории укажите
стабильный `,i.jsx(r.code,{children:"id"}),`, название и значение в общей единице измерения. Карточка
суммирует положительные конечные значения с одинаковым `,i.jsx(r.code,{children:"id"}),`, сортирует категории
по убыванию и рассчитывает итог и доли. `,i.jsx(r.code,{children:"data.unit"}),` подписывает единицу измерения,
`,i.jsx(r.code,{children:"data.shortTitle"}),` задаёт заголовок для S.
При пустом наборе карточка показывает «Нет данных для отображения».`]}),`
`,i.jsx(r.h2,{id:"настройка-и-взаимодействие",children:"Настройка и взаимодействие"}),`
`,i.jsxs(r.ul,{children:[`
`,i.jsxs(r.li,{children:[i.jsx(r.code,{children:"shareDigits"})," задаёт 0 или 1 знак после запятой у долей."]}),`
`,i.jsxs(r.li,{children:["В ",i.jsx(r.code,{children:"maxParts"})," можно задать от 2 до 6 видимых категорий, включая «Прочее». При превышении лимита карточка объединяет в «Прочее» наименьшие категории. В S с ",i.jsx(r.code,{children:'layout="list"'})," предел составляет пять категорий."]}),`
`,i.jsx(r.li,{children:"Стрелка доступна у карточки с данными."}),`
`,i.jsxs(r.li,{children:[i.jsx(r.code,{children:"accent"})," задаёт цвет семейства показателя для кнопки действия и свечения фона, по умолчанию ",i.jsx(r.code,{children:"blue"}),". Цвета категорий карточка выбирает сама по палитре шаблона, при смене периода категория остаётся своего цвета."]}),`
`,i.jsxs(r.li,{children:["Наведение или фокус с клавиатуры подсвечивают категорию. Щелчок, Enter или пробел закрепляет выбор, повторное нажатие снимает его. В M с ",i.jsx(r.code,{children:'layout="list"'})," кольцо показывает значение подсвеченной категории."]}),`
`]}),`
`,i.jsxs(r.p,{children:["Описание типов — в разделе ",i.jsx(r.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-donutcard-api--docs",children:"API"}),"."]}),`
`,i.jsxs(r.p,{children:["Общие настройки описаны в разделе ",i.jsx(r.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%BA%D0%B0%D0%BA-%D0%B2%D1%8B%D0%B1%D1%80%D0%B0%D1%82%D1%8C-%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA--docs",children:"«Как выбрать график»"}),"."]}),`
`,i.jsx(r.h2,{id:"песочница",children:"Песочница"}),`
`,i.jsx(r.p,{children:`Выберите расходы или обращения, поменяйте размер и раскладку. Селект в шапке
переключает период и значения категорий.`}),`
`,i.jsx(r.p,{children:"В историях размеров и вариантов период можно выбирать отдельно для каждой карточки с данными."}),`
`,i.jsx(d,{of:o}),`
`,i.jsx(c,{of:o}),`
`,i.jsx(l,{includePrimary:!1,title:"Примеры"})]})}function W(n={}){const{wrapper:r}={...t(),...n.components};return r?i.jsx(r,{...n,children:i.jsx(s,{...n})}):s(n)}export{W as default};
