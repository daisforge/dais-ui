import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-BhHq1IhO.js";import{vi as a,yi as o}from"./vendor-DIr9kBUf.js";import{n as s,t as c}from"./TableCanvasDropdown.stories-rpCcIEVN.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`dropdown`,children:`Dropdown`}),`
`,(0,d.jsx)(t.p,{children:`Выпадающий список пунктов, который открывается по левому клику или наведению на элемент внутри ячейки: кнопку «три точки», кнопку действий, иконку. Пункты такие же, как у контекстного меню таблицы, подгружать их можно асинхронно.`}),`
`,(0,d.jsx)(t.p,{children:`Чем отличается от соседних механизмов:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Контекстное меню (раздел `,(0,d.jsx)(t.a,{href:`/docs/organisms-tablecanvas-contextmenu--docs`,children:`ContextMenu`}),`) открывается правой кнопкой по ячейке или шапке целиком и настраивается в `,(0,d.jsx)(t.code,{children:`tableConfig`}),` на всю таблицу. Dropdown открывается левой кнопкой или наведением на конкретный элемент и настраивается на этом элементе.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Popover (раздел `,(0,d.jsx)(t.a,{href:`/docs/organisms-tablecanvas-popover--docs`,children:`Popover`}),`) показывает произвольную разметку. Dropdown показывает список пунктов и сам обрабатывает выбор. Открытие, якорь и правила закрытия у них общие.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Задаётся пропом `,(0,d.jsx)(t.code,{children:`dropdown`}),` на любом Canvas-элементе, без включателей в `,(0,d.jsx)(t.code,{children:`tableConfig`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Открывается по левому клику или по наведению (`,(0,d.jsx)(t.code,{children:`trigger`}),`).`]}),`
`,(0,d.jsx)(t.li,{children:`Пункты те же, что у контекстного меню: разделители, вложенные пункты, своя отрисовка.`}),`
`,(0,d.jsxs)(t.li,{children:[`Асинхронная подгрузка пунктов через `,(0,d.jsx)(t.code,{children:`getItems`}),` с промисом, состояния загрузки и ошибки.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Общие настройки для всей таблицы в `,(0,d.jsx)(t.code,{children:`tableConfig.dropdown`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`как-подключить`,children:`Как подключить`}),`
`,(0,d.jsxs)(t.p,{children:[`Добавьте проп `,(0,d.jsx)(t.code,{children:`dropdown`}),` к Canvas-элементу в `,(0,d.jsx)(t.code,{children:`renderCell`}),`, `,(0,d.jsx)(t.code,{children:`renderHeaderCell`}),` или в `,(0,d.jsx)(t.code,{children:`name`}),` группы колонок. Ничего включать в `,(0,d.jsx)(t.code,{children:`tableConfig`}),` не нужно.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`renderCell: ({ row }) => (
  <Canvas.IconButton
    icon={<IconDotsVerticalCenteredOutline />}
    dropdown={{
      items: [
        { value: 'open', label: 'Открыть' },
        { value: 'copy', label: 'Копировать ссылку' },
        { value: 'delete', label: 'Удалить' },
      ],
      onItemSelect: (item) => handleAction(item.value, row),
    }}
  />
);
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Курсор над таким элементом становится `,(0,d.jsx)(t.code,{children:`pointer`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`На одном элементе задают либо `,(0,d.jsx)(t.code,{children:`popover`}),`, либо `,(0,d.jsx)(t.code,{children:`dropdown`}),`. Если заданы оба, откроется Popover, а в консоли один раз появится предупреждение.`]}),`
`,(0,d.jsx)(t.h2,{id:`как-это-устроено`,children:`Как это устроено`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`На таблице открыт только один всплывающий слой. Новый Dropdown закрывает предыдущий, а также открытый Popover и окно фильтра в шапке.`}),`
`,(0,d.jsxs)(t.li,{children:[`Dropdown привязан к якорю: невидимому DOM-элементу, который таблица ставит точно на место нарисованного элемента. От границ якоря считаются `,(0,d.jsx)(t.code,{children:`placement`}),` и `,(0,d.jsx)(t.code,{children:`offset`}),`. Якорь не перехватывает клики, они идут на канвас.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Если клик по элементу попал в дочерний элемент, который остановил всплытие (`,(0,d.jsx)(t.code,{children:`event.stopPropagation()`}),`), Dropdown не открывается.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`пункты`,children:`Пункты`}),`
`,(0,d.jsx)(t.p,{children:`Пункты задаются одним из двух полей:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`items`}),`, готовый массив пунктов;`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`getItems`}),`, функция, которая возвращает пункты сразу или промисом. Вызывается при каждом открытии.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Тип пункта тот же, что у контекстного меню: `,(0,d.jsx)(t.code,{children:`value`}),`, `,(0,d.jsx)(t.code,{children:`label`}),`, `,(0,d.jsx)(t.code,{children:`disabled`}),`, `,(0,d.jsx)(t.code,{children:`contentLeft`}),` и `,(0,d.jsx)(t.code,{children:`contentRight`}),`, разделители `,(0,d.jsx)(t.code,{children:`dividerBefore`}),` и `,(0,d.jsx)(t.code,{children:`dividerAfter`}),`, вложенные `,(0,d.jsx)(t.code,{children:`items`}),`. Своя отрисовка пункта задаётся через `,(0,d.jsx)(t.code,{children:`renderItem`}),`, содержимое над списком и под ним через `,(0,d.jsx)(t.code,{children:`beforeList`}),` и `,(0,d.jsx)(t.code,{children:`afterList`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`onItemSelect(item, { close })`}),` вызывается при выборе пункта, в том числе пункта с вложенными пунктами. После выбора пункта без вложенных пунктов список закрывается (`,(0,d.jsx)(t.code,{children:`closeOnSelect`}),`, по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`).`]}),`
`,(0,d.jsxs)(t.p,{children:[`Конфиг элемента, как и у Popover, вычисляется в момент открытия: `,(0,d.jsx)(t.code,{children:`items`}),` и колбэки берутся из того рендера ячейки, в котором Dropdown открыли. Для данных, которые должны быть свежими в момент открытия, используйте `,(0,d.jsx)(t.code,{children:`getItems`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`асинхронная-подгрузка-пунктов`,children:`Асинхронная подгрузка пунктов`}),`
`,(0,d.jsxs)(t.p,{children:[`Если `,(0,d.jsx)(t.code,{children:`getItems`}),` вернул промис, список открывается сразу и показывает `,(0,d.jsx)(t.code,{children:`loadingItems`}),`, пока промис не разрешился. По умолчанию это один неактивный пункт «Загрузка...»; для скелетонов задайте свои пункты и `,(0,d.jsx)(t.code,{children:`renderItem`}),`.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`dropdown={{
  getItems: ({ signal }) => api.loadActions(row.id, { signal }),
  loadingItems: SKELETON_ITEMS,
  renderItem: (item) =>
    String(item.value).startsWith('__skeleton') ? <SkeletonRow /> : item.label,
  renderError: ({ error, retry }) => (
    <ErrorBlock message={String(error)} onRetry={retry} />
  ),
}}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Если промис отклонился или `,(0,d.jsx)(t.code,{children:`getItems`}),` бросил исключение, вместо списка показывается `,(0,d.jsx)(t.code,{children:`renderError({ error, retry, close })`}),`. Без `,(0,d.jsx)(t.code,{children:`renderError`}),` показывается неактивный пункт «Не удалось загрузить». Ответ, пришедший после закрытия Dropdown, игнорируется.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`getItems`}),` получает `,(0,d.jsx)(t.code,{children:`{ signal }`}),`. Сигнал срабатывает, когда Dropdown закрылся, таблицу убрали или запрос заменён повтором. Его можно передать в `,(0,d.jsx)(t.code,{children:`fetch(url, { signal })`}),`, чтобы отменить ненужный запрос.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Отличие от контекстного меню: там запросом владеет потребитель и перечитывает пункты из `,(0,d.jsx)(t.code,{children:`tableConfig`}),` на каждом рендере. Dropdown элемента получает промис и состояние загрузки держит сам.`]}),`
`,(0,d.jsx)(t.h2,{id:`открытие-по-клику-и-по-наведению`,children:`Открытие по клику и по наведению`}),`
`,(0,d.jsxs)(t.p,{children:[`Поле `,(0,d.jsx)(t.code,{children:`trigger`}),` на элементе: `,(0,d.jsx)(t.code,{children:`'click'`}),` (по умолчанию) или `,(0,d.jsx)(t.code,{children:`'hover'`}),`.`]}),`
`,(0,d.jsx)(t.p,{children:`Наведение подходит только для дополнительной информации. С клавиатуры и на сенсорном экране (планшет, телефон) навести курсор нельзя, поэтому такой Dropdown там не откроется. Действия, которые должны быть доступны всем, вешайте на клик.`}),`
`,(0,d.jsx)(t.p,{children:`Как ведёт себя Dropdown по наведению:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`открывается через `,(0,d.jsx)(t.code,{children:`mouseEnterDelay`}),` (по умолчанию 300 мс), если курсор всё ещё над элементом;`]}),`
`,(0,d.jsx)(t.li,{children:`держится, пока курсор над элементом или над списком, в том числе на пути между ними;`}),`
`,(0,d.jsxs)(t.li,{children:[`закрывается через `,(0,d.jsx)(t.code,{children:`mouseLeaveDelay`}),` (по умолчанию 200 мс) после того, как курсор ушёл и с элемента, и со списка;`]}),`
`,(0,d.jsx)(t.li,{children:`клик мимо его не закрывает, он закроется, когда уйдёт курсор;`}),`
`,(0,d.jsx)(t.li,{children:`не перебивает открытый по клику Dropdown или Popover и фильтр в шапке;`}),`
`,(0,d.jsx)(t.li,{children:`не открывается, пока в этой таблице тянут границу колонки;`}),`
`,(0,d.jsx)(t.li,{children:`если его закрыли, пока курсор остался на элементе (выбор пункта, Esc), заново он откроется только после того, как курсор уйдёт с элемента и вернётся.`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`закрытие`,children:`Закрытие`}),`
`,(0,d.jsx)(t.p,{children:`Dropdown закрывается:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`выбором пункта без вложенных пунктов (`,(0,d.jsx)(t.code,{children:`closeOnSelect`}),`, по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`);`]}),`
`,(0,d.jsxs)(t.li,{children:[`кликом вне списка (`,(0,d.jsx)(t.code,{children:`closeOnOutsideClick`}),`, по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`), для Dropdown по клику;`]}),`
`,(0,d.jsx)(t.li,{children:`повторным кликом по тому же элементу, для Dropdown по клику;`}),`
`,(0,d.jsx)(t.li,{children:`уходом курсора с элемента и списка, для Dropdown по наведению;`}),`
`,(0,d.jsxs)(t.li,{children:[`по Esc (`,(0,d.jsx)(t.code,{children:`closeOnEsc`}),`, по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`);`]}),`
`,(0,d.jsxs)(t.li,{children:[`скроллом таблицы по любой оси (`,(0,d.jsx)(t.code,{children:`closeOnScroll`}),`, по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`): якорь нарисован на канвасе и за скроллом не едет;`]}),`
`,(0,d.jsx)(t.li,{children:`при ресайзе таблицы, переходе в полный экран, ресайзе или перестановке колонки;`}),`
`,(0,d.jsxs)(t.li,{children:[`если на месте строки под Dropdown оказалась другая строка (сортировка, удаление, новые данные). Строки сравниваются по ключу из `,(0,d.jsx)(t.code,{children:`tableConfig.dropdown.rowKeyGetter`}),`, если он не задан, по `,(0,d.jsx)(t.code,{children:`rowKeyGetter`}),` из `,(0,d.jsx)(t.code,{children:`editing`}),`, `,(0,d.jsx)(t.code,{children:`selecting`}),`, `,(0,d.jsx)(t.code,{children:`subRows`}),` или `,(0,d.jsx)(t.code,{children:`mergeCells`}),`, а без него по ссылке: тогда новый массив с теми же данными тоже закроет Dropdown. Если `,(0,d.jsx)(t.code,{children:`rows`}),` пересоздаются при каждом рендере или данные приходят заново, задайте `,(0,d.jsx)(t.code,{children:`tableConfig.dropdown.rowKeyGetter`}),`;`]}),`
`,(0,d.jsx)(t.li,{children:`когда таблица скрывается (смена вида, оверлей загрузки);`}),`
`,(0,d.jsxs)(t.li,{children:[`вызовом `,(0,d.jsx)(t.code,{children:`close`}),` из `,(0,d.jsx)(t.code,{children:`onItemSelect`}),` или `,(0,d.jsx)(t.code,{children:`renderError`}),`.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`onOpen`}),` и `,(0,d.jsx)(t.code,{children:`onClose`}),` вызываются ровно по одному разу на каждое открытие.`]}),`
`,(0,d.jsx)(t.h2,{id:`фокус-и-клавиатура`,children:`Фокус и клавиатура`}),`
`,(0,d.jsxs)(t.p,{children:[`Открытие Dropdown не забирает фокус у таблицы: стрелки и редактор ячейки продолжают работать, пока список открыт. Esc внутри списка или в его таблице закрывает список и до таблицы не доходит. Esc в другом месте страницы список не закрывает. Пункты выбираются мышью, открыть Dropdown и ходить по пунктам с клавиатуры пока нельзя. Для экранных дикторов задайте подпись списка через `,(0,d.jsx)(t.code,{children:`ariaLabel`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`настройки-и-значения-по-умолчанию`,children:`Настройки и значения по умолчанию`}),`
`,(0,d.jsxs)(t.p,{children:[`На элементе задаются: `,(0,d.jsx)(t.code,{children:`trigger`}),`, `,(0,d.jsx)(t.code,{children:`items`}),` или `,(0,d.jsx)(t.code,{children:`getItems`}),`, `,(0,d.jsx)(t.code,{children:`onItemSelect`}),`, `,(0,d.jsx)(t.code,{children:`placement`}),`, `,(0,d.jsx)(t.code,{children:`offset`}),`, `,(0,d.jsx)(t.code,{children:`listWidth`}),`, `,(0,d.jsx)(t.code,{children:`listMaxHeight`}),`, `,(0,d.jsx)(t.code,{children:`variant`}),`, `,(0,d.jsx)(t.code,{children:`size`}),`, `,(0,d.jsx)(t.code,{children:`zIndex`}),`, `,(0,d.jsx)(t.code,{children:`closeOnSelect`}),`, `,(0,d.jsx)(t.code,{children:`closeOnScroll`}),`, `,(0,d.jsx)(t.code,{children:`closeOnOutsideClick`}),`, `,(0,d.jsx)(t.code,{children:`closeOnEsc`}),`, `,(0,d.jsx)(t.code,{children:`mouseEnterDelay`}),`, `,(0,d.jsx)(t.code,{children:`mouseLeaveDelay`}),`, `,(0,d.jsx)(t.code,{children:`loadingItems`}),`, `,(0,d.jsx)(t.code,{children:`renderError`}),`, `,(0,d.jsx)(t.code,{children:`renderItem`}),`, `,(0,d.jsx)(t.code,{children:`beforeList`}),`, `,(0,d.jsx)(t.code,{children:`afterList`}),`, `,(0,d.jsx)(t.code,{children:`ariaLabel`}),`, `,(0,d.jsx)(t.code,{children:`onOpen`}),`, `,(0,d.jsx)(t.code,{children:`onClose`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Чтобы не повторять одни и те же настройки на каждом элементе, их можно задать один раз для всей таблицы в `,(0,d.jsx)(t.code,{children:`tableConfig.dropdown`}),`. Это только значения по умолчанию: значение на элементе важнее. Там доступны `,(0,d.jsx)(t.code,{children:`placement`}),`, `,(0,d.jsx)(t.code,{children:`offset`}),`, `,(0,d.jsx)(t.code,{children:`listWidth`}),`, `,(0,d.jsx)(t.code,{children:`listMaxHeight`}),`, `,(0,d.jsx)(t.code,{children:`variant`}),`, `,(0,d.jsx)(t.code,{children:`size`}),`, `,(0,d.jsx)(t.code,{children:`zIndex`}),`, `,(0,d.jsx)(t.code,{children:`closeOnSelect`}),`, `,(0,d.jsx)(t.code,{children:`closeOnScroll`}),`, `,(0,d.jsx)(t.code,{children:`closeOnOutsideClick`}),`, `,(0,d.jsx)(t.code,{children:`closeOnEsc`}),`, `,(0,d.jsx)(t.code,{children:`mouseEnterDelay`}),`, `,(0,d.jsx)(t.code,{children:`mouseLeaveDelay`}),`, `,(0,d.jsx)(t.code,{children:`loadingItems`}),`, `,(0,d.jsx)(t.code,{children:`renderError`}),`. `,(0,d.jsx)(t.code,{children:`trigger`}),` задаётся только на элементе.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{
  dropdown: {
    placement: 'right',
    listWidth: 200,
    variant: 'tight',
  },
}}
`})}),`
`,(0,d.jsx)(t.p,{children:`Меню в ячейке использует ту же шкалу, что и контекстное меню.`}),`
`,(0,d.jsxs)(t.table,{children:[(0,d.jsx)(t.thead,{children:(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.th,{children:`Размер строки`}),(0,d.jsx)(t.th,{children:`Размер меню`}),(0,d.jsx)(t.th,{children:`Вариант`}),(0,d.jsx)(t.th,{children:`Автоматическая ширина`})]})}),(0,d.jsxs)(t.tbody,{children:[(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`small`}),(0,d.jsx)(t.td,{children:`XS`}),(0,d.jsx)(t.td,{children:`tight`}),(0,d.jsx)(t.td,{children:`120–300 px`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`medium`}),(0,d.jsx)(t.td,{children:`S`}),(0,d.jsx)(t.td,{children:`normal`}),(0,d.jsx)(t.td,{children:`120–380 px`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`big`}),(0,d.jsx)(t.td,{children:`M`}),(0,d.jsx)(t.td,{children:`normal`}),(0,d.jsx)(t.td,{children:`140–440 px`})]})]})]}),`
`,(0,d.jsxs)(t.p,{children:[`Список растёт по содержимому до максимума, затем длинная подпись переносится. Явный `,(0,d.jsx)(t.code,{children:`listWidth`}),` имеет приоритет над обеими границами. Число задаёт ширину в пикселях, CSS-строка сохраняет единицы измерения. Явные `,(0,d.jsx)(t.code,{children:`size`}),` и `,(0,d.jsx)(t.code,{children:`variant`}),` имеют приоритет над шкалой строки.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При обновлении с 1.30.1 у меню без явных настроек для `,(0,d.jsx)(t.code,{children:`small`}),` меняется `,(0,d.jsx)(t.code,{children:`variant`}),` с `,(0,d.jsx)(t.code,{children:`normal`}),` на `,(0,d.jsx)(t.code,{children:`tight`}),`, а для `,(0,d.jsx)(t.code,{children:`big`}),` — `,(0,d.jsx)(t.code,{children:`size`}),` с `,(0,d.jsx)(t.code,{children:`s`}),` на `,(0,d.jsx)(t.code,{children:`m`}),`. Раньше ширина для строк `,(0,d.jsx)(t.code,{children:`small`}),`, `,(0,d.jsx)(t.code,{children:`medium`}),` и `,(0,d.jsx)(t.code,{children:`big`}),` была фиксированной — 200, 240 и 320 px соответственно. Например, чтобы сохранить прежний вид меню в таблице с `,(0,d.jsx)(t.code,{children:`big`}),`, задайте `,(0,d.jsx)(t.code,{children:`tableConfig.dropdown`}),` равным `,(0,d.jsx)(t.code,{children:`{ size: 's', listWidth: 320 }`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Константа `,(0,d.jsx)(t.code,{children:`LIST_WIDTH`}),` из `,(0,d.jsx)(t.code,{children:`@daisforge/ui/components/TableCanvas`}),` помечена как устаревшая. Если вы передавали `,(0,d.jsx)(t.code,{children:`listWidth={LIST_WIDTH[rowSize]}`}),`, уберите этот проп для перехода на автоматическую ширину.`]}),`
`,(0,d.jsx)(t.p,{children:`В истории «Все варианты (стенд)» переключайте размер строки на панели таблицы и нажимайте «Действия» в колонке «Клик». В Controls можно включить длинную подпись и задать ширину меню «⋮» в колонке «Вложенные».`}),`
`,(0,d.jsxs)(t.p,{children:[`Остальные встроенные значения: `,(0,d.jsx)(t.code,{children:`trigger: 'click'`}),`, `,(0,d.jsx)(t.code,{children:`placement: 'bottom-start'`}),`, `,(0,d.jsx)(t.code,{children:`offset: [0, 4]`}),`, `,(0,d.jsx)(t.code,{children:`closeOnSelect: true`}),`, `,(0,d.jsx)(t.code,{children:`closeOnScroll: true`}),`, `,(0,d.jsx)(t.code,{children:`closeOnOutsideClick: true`}),`, `,(0,d.jsx)(t.code,{children:`closeOnEsc: true`}),`, `,(0,d.jsx)(t.code,{children:`mouseEnterDelay: 300`}),`, `,(0,d.jsx)(t.code,{children:`mouseLeaveDelay: 200`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Подробное описание типов в разделе `,(0,d.jsx)(t.a,{href:`/docs/organisms-tablecanvas-dropdown-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};