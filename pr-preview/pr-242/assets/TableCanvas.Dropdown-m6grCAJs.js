import{j as e}from"./react-UEdzNlUe.js";import{e2 as c}from"./vendor-CZrWEE8O.js";import{M as i,S as o}from"./WithTooltip-KJL26V4Q-ykIPC0m4.js";import{T as s}from"./TableCanvasDropdown.stories-D5jmdTol.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-CJcH1IIV.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./getFuncAsString-Dt58955V.js";import"./storySourceDoc-DI6d-aYW.js";import"./TableCanvas-DcoPvGAP.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./utils-B9ySzT77.js";import"./constants-l3qHCBZY.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/sdds-finai-DcpuUoX7.js";import"./@salutejs/plasma-icons-CnF5H68z.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-l7JCb81r.js";import"./Box-BoXglW4y.js";import"./Collapse-BE4va8FS.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./TableGlide-BQA5WUsd.js";import"./@daisforge/glide-data-grid-M5JuSIDU.js";import"./canvas-hypertxt-DsokSIOX.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableTabs-BMLis-NY.js";import"./sharedUiSearch-Cbn27urW.js";import"./TextField-DMZSD2Aa.js";import"./sharedUtilsInputs-COIIHDFK.js";import"./Typography-B5kD67hp.js";import"./ListOfFilters-DCr88FjH.js";import"./FiltersActions-DfQd-N3G.js";import"./IconButton-DDRtLSL-.js";import"./Tooltip-DXBr5zpC.js";import"./UsefulKnowledgeButton-CCi8QG40.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-DkdxG5KE.js";import"./NumberFormat-D7_N_r-l.js";import"./EmptyState-CRRZM0Cr.js";import"./unidentified@3x-DQtXNFoa.js";import"./ErrorPage-RTTqqUz5.js";import"./Autocomplete-CPVor5GL.js";function r(d){const n={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...c(),...d.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{of:s,name:"Docs"}),`
`,e.jsx(n.h1,{id:"dropdown",children:"Dropdown"}),`
`,e.jsx(n.p,{children:"Выпадающий список пунктов, который открывается по левому клику или наведению на элемент внутри ячейки: кнопку «три точки», кнопку действий, иконку. Пункты такие же, как у контекстного меню таблицы, подгружать их можно асинхронно."}),`
`,e.jsx(n.p,{children:"Чем отличается от соседних механизмов:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Контекстное меню (раздел ",e.jsx(n.a,{href:"/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-contextmenu--docs",children:"ContextMenu"}),") открывается правой кнопкой по ячейке или шапке целиком и настраивается в ",e.jsx(n.code,{children:"tableConfig"})," на всю таблицу. Dropdown открывается левой кнопкой или наведением на конкретный элемент и настраивается на этом элементе."]}),`
`,e.jsxs(n.li,{children:["Popover (раздел ",e.jsx(n.a,{href:"/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-popover--docs",children:"Popover"}),") показывает произвольную разметку. Dropdown показывает список пунктов и сам обрабатывает выбор. Открытие, якорь и правила закрытия у них общие."]}),`
`]}),`
`,e.jsx(n.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Задаётся пропом ",e.jsx(n.code,{children:"dropdown"})," на любом Canvas-элементе, без включателей в ",e.jsx(n.code,{children:"tableConfig"}),"."]}),`
`,e.jsxs(n.li,{children:["Открывается по левому клику или по наведению (",e.jsx(n.code,{children:"trigger"}),")."]}),`
`,e.jsx(n.li,{children:"Пункты те же, что у контекстного меню: разделители, вложенные пункты, своя отрисовка."}),`
`,e.jsxs(n.li,{children:["Асинхронная подгрузка пунктов через ",e.jsx(n.code,{children:"getItems"})," с промисом, состояния загрузки и ошибки."]}),`
`,e.jsxs(n.li,{children:["Общие настройки для всей таблицы в ",e.jsx(n.code,{children:"tableConfig.dropdown"}),"."]}),`
`]}),`
`,e.jsx(n.h2,{id:"как-подключить",children:"Как подключить"}),`
`,e.jsxs(n.p,{children:["Добавьте проп ",e.jsx(n.code,{children:"dropdown"})," к Canvas-элементу в ",e.jsx(n.code,{children:"renderCell"}),", ",e.jsx(n.code,{children:"renderHeaderCell"})," или в ",e.jsx(n.code,{children:"name"})," группы колонок. Ничего включать в ",e.jsx(n.code,{children:"tableConfig"})," не нужно."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`renderCell: ({ row }) => (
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
`,e.jsxs(n.p,{children:["Курсор над таким элементом становится ",e.jsx(n.code,{children:"pointer"}),"."]}),`
`,e.jsxs(n.p,{children:["На одном элементе задают либо ",e.jsx(n.code,{children:"popover"}),", либо ",e.jsx(n.code,{children:"dropdown"}),". Если заданы оба, откроется Popover, а в консоли один раз появится предупреждение."]}),`
`,e.jsx(n.h2,{id:"как-это-устроено",children:"Как это устроено"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"На таблице открыт только один всплывающий слой. Новый Dropdown закрывает предыдущий, а также открытый Popover и окно фильтра в шапке."}),`
`,e.jsxs(n.li,{children:["Dropdown привязан к якорю: невидимому DOM-элементу, который таблица ставит точно на место нарисованного элемента. От границ якоря считаются ",e.jsx(n.code,{children:"placement"})," и ",e.jsx(n.code,{children:"offset"}),". Якорь не перехватывает клики, они идут на канвас."]}),`
`,e.jsxs(n.li,{children:["Если клик по элементу попал в дочерний элемент, который остановил всплытие (",e.jsx(n.code,{children:"event.stopPropagation()"}),"), Dropdown не открывается."]}),`
`]}),`
`,e.jsx(n.h2,{id:"пункты",children:"Пункты"}),`
`,e.jsx(n.p,{children:"Пункты задаются одним из двух полей:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"items"}),", готовый массив пунктов;"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"getItems"}),", функция, которая возвращает пункты сразу или промисом. Вызывается при каждом открытии."]}),`
`]}),`
`,e.jsxs(n.p,{children:["Тип пункта тот же, что у контекстного меню: ",e.jsx(n.code,{children:"value"}),", ",e.jsx(n.code,{children:"label"}),", ",e.jsx(n.code,{children:"disabled"}),", ",e.jsx(n.code,{children:"contentLeft"})," и ",e.jsx(n.code,{children:"contentRight"}),", разделители ",e.jsx(n.code,{children:"dividerBefore"})," и ",e.jsx(n.code,{children:"dividerAfter"}),", вложенные ",e.jsx(n.code,{children:"items"}),". Своя отрисовка пункта задаётся через ",e.jsx(n.code,{children:"renderItem"}),", содержимое над списком и под ним через ",e.jsx(n.code,{children:"beforeList"})," и ",e.jsx(n.code,{children:"afterList"}),"."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"onItemSelect(item, { close })"})," вызывается при выборе пункта, в том числе пункта с вложенными пунктами. После выбора пункта без вложенных пунктов список закрывается (",e.jsx(n.code,{children:"closeOnSelect"}),", по умолчанию ",e.jsx(n.code,{children:"true"}),")."]}),`
`,e.jsxs(n.p,{children:["Конфиг элемента, как и у Popover, вычисляется в момент открытия: ",e.jsx(n.code,{children:"items"})," и колбэки берутся из того рендера ячейки, в котором Dropdown открыли. Для данных, которые должны быть свежими в момент открытия, используйте ",e.jsx(n.code,{children:"getItems"}),"."]}),`
`,e.jsx(n.h2,{id:"асинхронная-подгрузка-пунктов",children:"Асинхронная подгрузка пунктов"}),`
`,e.jsxs(n.p,{children:["Если ",e.jsx(n.code,{children:"getItems"})," вернул промис, список открывается сразу и показывает ",e.jsx(n.code,{children:"loadingItems"}),", пока промис не разрешился. По умолчанию это один неактивный пункт «Загрузка...»; для скелетонов задайте свои пункты и ",e.jsx(n.code,{children:"renderItem"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`dropdown={{
  getItems: ({ signal }) => api.loadActions(row.id, { signal }),
  loadingItems: SKELETON_ITEMS,
  renderItem: (item) =>
    String(item.value).startsWith('__skeleton') ? <SkeletonRow /> : item.label,
  renderError: ({ error, retry }) => (
    <ErrorBlock message={String(error)} onRetry={retry} />
  ),
}}
`})}),`
`,e.jsxs(n.p,{children:["Если промис отклонился или ",e.jsx(n.code,{children:"getItems"})," бросил исключение, вместо списка показывается ",e.jsx(n.code,{children:"renderError({ error, retry, close })"}),". Без ",e.jsx(n.code,{children:"renderError"})," показывается неактивный пункт «Не удалось загрузить». Ответ, пришедший после закрытия Dropdown, игнорируется."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"getItems"})," получает ",e.jsx(n.code,{children:"{ signal }"}),". Сигнал срабатывает, когда Dropdown закрылся, таблицу убрали или запрос заменён повтором. Его можно передать в ",e.jsx(n.code,{children:"fetch(url, { signal })"}),", чтобы отменить ненужный запрос."]}),`
`,e.jsxs(n.p,{children:["Отличие от контекстного меню: там запросом владеет потребитель и перечитывает пункты из ",e.jsx(n.code,{children:"tableConfig"})," на каждом рендере. Dropdown элемента получает промис и состояние загрузки держит сам."]}),`
`,e.jsx(n.h2,{id:"открытие-по-клику-и-по-наведению",children:"Открытие по клику и по наведению"}),`
`,e.jsxs(n.p,{children:["Поле ",e.jsx(n.code,{children:"trigger"})," на элементе: ",e.jsx(n.code,{children:"'click'"})," (по умолчанию) или ",e.jsx(n.code,{children:"'hover'"}),"."]}),`
`,e.jsx(n.p,{children:"Наведение подходит только для дополнительной информации. С клавиатуры и на сенсорном экране (планшет, телефон) навести курсор нельзя, поэтому такой Dropdown там не откроется. Действия, которые должны быть доступны всем, вешайте на клик."}),`
`,e.jsx(n.p,{children:"Как ведёт себя Dropdown по наведению:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["открывается через ",e.jsx(n.code,{children:"mouseEnterDelay"})," (по умолчанию 300 мс), если курсор всё ещё над элементом;"]}),`
`,e.jsx(n.li,{children:"держится, пока курсор над элементом или над списком, в том числе на пути между ними;"}),`
`,e.jsxs(n.li,{children:["закрывается через ",e.jsx(n.code,{children:"mouseLeaveDelay"})," (по умолчанию 200 мс) после того, как курсор ушёл и с элемента, и со списка;"]}),`
`,e.jsx(n.li,{children:"клик мимо его не закрывает, он закроется, когда уйдёт курсор;"}),`
`,e.jsx(n.li,{children:"не перебивает открытый по клику Dropdown или Popover и фильтр в шапке;"}),`
`,e.jsx(n.li,{children:"не открывается, пока в этой таблице тянут границу колонки;"}),`
`,e.jsx(n.li,{children:"если его закрыли, пока курсор остался на элементе (выбор пункта, Esc), заново он откроется только после того, как курсор уйдёт с элемента и вернётся."}),`
`]}),`
`,e.jsx(n.h2,{id:"закрытие",children:"Закрытие"}),`
`,e.jsx(n.p,{children:"Dropdown закрывается:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["выбором пункта без вложенных пунктов (",e.jsx(n.code,{children:"closeOnSelect"}),", по умолчанию ",e.jsx(n.code,{children:"true"}),");"]}),`
`,e.jsxs(n.li,{children:["кликом вне списка (",e.jsx(n.code,{children:"closeOnOutsideClick"}),", по умолчанию ",e.jsx(n.code,{children:"true"}),"), для Dropdown по клику;"]}),`
`,e.jsx(n.li,{children:"повторным кликом по тому же элементу, для Dropdown по клику;"}),`
`,e.jsx(n.li,{children:"уходом курсора с элемента и списка, для Dropdown по наведению;"}),`
`,e.jsxs(n.li,{children:["по Esc (",e.jsx(n.code,{children:"closeOnEsc"}),", по умолчанию ",e.jsx(n.code,{children:"true"}),");"]}),`
`,e.jsxs(n.li,{children:["скроллом таблицы по любой оси (",e.jsx(n.code,{children:"closeOnScroll"}),", по умолчанию ",e.jsx(n.code,{children:"true"}),"): якорь нарисован на канвасе и за скроллом не едет;"]}),`
`,e.jsx(n.li,{children:"при ресайзе таблицы, переходе в полный экран, ресайзе или перестановке колонки;"}),`
`,e.jsxs(n.li,{children:["если на месте строки под Dropdown оказалась другая строка (сортировка, удаление, новые данные). Строки сравниваются по ключу из ",e.jsx(n.code,{children:"tableConfig.dropdown.rowKeyGetter"}),", если он не задан, по ",e.jsx(n.code,{children:"rowKeyGetter"})," из ",e.jsx(n.code,{children:"editing"}),", ",e.jsx(n.code,{children:"selecting"}),", ",e.jsx(n.code,{children:"subRows"})," или ",e.jsx(n.code,{children:"mergeCells"}),", а без него по ссылке: тогда новый массив с теми же данными тоже закроет Dropdown. Если ",e.jsx(n.code,{children:"rows"})," пересоздаются при каждом рендере или данные приходят заново, задайте ",e.jsx(n.code,{children:"tableConfig.dropdown.rowKeyGetter"}),";"]}),`
`,e.jsx(n.li,{children:"когда таблица скрывается (смена вида, оверлей загрузки);"}),`
`,e.jsxs(n.li,{children:["вызовом ",e.jsx(n.code,{children:"close"})," из ",e.jsx(n.code,{children:"onItemSelect"})," или ",e.jsx(n.code,{children:"renderError"}),"."]}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"onOpen"})," и ",e.jsx(n.code,{children:"onClose"})," вызываются ровно по одному разу на каждое открытие."]}),`
`,e.jsx(n.h2,{id:"фокус-и-клавиатура",children:"Фокус и клавиатура"}),`
`,e.jsxs(n.p,{children:["Открытие Dropdown не забирает фокус у таблицы: стрелки и редактор ячейки продолжают работать, пока список открыт. Esc внутри списка или в его таблице закрывает список и до таблицы не доходит. Esc в другом месте страницы список не закрывает. Пункты выбираются мышью, открыть Dropdown и ходить по пунктам с клавиатуры пока нельзя. Для экранных дикторов задайте подпись списка через ",e.jsx(n.code,{children:"ariaLabel"}),"."]}),`
`,e.jsx(n.h2,{id:"настройки-и-значения-по-умолчанию",children:"Настройки и значения по умолчанию"}),`
`,e.jsxs(n.p,{children:["На элементе задаются: ",e.jsx(n.code,{children:"trigger"}),", ",e.jsx(n.code,{children:"items"})," или ",e.jsx(n.code,{children:"getItems"}),", ",e.jsx(n.code,{children:"onItemSelect"}),", ",e.jsx(n.code,{children:"placement"}),", ",e.jsx(n.code,{children:"offset"}),", ",e.jsx(n.code,{children:"listWidth"}),", ",e.jsx(n.code,{children:"listMaxHeight"}),", ",e.jsx(n.code,{children:"variant"}),", ",e.jsx(n.code,{children:"size"}),", ",e.jsx(n.code,{children:"zIndex"}),", ",e.jsx(n.code,{children:"closeOnSelect"}),", ",e.jsx(n.code,{children:"closeOnScroll"}),", ",e.jsx(n.code,{children:"closeOnOutsideClick"}),", ",e.jsx(n.code,{children:"closeOnEsc"}),", ",e.jsx(n.code,{children:"mouseEnterDelay"}),", ",e.jsx(n.code,{children:"mouseLeaveDelay"}),", ",e.jsx(n.code,{children:"loadingItems"}),", ",e.jsx(n.code,{children:"renderError"}),", ",e.jsx(n.code,{children:"renderItem"}),", ",e.jsx(n.code,{children:"beforeList"}),", ",e.jsx(n.code,{children:"afterList"}),", ",e.jsx(n.code,{children:"ariaLabel"}),", ",e.jsx(n.code,{children:"onOpen"}),", ",e.jsx(n.code,{children:"onClose"}),"."]}),`
`,e.jsxs(n.p,{children:["Чтобы не повторять одни и те же настройки на каждом элементе, их можно задать один раз для всей таблицы в ",e.jsx(n.code,{children:"tableConfig.dropdown"}),". Это только значения по умолчанию: значение на элементе важнее. Там доступны ",e.jsx(n.code,{children:"placement"}),", ",e.jsx(n.code,{children:"offset"}),", ",e.jsx(n.code,{children:"listWidth"}),", ",e.jsx(n.code,{children:"listMaxHeight"}),", ",e.jsx(n.code,{children:"variant"}),", ",e.jsx(n.code,{children:"size"}),", ",e.jsx(n.code,{children:"zIndex"}),", ",e.jsx(n.code,{children:"closeOnSelect"}),", ",e.jsx(n.code,{children:"closeOnScroll"}),", ",e.jsx(n.code,{children:"closeOnOutsideClick"}),", ",e.jsx(n.code,{children:"closeOnEsc"}),", ",e.jsx(n.code,{children:"mouseEnterDelay"}),", ",e.jsx(n.code,{children:"mouseLeaveDelay"}),", ",e.jsx(n.code,{children:"loadingItems"}),", ",e.jsx(n.code,{children:"renderError"}),". ",e.jsx(n.code,{children:"trigger"})," задаётся только на элементе."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`tableConfig={{
  dropdown: {
    placement: 'right',
    listWidth: 200,
    variant: 'tight',
  },
}}
`})}),`
`,e.jsx(n.p,{children:"Меню в ячейке использует ту же шкалу, что и контекстное меню."}),`
`,e.jsx(n.p,{children:`| Размер строки | Размер меню | Вариант | Автоматическая ширина |
| --- | --- | --- | --- |
| small | XS | tight | 120–300 px |
| medium | S | normal | 120–380 px |
| big | M | normal | 140–440 px |`}),`
`,e.jsxs(n.p,{children:["Список растёт по содержимому до максимума, затем длинная подпись переносится. Явный ",e.jsx(n.code,{children:"listWidth"})," имеет приоритет над обеими границами. Число задаёт ширину в пикселях, CSS-строка сохраняет единицы измерения. Явные ",e.jsx(n.code,{children:"size"})," и ",e.jsx(n.code,{children:"variant"})," имеют приоритет над шкалой строки."]}),`
`,e.jsxs(n.p,{children:["При обновлении с 1.30.1 у меню без явных настроек для ",e.jsx(n.code,{children:"small"})," меняется ",e.jsx(n.code,{children:"variant"})," с ",e.jsx(n.code,{children:"normal"})," на ",e.jsx(n.code,{children:"tight"}),", а для ",e.jsx(n.code,{children:"big"})," — ",e.jsx(n.code,{children:"size"})," с ",e.jsx(n.code,{children:"s"})," на ",e.jsx(n.code,{children:"m"}),". Раньше ширина для строк ",e.jsx(n.code,{children:"small"}),", ",e.jsx(n.code,{children:"medium"})," и ",e.jsx(n.code,{children:"big"})," была фиксированной — 200, 240 и 320 px соответственно. Например, чтобы сохранить прежний вид меню в таблице с ",e.jsx(n.code,{children:"big"}),", задайте ",e.jsx(n.code,{children:"tableConfig.dropdown"})," равным ",e.jsx(n.code,{children:"{ size: 's', listWidth: 320 }"}),"."]}),`
`,e.jsxs(n.p,{children:["Константа ",e.jsx(n.code,{children:"LIST_WIDTH"})," из ",e.jsx(n.code,{children:"@daisforge/ui/components/TableCanvas"})," помечена как устаревшая. Если вы передавали ",e.jsx(n.code,{children:"listWidth={LIST_WIDTH[rowSize]}"}),", уберите этот проп для перехода на автоматическую ширину."]}),`
`,e.jsx(n.p,{children:"В истории «Все варианты (стенд)» переключайте размер строки на панели таблицы и нажимайте «Действия» в колонке «Клик». В Controls можно включить длинную подпись и задать ширину меню «⋮» в колонке «Вложенные»."}),`
`,e.jsxs(n.p,{children:["Остальные встроенные значения: ",e.jsx(n.code,{children:"trigger: 'click'"}),", ",e.jsx(n.code,{children:"placement: 'bottom-start'"}),", ",e.jsx(n.code,{children:"offset: [0, 4]"}),", ",e.jsx(n.code,{children:"closeOnSelect: true"}),", ",e.jsx(n.code,{children:"closeOnScroll: true"}),", ",e.jsx(n.code,{children:"closeOnOutsideClick: true"}),", ",e.jsx(n.code,{children:"closeOnEsc: true"}),", ",e.jsx(n.code,{children:"mouseEnterDelay: 300"}),", ",e.jsx(n.code,{children:"mouseLeaveDelay: 200"}),"."]}),`
`,e.jsxs(n.p,{children:["Подробное описание типов в разделе ",e.jsx(n.a,{href:"/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-dropdown-api--docs",children:"API"}),"."]}),`
`,e.jsx(o,{})]})}function re(d={}){const{wrapper:n}={...c(),...d.components};return n?e.jsx(n,{...d,children:e.jsx(r,{...d})}):r(d)}export{re as default};
