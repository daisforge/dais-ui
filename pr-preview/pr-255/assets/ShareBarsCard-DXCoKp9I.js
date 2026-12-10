import{j as r}from"./react-UEdzNlUe.js";import{e2 as o}from"./vendor-CZrWEE8O.js";import{M as d,C as t,b as c,S as l}from"./WithTooltip-KJL26V4Q-CWJmB5tx.js";import{S as a,P as e}from"./ShareBarsCard.stories-D4OVOkgT.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-DZaeIuFI.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./storySourceDoc-DI6d-aYW.js";import"./ShareBarsCard-CEPDdRPH.js";import"./compositionChart-DsAhVsWb.js";import"./chartCardState-BneICYqy.js";import"./EmptyState--sw88eMw.js";import"./utils-jLvLYJxn.js";import"./constants-l3qHCBZY.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./unidentified@3x-Bmu79bsa.js";import"./@salutejs/sdds-finai-DcpuUoX7.js";import"./chartPresentation-dTJ327wW.js";import"./Typography-CdVJdXF-.js";import"./chartColors-CIuw3P3n.js";import"./chartPeriodSelect-CUCO9xUF.js";import"./Select-epqMUwM-.js";import"./sharedUtilsInputs-CGjdpUFP.js";import"./@salutejs/plasma-icons-gMxe_GlC.js";import"./chartUtils-CRArHKaZ.js";import"./recharts-C59ZLSbH.js";import"./loadStatesSourceDoc-fl3Hu5WG.js";import"./showTemplateAction-CsdmAz_s.js";import"./compositionData-DpC8-7e0.js";import"./CompositionShowcase-DnA8zvhx.js";import"./compositionSource-DYC84zEs.js";function s(n){const i={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...o(),...n.components};return r.jsxs(r.Fragment,{children:[r.jsx(d,{of:a,name:"Docs"}),`
`,r.jsx(i.h1,{id:"sharebarscard",children:"ShareBarsCard"}),`
`,r.jsx(i.p,{children:"Карточка для сравнения долей категорий в общем итоге."}),`
`,r.jsx(i.h2,{id:"когда-использовать",children:"Когда использовать"}),`
`,r.jsxs(i.p,{children:[`Сравнивайте вклад категорий в итог за один период, например доли статей расходов
или каналов обращений. Если нужно показать состав целого в виде кольца с итогом
в центре, используйте `,r.jsx(i.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-donutcard--docs",children:"DonutCard"}),"."]}),`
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
`,r.jsx(i.code,{children:"data.shortTitle"}),` задаёт заголовок для S.
При пустом наборе карточка показывает «Нет данных».`]}),`
`,r.jsxs(i.p,{children:["Для сравнения передайте ",r.jsx(i.code,{children:"data.previousTotal"}),` в той же единице, что и значения категорий,
и при необходимости `,r.jsx(i.code,{children:"data.comparisonLabel"}),`, например «к октябрю». Карточка показывает
разницу между итогами в единицах измерения, а в S временно заменяет её долей активной категории.
При `,r.jsx(i.code,{children:'data.unit="%"'})," разница итогов измеряется в процентных пунктах, а значения и доли остаются в процентах."]}),`
`,r.jsx(i.h2,{id:"настройка-и-взаимодействие",children:"Настройка и взаимодействие"}),`
`,r.jsxs(i.ul,{children:[`
`,r.jsxs(i.li,{children:[r.jsx(i.code,{children:"shareDigits"})," задаёт 0 или 1 знак после запятой у долей."]}),`
`,r.jsxs(i.li,{children:["В ",r.jsx(i.code,{children:"maxParts"})," можно задать от 2 до 6 видимых категорий, включая «Прочее». При превышении лимита карточка объединяет в «Прочее» наименьшие категории."]}),`
`,r.jsxs(i.li,{children:["В размере ",r.jsx(i.code,{children:"m"})," поле ",r.jsx(i.code,{children:"data.period"})," уточняет, за какой период показан итог «Всего»."]}),`
`,r.jsxs(i.li,{children:[r.jsx(i.code,{children:"accent"})," задаёт цвет семейства показателя для кнопки действия и свечения фона, по умолчанию ",r.jsx(i.code,{children:"blue"}),". Цвета категорий карточка выбирает сама по палитре шаблона, при смене периода категория остаётся своего цвета."]}),`
`,r.jsxs(i.li,{children:["Наведение или фокус с клавиатуры подсвечивают категорию. Щелчок, Enter или пробел закрепляет выбор, повторное нажатие снимает его. ",r.jsx(i.code,{children:'initialSelection="first"'})," закрепляет наибольшую видимую категорию при первом показе."]}),`
`]}),`
`,r.jsxs(i.p,{children:["Описание типов — в разделе ",r.jsx(i.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-sharebarscard-api--docs",children:"API"}),"."]}),`
`,r.jsxs(i.p,{children:["Общие настройки описаны в разделе ",r.jsx(i.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%BA%D0%B0%D0%BA-%D0%B2%D1%8B%D0%B1%D1%80%D0%B0%D1%82%D1%8C-%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA--docs",children:"«Как выбрать график»"}),"."]}),`
`,r.jsx(i.h2,{id:"песочница",children:"Песочница"}),`
`,r.jsx(i.p,{children:`Выберите расходы или обращения, сравните размеры и попробуйте начальное
закрепление категории. Селект в шапке переключает период и значения категорий.`}),`
`,r.jsx(i.p,{children:"В историях размеров и вариантов период можно выбирать отдельно для каждой карточки с данными."}),`
`,r.jsx(t,{of:e}),`
`,r.jsx(c,{of:e}),`
`,r.jsx(l,{includePrimary:!1,title:"Примеры"})]})}function V(n={}){const{wrapper:i}={...o(),...n.components};return i?r.jsx(i,{...n,children:r.jsx(s,{...n})}):s(n)}export{V as default};
