import{j as e}from"./react-UEdzNlUe.js";import{e3 as d}from"./vendor-BV0gV1VS.js";import{M as s,C as c,b as o,S as B}from"./WithTooltip-KJL26V4Q-CtG95DRM.js";import{S as t,P as i}from"./ShareBarsCard.stories-DRkL3nII.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CxzYahXk.js";import"./@tanstack/react-virtual-C8mYwpch.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Ccmmi3QR.js";import"./storySourceDoc-DI6d-aYW.js";import"./ShareBarsCard-Cjkw4CEg.js";import"./compositionChart-Bi7iGc-e.js";import"./chartColors-B3g9mDlh.js";import"./@sddsjs/sdds_finai-DP4jjeRt.js";import"./chartUtils-DSf3bq4H.js";import"./chartCardState-CHtmOade.js";import"./EmptyState-D3y-BAOy.js";import"./utils-4p6Ab23D.js";import"./constants-21JrdrBx.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./unidentified@3x-CnFfUH1M.js";import"./@salutejs/sdds-finai-CNBf-rgQ.js";import"./chartPeriodSelect-DCxKNPQ-.js";import"./Select-DD5BGlFI.js";import"./sharedUtilsInputs-g_sA5wGL.js";import"./@salutejs/plasma-icons-B7bnhNbY.js";import"./chartPresentation-BuuHZSek.js";import"./recharts-BNRtcEw3.js";import"./loadStatesSourceDoc-Cav8ZTRR.js";import"./showTemplateAction-hFPcrXnU.js";import"./compositionData-DUcD_E1h.js";import"./CompositionShowcase-m_me0lQa.js";import"./compositionSource-msEER8Dc.js";function n(D){const r={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...d(),...D.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:t,name:"Docs"}),`
`,e.jsx(r.h1,{id:"sharebarscard",children:"ShareBarsCard"}),`
`,e.jsx(r.p,{children:"Карточка для сравнения долей категорий в общем итоге."}),`
`,e.jsx(r.h2,{id:"когда-использовать",children:"Когда использовать"}),`
`,e.jsxs(r.p,{children:[`Сравнивайте вклад категорий в итог за один период, например доли статей расходов
или каналов обращений. Если нужно показать состав целого в виде кольца с итогом
в центре, используйте `,e.jsx(r.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BA%D0%BE%D0%BB%D1%8C%D1%86%D0%BE-donutcard--docs",children:"DonutCard"}),"."]}),`
`,e.jsx(r.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"S (250 × 250 px) показывает одну составную полосу. При активной категории над полосой появляются её значение и доля."}),`
`,e.jsx(r.li,{children:"M (510 × 250 px) показывает отдельную полосу для каждой категории, а итог размещает справа от списка."}),`
`]}),`
`,e.jsx(r.h2,{id:"данные",children:"Данные"}),`
`,e.jsxs(r.p,{children:["Передайте ",e.jsx(r.code,{children:"data.title"})," и массив ",e.jsx(r.code,{children:"data.items"}),`. Для каждой категории укажите
стабильный `,e.jsx(r.code,{children:"id"}),`, название и значение в общей единице измерения. Карточка
суммирует положительные конечные значения с одинаковым `,e.jsx(r.code,{children:"id"}),`, сортирует категории
по убыванию и рассчитывает итог и доли. `,e.jsx(r.code,{children:"data.unit"}),` подписывает единицу измерения,
`,e.jsx(r.code,{children:"data.shortTitle"})," задаёт заголовок для S, а ",e.jsx(r.code,{children:"item.color"}),` — цвет категории.
При пустом наборе карточка показывает «Нет данных».`]}),`
`,e.jsxs(r.p,{children:["Для сравнения передайте ",e.jsx(r.code,{children:"data.previousTotal"}),` в той же единице, что и значения категорий,
и при необходимости `,e.jsx(r.code,{children:"data.comparisonLabel"}),`, например «к октябрю». Карточка показывает
разницу между итогами в единицах измерения, а в S временно заменяет её долей активной категории.
При `,e.jsx(r.code,{children:'data.unit="%"'})," разница итогов измеряется в процентных пунктах, а значения и доли остаются в процентах."]}),`
`,e.jsx(r.h2,{id:"настройка-и-взаимодействие",children:"Настройка и взаимодействие"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:[e.jsx(r.code,{children:"shareDigits"})," задаёт 0 или 1 знак после запятой у долей. ",e.jsx(r.code,{children:"valueDigits"})," задаёт точное число знаков после запятой у итога, значений категорий и разницы с предыдущим итогом. По умолчанию у этих чисел до двух знаков."]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.code,{children:"cardRadius"})," задаёт скругление карточки в пикселях."]}),`
`,e.jsxs(r.li,{children:["В ",e.jsx(r.code,{children:"maxParts"})," можно задать от 2 до 6 видимых категорий, включая «Прочее». При превышении лимита карточка объединяет в «Прочее» наименьшие категории."]}),`
`,e.jsxs(r.li,{children:["Передайте ",e.jsx(r.code,{children:"periodLabel"})," для подписи периода в шапке. Для выбора из списка передайте ",e.jsx(r.code,{children:"headerSelect"})," с текущим значением, вариантами и ",e.jsx(r.code,{children:"onChange"}),". При выборе обновите значение селекта и данные карточки. В размере ",e.jsx(r.code,{children:"m"})," поле ",e.jsx(r.code,{children:"data.period"})," уточняет, за какой период показан итог «Всего»."]}),`
`,e.jsxs(r.li,{children:["Передайте ",e.jsx(r.code,{children:"action"})," с доступной подписью ",e.jsx(r.code,{children:"label"})," и обработчиком ",e.jsx(r.code,{children:"onClick"}),", чтобы открыть подробности по стрелке."]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.code,{children:"accent"})," задаёт цвет кнопки действия и фонового свечения из палитры данных SDDS. Цвета категорий задаются через ",e.jsx(r.code,{children:"item.color"})," или выбираются автоматически."]}),`
`,e.jsxs(r.li,{children:["Наведение или фокус с клавиатуры подсвечивают категорию. Щелчок, Enter или пробел закрепляет выбор, повторное нажатие снимает его. ",e.jsx(r.code,{children:'initialSelection="first"'})," закрепляет наибольшую видимую категорию при первом показе."]}),`
`]}),`
`,e.jsxs(r.p,{children:["Описание типов — в разделе ",e.jsx(r.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BF%D0%BE%D0%BB%D0%BE%D1%81%D1%8B-%D0%B4%D0%BE%D0%BB%D0%B5%D0%B9-sharebarscard-api--docs",children:"API"}),"."]}),`
`,e.jsxs(r.p,{children:[e.jsx(r.code,{children:"cardGlow"})," задаёт интенсивность фонового свечения от 0 до 1. Значение 0 отключает свечение фона."]}),`
`,e.jsx(r.h2,{id:"загрузка-и-ошибка",children:"Загрузка и ошибка"}),`
`,e.jsxs(r.p,{children:["Передайте ",e.jsx(r.code,{children:'loadState="loading"'})," на время запроса и ",e.jsx(r.code,{children:'loadState="error"'}),", если запрос завершился ошибкой. В этих состояниях ",e.jsx(r.code,{children:"data"})," можно опустить. После успешного ответа передайте данные и верните ",e.jsx(r.code,{children:'loadState="ready"'})," или опустите ",e.jsx(r.code,{children:"loadState"}),"."]}),`
`,e.jsxs(r.p,{children:["В состоянии ошибки с ",e.jsx(r.code,{children:"onRetry"})," карточка показывает кнопку «Обновить». В обработчике запустите запрос заново и обновите ",e.jsx(r.code,{children:"loadState"}),"."]}),`
`,e.jsxs(r.p,{children:["В истории ",e.jsx(r.a,{href:"?path=/story/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BF%D0%BE%D0%BB%D0%BE%D1%81%D1%8B-%D0%B4%D0%BE%D0%BB%D0%B5%D0%B9-sharebarscard--load-states",children:"«Загрузка и ошибка»"})," выберите размер S или M, затем сравните «Показать загрузку» и «Показать данные». Чтобы повторить запрос, нажмите «Показать ошибку», затем «Обновить»."]}),`
`,e.jsx(r.h2,{id:"песочница",children:"Песочница"}),`
`,e.jsx(r.p,{children:`Выберите расходы или обращения, сравните размеры и попробуйте начальное
закрепление категории. Селект в шапке переключает период и значения категорий.`}),`
`,e.jsx(r.p,{children:"В историях размеров и вариантов период можно выбирать отдельно для каждой карточки с данными."}),`
`,e.jsx(c,{of:i}),`
`,e.jsx(o,{of:i}),`
`,e.jsx(B,{includePrimary:!1,title:"Примеры"})]})}function U(D={}){const{wrapper:r}={...d(),...D.components};return r?e.jsx(r,{...D,children:e.jsx(n,{...D})}):n(D)}export{U as default};
