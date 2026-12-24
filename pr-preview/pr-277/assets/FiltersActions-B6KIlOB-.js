import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DCyYL5AQ.js";import{vi as a,yi as o}from"./vendor-BkL9tTI9.js";import{n as s,t as c}from"./FiltersActions.stories-BKMEeaj0.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`filteractions`,children:`FilterActions`}),`
`,(0,d.jsx)(t.p,{children:`Композиция для создания панели фильтров и действий. Компонент предоставляет базовые строительные блоки (кнопки, поля поиска, Popover и т.д.), оставляя логику адаптивности и размещения за командой-пользователем.`}),`
`,(0,d.jsx)(t.h2,{id:`compound-компоненты`,children:`Compound-компоненты`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`FiltersActions.UsefulKnowledgeButton`}),` — кнопка «Полезно знать» для `,(0,d.jsx)(t.code,{children:`activeButtonsBlock`}),`. `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-usefulknowledgebutton--docs`,children:`Документация компонента`}),`.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Пустой блок `,(0,d.jsx)(t.code,{children:`activeButtonsBlock`}),` скрывается. Если переданный элемент возвращает `,(0,d.jsx)(t.code,{children:`null`}),`, колбэк `,(0,d.jsx)(t.code,{children:`onResize`}),` получает `,(0,d.jsx)(t.code,{children:`buttonsBlockWidth: 0`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Набор строительных блоков: кнопки, поля поиска, Popover для фильтров`}),`
`,(0,d.jsxs)(t.li,{children:[`Compound-компоненты: `,(0,d.jsx)(t.code,{children:`FiltersActions.FiltersButtonWithPopover`}),`, `,(0,d.jsx)(t.code,{children:`FiltersActions.ListOfFilters`}),` и др.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Колбек `,(0,d.jsx)(t.code,{children:`onResize`}),` для отслеживания размеров контейнера`]}),`
`,(0,d.jsxs)(t.li,{children:[`Хук `,(0,d.jsx)(t.code,{children:`useFiltersList`}),` для управления списком активных фильтров`]}),`
`,(0,d.jsxs)(t.li,{children:[`Адаптивность опциональна — реализуется на стороне проекта через `,(0,d.jsx)(t.code,{children:`useAdaptiveFilters`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Проп `,(0,d.jsx)(t.code,{children:`$css`}),` у `,(0,d.jsx)(t.code,{children:`FiltersActions.Tabs`}),`, `,(0,d.jsx)(t.code,{children:`FiltersActions.TabItem`}),`, `,(0,d.jsx)(t.code,{children:`FiltersActions.SegmentItem`}),` и `,(0,d.jsx)(t.code,{children:`FiltersActions.ResetAllFiltersButton`}),` устарел — используйте `,(0,d.jsx)(t.code,{children:`className`}),` или `,(0,d.jsx)(t.code,{children:`style`}),`; `,(0,d.jsx)(t.code,{children:`$css`}),` будет удалён в следующей major-версии`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`основная-структура`,children:`Основная структура`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<FiltersActions
  mainBlock={/* Основные фильтры, табы, сегменты */}
  activeButtonsBlock={/* Блок действий справа */}
  listOfFilters={/* Список примененных фильтров */}
  onResize={(dimensions) => {
    /* Отслеживание размеров */
  }}
/>
`})}),`
`,(0,d.jsx)(t.h2,{id:`об-адаптивности`,children:`Об адаптивности`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Важно:`}),` Адаптивность фильтров `,(0,d.jsx)(t.strong,{children:`не является обязательной частью`}),` компонента FiltersActions. Решение о том, какие фильтры показывать, куда перемещать и в каком порядке располагать — полностью на стороне команды-пользователя.`]}),`
`,(0,d.jsx)(t.h3,{id:`пример-адаптивности-необязательно`,children:`Пример адаптивности (необязательно)`}),`
`,(0,d.jsxs)(t.p,{children:[`В истории ниже показан `,(0,d.jsx)(t.strong,{children:`пример реализации адаптивности`}),`, который можно взять за основу:`]}),`
`,(0,d.jsxs)(t.h4,{id:`1-колбек-onresize`,children:[`1. Колбек `,(0,d.jsx)(t.code,{children:`onResize`})]}),`
`,(0,d.jsxs)(t.p,{children:[`Компонент FiltersActions предоставляет колбек `,(0,d.jsx)(t.code,{children:`onResize`}),`, который возвращает актуальные размеры:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<FiltersActions
  onResize={(dimensions) => {
    // dimensions.containerWidth - полная ширина
    // dimensions.mainBlockWidth - ширина левого блока
    // dimensions.buttonsBlockWidth - ширина правого блока
    // dimensions.availableMainBlockWidth - доступная ширина для фильтров
  }}
/>
`})}),`
`,(0,d.jsxs)(t.h4,{id:`2-хук-useadaptivefilters`,children:[`2. Хук `,(0,d.jsx)(t.code,{children:`useAdaptiveFilters`})]}),`
`,(0,d.jsxs)(t.p,{children:[`Хук принимает массив элементов (`,(0,d.jsx)(t.code,{children:`FilterItem[]`}),`), текущую ширину и конфигурацию брейкпоинтов:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const { visibleItems, overlayItems, modifications, customActions } =
  useAdaptiveFilters({
    items: allFilterItems, // Массив всех фильтров
    width: dimensions.availableMainBlockWidth, // Доступная ширина
    breakpoints: {
      1920: {
        visible: ['search', 'filter1', 'filter2'], // Видимые ID
        inOverlay: ['filter3'], // ID в Popover
        modifications: {
          // Модификации стилей
          search: { width: '300px' },
        },
      },
      1400: {
        visible: ['search'],
        inOverlay: ['filter1', 'filter2', 'filter3'],
      },
    },
  });
`})}),`
`,(0,d.jsx)(t.p,{children:`Хук определяет на основании ширины контейнера:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Какие элементы остаются видимыми (`,(0,d.jsx)(t.code,{children:`visibleItems`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Какие перемещаются в Popover (`,(0,d.jsx)(t.code,{children:`overlayItems`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Какие модификации применить (`,(0,d.jsx)(t.code,{children:`modifications`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Дополнительные действия (`,(0,d.jsx)(t.code,{children:`customActions`}),`)`]}),`
`]}),`
`,(0,d.jsx)(t.h4,{id:`3-контент-popover`,children:`3. Контент Popover`}),`
`,(0,d.jsxs)(t.p,{children:[`Передайте содержимое Popover в `,(0,d.jsx)(t.code,{children:`content`}),`. Для дополнительного действия есть проп `,(0,d.jsx)(t.code,{children:`footer`}),`.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<FiltersActions.FiltersButtonWithPopover
  content={
    // ВЫ решаете, что рендерить внутри
    overlayItems.map((item) => (
      <div key={item.id}>{item.element}</div>
    ))
  }
/>
`})}),`
`,(0,d.jsx)(t.h3,{id:`кастомизация-кнопки-popover`,children:`Кастомизация кнопки Popover`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию кнопка-таргет `,(0,d.jsx)(t.code,{children:`FiltersActions.FiltersButtonWithPopover`}),` рендерится с текстом «Ещё фильтры» и иконкой размера `,(0,d.jsx)(t.code,{children:`s`}),`. Через проп `,(0,d.jsx)(t.code,{children:`buttonProps`}),` можно переопределить поведение кнопки:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`// Скрыть текст — останется только иконка
<FiltersActions.FiltersButtonWithPopover
  buttonProps={{ hideLabel: true }}
/>

// Поменять текст и размер иконки
<FiltersActions.FiltersButtonWithPopover
  buttonProps={{ text: 'Фильтры', iconSize: 'xs' }}
/>

// Заблокировать кнопку
<FiltersActions.FiltersButtonWithPopover
  buttonProps={{ disabled: true }}
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Принимает любые пропсы `,(0,d.jsx)(t.code,{children:`FiltersActionsFiltersButton`}),`. `,(0,d.jsx)(t.code,{children:`onClick`}),` декорируется — сначала вызовется внешний, потом внутренний toggle Popover.`]}),`
`,(0,d.jsxs)(t.h3,{id:`кастомный-таргет-popover--rendertarget`,children:[`Кастомный таргет Popover — `,(0,d.jsx)(t.code,{children:`renderTarget`})]}),`
`,(0,d.jsxs)(t.p,{children:[`Когда `,(0,d.jsx)(t.code,{children:`buttonProps`}),` недостаточно и нужно полностью заменить кнопку-таргет собственным элементом (иконкой, кнопкой, любым узлом) — используйте рендер-проп `,(0,d.jsx)(t.code,{children:`renderTarget`}),`. Он оставляет за компонентом логику открытия Popover и красную точку-индикатор, а разметку таргета отдаёт вам.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`renderTarget`}),` получает объект `,(0,d.jsx)(t.code,{children:`FilterTargetRenderApi`}),`:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`onClick`})}),` — обработчик открытия/закрытия Popover. `,(0,d.jsx)(t.strong,{children:`Обязательно`}),` повесьте его на корневой кликабельный элемент таргета — иначе Popover не откроется.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`isOpen`})}),` — открыт ли Popover сейчас (например, чтобы подсветить активный таргет).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`isRedDotVisible`})}),` — нужно ли показывать красную точку (значение пропа `,(0,d.jsx)(t.code,{children:`redSquare`}),`).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`RedDot`})}),` — компонент точки-индикатора. Позиционируется в правый верхний угол ближайшего контейнера с `,(0,d.jsx)(t.code,{children:`position: relative`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<FiltersActions.FiltersButtonWithPopover
  title="Фильтры"
  redSquare={hasActiveFilters}
  renderTarget={({ onClick, isOpen, isRedDotVisible, RedDot }) => (
    <IconButton
      onClick={onClick}
      size="s"
      view={isOpen ? 'accent' : 'secondary'}
      style={{ position: 'relative' }} // Важно — якорь для RedDot
    >
      <IconSettingsFilter size="s" />
      <RedDot visible={isRedDotVisible} />
    </IconButton>
  )}
  content={/* ... */}
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Когда задан `,(0,d.jsx)(t.code,{children:`renderTarget`}),`, проп `,(0,d.jsx)(t.code,{children:`buttonProps`}),` и дефолтная кнопка «Ещё фильтры» игнорируются. Красную точку рисуете вы — компонент `,(0,d.jsx)(t.code,{children:`RedDot`}),` доступен и в API рендер-пропа, и как `,(0,d.jsx)(t.code,{children:`FiltersActions.RedDot`}),`, вид индикатора остаётся единым.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Живой пример — в истории `,(0,d.jsx)(t.strong,{children:`«FiltersActions с кастомным таргетом Popover»`}),` ниже.`]}),`
`,(0,d.jsxs)(t.h3,{id:`размер-popover--popoverpropsresizable`,children:[`Размер Popover — `,(0,d.jsx)(t.code,{children:`popoverProps.resizable`})]}),`
`,(0,d.jsx)(t.p,{children:`По умолчанию размер Popover можно менять, потянув за правый нижний уголок. Значения по умолчанию:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`ширина от 360 до 700px;`}),`
`,(0,d.jsx)(t.li,{children:`высота от 430px до 80% высоты окна;`}),`
`,(0,d.jsx)(t.li,{children:`стартовый размер 360×430.`}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Свои размеры передавайте объектом в `,(0,d.jsx)(t.code,{children:`popoverProps.resizable`}),`, он накладывается поверх значений по умолчанию:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<FiltersActions.FiltersButtonWithPopover
  title="Фильтры"
  popoverProps={{
    resizable: {
      maxWidth: 1000,
      defaultSize: { width: 480, height: 500 },
    },
  }}
  content={/* ... */}
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Ограничивайте размер только через `,(0,d.jsx)(t.code,{children:`resizable`}),` (`,(0,d.jsx)(t.code,{children:`minWidth`}),`, `,(0,d.jsx)(t.code,{children:`maxWidth`}),`, `,(0,d.jsx)(t.code,{children:`minHeight`}),`, `,(0,d.jsx)(t.code,{children:`maxHeight`}),`, `,(0,d.jsx)(t.code,{children:`defaultSize`}),`), а не через стили или `,(0,d.jsx)(t.code,{children:`className`}),`. Иначе карточка упрётся в CSS-границу раньше, чем область ресайза, и уголок ресайза останется в стороне от Popover.`]}),`
`,(0,d.jsxs)(t.p,{children:[`С `,(0,d.jsx)(t.code,{children:`resizable: false`}),` ресайз выключен, и размер берётся по содержимому: ширина от 360 до 700px, высота до 80% окна, дальше содержимое прокручивается.`]}),`
`,(0,d.jsx)(t.h2,{id:`размещение-фильтров-внутри-popover`,children:`Размещение фильтров внутри Popover`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsxs)(t.strong,{children:[`Контент Popover (`,(0,d.jsx)(t.code,{children:`FiltersActions.FiltersButtonWithPopover`}),`) полностью контролируется использующей стороной.`]}),` Компонент предоставляет layout (шапка, контент, футер) — всё остальное (логика, стили, компоненты) реализуется на стороне проекта.`]}),`
`,(0,d.jsx)(t.p,{children:`Ниже — рекомендации, которые помогут избежать типичных проблем с шириной и позиционированием элементов внутри Popover.`}),`
`,(0,d.jsxs)(t.h3,{id:`1-реф-на-popover--popoverref`,children:[`1. Реф на Popover — `,(0,d.jsx)(t.code,{children:`popoverRef`})]}),`
`,(0,d.jsxs)(t.p,{children:[`Создайте реф и передайте его в `,(0,d.jsx)(t.code,{children:`popoverProps.ref`}),`. Этот реф нужен дочерним компонентам внутри Popover:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const popoverRef = useRef<HTMLDivElement>(null);

<FiltersActions.FiltersButtonWithPopover
  popoverProps={{ ref: popoverRef }} // Важно
  content={...}
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Зачем:`}),` Popover рендерится через портал (вне основного DOM-дерева). Без `,(0,d.jsx)(t.code,{children:`popoverRef`}),` выпадающие списки Combobox и тултипы будут рендериться в основном дереве — позади Popover или с обрезкой по `,(0,d.jsx)(t.code,{children:`overflow`}),`.`]}),`
`,(0,d.jsxs)(t.h3,{id:`2-combobox-portal-и-zindex`,children:[`2. Combobox: `,(0,d.jsx)(t.code,{children:`portal`}),` и `,(0,d.jsx)(t.code,{children:`zIndex`})]}),`
`,(0,d.jsxs)(t.p,{children:[`Каждому Combobox внутри Popover передайте `,(0,d.jsx)(t.code,{children:`portal={popoverRef}`}),` и `,(0,d.jsx)(t.code,{children:`zIndex="9001"`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<Combobox
  portal={popoverRef}  // Важно — dropdown рендерится внутри Popover
  zIndex="9001"         // Важно — dropdown поверх контента Popover
  ...
/>
`})}),`
`,(0,d.jsxs)(t.h3,{id:`3-tooltiplist-frame-и-fullwidth`,children:[`3. TooltipList: `,(0,d.jsx)(t.code,{children:`frame`}),` и `,(0,d.jsx)(t.code,{children:`fullWidth`})]}),`
`,(0,d.jsxs)(t.p,{children:[`Если Combobox обёрнут в `,(0,d.jsx)(t.code,{children:`FiltersActions.TooltipList`}),`, передайте `,(0,d.jsx)(t.code,{children:`frame={popoverRef}`}),` и `,(0,d.jsx)(t.code,{children:`fullWidth`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<FiltersActions.TooltipList
  groupLabel="Название фильтра"
  fullWidth // Важно — растягивает обёртки тултипа на 100% ширины
  frame={popoverRef} // Важно — тултип позиционируется внутри Popover
  items={selectedLabels}
  trigger={selectedValues.length > 0 ? 'hover' : 'none'}
>
  ...
</FiltersActions.TooltipList>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Проп `,(0,d.jsx)(t.code,{children:`fullWidth`}),` устанавливает `,(0,d.jsx)(t.code,{children:`width: 100%`}),` на внутренние обёртки Tooltip (`,(0,d.jsx)(t.code,{children:`.popover-target`}),`, `,(0,d.jsx)(t.code,{children:`.popover-wrapper`}),`), чтобы дочерний элемент занял всю доступную ширину контента Popover.`]}),`
`,(0,d.jsxs)(t.h3,{id:`4-combobox-обёртка-div-с-width-100`,children:[`4. Combobox: обёртка `,(0,d.jsx)(t.code,{children:`div`}),` с `,(0,d.jsx)(t.code,{children:`width: 100%`})]}),`
`,(0,d.jsxs)(t.p,{children:[`Combobox по умолчанию занимает ширину по содержимому. Оберните его в `,(0,d.jsx)(t.code,{children:`div`}),` с `,(0,d.jsx)(t.code,{children:`width: 100%`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<div style={{ width: '100%' }}>
  <Combobox
    portal={popoverRef}
    zIndex="9001"
    ...
  />
</div>
`})}),`
`,(0,d.jsx)(t.h3,{id:`5-контейнер-каждого-фильтра`,children:`5. Контейнер каждого фильтра`}),`
`,(0,d.jsxs)(t.p,{children:[`Каждый элемент внутри `,(0,d.jsx)(t.code,{children:`content`}),` оберните в `,(0,d.jsx)(t.code,{children:`div`}),` с `,(0,d.jsx)(t.code,{children:`width: 100%`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`content={
  <>
    {overlayItems.map((item) => (
      <div key={item.id} style={{ width: '100%' }}>
        <BodyS style={{ marginBottom: '8px' }}>{item.label}</BodyS>
        {item.element}
      </div>
    ))}
  </>
}
`})}),`
`,(0,d.jsx)(t.h3,{id:`итого-полный-пример-фильтра-в-popover`,children:`Итого: полный пример фильтра в Popover`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const popoverRef = useRef<HTMLDivElement>(null);

<FiltersActions.FiltersButtonWithPopover
  popoverProps={{ ref: popoverRef }}
  title="Фильтры"
  content={
    <div style={{ width: '100%' }}>
      <BodyS style={{ marginBottom: '8px' }}>Блок</BodyS>
      <FiltersActions.TooltipList
        groupLabel="Блок"
        fullWidth
        frame={popoverRef}
        items={selectedBlockLabels}
        trigger={blocks.length > 0 ? 'hover' : 'none'}
      >
        <div style={{ width: '100%' }}>
          <Combobox
            size="s"
            multiple
            value={blocks}
            onChange={setBlocks}
            items={blockOptions}
            portal={popoverRef}
            zIndex="9001"
          />
        </div>
      </FiltersActions.TooltipList>
    </div>
  }
/>;
`})}),`
`,(0,d.jsx)(t.h2,{id:`редактирование-применённых-фильтров`,children:`Редактирование применённых фильтров`}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.a,{href:`?path=/story/layout-organisms-filtersactions--simple-filters-actions-story`,children:`истории FiltersActions без адаптивности`}),` переключите режим чипов. Применённые фильтры сохраняются, поэтому одни и те же значения можно сравнить в обоих режимах.`]}),`
`,(0,d.jsxs)(t.p,{children:[`На этой странице под `,(0,d.jsx)(t.a,{href:`#anchor--layout-organisms-filtersactions--simple-filters-actions-story`,children:`демо без адаптивности`}),` нажмите `,(0,d.jsx)(t.strong,{children:`Show code`}),`. В полном коде панели есть вызов `,(0,d.jsx)(t.code,{children:`useFiltersList`}),`, переключение `,(0,d.jsx)(t.code,{children:`chipPresentation`}),` и фильтры в Popover.`]}),`
`,(0,d.jsxs)(t.h3,{id:`compact-по-умолчанию`,children:[(0,d.jsx)(t.code,{children:`compact`}),` по умолчанию`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Отображение выбора.`}),` При выборе из списка одно значение показывается своей подписью, несколько — одним чипом с названием фильтра и числом выбранных значений.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Клик по чипу.`}),` Открывает редактор, если он задан.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Сброс.`}),` Крестик сбрасывает целое поле в `,(0,d.jsx)(t.code,{children:`clearedValue`}),`. Снятие последней отметки в стандартном меню тоже применяет `,(0,d.jsx)(t.code,{children:`clearedValue`}),` и закрывает список. При двух и более видимых чипах в конце ряда появляется серый чип «Сбросить фильтры». Чип со счётчиком считается одним.`]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`legacy`,children:(0,d.jsx)(t.code,{children:`legacy`})}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Отображение выбора.`}),` Отдельный чип на каждое видимое значение группы.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Клик по чипу.`}),` Вызывает обработчик элемента. У групп, собранных через `,(0,d.jsx)(t.code,{children:`useFiltersList`}),`, удаляет выбранное значение.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Сброс.`}),` Действия задаются на уровне отдельных чипов.`]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`как-хук-выбирает-меню`,children:`Как хук выбирает меню`}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`filters[key]`}),` хранится применённый выбор, а в `,(0,d.jsx)(t.code,{children:`options[key]`}),` — доступные варианты в виде массива `,(0,d.jsx)(t.code,{children:`{ label, value }`}),`. Сначала хук проверяет `,(0,d.jsx)(t.code,{children:`chipOptions[key].editor`}),`. Переданная функция открывает ваш редактор, а `,(0,d.jsx)(t.code,{children:`editor: false`}),` отключает меню и оставляет сброс.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для автоматического меню передайте `,(0,d.jsx)(t.code,{children:`options[key]`}),`. Даже `,(0,d.jsx)(t.code,{children:`[]`}),` считается переданным списком, в котором пока нет вариантов. Хук выбирает вид меню по типу применённого значения.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`filters.city = 'moscow'`}),` и `,(0,d.jsx)(t.code,{children:`options.city`}),` дают одиночный выбор в Dropdown S с галочкой. Подходит строковый или числовой идентификатор.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`filters.cities = ['moscow']`}),` и `,(0,d.jsx)(t.code,{children:`options.cities`}),` дают множественный выбор в Dropdown S с Checkbox S, даже если выбран один город. Подходит массив строковых или числовых идентификаторов.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для массива без `,(0,d.jsx)(t.code,{children:`options[key]`}),` автоматическое меню недоступно. У применённого булевого фильтра по умолчанию доступен сброс. При постраничной загрузке выбранные идентификаторы вне текущих опций сохраняются.`]}),`
`,(0,d.jsx)(t.h3,{id:`где-задавать-настройки`,children:`Где задавать настройки`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Режим.`}),` `,(0,d.jsx)(t.code,{children:`FiltersActions.ListOfFilters`}),` по умолчанию использует `,(0,d.jsx)(t.code,{children:`compact`}),`. Передайте `,(0,d.jsx)(t.code,{children:`chipPresentation="legacy"`}),` для отдельных действий над значениями.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Подпись`}),` всего значения задаёт `,(0,d.jsx)(t.code,{children:`chipOptions[key].renderLabel`}),`. В компактном режиме она имеет приоритет над `,(0,d.jsx)(t.code,{children:`renderChipLabel`}),` для одного значения и `,(0,d.jsx)(t.code,{children:`renderGroupLabel`}),` для группы. В режиме `,(0,d.jsx)(t.code,{children:`legacy`}),` подписи задаются через `,(0,d.jsx)(t.code,{children:`renderChipLabel`}),` и `,(0,d.jsx)(t.code,{children:`renderGroupLabel`}),`, а класс отдельных чипов передаётся через `,(0,d.jsx)(t.code,{children:`chipClassName`}),` (устаревший `,(0,d.jsx)(t.code,{children:`chipStyle`}),` будет удалён в следующей major-версии). В `,(0,d.jsx)(t.code,{children:`compact`}),` `,(0,d.jsx)(t.code,{children:`chipClassName`}),` и `,(0,d.jsx)(t.code,{children:`chipStyle`}),` получают группу и её первое выбранное значение. В `,(0,d.jsx)(t.code,{children:`legacy`}),` для видимых значений группы они вызываются с каждым отображаемым элементом. Для самостоятельного `,(0,d.jsx)(t.code,{children:`Item`}),` второй аргумент — `,(0,d.jsx)(t.code,{children:`undefined`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Черновик`}),` храните внутри кастомного редактора. `,(0,d.jsx)(t.code,{children:`onChange`}),` применяет значение, `,(0,d.jsx)(t.code,{children:`onClose`}),` закрывает редактор. Закрытие по Escape или кнопке отмены сохраняет применённое значение, пока редактор не вызвал `,(0,d.jsx)(t.code,{children:`onChange`}),`. Для живого ввода `,(0,d.jsx)(t.code,{children:`keepEditorOnEmpty`}),` сохраняет открытый редактор, когда поле уже очищено и чип скрыт.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Ручные `,(0,d.jsx)(t.code,{children:`Item`}),` и `,(0,d.jsx)(t.code,{children:`Group`}),` без поля `,(0,d.jsx)(t.code,{children:`chip`}),` и массивы без `,(0,d.jsx)(t.code,{children:`options[key]`}),` и без `,(0,d.jsx)(t.code,{children:`chipOptions[key]`}),` отображаются как отдельные значения в обоих режимах.`]}),`
`,(0,d.jsx)(t.p,{children:`Меню чипа выводится за пределами прокручиваемого ряда. В диалоге оно остаётся внутри диалога. Контролы внутри «Ещё фильтры» используют настройки портала своих компонентов.`}),`
`,(0,d.jsx)(t.h3,{id:`пример-с-диапазоном-цен`,children:`Пример с диапазоном цен`}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`filters.price = [100, 200]`}),` числа хранят нижнюю и верхнюю границы цены. Оставьте ключ `,(0,d.jsx)(t.code,{children:`price`}),` вне `,(0,d.jsx)(t.code,{children:`options`}),` и передайте свой редактор в `,(0,d.jsx)(t.code,{children:`chipOptions.price.editor`}),`. В `,(0,d.jsx)(t.code,{children:`chipOptions.price.renderLabel`}),` можно оформить весь диапазон одной подписью, например «100–200 ₽».`]}),`
`,(0,d.jsxs)(t.h2,{id:`хук-usefilterslist`,children:[`Хук `,(0,d.jsx)(t.code,{children:`useFiltersList`})]}),`
`,(0,d.jsxs)(t.p,{children:[`Базовый хук для управления списком активных фильтров. Принимает текущие значения фильтров, метаинформацию и опции — возвращает готовый список для отображения в `,(0,d.jsx)(t.code,{children:`FiltersActions.ListOfFilters`}),`, а также функцию сброса.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const { filterList, filterListOpened, clearAll } = useFiltersList({
  filters,
  filtersInfo: {
    search: { label: 'Поиск', clearedValue: '' },
    blocks: { label: 'Блок', clearedValue: [] },
    tribes: { label: 'Трайб', clearedValue: [] },
    allocation: { label: 'Аллокация', clearedValue: '' },
  },
  options: {
    blocks: blocksOptions,
    tribes: tribesOptions,
    allocation: allocationOptions,
  },
  updateFilters: (key, newValue) => updateFilters({ [key]: newValue }),
  order: ['switcher'], // опционально: порядок отображения групп
});
`})}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`Параметры:`})}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`filters`})}),` — объект с текущими значениями фильтров (`,(0,d.jsx)(t.code,{children:`Record<FilterKey, unknown>`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`filtersInfo`})}),` — метаинформация: `,(0,d.jsx)(t.code,{children:`label`}),` (отображаемое имя группы) и `,(0,d.jsx)(t.code,{children:`clearedValue`}),` (значение при сбросе)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`options`})}),` — массивы `,(0,d.jsx)(t.code,{children:`{ label, value }`}),` для фильтров с выбором из списка. Используются для подписей и автоматического меню.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`chipOptions`})}),` — переопределение редактора или подписи по ключу фильтра.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`updateFilters`})}),` — колбек для обновления конкретного фильтра`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`updateAllFilters`})}),` — необязательный колбек для общего сброса одним объектом. Если передан, `,(0,d.jsx)(t.code,{children:`clearAll`}),` вызывает только его, передавая `,(0,d.jsx)(t.code,{children:`clearedValue`}),` всех полей из `,(0,d.jsx)(t.code,{children:`filtersInfo`}),`. Без него сохраняются отдельные вызовы `,(0,d.jsx)(t.code,{children:`updateFilters`}),` для каждого поля. Очистка отдельных чипов всегда использует `,(0,d.jsx)(t.code,{children:`updateFilters`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`order`})}),` — порядок отображения групп: массив ключей, функция сортировки или `,(0,d.jsx)(t.code,{children:`'default'`})]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`Возвращает:`})}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`filterList`})}),` — массив групп с элементами (для передачи в `,(0,d.jsx)(t.code,{children:`ListOfFilters`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`filterListOpened`})}),` — `,(0,d.jsx)(t.code,{children:`true`}),`, если есть хотя бы один активный фильтр`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`clearAll`})}),` — функция сброса всех фильтров в `,(0,d.jsx)(t.code,{children:`clearedValue`})]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`резюме`,children:`Резюме`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`FiltersActions`}),` — набор строительных блоков`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`useFiltersList`})}),` — хук для управления списком активных фильтров`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Адаптивность`}),` — опциональная, реализуется на стороне проекта`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`onResize`})}),` — для получения размеров контейнера`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`useAdaptiveFilters`})}),` — пример хука для управления брейкпоинтами`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Контент Popover`}),` — ответственность проекта`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`buttonProps`})}),` — кастомизация кнопки-таргета Popover`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`renderTarget`})}),` — полная замена таргета Popover своим элементом (с сохранением открытия и красной точки)`]}),`
`]}),`
`,(0,d.jsx)(t.hr,{}),`
`,(0,d.jsxs)(t.p,{children:[`Описание compound-компонентов и информация о ренейминге — в разделе `,(0,d.jsx)(t.a,{href:`/docs/layout-organisms-filtersactions-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};