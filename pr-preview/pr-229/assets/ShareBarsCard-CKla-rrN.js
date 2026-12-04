import{j as D}from"./react-UEdzNlUe.js";import{e3 as d}from"./vendor-BV0gV1VS.js";import{M as s,C as o,b as B,S as c}from"./WithTooltip-KJL26V4Q-CtG95DRM.js";import{S as t,P as i}from"./ShareBarsCard.stories-BoeAp1i6.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CxzYahXk.js";import"./@tanstack/react-virtual-C8mYwpch.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Ccmmi3QR.js";import"./storySourceDoc-DI6d-aYW.js";import"./ShareBarsCard-CVur-sfr.js";import"./compositionChart-CUm8AJbE.js";import"./chartColors-GQhmEMJK.js";import"./@sddsjs/sdds_finai-InENm507.js";import"./chartUtils-DSf3bq4H.js";import"./chartCardState-D_uhvw8t.js";import"./EmptyState-DC5cUuEW.js";import"./utils-CB21QyCd.js";import"./constants-Cmpxmn6w.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./unidentified@3x-CnFfUH1M.js";import"./@salutejs/sdds-finai-C1wcwZ11.js";import"./chartPeriodSelect-DrXciXpz.js";import"./Select-b7pBuCwm.js";import"./sharedUtilsInputs-BYFjvgO_.js";import"./@salutejs/plasma-icons-B7bnhNbY.js";import"./chartPresentation-CMx3rqHi.js";import"./recharts-l9JGuUYh.js";import"./loadStatesSourceDoc-DYxqwbr-.js";import"./showTemplateAction-BCHVaACs.js";import"./compositionData-v-SG2j4L.js";import"./CompositionShowcase-CLS3w60b.js";import"./compositionSource-wcb-OCSM.js";function n(r){const e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...d(),...r.components};return D.jsxs(D.Fragment,{children:[D.jsx(s,{of:t,name:"Docs"}),`
`,D.jsx(e.h1,{id:"sharebarscard",children:"ShareBarsCard"}),`
`,D.jsx(e.p,{children:"Карточка для сравнения долей категорий в общем итоге."}),`
`,D.jsx(e.h2,{id:"когда-использовать",children:"Когда использовать"}),`
`,D.jsxs(e.p,{children:[`Сравнивайте вклад категорий в итог за один период, например доли статей расходов
или каналов обращений. Если нужно показать состав целого в виде кольца с итогом
в центре, используйте `,D.jsx(e.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BA%D0%BE%D0%BB%D1%8C%D1%86%D0%BE-donutcard--docs",children:"DonutCard"}),"."]}),`
`,D.jsx(e.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,D.jsxs(e.ul,{children:[`
`,D.jsx(e.li,{children:"S (250 × 250 px) показывает одну составную полосу. При активной категории над полосой появляются её значение и доля."}),`
`,D.jsx(e.li,{children:"M (510 × 250 px) показывает отдельную полосу для каждой категории, а итог размещает справа от списка."}),`
`]}),`
`,D.jsx(e.h2,{id:"данные",children:"Данные"}),`
`,D.jsxs(e.p,{children:["Передайте ",D.jsx(e.code,{children:"data.title"})," и массив ",D.jsx(e.code,{children:"data.items"}),`. Для каждой категории укажите
стабильный `,D.jsx(e.code,{children:"id"}),`, название и значение в общей единице измерения. Карточка
суммирует положительные конечные значения с одинаковым `,D.jsx(e.code,{children:"id"}),`, сортирует категории
по убыванию и рассчитывает итог и доли. `,D.jsx(e.code,{children:"data.unit"}),` подписывает единицу измерения,
`,D.jsx(e.code,{children:"data.shortTitle"})," задаёт заголовок для S, а ",D.jsx(e.code,{children:"item.color"}),` — цвет категории.
При пустом наборе карточка показывает «Нет данных».`]}),`
`,D.jsxs(e.p,{children:["Для сравнения передайте ",D.jsx(e.code,{children:"data.previousTotal"}),` в той же единице, что и значения категорий,
и при необходимости `,D.jsx(e.code,{children:"data.comparisonLabel"}),`, например «к октябрю». Карточка показывает
разницу между итогами в единицах измерения, а в S временно заменяет её долей активной категории.
При `,D.jsx(e.code,{children:'data.unit="%"'})," разница итогов измеряется в процентных пунктах, а значения и доли остаются в процентах."]}),`
`,D.jsx(e.h2,{id:"настройка-и-взаимодействие",children:"Настройка и взаимодействие"}),`
`,D.jsxs(e.ul,{children:[`
`,D.jsxs(e.li,{children:[D.jsx(e.code,{children:"shareDigits"})," задаёт 0 или 1 знак после запятой у долей. ",D.jsx(e.code,{children:"valueDigits"})," задаёт точное число знаков после запятой у итога, значений категорий и разницы с предыдущим итогом. По умолчанию у этих чисел до двух знаков."]}),`
`,D.jsxs(e.li,{children:["В ",D.jsx(e.code,{children:"maxParts"})," можно задать от 2 до 6 видимых категорий, включая «Прочее». При превышении лимита карточка объединяет в «Прочее» наименьшие категории."]}),`
`,D.jsxs(e.li,{children:["Передайте ",D.jsx(e.code,{children:"periodLabel"})," для подписи периода в шапке. Для выбора из списка передайте ",D.jsx(e.code,{children:"headerSelect"})," с текущим значением, вариантами и ",D.jsx(e.code,{children:"onChange"}),". При выборе обновите значение селекта и данные карточки. В размере ",D.jsx(e.code,{children:"m"})," поле ",D.jsx(e.code,{children:"data.period"})," уточняет, за какой период показан итог «Всего»."]}),`
`,D.jsxs(e.li,{children:["Передайте ",D.jsx(e.code,{children:"action"})," с доступной подписью ",D.jsx(e.code,{children:"label"})," и обработчиком ",D.jsx(e.code,{children:"onClick"}),", чтобы открыть подробности по стрелке."]}),`
`,D.jsxs(e.li,{children:[D.jsx(e.code,{children:"accent"})," задаёт цвет кнопки действия и фонового свечения из палитры данных SDDS. Цвета категорий задаются через ",D.jsx(e.code,{children:"item.color"})," или выбираются автоматически."]}),`
`,D.jsxs(e.li,{children:["Наведение или фокус с клавиатуры подсвечивают категорию. Щелчок, Enter или пробел закрепляет выбор, повторное нажатие снимает его. ",D.jsx(e.code,{children:'initialSelection="first"'})," закрепляет наибольшую видимую категорию при первом показе."]}),`
`]}),`
`,D.jsxs(e.p,{children:["Описание типов — в разделе ",D.jsx(e.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BF%D0%BE%D0%BB%D0%BE%D1%81%D1%8B-%D0%B4%D0%BE%D0%BB%D0%B5%D0%B9-sharebarscard-api--docs",children:"API"}),"."]}),`
`,D.jsx(e.h2,{id:"загрузка-и-ошибка",children:"Загрузка и ошибка"}),`
`,D.jsxs(e.p,{children:["Передайте ",D.jsx(e.code,{children:'loadState="loading"'})," на время запроса и ",D.jsx(e.code,{children:'loadState="error"'}),", если запрос завершился ошибкой. В этих состояниях ",D.jsx(e.code,{children:"data"})," можно опустить. После успешного ответа передайте данные и верните ",D.jsx(e.code,{children:'loadState="ready"'})," или опустите ",D.jsx(e.code,{children:"loadState"}),"."]}),`
`,D.jsxs(e.p,{children:["В состоянии ошибки с ",D.jsx(e.code,{children:"onRetry"})," карточка показывает кнопку «Обновить». В обработчике запустите запрос заново и обновите ",D.jsx(e.code,{children:"loadState"}),"."]}),`
`,D.jsxs(e.p,{children:["В истории ",D.jsx(e.a,{href:"?path=/story/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BF%D0%BE%D0%BB%D0%BE%D1%81%D1%8B-%D0%B4%D0%BE%D0%BB%D0%B5%D0%B9-sharebarscard--load-states",children:"«Загрузка и ошибка»"})," выберите размер S или M, затем сравните «Показать загрузку» и «Показать данные». Чтобы повторить запрос, нажмите «Показать ошибку», затем «Обновить»."]}),`
`,D.jsx(e.h2,{id:"песочница",children:"Песочница"}),`
`,D.jsx(e.p,{children:`Выберите расходы или обращения, сравните размеры и попробуйте начальное
закрепление категории. Селект в шапке переключает период и значения категорий.`}),`
`,D.jsx(e.p,{children:"В историях размеров и вариантов период можно выбирать отдельно для каждой карточки с данными."}),`
`,D.jsx(o,{of:i}),`
`,D.jsx(B,{of:i}),`
`,D.jsx(c,{includePrimary:!1,title:"Примеры"})]})}function U(r={}){const{wrapper:e}={...d(),...r.components};return e?D.jsx(e,{...r,children:D.jsx(n,{...r})}):n(r)}export{U as default};
