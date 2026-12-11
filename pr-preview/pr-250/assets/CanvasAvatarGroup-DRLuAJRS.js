import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-CuDsc-c9.js";import{Tn as a,wn as o}from"./vendor-ByV3uNCx.js";import{n as s,t as c}from"./CanvasAvatarGroup.stories-BFe1vmMg.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`canvasavatargroup`,children:`Canvas.AvatarGroup`}),`
`,(0,d.jsxs)(t.p,{children:[`Группа аватаров участников с отдельным счётчиком скрытых элементов в ячейке `,(0,d.jsx)(t.code,{children:`TableCanvas`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Пять участников при `,(0,d.jsx)(t.code,{children:`visibleCount={3}`}),` отображаются как три аватара и круг `,(0,d.jsx)(t.code,{children:`+2`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Содержимое задаётся массивом `,(0,d.jsx)(t.code,{children:`items`}),`; у каждого участника должен быть уникальный `,(0,d.jsx)(t.code,{children:`id`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Общий размер группы: `,(0,d.jsx)(t.code,{children:`s`}),`, `,(0,d.jsx)(t.code,{children:`m`}),`, `,(0,d.jsx)(t.code,{children:`l`}),` или `,(0,d.jsx)(t.code,{children:`xxl`}),`; по умолчанию — `,(0,d.jsx)(t.code,{children:`s`}),`.`]}),`
`,(0,d.jsx)(t.li,{children:`Аватар раскрывается при наведении, а вырез соседнего элемента меняется.`}),`
`,(0,d.jsx)(t.li,{children:`Отдельные обработчики клика по участнику и счётчику, индивидуальные тултипы.`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.p,{children:[`При смене URL у участника с тем же `,(0,d.jsx)(t.code,{children:`id`}),` и именем его предыдущее фото сохраняется до загрузки нового. При первой загрузке отображаются инициалы.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`visibleCount`}),` ограничивает число обычных аватаров и по умолчанию равен `,(0,d.jsx)(t.code,{children:`3`}),`. Счётчик занимает дополнительное место. `,(0,d.jsx)(t.code,{children:`totalCount`}),` учитывает всех участников, включая отсутствующих в `,(0,d.jsx)(t.code,{children:`items`}),`, и не может быть меньше длины массива при расчёте.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Пустая группа без `,(0,d.jsx)(t.code,{children:`totalCount`}),` не занимает места. При `,(0,d.jsx)(t.code,{children:`visibleCount={0}`}),` отображается только счётчик. В узкой колонке группа обрезается: диаметр и число видимых аватаров автоматически не меняются.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`+N`}),` выводится точное число. Длинный текст обрезается границами круга, а полное значение доступно в тултипе. `,(0,d.jsx)(t.code,{children:`overflowTooltip`}),` позволяет заменить этот тултип.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для текстового представления ячейки и копирования задайте `,(0,d.jsx)(t.code,{children:`column.copyData`}),`: перечислите известные имена и число неизвестных участников.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-canvaselements-canvasavatargroup-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};