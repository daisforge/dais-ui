import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-5hH29Vqu.js";import{Tn as a,wn as o}from"./vendor-BOmfsfUh.js";import{n as s,t as c}from"./TableCanvasPopover.stories-DpjG-WBg.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`popover`,children:`Popover`}),`
`,(0,d.jsx)(t.p,{children:`Всплывающий блок с произвольным содержимым, который открывается по клику или наведению на элемент внутри ячейки: кнопку, иконку, любой другой Canvas-элемент. Пригодится для подсказки с разметкой, карточки с деталями строки, небольшой формы.`}),`
`,(0,d.jsxs)(t.p,{children:[`Если нужен не произвольный блок, а список пунктов с выбором (меню действий по кнопке «три точки»), используйте Dropdown: раздел `,(0,d.jsx)(t.a,{href:`/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-dropdown--docs`,children:`Dropdown`}),`. Открытие, якорь и правила закрытия у него те же.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Задаётся пропом `,(0,d.jsx)(t.code,{children:`popover`}),` на любом Canvas-элементе, без включателей в `,(0,d.jsx)(t.code,{children:`tableConfig`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Открывается по клику или по наведению (`,(0,d.jsx)(t.code,{children:`trigger`}),`).`]}),`
`,(0,d.jsxs)(t.li,{children:[`Содержимое любое: готовый узел или функция с `,(0,d.jsx)(t.code,{children:`close`}),`.`]}),`
`,(0,d.jsx)(t.li,{children:`Закрывается кликом мимо, Esc, скроллом, при смене строки и при изменении размеров таблицы.`}),`
`,(0,d.jsxs)(t.li,{children:[`Общие настройки для всей таблицы в `,(0,d.jsx)(t.code,{children:`tableConfig.popover`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`как-подключить`,children:`Как подключить`}),`
`,(0,d.jsxs)(t.p,{children:[`Добавьте проп `,(0,d.jsx)(t.code,{children:`popover`}),` к Canvas-элементу в `,(0,d.jsx)(t.code,{children:`renderCell`}),`, `,(0,d.jsx)(t.code,{children:`renderHeaderCell`}),` или в `,(0,d.jsx)(t.code,{children:`name`}),` группы колонок. Ничего включать в `,(0,d.jsx)(t.code,{children:`tableConfig`}),` не нужно.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`renderCell: ({ row }) => (
  <Canvas.Button
    view="secondary"
    popover={{
      renderContent: ({ close }) => (
        <div>
          Задача «{row.task}»
          <Button size="s" view="secondary" text="Закрыть" onClick={close} />
        </div>
      ),
    }}
  >
    Подробнее
  </Canvas.Button>
);
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Курсор над таким элементом становится `,(0,d.jsx)(t.code,{children:`pointer`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`как-это-устроено`,children:`Как это устроено`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`На таблице открыт только один всплывающий слой. Новый Popover закрывает предыдущий, а также открытый Dropdown и окно фильтра в шапке.`}),`
`,(0,d.jsxs)(t.li,{children:[`Popover привязан к якорю: невидимому DOM-элементу, который таблица ставит точно на место нарисованного элемента. От границ якоря считаются `,(0,d.jsx)(t.code,{children:`placement`}),` и `,(0,d.jsx)(t.code,{children:`offset`}),`. Якорь не перехватывает клики, они идут на канвас.`]}),`
`,(0,d.jsx)(t.li,{children:`Если элемент частично скрыт за краем таблицы, якорь обрезается видимой частью.`}),`
`,(0,d.jsxs)(t.li,{children:[`Если клик по элементу с Popover попал в дочерний элемент, который остановил всплытие (`,(0,d.jsx)(t.code,{children:`event.stopPropagation()`}),`), Popover не открывается.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`содержимое`,children:`Содержимое`}),`
`,(0,d.jsx)(t.p,{children:`Содержимое задаётся одним из двух полей:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`content`}),`, готовый узел;`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`renderContent`}),`, функция `,(0,d.jsx)(t.code,{children:`({ close }) => ReactNode`}),`. Через `,(0,d.jsx)(t.code,{children:`close`}),` Popover закрывается из своего содержимого, например кнопкой в футере.`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Popover даёт карточку с фоном, тенью и отступами из дизайн-системы, внутрь можно положить любую разметку.`}),`
`,(0,d.jsxs)(t.p,{children:[`Содержимое вычисляется в момент открытия и при перерисовке таблицы не пересчитывается. Если содержимому нужно меняться (счётчик, загрузка данных), держите состояние внутри него: сделайте содержимое отдельным компонентом со своим `,(0,d.jsx)(t.code,{children:`useState`}),` или запросом.`]}),`
`,(0,d.jsx)(t.h2,{id:`открытие-по-клику-и-по-наведению`,children:`Открытие по клику и по наведению`}),`
`,(0,d.jsxs)(t.p,{children:[`Поле `,(0,d.jsx)(t.code,{children:`trigger`}),` на элементе: `,(0,d.jsx)(t.code,{children:`'click'`}),` (по умолчанию) или `,(0,d.jsx)(t.code,{children:`'hover'`}),`.`]}),`
`,(0,d.jsx)(t.p,{children:`Popover по наведению подходит для подсказок с разметкой: в отличие от тултипа, курсор можно перевести внутрь и нажать кнопку или ссылку.`}),`
`,(0,d.jsx)(t.p,{children:`Наведение подходит только для дополнительной информации. С клавиатуры и на сенсорном экране (планшет, телефон) навести курсор нельзя, поэтому такой Popover там не откроется. Действия, которые должны быть доступны всем, вешайте на клик.`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<Canvas.Icon
  icon={<IconInfoCircleOutline />}
  popover={{
    trigger: 'hover',
    placement: 'top',
    hasTail: true,
    content: <PriorityHint priority={row.priority} />,
  }}
/>
`})}),`
`,(0,d.jsx)(t.p,{children:`Как ведёт себя Popover по наведению:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`открывается через `,(0,d.jsx)(t.code,{children:`mouseEnterDelay`}),` (по умолчанию 300 мс), если курсор всё ещё над элементом; быстрый проход курсора мимо его не открывает;`]}),`
`,(0,d.jsx)(t.li,{children:`держится, пока курсор над элементом или над самим Popover, в том числе на пути между ними;`}),`
`,(0,d.jsxs)(t.li,{children:[`закрывается через `,(0,d.jsx)(t.code,{children:`mouseLeaveDelay`}),` (по умолчанию 200 мс) после того, как курсор ушёл и с элемента, и с Popover;`]}),`
`,(0,d.jsx)(t.li,{children:`клик мимо его не закрывает, он закроется, когда уйдёт курсор;`}),`
`,(0,d.jsx)(t.li,{children:`не перебивает открытый Popover по клику, Dropdown или фильтр в шапке;`}),`
`,(0,d.jsx)(t.li,{children:`не открывается, пока в этой таблице тянут границу колонки;`}),`
`,(0,d.jsx)(t.li,{children:`если его закрыли, пока курсор остался на элементе (Esc, кнопка внутри), заново он откроется только после того, как курсор уйдёт с элемента и вернётся.`}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Пока открыт Popover, тултипы таблицы не показываются. У элемента с Popover не показывается и колоночный тултип (`,(0,d.jsx)(t.code,{children:`cellTooltip`}),`).`]}),`
`,(0,d.jsx)(t.h2,{id:`закрытие`,children:`Закрытие`}),`
`,(0,d.jsx)(t.p,{children:`Popover закрывается:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`кликом вне Popover (`,(0,d.jsx)(t.code,{children:`closeOnOutsideClick`}),`, по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`), для Popover по клику;`]}),`
`,(0,d.jsx)(t.li,{children:`повторным кликом по тому же элементу, для Popover по клику;`}),`
`,(0,d.jsx)(t.li,{children:`уходом курсора с элемента и Popover, для Popover по наведению;`}),`
`,(0,d.jsxs)(t.li,{children:[`по Esc (`,(0,d.jsx)(t.code,{children:`closeOnEsc`}),`, по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`);`]}),`
`,(0,d.jsxs)(t.li,{children:[`скроллом таблицы по любой оси (`,(0,d.jsx)(t.code,{children:`closeOnScroll`}),`, по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`): якорь нарисован на канвасе и за скроллом не едет;`]}),`
`,(0,d.jsx)(t.li,{children:`при ресайзе таблицы, переходе в полный экран, ресайзе или перестановке колонки;`}),`
`,(0,d.jsxs)(t.li,{children:[`если на месте строки под Popover оказалась другая строка (сортировка, удаление, новые данные). Строки сравниваются по ключу из `,(0,d.jsx)(t.code,{children:`tableConfig.popover.rowKeyGetter`}),`, если он не задан, по `,(0,d.jsx)(t.code,{children:`rowKeyGetter`}),` из `,(0,d.jsx)(t.code,{children:`editing`}),`, `,(0,d.jsx)(t.code,{children:`selecting`}),`, `,(0,d.jsx)(t.code,{children:`subRows`}),` или `,(0,d.jsx)(t.code,{children:`mergeCells`}),`, а без него по ссылке: тогда новый массив с теми же данными тоже закроет Popover. Если `,(0,d.jsx)(t.code,{children:`rows`}),` пересоздаются при каждом рендере или данные приходят заново, задайте `,(0,d.jsx)(t.code,{children:`tableConfig.popover.rowKeyGetter`}),`;`]}),`
`,(0,d.jsx)(t.li,{children:`когда таблица скрывается (смена вида, оверлей загрузки);`}),`
`,(0,d.jsxs)(t.li,{children:[`вызовом `,(0,d.jsx)(t.code,{children:`close`}),` из содержимого.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`onOpen`}),` и `,(0,d.jsx)(t.code,{children:`onClose`}),` вызываются ровно по одному разу на каждое открытие.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`closeOnScroll: false`}),` оставляет Popover открытым при скролле, но положение якоря при этом не обновляется. Подходит для коротких подсказок, где сдвиг не критичен.`]}),`
`,(0,d.jsx)(t.h2,{id:`фокус-и-клавиатура`,children:`Фокус и клавиатура`}),`
`,(0,d.jsxs)(t.p,{children:[`Открытие Popover не забирает фокус у таблицы: стрелки и редактор ячейки продолжают работать. В Popover можно перейти клавишей Tab или кликом по его элементу, поле с `,(0,d.jsx)(t.code,{children:`autoFocus`}),` в содержимом получает фокус как обычно. Если Popover закрывается с фокусом внутри (например, кнопкой «Закрыть»), фокус возвращается туда, где был до открытия. Пока пользователь печатает в поле ввода (редактор ячейки, поиск), Popover по наведению не открывается.`]}),`
`,(0,d.jsx)(t.p,{children:`Esc закрывает Popover, если нажат внутри него или в его таблице. Такой Esc до таблицы не доходит, следующий Esc работает как обычно. Esc в поле ввода таблицы (редактор ячейки, поиск) и в контекстном меню обрабатывают они сами. Esc в поле ввода или раскрытом списке внутри самого Popover тоже остаётся содержимому, окно закроется следующим Esc. Esc в другом месте страницы Popover не закрывает. Если фокуса нет нигде, Esc закрывает только последнее открытое окно на странице.`}),`
`,(0,d.jsxs)(t.p,{children:[`Открыть Popover с клавиатуры или программно пока нельзя. Для экранных дикторов задайте подпись Popover через `,(0,d.jsx)(t.code,{children:`ariaLabel`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`настройки-и-значения-по-умолчанию`,children:`Настройки и значения по умолчанию`}),`
`,(0,d.jsxs)(t.p,{children:[`На элементе задаются: `,(0,d.jsx)(t.code,{children:`trigger`}),`, `,(0,d.jsx)(t.code,{children:`placement`}),`, `,(0,d.jsx)(t.code,{children:`offset`}),`, `,(0,d.jsx)(t.code,{children:`hasTail`}),`, `,(0,d.jsx)(t.code,{children:`flip`}),`, `,(0,d.jsx)(t.code,{children:`shift`}),`, `,(0,d.jsx)(t.code,{children:`zIndex`}),`, `,(0,d.jsx)(t.code,{children:`resizable`}),`, `,(0,d.jsx)(t.code,{children:`closeOnScroll`}),`, `,(0,d.jsx)(t.code,{children:`closeOnOutsideClick`}),`, `,(0,d.jsx)(t.code,{children:`closeOnEsc`}),`, `,(0,d.jsx)(t.code,{children:`mouseEnterDelay`}),`, `,(0,d.jsx)(t.code,{children:`mouseLeaveDelay`}),`, `,(0,d.jsx)(t.code,{children:`ariaLabel`}),`, `,(0,d.jsx)(t.code,{children:`onOpen`}),`, `,(0,d.jsx)(t.code,{children:`onClose`}),` и содержимое (`,(0,d.jsx)(t.code,{children:`content`}),` или `,(0,d.jsx)(t.code,{children:`renderContent`}),`).`]}),`
`,(0,d.jsxs)(t.p,{children:[`Чтобы не повторять одни и те же настройки на каждом элементе, их можно задать один раз для всей таблицы в `,(0,d.jsx)(t.code,{children:`tableConfig.popover`}),`. Это только значения по умолчанию: значение на элементе важнее. Там доступны `,(0,d.jsx)(t.code,{children:`placement`}),`, `,(0,d.jsx)(t.code,{children:`offset`}),`, `,(0,d.jsx)(t.code,{children:`hasTail`}),`, `,(0,d.jsx)(t.code,{children:`flip`}),`, `,(0,d.jsx)(t.code,{children:`shift`}),`, `,(0,d.jsx)(t.code,{children:`zIndex`}),`, `,(0,d.jsx)(t.code,{children:`closeOnScroll`}),`, `,(0,d.jsx)(t.code,{children:`closeOnOutsideClick`}),`, `,(0,d.jsx)(t.code,{children:`closeOnEsc`}),`, `,(0,d.jsx)(t.code,{children:`mouseEnterDelay`}),`, `,(0,d.jsx)(t.code,{children:`mouseLeaveDelay`}),`. `,(0,d.jsx)(t.code,{children:`trigger`}),` задаётся только на элементе.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{
  popover: {
    placement: 'right',
    hasTail: true,
    offset: 8,
  },
}}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Встроенные значения, если не задано ни на элементе, ни в `,(0,d.jsx)(t.code,{children:`tableConfig.popover`}),`: `,(0,d.jsx)(t.code,{children:`trigger: 'click'`}),`, `,(0,d.jsx)(t.code,{children:`placement: 'bottom-start'`}),`, `,(0,d.jsx)(t.code,{children:`offset: 4`}),`, `,(0,d.jsx)(t.code,{children:`hasTail: false`}),`, `,(0,d.jsx)(t.code,{children:`flip: true`}),`, `,(0,d.jsx)(t.code,{children:`shift: true`}),`, `,(0,d.jsx)(t.code,{children:`closeOnScroll: true`}),`, `,(0,d.jsx)(t.code,{children:`closeOnOutsideClick: true`}),`, `,(0,d.jsx)(t.code,{children:`closeOnEsc: true`}),`, `,(0,d.jsx)(t.code,{children:`mouseEnterDelay: 300`}),`, `,(0,d.jsx)(t.code,{children:`mouseLeaveDelay: 200`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Подробное описание типов в разделе `,(0,d.jsx)(t.a,{href:`/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-popover-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};