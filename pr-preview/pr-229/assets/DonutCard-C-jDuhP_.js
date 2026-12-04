import{j as D}from"./react-UEdzNlUe.js";import{e3 as d}from"./vendor-BV0gV1VS.js";import{M as o,C as s,b as c,S as B}from"./WithTooltip-KJL26V4Q-CtG95DRM.js";import{D as t,P as r}from"./DonutCard.stories-BDFGYym5.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CxzYahXk.js";import"./@tanstack/react-virtual-C8mYwpch.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Ccmmi3QR.js";import"./storySourceDoc-DI6d-aYW.js";import"./index-Dgmteq0e.js";import"./index-BFB8ouFt.js";import"./DonutCard-BeNIvKBb.js";import"./compositionChart-Bmr-UAXr.js";import"./chartColors-GQhmEMJK.js";import"./@sddsjs/sdds_finai-InENm507.js";import"./chartUtils-DSf3bq4H.js";import"./chartCardState-D4Aui0jh.js";import"./EmptyState-BegxWcWD.js";import"./utils-CB21QyCd.js";import"./constants-Cmpxmn6w.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./unidentified@3x-CnFfUH1M.js";import"./@salutejs/sdds-finai-C1wcwZ11.js";import"./chartPeriodSelect-DrXciXpz.js";import"./Select-b7pBuCwm.js";import"./sharedUtilsInputs-BYFjvgO_.js";import"./@salutejs/plasma-icons-B7bnhNbY.js";import"./chartPresentation-BNzRo4ib.js";import"./recharts-l9JGuUYh.js";import"./loadStatesSourceDoc-DYxqwbr-.js";import"./showTemplateAction-msSe35X6.js";import"./compositionData-BljKA8As.js";import"./CompositionShowcase-DnoaeHlb.js";import"./compositionSource-BiyQ6Pfa.js";function n(i){const e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...d(),...i.components};return D.jsxs(D.Fragment,{children:[D.jsx(o,{of:t,name:"Docs"}),`
`,D.jsx(e.h1,{id:"donutcard",children:"DonutCard"}),`
`,D.jsx(e.p,{children:"Кольцевая диаграмма с итогом и разбивкой по категориям."}),`
`,D.jsx(e.h2,{id:"когда-использовать",children:"Когда использовать"}),`
`,D.jsxs(e.p,{children:[`Показывайте состав одного итога за выбранный период, например расходы по статьям
или обращения по каналам. Если доли близки и их нужно сравнить по длине полос,
используйте `,D.jsx(e.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BF%D0%BE%D0%BB%D0%BE%D1%81%D1%8B-%D0%B4%D0%BE%D0%BB%D0%B5%D0%B9-sharebarscard--docs",children:"ShareBarsCard"}),"."]}),`
`,D.jsx(e.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,D.jsxs(e.ul,{children:[`
`,D.jsx(e.li,{children:"S (250 × 250 px) подходит для ячейки дашборда. M (510 × 250 px) добавляет список справа от кольца."}),`
`,D.jsxs(e.li,{children:[D.jsx(e.code,{children:'layout="caps"'})," подписывает доли рядом с дугами. ",D.jsx(e.code,{children:'layout="list"'})," выводит доли в списке, а в M добавляет к ним абсолютные значения."]}),`
`]}),`
`,D.jsx(e.h2,{id:"данные",children:"Данные"}),`
`,D.jsxs(e.p,{children:["Передайте ",D.jsx(e.code,{children:"data.title"})," и массив ",D.jsx(e.code,{children:"data.items"}),`. Для каждой категории укажите
стабильный `,D.jsx(e.code,{children:"id"}),`, название и значение в общей единице измерения. Карточка
суммирует положительные конечные значения с одинаковым `,D.jsx(e.code,{children:"id"}),`, сортирует категории
по убыванию и рассчитывает итог и доли. `,D.jsx(e.code,{children:"data.unit"}),` подписывает единицу измерения,
`,D.jsx(e.code,{children:"data.shortTitle"})," задаёт заголовок для S, а ",D.jsx(e.code,{children:"item.color"}),` — цвет категории.
При пустом наборе карточка показывает «Нет данных для отображения».`]}),`
`,D.jsx(e.h2,{id:"настройка-и-взаимодействие",children:"Настройка и взаимодействие"}),`
`,D.jsxs(e.ul,{children:[`
`,D.jsxs(e.li,{children:[D.jsx(e.code,{children:"shareDigits"})," задаёт 0 или 1 знак после запятой у долей. ",D.jsx(e.code,{children:"valueDigits"})," задаёт точное число знаков после запятой у итога и значений категорий. По умолчанию у значений до двух знаков."]}),`
`,D.jsxs(e.li,{children:[D.jsx(e.code,{children:"cardRadius"})," задаёт скругление карточки в пикселях."]}),`
`,D.jsxs(e.li,{children:["В ",D.jsx(e.code,{children:"maxParts"})," можно задать от 2 до 6 видимых категорий, включая «Прочее». При превышении лимита карточка объединяет в «Прочее» наименьшие категории. В S с ",D.jsx(e.code,{children:'layout="list"'})," предел составляет пять категорий."]}),`
`,D.jsxs(e.li,{children:["Передайте ",D.jsx(e.code,{children:"periodLabel"})," для подписи периода в шапке. Для выбора из списка передайте ",D.jsx(e.code,{children:"headerSelect"})," с текущим значением, вариантами и ",D.jsx(e.code,{children:"onChange"}),". При выборе обновите значение селекта и данные карточки."]}),`
`,D.jsxs(e.li,{children:["Передайте ",D.jsx(e.code,{children:"action"})," с доступной подписью ",D.jsx(e.code,{children:"label"})," и обработчиком ",D.jsx(e.code,{children:"onClick"}),", чтобы открыть подробности по стрелке. Стрелка доступна у карточки с данными."]}),`
`,D.jsxs(e.li,{children:[D.jsx(e.code,{children:"accent"})," задаёт цвет кнопки действия и фонового свечения из палитры данных SDDS. Цвета категорий задаются через ",D.jsx(e.code,{children:"item.color"})," или выбираются автоматически."]}),`
`,D.jsxs(e.li,{children:["Наведение или фокус с клавиатуры подсвечивают категорию. Щелчок, Enter или пробел закрепляет выбор, повторное нажатие снимает его. В M с ",D.jsx(e.code,{children:'layout="list"'})," кольцо показывает значение подсвеченной категории."]}),`
`]}),`
`,D.jsxs(e.p,{children:["Описание типов — в разделе ",D.jsx(e.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BA%D0%BE%D0%BB%D1%8C%D1%86%D0%BE-donutcard-api--docs",children:"API"}),"."]}),`
`,D.jsxs(e.p,{children:[D.jsx(e.code,{children:"cardGlow"})," задаёт интенсивность фонового свечения от 0 до 1. Значение 0 отключает свечение фона."]}),`
`,D.jsx(e.h2,{id:"загрузка-и-ошибка",children:"Загрузка и ошибка"}),`
`,D.jsxs(e.p,{children:["Передайте ",D.jsx(e.code,{children:'loadState="loading"'})," на время запроса и ",D.jsx(e.code,{children:'loadState="error"'}),", если запрос завершился ошибкой. В этих состояниях ",D.jsx(e.code,{children:"data"})," можно опустить. После успешного ответа передайте данные и верните ",D.jsx(e.code,{children:'loadState="ready"'})," или опустите ",D.jsx(e.code,{children:"loadState"}),"."]}),`
`,D.jsxs(e.p,{children:["В состоянии ошибки с ",D.jsx(e.code,{children:"onRetry"})," карточка показывает кнопку «Обновить». В обработчике запустите запрос заново и обновите ",D.jsx(e.code,{children:"loadState"}),"."]}),`
`,D.jsxs(e.p,{children:["В истории ",D.jsx(e.a,{href:"?path=/story/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BA%D0%BE%D0%BB%D1%8C%D1%86%D0%BE-donutcard--load-states",children:"«Загрузка и ошибка»"})," выберите размер S или M и раскладку «Список категорий» или «Проценты у дуг», затем сравните «Показать загрузку» и «Показать данные». Чтобы повторить запрос, нажмите «Показать ошибку», затем «Обновить»."]}),`
`,D.jsx(e.h2,{id:"песочница",children:"Песочница"}),`
`,D.jsx(e.p,{children:`Выберите расходы или обращения, поменяйте размер и раскладку. Селект в шапке
переключает период и значения категорий.`}),`
`,D.jsx(e.p,{children:"В историях размеров и вариантов период можно выбирать отдельно для каждой карточки с данными."}),`
`,D.jsx(s,{of:r}),`
`,D.jsx(c,{of:r}),`
`,D.jsx(B,{includePrimary:!1,title:"Примеры"})]})}function W(i={}){const{wrapper:e}={...d(),...i.components};return e?D.jsx(e,{...i,children:D.jsx(n,{...i})}):n(i)}export{W as default};
