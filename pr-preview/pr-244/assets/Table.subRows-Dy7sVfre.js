import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DOizNLf3.js";import{Tn as a,wn as o}from"./vendor-B45Q1Yhn.js";import{n as s,t as c}from"./Table.subRows.stories-DWmf6JU0.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`subrows`,children:`SubRows`}),`
`,(0,d.jsxs)(t.p,{children:[`Иерархичные строки legacy `,(0,d.jsx)(t.code,{children:`Table`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Вложенные строки подключаются через `,(0,d.jsx)(t.code,{children:`tableConfig.subRows`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`getSubRows`}),` возвращает дочерние строки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`rowKeyGetter`}),` задает уникальный ключ строки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`columnConfig.subRow`}),` управляет отображением данных дочерних строк`]}),`
`,(0,d.jsx)(t.li,{children:`Можно показать chevron раскрытия и кастомный render дочерней ячейки`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.p,{children:[`Для вложенных строк важно иметь стабильный `,(0,d.jsx)(t.code,{children:`rowKeyGetter`}),`. Если нужно группировать плоский набор данных, используйте `,(0,d.jsx)(t.code,{children:`rowsGrouping`}),`, а не `,(0,d.jsx)(t.code,{children:`subRows`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ленивая-подгрузка-детей-показать-ещё`,children:`Ленивая подгрузка детей («Показать ещё»)`}),`
`,(0,d.jsxs)(t.p,{children:[`Когда детей у группы много и грузить их все сразу нельзя, подгрузка собирается из штатных возможностей без доработок ядра: `,(0,d.jsx)(t.code,{children:`getSubRows`}),` возвращает загруженных детей плюс служебную строку `,(0,d.jsx)(t.code,{children:`loadMore`}),`, `,(0,d.jsx)(t.code,{children:`colSpan`}),` первой колонки растягивает её на всю ширину, а `,(0,d.jsx)(t.code,{children:`renderSubRowCell`}),` рисует кнопку «Показать ещё N» со счётчиком. По клику потребитель догружает порцию и пересобирает `,(0,d.jsx)(t.code,{children:`subRows`}),`. Пример — стори «Ленивая подгрузка детей группы».`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов - в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-table-subrows-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};