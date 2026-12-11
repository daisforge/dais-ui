import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DGhozW34.js";import{Tn as a,wn as o}from"./vendor-CG32sp_e.js";import{n as s,t as c}from"./TableCanvas.rowHeight.stories-C_y57t4T.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`rowheight-tablecanvas`,children:`RowHeight (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.rowHeight + tableConfig.rowSize`})}),`
`,(0,d.jsx)(t.p,{children:`Настройка высоты строк таблицы. Поддерживает фиксированную высоту, динамическое вычисление и переключение размера через UI.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Фиксированная высота строки (`,(0,d.jsx)(t.code,{children:`number`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Динамическая высота через функцию (`,(0,d.jsx)(t.code,{children:`RowHeightFunc`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Высота по содержимому ячеек (`,(0,d.jsx)(t.code,{children:`'auto'`}),`): перенос текста растит строку`]}),`
`,(0,d.jsxs)(t.li,{children:[`Доступ к данным строки и текущему размеру (`,(0,d.jsx)(t.code,{children:`currentRowSize`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Переключатель размера строк в controlBlock (`,(0,d.jsx)(t.code,{children:`rowSize`}),`)`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`tableconfigrowheight`,children:`tableConfig.rowHeight`}),`
`,(0,d.jsx)(t.p,{children:`Определяет высоту каждой строки:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`number`})}),` — фиксированная высота в пикселях для всех строк`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`RowHeightFunc`})}),` — функция, вычисляющая высоту на основе `,(0,d.jsx)(t.code,{children:`row`}),`, `,(0,d.jsx)(t.code,{children:`currentRowSize`}),` и `,(0,d.jsx)(t.code,{children:`rowIndex`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`'auto'`})}),` — высота по содержимому (см. ниже)`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`rowheight-auto`,children:`rowHeight: 'auto'`}),`
`,(0,d.jsxs)(t.p,{children:[`Ячейка сообщает высоту своего дерева Canvas, когда таблица её рисует (`,(0,d.jsx)(t.code,{children:`Canvas.Text wordWrap`}),` переносит слова и растит строку). Отдельного замера нет: рисуются и меряются только видимые ячейки. Вертикальные отступы ячейки (`,(0,d.jsx)(t.code,{children:`cellVerticalPadding`}),` темы) ui-kit добавляет к высоте строки, в дереве ячейки их задавать не нужно. Содержимое центрируйте по вертикали (`,(0,d.jsx)(t.code,{children:`alignItems="center"`}),`): у выровненного по верху весь запас окажется снизу. Подсветку фрагментов текста с переносом по строкам делает `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-canvaselements-canvasmark--docs`,children:(0,d.jsx)(t.code,{children:`Canvas.Mark`})}),` внутри `,(0,d.jsx)(t.code,{children:`Canvas.Text`}),`.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Высота не ниже высоты по `,(0,d.jsx)(t.code,{children:`rowSize`}),` и не выше `,(0,d.jsx)(t.code,{children:`tableConfig.maxAutoRowHeight`}),` (по умолчанию `,(0,d.jsx)(t.strong,{children:`480px`}),`, не больше 65534): более длинный текст обрезается. Новое значение сразу применяется ко всем измеренным строкам`]}),`
`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TableCanvas tableConfig={{ rowHeight: 'auto', maxAutoRowHeight: 800 }} columnConfig={columnConfig} rows={rows} />
`})}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Строка, показанная впервые, сразу появляется с высотой по содержимому. Колонка, до которой ещё не прокрутили, высоту строки не меняет — строка дорастёт, когда колонка появится на экране`}),`
`,(0,d.jsxs)(t.li,{children:[`Высота кешируется по ячейке (объект строки + колонка): ресайз и новый `,(0,d.jsx)(t.code,{children:`renderCell`}),` перемеряют только ячейки этой колонки, смена `,(0,d.jsx)(t.code,{children:`rowSize`}),` или темы и загрузка любого шрифта (в том числе заданного у `,(0,d.jsx)(t.code,{children:`Canvas.Text`}),`) — все. До перемера строка держит прежнюю высоту. Чтобы перемерить строку после изменения содержимого, передайте новый объект строки`]}),`
`,(0,d.jsxs)(t.li,{children:[`Ячейка, объединённая на несколько строк (`,(0,d.jsx)(t.code,{children:`mergeCells`}),`), строку не растит; объединённая на несколько колонок меряется по ширине блока`]}),`
`,(0,d.jsxs)(t.li,{children:[`С панелью детализации строки не растут: `,(0,d.jsx)(t.code,{children:`'auto'`}),` там равен высоте по `,(0,d.jsx)(t.code,{children:`rowSize`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`tableconfigrowsize`,children:`tableConfig.rowSize`}),`
`,(0,d.jsx)(t.p,{children:`Переключатель размера строк в controlBlock (кнопка с выпадающим списком):`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`showInControl`})}),` — показывать ли кнопку в controlBlock`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`default`})}),` — размер по умолчанию (`,(0,d.jsx)(t.code,{children:`'s'`}),`, `,(0,d.jsx)(t.code,{children:`'m'`}),`, `,(0,d.jsx)(t.code,{children:`'l'`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`available`})}),` — список доступных размеров`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`onRowSizeChange`})}),` — callback при смене размера`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`RowHeightFunc`}),` получает `,(0,d.jsx)(t.code,{children:`currentRowSize`}),` — объект с `,(0,d.jsx)(t.code,{children:`rowSizeName`}),` и `,(0,d.jsx)(t.code,{children:`rowSizeValue`}),`, что позволяет адаптировать высоту к текущему выбранному размеру`]}),`
`,(0,d.jsxs)(t.li,{children:[`При использовании `,(0,d.jsx)(t.code,{children:`rowHeight`}),` как функции, рекомендуется мемоизировать её для производительности`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`RowHeightFunc`}),` не знает ширину колонок: если высота зависит от ширины, храните её в state, обновляйте в `,(0,d.jsx)(t.code,{children:`tableConfig.onColumnResize`}),` и передавайте новую функцию с этой шириной в зависимостях (пример «Row height»). С ref таблица заново спросит высоты видимых строк, но высоту прокрутки оставит прежней. Высоту по переносу текста без своего расчёта даёт `,(0,d.jsx)(t.code,{children:`'auto'`})]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-rowheight-api--docs`,children:`RowHeight API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};