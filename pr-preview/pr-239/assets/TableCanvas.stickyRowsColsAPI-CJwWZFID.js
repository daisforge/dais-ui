import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-D6YT14Rt.js";import{Tn as i,wn as a}from"./vendor-CjiLN_Yx.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Локальные компоненты/TableCanvas/StickyRowsCols/API`}),`
`,(0,c.jsx)(t.h1,{id:`stickyrowscols-api`,children:`StickyRowsCols API`}),`
`,(0,c.jsx)(t.h2,{id:`tableconfigstickycolumns`,children:`tableConfig.stickyColumns`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`stickyColumns?: readonly string[] | ((column: ColumnConfig<RowType>) => boolean);
`})}),`
`,(0,c.jsx)(t.p,{children:`Колонки, которые прилипают к левому краю при горизонтальной прокрутке. Два способа задать:`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Ключи`}),` (`,(0,c.jsx)(t.code,{children:`key`}),` из `,(0,c.jsx)(t.code,{children:`columnConfig`}),`):`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{ stickyColumns: ['region', 'total'] }}
`})}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Предикат`}),` — когда липкость зависит от свойств колонки:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{ stickyColumns: (column) => column.key.startsWith('total') }}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Порядок ключей не важен, несуществующие ключи игнорируются.`}),`
`,(0,c.jsx)(t.li,{children:`Служебные колонки (нумерация строк, чекбоксы) липкими не становятся — они и так закреплены.`}),`
`,(0,c.jsxs)(t.li,{children:[`Липкие колонки встают правее закреплённых (`,(0,c.jsx)(t.code,{children:`columnsControl.pinnedDefault`}),`) и колонки нумерации.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`tableconfigstickyrows`,children:`tableConfig.stickyRows`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`stickyRows?: readonly number[] | ((row: RowType, rowIndex: number) => boolean);
`})}),`
`,(0,c.jsx)(t.p,{children:`Строки, которые прилипают под шапкой. Два способа задать:`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Предикат`}),` — вызывается для отображаемых строк данных, `,(0,c.jsx)(t.code,{children:`true`}),` — строка липкая.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{ stickyRows: (row) => row.kind === 'subtotal' }}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Работает с сортировкой и фильтрами: `,(0,c.jsx)(t.code,{children:`rowIndex`}),` — индекс среди отображаемых строк.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Получает только строки данных (`,(0,c.jsx)(t.code,{children:`RowType`}),`): строки групп (`,(0,c.jsx)(t.code,{children:`rowsGrouping`}),`) и заглушки загрузки (скелетоны) в предикат не попадают и липкими не становятся.`]}),`
`,(0,c.jsx)(t.li,{children:`Результаты кешируются: строка, оставшаяся тем же объектом на том же месте, повторно не проверяется. При подгрузке чанками предикат вызывается только для новых строк, при редактировании — только для изменённых.`}),`
`,(0,c.jsxs)(t.li,{children:[`Кеш привязан к функции: передавайте стабильный предикат (`,(0,c.jsx)(t.code,{children:`useCallback`}),` или константа вне компонента), иначе каждый рендер проверит все строки заново.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Индексы`}),` — передаются в таблицу как есть, без прохода по строкам.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{ stickyRows: [0, 250000, 500000] }}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Подходит для больших таблиц, где позиции липких строк известны заранее (например, их возвращает сервер).`}),`
`,(0,c.jsxs)(t.li,{children:[`Индексы относятся к итоговому отображаемому списку, а не к исходному массиву `,(0,c.jsx)(t.code,{children:`rows`}),`. Сортировка, фильтры, группировка (`,(0,c.jsx)(t.code,{children:`rowsGrouping`}),` добавляет строки групп) и раскрытые узлы дерева (`,(0,c.jsx)(t.code,{children:`subRows`}),`) сдвигают нумерацию — индексы пересчитывает тот, кто их передаёт. Если позиции зависят от этих фич, удобнее предикат.`]}),`
`,(0,c.jsx)(t.li,{children:`Индексы за пределами таблицы игнорируются.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Итоговые строки (`,(0,c.jsx)(t.code,{children:`bottomSummaryRows`}),`) закреплены снизу всегда и липкими не становятся.`]}),`
`,(0,c.jsx)(t.h2,{id:`рекомендации`,children:`Рекомендации`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Держите число липких строк небольшим: прилипшие строки занимают место под шапкой.`}),`
`,(0,c.jsx)(t.li,{children:`Для отчётов удобно делать липкими итоги разделов — при прокрутке видно, к какому разделу относятся данные.`}),`
`,(0,c.jsx)(t.li,{children:`Для миллионов строк передавайте индексы; для подгружаемых чанками данных — стабильный предикат.`}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),a(),r()})))()}l();export{s as default};