import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DGhozW34.js";import{Tn as a,wn as o}from"./vendor-CG32sp_e.js";import{n as s,t as c}from"./TableCanvas.rowsGrouping.stories-CiW7zkNG.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`rowsgrouping-tablecanvas`,children:`RowsGrouping (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.rowsGrouping + columnConfig.rowsGrouping`})}),`
`,(0,d.jsx)(t.p,{children:`Группировка строк таблицы по значениям колонок с поддержкой вложенных группировок.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Управляемое состояние группировки через `,(0,d.jsx)(t.code,{children:`groupByState`})]}),`
`,(0,d.jsx)(t.li,{children:`Кнопка с выпадающим списком для выбора группировок в controlBlock`}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомный рендер сгруппированных строк через `,(0,d.jsx)(t.code,{children:`renderGroupCell`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомные элементы в выпадающем списке через `,(0,d.jsx)(t.code,{children:`groupButton.defaultCustomItems`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Возможность замены данных группированных строк через `,(0,d.jsx)(t.code,{children:`groupRowReplaceTo`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`rowKeyGetter`}),` должен возвращать уникальный идентификатор строки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`groupedColumnProps`}),` позволяет настроить колонку с группировкой (ширину, рендер и т.д.)`]}),`
`,(0,d.jsxs)(t.li,{children:[`В `,(0,d.jsx)(t.code,{children:`columnConfig.rowsGrouping`}),` можно указать `,(0,d.jsx)(t.code,{children:`groupByColumn: false`}),` для исключения колонки из группировки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`columnGroupLabel`}),` переопределяет лейбл в выпадающем списке (default: `,(0,d.jsx)(t.code,{children:`columnConfig.key`}),`)`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Высота списка «Группировать» ограничена 360 px или половиной высоты окна, если она меньше. При большом числе столбцов список прокручивается.`}),`
`,(0,d.jsx)(t.p,{children:`В истории «Простая группировка» включите «24 дополнительных столбца» в Controls и нажмите «Группировать». Чтобы открыть тот же список на узкой панели, включите «Узкая панель» и нажмите «… → Группировать». Прокрутите список до «Золотые медали за 2023 год» и выберите этот пункт. Его чекбокс отметится.`}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-rowsgrouping-api--docs`,children:`RowsGrouping API`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`применение-группировки`,children:`Применение группировки`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию каждый выбор сразу обновляет `,(0,d.jsx)(t.code,{children:`groupByState`}),`. Задайте `,(0,d.jsx)(t.code,{children:`rowsGrouping.groupButton.applyMode: 'confirm'`}),`, чтобы собрать несколько столбцов и передать их setter одним вызовом. Порядок выбора задаёт порядок уровней. «Сбросить все» очищает черновик, «Отменить», Escape и закрытие меню отбрасывают его. Кнопки «Отменить» и «Применить» расположены под разделителем. Если ширины подменю не хватает для двух кнопок, каждая занимает отдельную строку. В этом режиме `,(0,d.jsx)(t.code,{children:`groupButton.onItemSelect`}),` получает setter черновика текущего открытия. После закрытия меню поздний вызов этого setter игнорируется. «Применить», «Отменить» и Escape закрывают меню группировки и возвращают фокус на его кнопку. Внешний Dropdown остаётся открыт.`]}),`
`,(0,d.jsx)(t.p,{children:`На узкой панели откройте «Дополнительные действия» → «Группировать». Кнопки остаются видимыми при прокрутке столбцов. При закрытии через «Применить», «Отменить» или Escape фокус возвращается на «Дополнительные действия», на широкой панели — на «Группировать».`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`rowsGrouping.domMetadata.onClick`}),` сообщает о каждом выборе или сбросе, в том числе о работе с черновиком. Для обработки итоговой группировки используйте setter из `,(0,d.jsx)(t.code,{children:`groupByState`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};