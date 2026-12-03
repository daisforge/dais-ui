import{j as r}from"./react-UEdzNlUe.js";import{e3 as d}from"./vendor-CMrD1JJm.js";import{M as o,C as s,b as c,S as t}from"./WithTooltip-KJL26V4Q-xlBoumld.js";import{S as B,P as D}from"./ShareBarsCard.stories-DHYjP4KJ.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-IKYyaUSI.js";import"./@tanstack/react-virtual-CdmqN7rh.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Dcib-yB6.js";import"./storySourceDoc-DI6d-aYW.js";import"./ShareBarsCard-DvUcFlaY.js";import"./@sddsjs/sdds_finai-CTcnfA4b.js";import"./chartCardState-CqQE0H5C.js";import"./EmptyState-CStqIVQL.js";import"./utils-DxN9DEGO.js";import"./constants-C6GWE--G.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./unidentified@3x-CnFfUH1M.js";import"./@salutejs/sdds-finai-0eFQVzMO.js";import"./compositionChart-DJ4KlL9Y.js";import"./chartPeriodSelect-BgqUS2Eh.js";import"./Select-DP-3kho2.js";import"./sharedUtilsInputs-DfUN9KaB.js";import"./@salutejs/plasma-icons-C-jbBKBg.js";import"./recharts-DQPS5PjI.js";import"./LoadStatePreviews-BfS5cMeD.js";import"./showTemplateAction-Blx6AnqX.js";import"./compositionData-UNeh6XU3.js";import"./CompositionShowcase-BsUUyTMP.js";import"./compositionSource-BhEj4unj.js";import"./Switch-iwJiQNeE.js";import"./Table-0eA-AZlL.js";import"./Box-idiOoiL8.js";import"./Collapse-D0NwYeYB.js";import"./react-data-grid-D3jGEyrb.js";import"./TableTabs-C1QqfUOQ.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-BstssPjv.js";import"./sharedUiSearch-4_zBkF4c.js";import"./TextField-BXfoPfmK.js";import"./Typography-BTBvH1BH.js";import"./ListOfFilters-Bom4dmcR.js";import"./FiltersActions-CsRZUcHy.js";import"./IconButton-BaaDZr_L.js";import"./Tooltip-DkvF8DAe.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-DalOf_Nw.js";import"./NumberFormat--VeFrGWq.js";import"./MassActions-g69c83HT.js";import"./Autocomplete-BtYzgWuy.js";function n(e){const i={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...d(),...e.components};return r.jsxs(r.Fragment,{children:[r.jsx(o,{of:B,name:"Docs"}),`
`,r.jsx(i.h1,{id:"sharebarscard",children:"ShareBarsCard"}),`
`,r.jsx(i.p,{children:"Карточка для сравнения долей категорий в общем итоге."}),`
`,r.jsx(i.h2,{id:"когда-использовать",children:"Когда использовать"}),`
`,r.jsxs(i.p,{children:[`Сравнивайте вклад категорий в итог за один период, например доли статей расходов
или каналов обращений. Если нужно показать состав целого в виде кольца с итогом
в центре, используйте `,r.jsx(i.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BA%D0%BE%D0%BB%D1%8C%D1%86%D0%BE-donutcard--docs",children:"DonutCard"}),"."]}),`
`,r.jsx(i.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,r.jsxs(i.ul,{children:[`
`,r.jsx(i.li,{children:"S (250 × 250 px) показывает одну составную полосу. При активной категории над полосой появляются её значение и доля."}),`
`,r.jsx(i.li,{children:"M (510 × 250 px) показывает отдельную полосу для каждой категории, а итог размещает справа от списка."}),`
`]}),`
`,r.jsx(i.h2,{id:"данные",children:"Данные"}),`
`,r.jsxs(i.p,{children:["Передайте ",r.jsx(i.code,{children:"data.title"})," и массив ",r.jsx(i.code,{children:"data.items"}),`. Для каждой категории укажите
стабильный `,r.jsx(i.code,{children:"id"}),`, название и значение в общей единице измерения. Карточка
суммирует положительные конечные значения с одинаковым `,r.jsx(i.code,{children:"id"}),`, сортирует категории
по убыванию и рассчитывает итог и доли. `,r.jsx(i.code,{children:"data.unit"}),` подписывает единицу измерения,
`,r.jsx(i.code,{children:"data.shortTitle"})," задаёт заголовок для S, а ",r.jsx(i.code,{children:"item.color"}),` — цвет категории.
При пустом наборе карточка показывает «Нет данных».`]}),`
`,r.jsxs(i.p,{children:["Для сравнения передайте ",r.jsx(i.code,{children:"data.previousTotal"}),` в той же единице, что и значения категорий,
и при необходимости `,r.jsx(i.code,{children:"data.comparisonLabel"}),`, например «к октябрю». Карточка показывает
разницу между итогами в единицах измерения, а в S временно заменяет её долей активной категории.
При `,r.jsx(i.code,{children:'data.unit="%"'})," разница итогов измеряется в процентных пунктах, а значения и доли остаются в процентах."]}),`
`,r.jsx(i.h2,{id:"настройка-и-взаимодействие",children:"Настройка и взаимодействие"}),`
`,r.jsxs(i.ul,{children:[`
`,r.jsxs(i.li,{children:[r.jsx(i.code,{children:"digits"})," задаёт 0 или 1 знак после запятой у долей. ",r.jsx(i.code,{children:"valueDigits"})," задаёт точное число знаков после запятой у итога, значений категорий и разницы с предыдущим итогом. По умолчанию у этих чисел до двух знаков."]}),`
`,r.jsxs(i.li,{children:[r.jsx(i.code,{children:"cardRadius"})," задаёт скругление карточки в пикселях."]}),`
`,r.jsxs(i.li,{children:["В ",r.jsx(i.code,{children:"maxParts"})," можно задать от 2 до 6 видимых категорий, включая «Прочее». При превышении лимита карточка объединяет в «Прочее» наименьшие категории."]}),`
`,r.jsxs(i.li,{children:["Передайте ",r.jsx(i.code,{children:"periodLabel"})," для подписи периода в шапке. Для выбора из списка передайте ",r.jsx(i.code,{children:"headerSelect"})," с текущим значением, вариантами и ",r.jsx(i.code,{children:"onChange"}),". При выборе обновите значение селекта и данные карточки. В размере ",r.jsx(i.code,{children:"m"})," поле ",r.jsx(i.code,{children:"data.period"})," уточняет, за какой период показан итог «Всего»."]}),`
`,r.jsxs(i.li,{children:["Передайте ",r.jsx(i.code,{children:"action"})," с доступной подписью ",r.jsx(i.code,{children:"label"})," и обработчиком ",r.jsx(i.code,{children:"onClick"}),", чтобы открыть подробности по стрелке."]}),`
`,r.jsxs(i.li,{children:[r.jsx(i.code,{children:"accent"})," задаёт цвет кнопки действия и фонового свечения из палитры данных SDDS. Цвета категорий задаются через ",r.jsx(i.code,{children:"item.color"})," или выбираются автоматически."]}),`
`,r.jsxs(i.li,{children:["Наведение или фокус с клавиатуры подсвечивают категорию. Щелчок, Enter или пробел закрепляет выбор, повторное нажатие снимает его. ",r.jsx(i.code,{children:'initialSelection="first"'})," закрепляет наибольшую видимую категорию при первом показе."]}),`
`]}),`
`,r.jsxs(i.p,{children:["Описание типов — в разделе ",r.jsx(i.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BF%D0%BE%D0%BB%D0%BE%D1%81%D1%8B-%D0%B4%D0%BE%D0%BB%D0%B5%D0%B9-sharebarscard-api--docs",children:"API"}),"."]}),`
`,r.jsxs(i.p,{children:[r.jsx(i.code,{children:"cardGlow"})," задаёт интенсивность фонового свечения от 0 до 1. Значение 0 отключает свечение фона."]}),`
`,r.jsx(i.h2,{id:"загрузка-и-ошибка",children:"Загрузка и ошибка"}),`
`,r.jsxs(i.p,{children:["Передайте ",r.jsx(i.code,{children:'loadState="loading"'})," на время запроса и ",r.jsx(i.code,{children:'loadState="error"'}),", если запрос завершился ошибкой. В этих состояниях ",r.jsx(i.code,{children:"data"})," можно опустить. После успешного ответа передайте данные и верните ",r.jsx(i.code,{children:'loadState="ready"'})," или опустите ",r.jsx(i.code,{children:"loadState"}),"."]}),`
`,r.jsxs(i.p,{children:["В состоянии ошибки с ",r.jsx(i.code,{children:"onRetry"})," карточка показывает кнопку «Обновить». В обработчике запустите запрос заново и обновите ",r.jsx(i.code,{children:"loadState"}),"."]}),`
`,r.jsxs(i.p,{children:["В истории ",r.jsx(i.a,{href:"?path=/story/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2-%D1%86%D0%B5%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BF%D0%BE%D0%BB%D0%BE%D1%81%D1%8B-%D0%B4%D0%BE%D0%BB%D0%B5%D0%B9-sharebarscard--load-states",children:"«Загрузка и ошибка»"})," выберите размер S или M, затем сравните «Показать загрузку» и «Показать данные». Чтобы повторить запрос, нажмите «Показать ошибку», затем «Обновить»."]}),`
`,r.jsx(i.h2,{id:"песочница",children:"Песочница"}),`
`,r.jsx(i.p,{children:`Выберите расходы или обращения, сравните размеры и попробуйте начальное
закрепление категории. Селект в шапке переключает период и значения категорий.`}),`
`,r.jsx(i.p,{children:"В историях размеров и вариантов период можно выбирать отдельно для каждой карточки с данными."}),`
`,r.jsx(s,{of:D}),`
`,r.jsx(c,{of:D}),`
`,r.jsx(t,{includePrimary:!1,title:"Примеры"})]})}function ar(e={}){const{wrapper:i}={...d(),...e.components};return i?r.jsx(i,{...e,children:r.jsx(n,{...e})}):n(e)}export{ar as default};
