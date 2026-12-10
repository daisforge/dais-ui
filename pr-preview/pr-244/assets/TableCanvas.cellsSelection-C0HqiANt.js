import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DOizNLf3.js";import{Tn as a,wn as o}from"./vendor-B45Q1Yhn.js";import{n as s,t as c}from"./TableCanvas.cellsSelection.stories-ByMsuWsJ.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`cellsselection`,children:`CellsSelection`}),`
`,(0,d.jsxs)(t.p,{children:[`Выделение в таблице задаётся пропом `,(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`tableConfig.cellsSelection.mode`})}),` — это
фактическое нативное выделение ячеек. По нему работают copy/paste, рамка
выделения, fill-handle и затемнение шапки/нумерации.`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Это `,(0,d.jsx)(t.strong,{children:`отдельная ось`}),` от `,(0,d.jsx)(t.code,{children:`highlightActiveType`}),` (визуальная подсветка строки) и
от `,(0,d.jsx)(t.code,{children:`selecting`}),` (выбор строк чекбоксами).`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`значения-cellsselectionmode`,children:`Значения cellsSelection.mode`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`'range-cell'`}),` — выделение диапазона ячеек (по умолчанию). Тянем мышкой.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`'multi-range-cell'`}),` — как `,(0,d.jsx)(t.code,{children:`range-cell`}),`, но `,(0,d.jsx)(t.strong,{children:`Ctrl/Cmd`}),` докидывает несколько
диапазонов (см. ниже).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`'cell'`}),` — выделение одной ячейки.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`'disabled'`}),` — выделение ячеек отключено.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`мультивыбор-диапазонов-multi-range-cell`,children:`Мультивыбор диапазонов (multi-range-cell)`}),`
`,(0,d.jsxs)(t.p,{children:[`При `,(0,d.jsx)(t.code,{children:`cellsSelection: { mode: 'multi-range-cell' }`}),` можно выделить несколько прямоугольных
диапазонов: тянем мышкой первый, затем `,(0,d.jsx)(t.strong,{children:`Ctrl/Cmd + клик/драг`}),` докидываем
остальные. По умолчанию каждый диапазон обведён рамкой. У соседних диапазонов
видна общая граница, а диапазон, целиком поглощённый более поздним, отдельной
рамки не получает. При `,(0,d.jsx)(t.code,{children:`cellsSelection.outlineEachRange: false`}),` рамка остаётся
только у последнего диапазона, остальные видны по заливке.`]}),`
`,(0,d.jsxs)(t.p,{children:[`После добавления диапазонов `,(0,d.jsx)(t.strong,{children:`Shift + клик`}),` пересчитывает активный диапазон от
его исходной ячейки до ячейки под курсором, сохраняя остальные диапазоны.
Обычный клик по исходной ячейке активного диапазона схлопывает выделение до
этой ячейки и очищает остальные диапазоны.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Copy (Ctrl+C)`}),` работает для разрозненного выбора, если все ячейки лежат:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`в пределах `,(0,d.jsx)(t.strong,{children:`одной колонки`}),` — значения копируются подряд, пустые промежутки
между ними схлопываются;`]}),`
`,(0,d.jsxs)(t.li,{children:[`либо в пределах `,(0,d.jsx)(t.strong,{children:`одной строки`}),` — аналогично по горизонтали;`]}),`
`,(0,d.jsxs)(t.li,{children:[`либо куски складываются в `,(0,d.jsx)(t.strong,{children:`сплошной прямоугольник`}),` без дыр — тогда он
копируется как обычный диапазон.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Разброс сразу `,(0,d.jsx)(t.strong,{children:`по строкам и колонкам`}),` (2D) не переносится — copy/paste для него
не срабатывают. Об этом таблица сообщает через модуль
`,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-notifications--docs`,children:`Notifications`}),`
(`,(0,d.jsx)(t.code,{children:`copy`}),` / `,(0,d.jsx)(t.code,{children:`paste`}),`, code `,(0,d.jsx)(t.code,{children:`multi-range-scattered`}),`). Сама таблица тост не рисует:
подключите `,(0,d.jsx)(t.code,{children:`notifications.onNotification`}),` и покажите ошибку пользователю — иначе
отказ копирования выглядит как молчаливая поломка.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Paste (Ctrl+V)`}),` зеркально: вставка идёт в выбранные ячейки подряд, схлопывая
промежутки. Полный интерактивный пример copy/paste — в разделе
`,(0,d.jsx)(t.strong,{children:`Copy-Paste-Fill`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`оси-выделения`,children:`Оси выделения`}),`
`,(0,d.jsxs)(t.p,{children:[`Выделение работает по трём независимым осям. Любая из них поддерживает
copy/paste (`,(0,d.jsx)(t.strong,{children:`Ctrl+C / Ctrl+V`}),`) по текущему выделению.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Ячейки / диапазон`}),` — мышью по области данных, зависит от `,(0,d.jsx)(t.code,{children:`cellsSelection.mode`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Колонки`}),` — клик по шапке колонки.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Строки`}),` — клик/драг по колонке нумерации (`,(0,d.jsx)(t.code,{children:`rowMarkers`}),`).`]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`выделение-колонок`,children:`Выделение колонок`}),`
`,(0,d.jsx)(t.p,{children:`Клик по шапке выделяет колонку целиком:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Клик`}),` — одна колонка.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Shift + клик`}),` — смежный диапазон колонок (рисуется нативно, с fill-handle).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Ctrl/Cmd + клик`}),` — несмежный выбор: добавить/убрать колонку.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Клик по иконкам сортировки/фильтрации в шапке выделение `,(0,d.jsx)(t.strong,{children:`не`}),` вызывает.
Управляется флагом `,(0,d.jsx)(t.code,{children:`cellsSelection.enableColumnSelection`}),` (по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`).`]}),`
`,(0,d.jsx)(t.h3,{id:`выделение-строк`,children:`Выделение строк`}),`
`,(0,d.jsx)(t.p,{children:`Клик/драг по колонке нумерации выделяет строку(и):`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Клик / драг`}),` — смежный диапазон строк (рисуется нативно, с fill-handle).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Ctrl/Cmd + клик`}),` — несмежный выбор отдельных строк.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Требует включённой колонки нумерации (`,(0,d.jsx)(t.code,{children:`rowMarkers`}),`). Управляется флагом
`,(0,d.jsx)(t.code,{children:`cellsSelection.enableRowSelection`}),` (по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`).`]}),`
`,(0,d.jsx)(t.h2,{id:`включение--выключение-осей`,children:`Включение / выключение осей`}),`
`,(0,d.jsxs)(t.p,{children:[`Выделение колонок и строк можно выключать независимо через `,(0,d.jsx)(t.code,{children:`tableConfig.cellsSelection`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`<TableCanvas
  tableConfig={{
    rowMarkers: { startIndex: 1 },
    cellsSelection: {
      enableColumnSelection: false, // клик по шапке не выделяет колонку
      enableRowSelection: false, // клик по нумерации не выделяет строку
    },
  }}
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Оба флага по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`. Выделение ячеек/диапазона при этом продолжает
работать — оно управляется отдельным `,(0,d.jsx)(t.code,{children:`cellsSelection.mode`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`controlled-режим`,children:`Controlled-режим`}),`
`,(0,d.jsxs)(t.p,{children:[`Выделением можно управлять снаружи через `,(0,d.jsx)(t.code,{children:`state`}),`-кортеж:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`const gridSelectionState = useState<GridSelection>(EMPTY_SELECTION);

<TableCanvas
  tableConfig={{
    cellsSelection: { mode: 'range-cell', state: gridSelectionState }, // [value, setter]
  }}
/>;
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Сброс: `,(0,d.jsx)(t.code,{children:`setter({ current: undefined, rows: CompactSelection.empty(), columns: CompactSelection.empty() })`}),`.
Контролируется нативное выделение (ячейки/диапазон/смежные строки и колонки);
несмежный Ctrl-выбор колонок/строк — внутренний (own-state), снаружи не задаётся.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Итоговое выделение, включая несмежный Ctrl-выбор, приходит в `,(0,d.jsx)(t.code,{children:`cellsSelection.onChange`}),`
(с `,(0,d.jsx)(t.code,{children:`state`}),` и без него). Индексы колонок в нём — в координатах грида: служебные колонки
слева (нумерация `,(0,d.jsx)(t.code,{children:`rowMarkers`}),`, чекбоксы `,(0,d.jsx)(t.code,{children:`selecting`}),`) входят в счёт, поэтому колонка,
`,(0,d.jsx)(t.code,{children:`i`}),`-я по порядку на экране, имеет индекс `,(0,d.jsx)(t.code,{children:`i`}),` + число служебных колонок.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`CompactSelection`}),` и тип `,(0,d.jsx)(t.code,{children:`GridSelection`}),` реэкспортируются из
`,(0,d.jsx)(t.code,{children:`@daisforge/ui/components/TableCanvas`}),`.`]}),`
`,(0,d.jsx)(t.h3,{id:`быстрое-выделение-на-больших-таблицах`,children:`Быстрое выделение на больших таблицах`}),`
`,(0,d.jsx)(t.p,{children:`При смене выделения (клик, стрелки, протяжка диапазона) таблица перерисовывает только
прежнюю и новую область выделения, а при наведении мыши только строки под курсором, а не
весь экран. Так работает и controlled-режим, и любая перерисовка вашего компонента, если
данные и настройки таблицы при этом остались прежними, то есть теми же объектами.`}),`
`,(0,d.jsxs)(t.p,{children:[`Если на каждый рендер передавать новый массив, объект или функцию в перечисленное ниже,
таблица заново собирает колонки или содержимое ячеек и рисует весь экран. На нескольких
сотнях колонок это заметно: клики и стрелки отстают. Держите эти значения стабильными:
константа вне компонента, `,(0,d.jsx)(t.code,{children:`useMemo`}),` или `,(0,d.jsx)(t.code,{children:`useCallback`}),`.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`rows`}),`, `,(0,d.jsx)(t.code,{children:`bottomSummaryRows`}),`, `,(0,d.jsx)(t.code,{children:`columnConfig`}),`, `,(0,d.jsx)(t.code,{children:`headerContextValue`}),`, `,(0,d.jsx)(t.code,{children:`rowContextValue`}),`;`]}),`
`,(0,d.jsxs)(t.li,{children:[`в `,(0,d.jsx)(t.code,{children:`tableConfig`}),`: `,(0,d.jsx)(t.code,{children:`selecting`}),`, `,(0,d.jsx)(t.code,{children:`filtering`}),`, `,(0,d.jsx)(t.code,{children:`borders`}),`, `,(0,d.jsx)(t.code,{children:`stickyRows`}),`, `,(0,d.jsx)(t.code,{children:`stickyColumns`}),`,
`,(0,d.jsx)(t.code,{children:`rowHeight`}),` (если это функция), `,(0,d.jsx)(t.code,{children:`rowSize.onRowSizeChange`}),`, `,(0,d.jsx)(t.code,{children:`mergeCells`}),`,
`,(0,d.jsx)(t.code,{children:`subRows.mergedColumns`}),`, `,(0,d.jsx)(t.code,{children:`editing.rowErrors`}),`, `,(0,d.jsx)(t.code,{children:`columnsControl.disablePinning`}),`.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Сам объект `,(0,d.jsx)(t.code,{children:`tableConfig`}),` можно собирать прямо в разметке: таблица смотрит на его поля.
Исключение: слияние строк вместе с отметкой строк чекбоксами, тогда весь `,(0,d.jsx)(t.code,{children:`tableConfig`}),`
передавайте через `,(0,d.jsx)(t.code,{children:`useMemo`}),`. Обработчики событий (`,(0,d.jsx)(t.code,{children:`cellsSelection.onChange`}),`,
`,(0,d.jsx)(t.code,{children:`onCellClicked`}),` и другие) и функции `,(0,d.jsx)(t.code,{children:`subRows`}),` (`,(0,d.jsx)(t.code,{children:`getSubRows`}),`, `,(0,d.jsx)(t.code,{children:`rowKeyGetter`}),`) на скорость
не влияют, их можно передавать как есть.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если выделение нужно только для действий (кнопки, экспорт), читайте его в
`,(0,d.jsx)(t.code,{children:`cellsSelection.onChange`}),` и храните в `,(0,d.jsx)(t.code,{children:`useRef`}),`: так ваш компонент не будет
перерисовываться на каждый клик.`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-cellsselection-api--docs`,children:`CellsSelection API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};