import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-N6TN7eO5.js";import{vi as a,yi as o}from"./vendor-BpXYzSAx.js";import{n as s,t as c}from"./TableCanvas.cellsSelection.stories-Cxa54GcJ.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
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
`,(0,d.jsx)(t.h2,{id:`что-происходит-при-смене-данных`,children:`Что происходит при смене данных`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию `,(0,d.jsx)(t.code,{children:`cellsSelection.resetOnViewChange`}),` выключен. Выделение сохраняет координаты, поэтому после сортировки под рамкой могут оказаться другие записи. Если после фильтра из трёх выбранных строк остались две, а активная ячейка по-прежнему видна, рамка сокращается до двух строк. Дополнительные диапазоны обрезаются независимо. Если активная ячейка вышла за границы таблицы, выделение снимается. Заглушки в конце списка при бесконечной прокрутке входят в его отображаемую высоту. Обновление тех же записей под такой рамкой само по себе выбор не меняет.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При выключенном сбросе из Ctrl-выбора строк или колонок удаляются только индексы за границами таблицы. Например, если выбраны первая и четвёртая строки, а после фильтра осталось две, первая остаётся выбранной. `,(0,d.jsx)(t.code,{children:`onChange`}),` получает оставшийся набор один раз. Когда за границы вышли все выбранные индексы, выбор становится пустым.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При любом значении флага действуют правила `,(0,d.jsx)(t.code,{children:`cellsSelection.mode`}),`. Чекбоксами строк управляет `,(0,d.jsx)(t.code,{children:`selecting`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При `,(0,d.jsx)(t.code,{children:`resetOnViewChange: true`}),` смена фильтра, поиска, группировки, страницы, её размера или `,(0,d.jsx)(t.code,{children:`cellsSelection.dataRevision`}),` снимает выделение целиком. Сортировка сбрасывает диапазоны ячеек и выбранные строки. Если сортируются те же записи без пагинации, выбор по шапке сохраняется, в том числе выбор нескольких колонок и всей таблицы. При пагинации сортировка может заменить записи на странице, поэтому выбор снимается.`]}),`
`,(0,d.jsx)(t.p,{children:`При перестановке, добавлении или скрытии колонок таблица находит выбранные ячейки по ключам колонок. Если все выбранные колонки остались рядом, рамка и активная ячейка переходят на новые позиции. Если хотя бы один диапазон разорвался или потерял колонку, снимается весь выбор. При дозагрузке рамка внутри блока итогов смещается вместе с ним.`}),`
`,(0,d.jsxs)(t.p,{children:[`Когда выделение меняется автоматически, таблица передаёт результат в `,(0,d.jsx)(t.code,{children:`cellsSelection.onChange`}),` и в сеттер `,(0,d.jsx)(t.code,{children:`cellsSelection.state`}),`, если он задан. Это происходит и без флага при обрезке рамки, потере активной ячейки, смене режима, сдвиге индексов из-за служебных колонок или изменении высоты выделенной целиком колонки. Если координаты и состав выбора сохранились, повторного события нет.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При включённом сбросе обновление значений и дозагрузка в конец сохраняют выделение, пока выбранные позиции соответствуют тем же записям. Чтобы сравнить записи, задайте `,(0,d.jsx)(t.code,{children:`cellsSelection.rowKeyGetter`}),` или используйте ключ из настроек редактирования, выбора строк, подстрок, объединения или группировки. Без ключа таблица сверяет координаты с доступными строками. При разворачивании или сворачивании дерева выделение сохраняется на прежних позициях, если на них остались те же записи. Если операция сдвигает или скрывает выбранную запись, выделение снимается. Сравнение записей требует ключа. При древовидной группировке таблица берёт ключ записи в том числе из настроек группировки, а для служебных строк групп строит ключ из пути и параметров группы.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При включённом сбросе меняйте `,(0,d.jsx)(t.code,{children:`cellsSelection.dataRevision`}),` вместе с результатом, если внешний запрос меняет состав или порядок строк и его параметры не передаются таблице. В этом режиме при неизменной версии таблица сверяет по ключу записи на всех позициях выделенных диапазонов ячеек.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`cellsSelection.rowKeyGetter`}),` используется для выделения и подсветки активной строки. Для Popover и Dropdown задавайте ключ в `,(0,d.jsx)(t.code,{children:`tableConfig.popover.rowKeyGetter`}),` и `,(0,d.jsx)(t.code,{children:`tableConfig.dropdown.rowKeyGetter`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При `,(0,d.jsx)(t.code,{children:`resetOnViewChange: true`}),` подсветка строки (`,(0,d.jsx)(t.code,{children:`highlightActiveType: 'row'`}),`) следует за записью по ключу в текущей выборке без автопрокрутки. Например, если раскрыть группу выше подсвеченной строки, сеттер `,(0,d.jsx)(t.code,{children:`highlightActiveRow.state`}),` получит новый индекс, а `,(0,d.jsx)(t.code,{children:`highlightActiveRow.onChange`}),` получит индекс и запись. Если записи больше нет на странице, сменилась версия данных или изменился запрос без ключа, таблица передаёт `,(0,d.jsx)(t.code,{children:`undefined`}),` в сеттер и вызывает `,(0,d.jsx)(t.code,{children:`highlightActiveRow.onChange({ index: undefined, row: undefined })`}),`. Смена `,(0,d.jsx)(t.code,{children:`cellsSelection.mode`}),` сама по себе подсветку строки не сбрасывает.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Во время `,(0,d.jsx)(t.code,{children:`isLoading`}),` рамка скрыта, клики по скелетонам игнорируются. Когда данные приходят, рамка возвращается, если выбор сохранился. Само скрытие и восстановление рамки не вызывает `,(0,d.jsx)(t.code,{children:`onChange`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для переноса активной ячейки вслед за записью сохраните её ID, определите координаты в новых отображаемых строках и колонках и передайте их через `,(0,d.jsx)(t.code,{children:`cellsSelection.state`}),`. При расчёте индекса колонки учитывайте ведущие служебные колонки.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При `,(0,d.jsx)(t.code,{children:`loadingOverlay.mode: 'replace'`}),` таблица размонтирует грид. Если включён `,(0,d.jsx)(t.code,{children:`resetOnViewChange`}),` и меняется только сортировка без пагинации, таблица сохраняет выбор по шапке до ответа сервера даже без `,(0,d.jsx)(t.code,{children:`cellsSelection.state`}),`. Если вернулись те же записи, колонки остаются выделенными без повторного `,(0,d.jsx)(t.code,{children:`onChange`}),`. Если состав изменился, таблица один раз сообщает о сбросе после ответа. Для проверки состава при одинаковом числе строк нужен ключ записи. Обычный диапазон ячеек на всю высоту колонки сбрасывается сразу.`]}),`
`,(0,d.jsx)(t.p,{children:`Правило для шапки действует и тогда, когда приложение включает оверлей в следующем рендере после сортировки или возвращает исходную сортировку во время загрузки.`}),`
`,(0,d.jsxs)(t.p,{children:[`Для сохранения обычного выделения при замене грида используйте `,(0,d.jsx)(t.code,{children:`cellsSelection.state`}),`. При включённом сбросе выбор очищается при смене страницы под оверлеем или при его закрытии на новой странице. Выбор, заданный приложением под оверлеем, применяется при возврате к той же выборке. При `,(0,d.jsx)(t.code,{children:`resetOnViewChange: false`}),` допустимый внешний выбор применяется после закрытия и при смене страницы.`]}),`
`,(0,d.jsx)(t.h3,{id:`где-посмотреть-примеры-и-код`,children:`Где посмотреть примеры и код`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`#anchor--organisms-tablecanvas-cellsselection--server-sort`,children:`Серверная сортировка`}),` позволяет переключить автоматический сброс и выбрать запись кнопкой через внешний state.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`#anchor--organisms-tablecanvas-cellsselection--projection-reset-demo`,children:`Смена страницы и обновление данных`}),` показывает, когда менять `,(0,d.jsx)(t.code,{children:`dataRevision`}),` и как сохранить выбор при фоновом обновлении.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`#anchor--organisms-tablecanvas-cellsselection--column-break-diagnostic`,children:`Скрытие и перестановка колонок`}),` показывает, что происходит с рамкой при изменении видимых колонок.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`что-происходит-при-смене-режима`,children:`Что происходит при смене режима`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`cell`}),` оставляет активную ячейку (в объединённой ячейке — весь блок). Прямоугольное выделение колонки или всей таблицы также сужается до активной ячейки. Несмежный выбор строк или колонок через Ctrl/Cmd снимается.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`range-cell`}),` оставляет активный диапазон и снимает дополнительные диапазоны.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`disabled`}),` очищает текущее выделение. Выделять строки и колонки по-прежнему можно, если соответствующие оси включены. Команда выделения всей таблицы через шапку нумерации в этом режиме недоступна.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`multi-range-cell`}),` сохраняет допустимое выделение.`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Если во время ввода или протяжки координаты стали указывать на другие данные, операция отменяется.`}),`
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
`,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-notifications--docs`,children:`Notifications`}),`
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
`,(0,d.jsxs)(t.p,{children:[`Для выделения строк включите колонку нумерации (`,(0,d.jsx)(t.code,{children:`rowMarkers`}),`). Параметр
`,(0,d.jsx)(t.code,{children:`cellsSelection.enableRowSelection`}),` по умолчанию равен `,(0,d.jsx)(t.code,{children:`true`}),`.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Клик по номеру`}),` выделяет строку и снимает выделение с остальных, в том числе
если нажать на якорь Ctrl/Cmd-набора. Протяните мышью по номерам, чтобы
выделить соседние строки.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Ctrl/Cmd + клик`}),` добавляет строку к выделению или снимает её выделение.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Shift + клик`}),` в режимах `,(0,d.jsx)(t.code,{children:`range-cell`}),` и `,(0,d.jsx)(t.code,{children:`multi-range-cell`}),` выделяет диапазон
от исходной строки (якоря) до указанной. После Ctrl/Cmd-клика якорем становится
строка, по которой кликнули, даже если с неё сняли выделение.
Shift-клик меняет только активный диапазон. Строки, выбранные до его начала,
сохраняются, в том числе после копирования или правого клика внутри выделения.
У Shift-диапазона поверх Ctrl/Cmd-набора нет маркера заполнения (fill-handle).
Если сузить диапазон до якоря и нажать на него без модификаторов, останется
только эта строка.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Shift + ↑/↓`}),` в тех же режимах сдвигает край активного диапазона на одну
строку, `,(0,d.jsx)(t.strong,{children:`Ctrl/Cmd + Shift + ↑/↓`}),` тянет его до первой или последней строки
таблицы. Как и при Shift-клике, строки, выбранные до его начала, сохраняются.
`,(0,d.jsx)(t.strong,{children:`Shift + ←/→`}),` выбор строк не меняет.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`↑/↓ без Shift`}),` выделяет соседнюю строку и снимает выделение с остальных.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Alt + стрелка`}),` после Shift-клика поверх Ctrl/Cmd-выделения перемещает
активную позицию и сохраняет строки в режимах `,(0,d.jsx)(t.code,{children:`range-cell`}),` и `,(0,d.jsx)(t.code,{children:`multi-range-cell`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Ctrl/Cmd + Shift + клик`}),` в тех же режимах добавляет диапазон к выделению.
Если нажать с этими клавишами на уже выделенный якорь, выделение с него снимется.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Протяжка с Ctrl/Cmd`}),` в режимах `,(0,d.jsx)(t.code,{children:`range-cell`}),` и `,(0,d.jsx)(t.code,{children:`multi-range-cell`}),` добавляет
диапазон к выбору. Как и после Ctrl/Cmd + Shift, следующим Shift-кликом можно
сузить или расширить последний диапазон.
Например, выберите строку 2 и с Ctrl/Cmd протяните от номера 5 до 7.
Отпустите Ctrl/Cmd и нажмите с Shift на 6. Останутся строки 2, 5 и 6.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsxs)(t.a,{href:`?path=/story/organisms-tablecanvas-cellsselection--selection-modes`,children:[`Попробуйте в режиме `,(0,d.jsx)(t.code,{children:`range-cell`})]}),`.
Нажмите на номер 2, затем с зажатым Ctrl/Cmd на номер 5. Отпустите Ctrl/Cmd
и с зажатым Shift нажмите на номер 8. Выделятся строки 2 и 5–8.
Теперь нажмите с Shift на номер 6. Останутся строки 2, 5 и 6.
Если вместо этого нажать с Ctrl/Cmd + Shift на номер 5, останутся 2 и 6–8.
После Shift-клика по номеру 6 нажмите Shift + ↓: выделятся строки 2 и 5–7.
Нажмите ↓ без Shift: останется только строка 6.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В режиме `,(0,d.jsx)(t.code,{children:`cell`}),` Shift-клик не расширяет диапазон. В том же примере после клика
по номеру 8 с Shift останутся выделенными строки 2 и 5.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В режиме `,(0,d.jsx)(t.code,{children:`disabled`}),` отключено выделение ячеек. Если выбор строк включён,
Shift-клик по номеру другой строки по-прежнему расширяет или сужает диапазон.
Ctrl/Cmd + Shift по самому якорю в этом режиме не меняет выбор. Обычный клик
по якорю Ctrl/Cmd-набора тоже его не меняет.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если выбраны только строки, при Shift-клике поверх Ctrl/Cmd-выделения
`,(0,d.jsx)(t.code,{children:`cellsSelection.onChange`}),` получает все выбранные строки в `,(0,d.jsx)(t.code,{children:`rows`}),`,
а `,(0,d.jsx)(t.code,{children:`current`}),` равен `,(0,d.jsx)(t.code,{children:`undefined`}),`.
При копировании такого выделения `,(0,d.jsx)(t.code,{children:`cellTransfer.onBeforeCopy`}),` может изменить
данные или отменить запись в буфер. Если между строками есть пропуски,
`,(0,d.jsx)(t.code,{children:`meta.range`}),` охватывает весь диапазон от первой до последней выбранной строки,
а `,(0,d.jsx)(t.code,{children:`data`}),` и `,(0,d.jsx)(t.code,{children:`meta.cells`}),` содержат только выбранные строки.
При вставке в такой набор `,(0,d.jsx)(t.code,{children:`cellTransfer.onBeforePaste`}),` получает в `,(0,d.jsx)(t.code,{children:`meta.targetCells`}),`
ячейки выбранных строк. Например, для строк 2, 5 и 6 проверяются именно эти
три строки. Верните `,(0,d.jsx)(t.code,{children:`false`}),`, чтобы отменить вставку целиком.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Клик по чекбоксу `,(0,d.jsx)(t.code,{children:`selecting`}),` не меняет якорь Shift-диапазона и выбор по номерам.
В режиме `,(0,d.jsx)(t.code,{children:`multi-range-cell`}),` к этому выбору можно добавить строки с Ctrl/Cmd,
а затем с той же клавишей добавить ячейку. Выбранные строки сохраняются
как диапазоны на всю ширину данных. Если сначала выделить ячейку, а затем
добавить строки с Ctrl/Cmd и расширить диапазон с Shift, ячейка останется
в `,(0,d.jsx)(t.code,{children:`current.rangeStack`}),`. При таком смешанном выборе активный диапазон
передаётся в `,(0,d.jsx)(t.code,{children:`current.range`}),`. Если строки целиком покрывают добавленные ячейки,
копирование и вставка работают как для выбора строк. Для активного Shift-диапазона
`,(0,d.jsx)(t.code,{children:`onBeforeCopy`}),` может отменить копирование и при смешанном выборе в одной колонке.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если при `,(0,d.jsx)(t.code,{children:`resetOnViewChange: false`}),` таблица сократилась после завершения выделения
и все строки исходного Ctrl/Cmd-набора исчезли, следующий Shift-клик от
сохранившегося якоря задаёт один диапазон в `,(0,d.jsx)(t.code,{children:`current.range`}),`. Ранее снятые строки
не добавляются к нему. Если число записей уменьшилось во время протяжки,
отпустите кнопку мыши и начните новый жест.`]}),`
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
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-cellsselection-api--docs`,children:`CellsSelection API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};