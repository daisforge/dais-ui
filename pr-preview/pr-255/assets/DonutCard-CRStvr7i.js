import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{a as n,f as r,m as i,r as a,v as o}from"./blocks-CgaTPoQX.js";import{Tn as s,wn as c}from"./vendor-f5WEo9L4.js";import{n as l,r as u,t as d}from"./DonutCard.stories-DVWZ8qAi.js";function f(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...s(),...e.components};return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(r,{of:d,name:`Docs`}),`
`,(0,m.jsx)(t.h1,{id:`donutcard`,children:`DonutCard`}),`
`,(0,m.jsx)(t.p,{children:`Кольцевая диаграмма с итогом и разбивкой по категориям.`}),`
`,(0,m.jsx)(t.h2,{id:`когда-использовать`,children:`Когда использовать`}),`
`,(0,m.jsxs)(t.p,{children:[`Показывайте состав одного итога за выбранный период, например расходы по статьям
или обращения по каналам. Если доли близки и их нужно сравнить по длине полос,
используйте `,(0,m.jsx)(t.a,{href:`?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-sharebarscard--docs`,children:`ShareBarsCard`}),`.`]}),`
`,(0,m.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,m.jsxs)(t.ul,{children:[`
`,(0,m.jsx)(t.li,{children:`S (250 × 250 px) подходит для ячейки дашборда. M (510 × 250 px) добавляет список справа от кольца.`}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.code,{children:`layout="caps"`}),` в S подписывает доли рядом с дугами, а в M выводит их только в списке справа, без повтора у дуг. `,(0,m.jsx)(t.code,{children:`layout="list"`}),` выводит доли в списке, а в M добавляет к ним абсолютные значения.`]}),`
`,(0,m.jsx)(t.li,{children:`В списках название стоит слева, доля справа столбцом.`}),`
`]}),`
`,(0,m.jsx)(t.h2,{id:`данные`,children:`Данные`}),`
`,(0,m.jsxs)(t.p,{children:[`Передайте `,(0,m.jsx)(t.code,{children:`data.title`}),` и массив `,(0,m.jsx)(t.code,{children:`data.items`}),`. Для каждой категории укажите
стабильный `,(0,m.jsx)(t.code,{children:`id`}),`, название и значение в общей единице измерения. Карточка
суммирует положительные конечные значения с одинаковым `,(0,m.jsx)(t.code,{children:`id`}),`, сортирует категории
по убыванию и рассчитывает итог и доли. `,(0,m.jsx)(t.code,{children:`data.unit`}),` подписывает единицу измерения,
`,(0,m.jsx)(t.code,{children:`data.shortTitle`}),` задаёт заголовок для S.
При пустом наборе карточка показывает «Нет данных».`]}),`
`,(0,m.jsx)(t.h2,{id:`настройка-и-взаимодействие`,children:`Настройка и взаимодействие`}),`
`,(0,m.jsxs)(t.ul,{children:[`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.code,{children:`shareDigits`}),` задаёт 0 или 1 знак после запятой у долей.`]}),`
`,(0,m.jsxs)(t.li,{children:[`В `,(0,m.jsx)(t.code,{children:`maxParts`}),` можно задать от 2 до 6 видимых категорий, включая «Прочее». При превышении лимита карточка объединяет в «Прочее» наименьшие категории. В S с `,(0,m.jsx)(t.code,{children:`layout="list"`}),` предел составляет пять категорий.`]}),`
`,(0,m.jsx)(t.li,{children:`Стрелка доступна у карточки с данными.`}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.code,{children:`accent`}),` задаёт цвет семейства показателя для кнопки действия и свечения фона, по умолчанию `,(0,m.jsx)(t.code,{children:`blue`}),`. Цвета категорий карточка выбирает сама по палитре шаблона, при смене периода категория остаётся своего цвета.`]}),`
`,(0,m.jsx)(t.li,{children:`Наведение на дугу кольца или фокус с клавиатуры подсвечивают категорию. Наведение на пункт легенды ничего не подсвечивает. Щелчок, Enter или пробел закрепляет выбор, повторное нажатие снимает его. В M кольцо показывает значение подсвеченной категории.`}),`
`]}),`
`,(0,m.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,m.jsx)(t.a,{href:`?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-donutcard-api--docs`,children:`API`}),`.`]}),`
`,(0,m.jsxs)(t.p,{children:[`Общие настройки описаны в разделе `,(0,m.jsx)(t.a,{href:`?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%BA%D0%B0%D0%BA-%D0%B2%D1%8B%D0%B1%D1%80%D0%B0%D1%82%D1%8C-%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA--docs`,children:`«Как выбрать график»`}),`.`]}),`
`,(0,m.jsx)(t.h2,{id:`песочница`,children:`Песочница`}),`
`,(0,m.jsx)(t.p,{children:`Выберите расходы или обращения, поменяйте размер и раскладку. Селект в шапке
переключает период и значения категорий.`}),`
`,(0,m.jsx)(t.p,{children:`В историях размеров и вариантов период можно выбирать отдельно для каждой карточки с данными.`}),`
`,(0,m.jsx)(a,{of:l}),`
`,(0,m.jsx)(n,{of:l}),`
`,(0,m.jsx)(i,{includePrimary:!1,title:`Примеры`})]})}function p(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,m.jsx)(t,{...e,children:(0,m.jsx)(f,{...e})}):f(e)}var m;function h(){return(h=e((()=>{m=t(),c(),o(),u()})))()}h();export{p as default};