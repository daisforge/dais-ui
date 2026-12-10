import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{a as n,f as r,m as i,r as a,v as o}from"./blocks-Cj5Bm7f5.js";import{Tn as s,wn as c}from"./vendor-Bp-FyunR.js";import{n as l,r as u,t as d}from"./ShareBarsCard.stories-D5pQ5yK3.js";function f(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...s(),...e.components};return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(r,{of:l,name:`Docs`}),`
`,(0,m.jsx)(t.h1,{id:`sharebarscard`,children:`ShareBarsCard`}),`
`,(0,m.jsx)(t.p,{children:`Карточка для сравнения долей категорий в общем итоге.`}),`
`,(0,m.jsx)(t.h2,{id:`когда-использовать`,children:`Когда использовать`}),`
`,(0,m.jsxs)(t.p,{children:[`Сравнивайте вклад категорий в итог за один период, например доли статей расходов
или каналов обращений. Если нужно показать состав целого в виде кольца с итогом
в центре, используйте `,(0,m.jsx)(t.a,{href:`?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-donutcard--docs`,children:`DonutCard`}),`.`]}),`
`,(0,m.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,m.jsxs)(t.ul,{children:[`
`,(0,m.jsx)(t.li,{children:`S (250 × 250 px) показывает одну составную полосу. При активной категории над полосой появляются её значение и доля.`}),`
`,(0,m.jsx)(t.li,{children:`M (510 × 250 px) показывает отдельную полосу для каждой категории, а итог размещает справа от списка.`}),`
`]}),`
`,(0,m.jsx)(t.h2,{id:`данные`,children:`Данные`}),`
`,(0,m.jsxs)(t.p,{children:[`Передайте `,(0,m.jsx)(t.code,{children:`data.title`}),` и массив `,(0,m.jsx)(t.code,{children:`data.items`}),`. Для каждой категории укажите
стабильный `,(0,m.jsx)(t.code,{children:`id`}),`, название и значение в общей единице измерения. Карточка
суммирует положительные конечные значения с одинаковым `,(0,m.jsx)(t.code,{children:`id`}),`, сортирует категории
по убыванию и рассчитывает итог и доли. `,(0,m.jsx)(t.code,{children:`data.unit`}),` подписывает единицу измерения,
`,(0,m.jsx)(t.code,{children:`data.shortTitle`}),` задаёт заголовок для S.
При пустом наборе карточка показывает «Нет данных».`]}),`
`,(0,m.jsxs)(t.p,{children:[`Для сравнения передайте `,(0,m.jsx)(t.code,{children:`data.previousTotal`}),` в той же единице, что и значения категорий,
и при необходимости `,(0,m.jsx)(t.code,{children:`data.comparisonLabel`}),`, например «к октябрю». Карточка показывает
разницу между итогами в единицах измерения, а в S временно заменяет её долей активной категории.
При `,(0,m.jsx)(t.code,{children:`data.unit="%"`}),` разница итогов измеряется в процентных пунктах, а значения и доли остаются в процентах.`]}),`
`,(0,m.jsx)(t.h2,{id:`настройка-и-взаимодействие`,children:`Настройка и взаимодействие`}),`
`,(0,m.jsxs)(t.ul,{children:[`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.code,{children:`shareDigits`}),` задаёт 0 или 1 знак после запятой у долей.`]}),`
`,(0,m.jsxs)(t.li,{children:[`В `,(0,m.jsx)(t.code,{children:`maxParts`}),` можно задать от 2 до 6 видимых категорий, включая «Прочее». При превышении лимита карточка объединяет в «Прочее» наименьшие категории.`]}),`
`,(0,m.jsxs)(t.li,{children:[`В размере `,(0,m.jsx)(t.code,{children:`m`}),` поле `,(0,m.jsx)(t.code,{children:`data.period`}),` уточняет, за какой период показан итог «Всего».`]}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.code,{children:`accent`}),` задаёт цвет семейства показателя для кнопки действия и свечения фона, по умолчанию `,(0,m.jsx)(t.code,{children:`blue`}),`. Цвета категорий карточка выбирает сама по палитре шаблона, при смене периода категория остаётся своего цвета.`]}),`
`,(0,m.jsxs)(t.li,{children:[`Наведение или фокус с клавиатуры подсвечивают категорию. Щелчок, Enter или пробел закрепляет выбор, повторное нажатие снимает его. `,(0,m.jsx)(t.code,{children:`initialSelection="first"`}),` закрепляет наибольшую видимую категорию при первом показе.`]}),`
`]}),`
`,(0,m.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,m.jsx)(t.a,{href:`?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-sharebarscard-api--docs`,children:`API`}),`.`]}),`
`,(0,m.jsxs)(t.p,{children:[`Общие настройки описаны в разделе `,(0,m.jsx)(t.a,{href:`?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%BA%D0%B0%D0%BA-%D0%B2%D1%8B%D0%B1%D1%80%D0%B0%D1%82%D1%8C-%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA--docs`,children:`«Как выбрать график»`}),`.`]}),`
`,(0,m.jsx)(t.h2,{id:`песочница`,children:`Песочница`}),`
`,(0,m.jsx)(t.p,{children:`Выберите расходы или обращения, сравните размеры и попробуйте начальное
закрепление категории. Селект в шапке переключает период и значения категорий.`}),`
`,(0,m.jsx)(t.p,{children:`В историях размеров и вариантов период можно выбирать отдельно для каждой карточки с данными.`}),`
`,(0,m.jsx)(a,{of:d}),`
`,(0,m.jsx)(n,{of:d}),`
`,(0,m.jsx)(i,{includePrimary:!1,title:`Примеры`})]})}function p(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,m.jsx)(t,{...e,children:(0,m.jsx)(f,{...e})}):f(e)}var m;function h(){return(h=e((()=>{m=t(),c(),o(),u()})))()}h();export{p as default};