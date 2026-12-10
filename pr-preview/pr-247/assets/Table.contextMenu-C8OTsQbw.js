import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DGhozW34.js";import{Tn as a,wn as o}from"./vendor-CG32sp_e.js";import{n as s,t as c}from"./Table.contextMenu.stories-CZzwNWDG.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`contextmenu`,children:`ContextMenu`}),`
`,(0,d.jsxs)(t.p,{children:[`Контекстное меню для заголовков и ячеек legacy `,(0,d.jsx)(t.code,{children:`Table`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Обработчик правого клика по заголовку через `,(0,d.jsx)(t.code,{children:`onHeaderContextMenu`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Dropdown-меню для заголовка через `,(0,d.jsx)(t.code,{children:`onHeaderContextMenuDropDown`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Dropdown-меню для ячейки через `,(0,d.jsx)(t.code,{children:`onCellContextMenuDropDown`})]}),`
`,(0,d.jsx)(t.li,{children:`Возможность получить контекст строки, колонки и выбранной ячейки`}),`
`,(0,d.jsx)(t.li,{children:`Поддержка многоуровневых пунктов меню`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.p,{children:[`Если одновременно заданы простой handler и dropdown-конфиг, сначала вызывается handler, затем логика dropdown. Dropdown-конфиг использует не все props базового `,(0,d.jsx)(t.code,{children:`Dropdown`}),`: позиционирование и открытие управляются таблицей.`]}),`
`,(0,d.jsx)(t.h2,{id:`асинхронная-подгрузка-пунктов`,children:`Асинхронная подгрузка пунктов`}),`
`,(0,d.jsx)(t.p,{children:`Когда пункты меню неизвестны заранее и подгружаются по правому клику. Запросом и его состоянием (загрузка / данные / ошибка) владеет потребитель — таблица только открывает меню и реактивно перечитывает пункты.`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`onOpen`}),` — вызывается при каждом открытии меню, в том числе повторном на той же ячейке; здесь потребитель стартует запрос и хранит своё состояние. Если задан, меню открывается даже при пустом результате `,(0,d.jsx)(t.code,{children:`getDropDownItems`}),`. В `,(0,d.jsx)(t.code,{children:`onOpen`}),` синхронно переводите состояние в загрузку и принимайте только ответ последнего запроса, иначе после действия над строкой меню покажет устаревший список.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`getDropDownItems`}),` — читается реактивно при отрисовке, пока меню открыто: во время загрузки верните скелетон-пункты, после — реальные. Меню обновляется само, без переоткрытия, когда меняется объект настроек меню. Побочных действий в `,(0,d.jsx)(t.code,{children:`getDropDownItems`}),` не делайте.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Индикатор загрузки — скелетон-пункты (через `,(0,d.jsx)(t.code,{children:`renderItem`}),`) или произвольный узел в `,(0,d.jsx)(t.code,{children:`beforeList`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Ошибка — узел в `,(0,d.jsx)(t.code,{children:`beforeList`}),` (например `,(0,d.jsx)(t.code,{children:`EmptyState`}),` с кнопкой повтора, вызывающей повторную загрузку).`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Пример со скелетонами, успешной загрузкой и ошибкой — в стори ниже.`}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов - в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-table-contextmenu-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};