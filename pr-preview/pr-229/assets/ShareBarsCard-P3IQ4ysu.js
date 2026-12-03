import{j as e}from"./react-UEdzNlUe.js";import{e3 as d}from"./vendor-BV0gV1VS.js";import{M as s,C as c,b as o,S as B}from"./WithTooltip-KJL26V4Q-CtG95DRM.js";import{S as l,P as i}from"./ShareBarsCard.stories-Ah-DA9nm.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CxzYahXk.js";import"./@tanstack/react-virtual-C8mYwpch.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Ccmmi3QR.js";import"./storySourceDoc-DI6d-aYW.js";import"./ShareBarsCard-BNC0XaH1.js";import"./@sddsjs/sdds_finai-Cbyj5MhD.js";import"./chartCardState-C6b9zRV0.js";import"./EmptyState-Dsp7pNFQ.js";import"./utils-tG4u-YB2.js";import"./constants-D5C7AFMA.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./unidentified@3x-CnFfUH1M.js";import"./@salutejs/sdds-finai-BGp5xmb7.js";import"./compositionChart-CuPtlE0L.js";import"./chartPeriodSelect-P05wBTQ5.js";import"./Select-DmL3J5Ds.js";import"./sharedUtilsInputs-mT87lSVZ.js";import"./@salutejs/plasma-icons-B7bnhNbY.js";import"./chartCardAccents-Dm5vb_0D.js";import"./recharts-vTQzgzgJ.js";import"./loadStatesSourceDoc-QpKYWR0P.js";import"./showTemplateAction-Bqgldyhy.js";import"./compositionData-1i7RbaVk.js";import"./CompositionShowcase-BNiclYJ1.js";import"./compositionSource-BdzzGFHx.js";function n(r){const D={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...d(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:l,name:"Docs"}),`
`,e.jsx(D.h1,{id:"sharebarscard",children:"ShareBarsCard"}),`
`,e.jsx(D.p,{children:"Карточка для сравнения долей категорий в общем итоге."}),`
`,e.jsx(D.h2,{id:"когда-использовать",children:"Когда использовать"}),`
`,e.jsxs(D.p,{children:[`Сравнивайте вклад категорий в итог за один период, например доли статей расходов
или каналов обращений. Если нужно показать состав целого в виде кольца с итогом
в центре, используйте `,e.jsx(D.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BA%D0%BE%D0%BB%D1%8C%D1%86%D0%BE-donutcard--docs",children:"DonutCard"}),"."]}),`
`,e.jsx(D.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(D.ul,{children:[`
`,e.jsx(D.li,{children:"S (250 × 250 px) показывает одну составную полосу. При активной категории над полосой появляются её значение и доля."}),`
`,e.jsx(D.li,{children:"M (510 × 250 px) показывает отдельную полосу для каждой категории, а итог размещает справа от списка."}),`
`]}),`
`,e.jsx(D.h2,{id:"данные",children:"Данные"}),`
`,e.jsxs(D.p,{children:["Передайте ",e.jsx(D.code,{children:"data.title"})," и массив ",e.jsx(D.code,{children:"data.items"}),`. Для каждой категории укажите
стабильный `,e.jsx(D.code,{children:"id"}),`, название и значение в общей единице измерения. Карточка
суммирует положительные конечные значения с одинаковым `,e.jsx(D.code,{children:"id"}),`, сортирует категории
по убыванию и рассчитывает итог и доли. `,e.jsx(D.code,{children:"data.unit"}),` подписывает единицу измерения,
`,e.jsx(D.code,{children:"data.shortTitle"})," задаёт заголовок для S, а ",e.jsx(D.code,{children:"item.color"}),` — цвет категории.
При пустом наборе карточка показывает «Нет данных».`]}),`
`,e.jsxs(D.p,{children:["Для сравнения передайте ",e.jsx(D.code,{children:"data.previousTotal"}),` в той же единице, что и значения категорий,
и при необходимости `,e.jsx(D.code,{children:"data.comparisonLabel"}),`, например «к октябрю». Карточка показывает
разницу между итогами в единицах измерения, а в S временно заменяет её долей активной категории.
При `,e.jsx(D.code,{children:'data.unit="%"'})," разница итогов измеряется в процентных пунктах, а значения и доли остаются в процентах."]}),`
`,e.jsx(D.h2,{id:"настройка-и-взаимодействие",children:"Настройка и взаимодействие"}),`
`,e.jsxs(D.ul,{children:[`
`,e.jsxs(D.li,{children:[e.jsx(D.code,{children:"digits"})," задаёт 0 или 1 знак после запятой у долей. ",e.jsx(D.code,{children:"valueDigits"})," задаёт точное число знаков после запятой у итога, значений категорий и разницы с предыдущим итогом. По умолчанию у этих чисел до двух знаков."]}),`
`,e.jsxs(D.li,{children:[e.jsx(D.code,{children:"cardRadius"})," задаёт скругление карточки в пикселях."]}),`
`,e.jsxs(D.li,{children:["В ",e.jsx(D.code,{children:"maxParts"})," можно задать от 2 до 6 видимых категорий, включая «Прочее». При превышении лимита карточка объединяет в «Прочее» наименьшие категории."]}),`
`,e.jsxs(D.li,{children:["Передайте ",e.jsx(D.code,{children:"periodLabel"})," для подписи периода в шапке. Для выбора из списка передайте ",e.jsx(D.code,{children:"headerSelect"})," с текущим значением, вариантами и ",e.jsx(D.code,{children:"onChange"}),". При выборе обновите значение селекта и данные карточки. В размере ",e.jsx(D.code,{children:"m"})," поле ",e.jsx(D.code,{children:"data.period"})," уточняет, за какой период показан итог «Всего»."]}),`
`,e.jsxs(D.li,{children:["Передайте ",e.jsx(D.code,{children:"action"})," с доступной подписью ",e.jsx(D.code,{children:"label"})," и обработчиком ",e.jsx(D.code,{children:"onClick"}),", чтобы открыть подробности по стрелке."]}),`
`,e.jsxs(D.li,{children:[e.jsx(D.code,{children:"accent"})," задаёт цвет кнопки действия и фонового свечения из палитры данных SDDS. Цвета категорий задаются через ",e.jsx(D.code,{children:"item.color"})," или выбираются автоматически."]}),`
`,e.jsxs(D.li,{children:["Наведение или фокус с клавиатуры подсвечивают категорию. Щелчок, Enter или пробел закрепляет выбор, повторное нажатие снимает его. ",e.jsx(D.code,{children:'initialSelection="first"'})," закрепляет наибольшую видимую категорию при первом показе."]}),`
`]}),`
`,e.jsxs(D.p,{children:["Описание типов — в разделе ",e.jsx(D.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BF%D0%BE%D0%BB%D0%BE%D1%81%D1%8B-%D0%B4%D0%BE%D0%BB%D0%B5%D0%B9-sharebarscard-api--docs",children:"API"}),"."]}),`
`,e.jsxs(D.p,{children:[e.jsx(D.code,{children:"cardGlow"})," задаёт интенсивность фонового свечения от 0 до 1. Значение 0 отключает свечение фона."]}),`
`,e.jsx(D.h2,{id:"загрузка-и-ошибка",children:"Загрузка и ошибка"}),`
`,e.jsxs(D.p,{children:["Передайте ",e.jsx(D.code,{children:'loadState="loading"'})," на время запроса и ",e.jsx(D.code,{children:'loadState="error"'}),", если запрос завершился ошибкой. В этих состояниях ",e.jsx(D.code,{children:"data"})," можно опустить. После успешного ответа передайте данные и верните ",e.jsx(D.code,{children:'loadState="ready"'})," или опустите ",e.jsx(D.code,{children:"loadState"}),"."]}),`
`,e.jsxs(D.p,{children:["В состоянии ошибки с ",e.jsx(D.code,{children:"onRetry"})," карточка показывает кнопку «Обновить». В обработчике запустите запрос заново и обновите ",e.jsx(D.code,{children:"loadState"}),"."]}),`
`,e.jsxs(D.p,{children:["В истории ",e.jsx(D.a,{href:"?path=/story/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BF%D0%BE%D0%BB%D0%BE%D1%81%D1%8B-%D0%B4%D0%BE%D0%BB%D0%B5%D0%B9-sharebarscard--load-states",children:"«Загрузка и ошибка»"})," выберите размер S или M, затем сравните «Показать загрузку» и «Показать данные». Чтобы повторить запрос, нажмите «Показать ошибку», затем «Обновить»."]}),`
`,e.jsx(D.h2,{id:"песочница",children:"Песочница"}),`
`,e.jsx(D.p,{children:`Выберите расходы или обращения, сравните размеры и попробуйте начальное
закрепление категории. Селект в шапке переключает период и значения категорий.`}),`
`,e.jsx(D.p,{children:"В историях размеров и вариантов период можно выбирать отдельно для каждой карточки с данными."}),`
`,e.jsx(c,{of:i}),`
`,e.jsx(o,{of:i}),`
`,e.jsx(B,{includePrimary:!1,title:"Примеры"})]})}function O(r={}){const{wrapper:D}={...d(),...r.components};return D?e.jsx(D,{...r,children:e.jsx(n,{...r})}):n(r)}export{O as default};
