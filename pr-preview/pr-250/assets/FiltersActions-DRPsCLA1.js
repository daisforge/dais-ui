import{j as e}from"./react-UEdzNlUe.js";import{e2 as r}from"./vendor-CZrWEE8O.js";import{M as o,S as l}from"./WithTooltip-KJL26V4Q-C1aG6Cgw.js";import{F as c}from"./FiltersActions.stories-CuAvyeGJ.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-BYa1eQWS.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./getFuncAsString-Dt58955V.js";import"./storySourceDoc-DI6d-aYW.js";import"./index-Dgmteq0e.js";import"./index-BFB8ouFt.js";import"./Combobox-gd-YJ9ET.js";import"./sharedUtilsInputs-DeVwaUPF.js";import"./constants-HIhwMQet.js";import"./@sddsjs/sdds_finai-CepF4cr1.js";import"./@salutejs/sdds-finai-Dacuv2JO.js";import"./@salutejs/plasma-icons-6IHu7Q6a.js";import"./ListOfFilters-Dv8jKQLx.js";import"./utils-BBCx11cn.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./Box-BoXglW4y.js";import"./Collapse-Dd0a6Jh1.js";import"./FiltersActions-Cnk7yJ2J.js";import"./IconButton-BnTeo4fv.js";import"./TextField-CWkckAX7.js";import"./Tooltip-BwYdRQ7n.js";import"./Switch-DwdlSVZv.js";function s(i){const n={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...r(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:c,name:"Docs"}),`
`,e.jsx(n.h1,{id:"filteractions",children:"FilterActions"}),`
`,e.jsx(n.p,{children:"Композиция для создания панели фильтров и действий. Компонент предоставляет базовые строительные блоки (кнопки, поля поиска, Popover и т.д.), оставляя логику адаптивности и размещения за командой-пользователем."}),`
`,e.jsx(n.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Набор строительных блоков: кнопки, поля поиска, Popover для фильтров"}),`
`,e.jsxs(n.li,{children:["Compound-компоненты: ",e.jsx(n.code,{children:"FiltersActions.FiltersButtonWithPopover"}),", ",e.jsx(n.code,{children:"FiltersActions.ListOfFilters"})," и др."]}),`
`,e.jsxs(n.li,{children:["Колбек ",e.jsx(n.code,{children:"onResize"})," для отслеживания размеров контейнера"]}),`
`,e.jsxs(n.li,{children:["Хук ",e.jsx(n.code,{children:"useFiltersList"})," для управления списком активных фильтров"]}),`
`,e.jsxs(n.li,{children:["Адаптивность опциональна — реализуется на стороне проекта через ",e.jsx(n.code,{children:"useAdaptiveFilters"})]}),`
`]}),`
`,e.jsx(n.h2,{id:"основная-структура",children:"Основная структура"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<FiltersActions
  mainBlock={/* Основные фильтры, табы, сегменты */}
  activeButtonsBlock={/* Блок действий справа */}
  listOfFilters={/* Список примененных фильтров */}
  onResize={(dimensions) => {
    /* Отслеживание размеров */
  }}
/>
`})}),`
`,e.jsx(n.h2,{id:"об-адаптивности",children:"Об адаптивности"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Важно:"})," Адаптивность фильтров ",e.jsx(n.strong,{children:"не является обязательной частью"})," компонента FiltersActions. Решение о том, какие фильтры показывать, куда перемещать и в каком порядке располагать — полностью на стороне команды-пользователя."]}),`
`,e.jsx(n.h3,{id:"пример-адаптивности-необязательно",children:"Пример адаптивности (необязательно)"}),`
`,e.jsxs(n.p,{children:["В истории ниже показан ",e.jsx(n.strong,{children:"пример реализации адаптивности"}),", который можно взять за основу:"]}),`
`,e.jsxs(n.h4,{id:"1-колбек-onresize",children:["1. Колбек ",e.jsx(n.code,{children:"onResize"})]}),`
`,e.jsxs(n.p,{children:["Компонент FiltersActions предоставляет колбек ",e.jsx(n.code,{children:"onResize"}),", который возвращает актуальные размеры:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<FiltersActions
  onResize={(dimensions) => {
    // dimensions.containerWidth - полная ширина
    // dimensions.mainBlockWidth - ширина левого блока
    // dimensions.buttonsBlockWidth - ширина правого блока
    // dimensions.availableMainBlockWidth - доступная ширина для фильтров
  }}
/>
`})}),`
`,e.jsxs(n.h4,{id:"2-хук-useadaptivefilters",children:["2. Хук ",e.jsx(n.code,{children:"useAdaptiveFilters"})]}),`
`,e.jsxs(n.p,{children:["Хук принимает массив элементов (",e.jsx(n.code,{children:"FilterItem[]"}),"), текущую ширину и конфигурацию брейкпоинтов:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`const { visibleItems, overlayItems, modifications, customActions } =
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
`,e.jsx(n.p,{children:"Хук определяет на основании ширины контейнера:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Какие элементы остаются видимыми (",e.jsx(n.code,{children:"visibleItems"}),")"]}),`
`,e.jsxs(n.li,{children:["Какие перемещаются в Popover (",e.jsx(n.code,{children:"overlayItems"}),")"]}),`
`,e.jsxs(n.li,{children:["Какие модификации применить (",e.jsx(n.code,{children:"modifications"}),")"]}),`
`,e.jsxs(n.li,{children:["Дополнительные действия (",e.jsx(n.code,{children:"customActions"}),")"]}),`
`]}),`
`,e.jsx(n.h4,{id:"3-контент-popover",children:"3. Контент Popover"}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Контент Popover полностью контролируется использующей стороной:"})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<FiltersActions.FiltersButtonWithPopover
  content={
    // ВЫ решаете, что рендерить внутри
    overlayItems.map((item) => (
      <div key={item.id}>{item.element}</div>
    ))
  }
  footer={
    // ВЫ решаете, что показывать в footer
    <Button onClick={resetAll}>Сбросить</Button>
  }
/>
`})}),`
`,e.jsx(n.h3,{id:"кастомизация-кнопки-popover",children:"Кастомизация кнопки Popover"}),`
`,e.jsxs(n.p,{children:["По умолчанию кнопка-таргет ",e.jsx(n.code,{children:"FiltersActions.FiltersButtonWithPopover"})," рендерится с текстом «Ещё фильтры» и иконкой размера ",e.jsx(n.code,{children:"s"}),". Через проп ",e.jsx(n.code,{children:"buttonProps"})," можно переопределить поведение кнопки:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// Скрыть текст — останется только иконка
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
`,e.jsxs(n.p,{children:["Принимает любые пропсы ",e.jsx(n.code,{children:"FiltersActionsFiltersButton"}),". ",e.jsx(n.code,{children:"onClick"})," декорируется — сначала вызовется внешний, потом внутренний toggle Popover."]}),`
`,e.jsxs(n.h3,{id:"кастомный-таргет-popover--rendertarget",children:["Кастомный таргет Popover — ",e.jsx(n.code,{children:"renderTarget"})]}),`
`,e.jsxs(n.p,{children:["Когда ",e.jsx(n.code,{children:"buttonProps"})," недостаточно и нужно полностью заменить кнопку-таргет собственным элементом (иконкой, кнопкой, любым узлом) — используйте рендер-проп ",e.jsx(n.code,{children:"renderTarget"}),". Он оставляет за компонентом логику открытия Popover и красную точку-индикатор, а разметку таргета отдаёт вам."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"renderTarget"})," получает объект ",e.jsx(n.code,{children:"FilterTargetRenderApi"}),":"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"onClick"})})," — обработчик открытия/закрытия Popover. ",e.jsx(n.strong,{children:"Обязательно"})," повесьте его на корневой кликабельный элемент таргета — иначе Popover не откроется."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"isOpen"})})," — открыт ли Popover сейчас (например, чтобы подсветить активный таргет)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"isRedDotVisible"})})," — нужно ли показывать красную точку (значение пропа ",e.jsx(n.code,{children:"redSquare"}),")."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"RedDot"})})," — компонент точки-индикатора. Позиционируется в правый верхний угол ближайшего контейнера с ",e.jsx(n.code,{children:"position: relative"}),"."]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<FiltersActions.FiltersButtonWithPopover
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
`,e.jsxs(n.p,{children:["Когда задан ",e.jsx(n.code,{children:"renderTarget"}),", проп ",e.jsx(n.code,{children:"buttonProps"})," и дефолтная кнопка «Ещё фильтры» игнорируются. Красную точку рисуете вы — компонент ",e.jsx(n.code,{children:"RedDot"})," доступен и в API рендер-пропа, и как ",e.jsx(n.code,{children:"FiltersActions.RedDot"}),", вид индикатора остаётся единым."]}),`
`,e.jsxs(n.p,{children:["Живой пример — в истории ",e.jsx(n.strong,{children:"«FiltersActions с кастомным таргетом Popover»"})," ниже."]}),`
`,e.jsxs(n.h3,{id:"размер-popover--popoverpropsresizable",children:["Размер Popover — ",e.jsx(n.code,{children:"popoverProps.resizable"})]}),`
`,e.jsx(n.p,{children:"По умолчанию размер Popover можно менять, потянув за правый нижний уголок. Значения по умолчанию:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"ширина от 360 до 700px;"}),`
`,e.jsx(n.li,{children:"высота от 430px до 80% высоты окна;"}),`
`,e.jsx(n.li,{children:"стартовый размер 360×430."}),`
`]}),`
`,e.jsxs(n.p,{children:["Свои размеры передавайте объектом в ",e.jsx(n.code,{children:"popoverProps.resizable"}),", он накладывается поверх значений по умолчанию:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<FiltersActions.FiltersButtonWithPopover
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
`,e.jsxs(n.p,{children:["Ограничивайте размер только через ",e.jsx(n.code,{children:"resizable"})," (",e.jsx(n.code,{children:"minWidth"}),", ",e.jsx(n.code,{children:"maxWidth"}),", ",e.jsx(n.code,{children:"minHeight"}),", ",e.jsx(n.code,{children:"maxHeight"}),", ",e.jsx(n.code,{children:"defaultSize"}),"), а не через стили или ",e.jsx(n.code,{children:"className"}),". Иначе карточка упрётся в CSS-границу раньше, чем область ресайза, и уголок ресайза останется в стороне от Popover."]}),`
`,e.jsxs(n.p,{children:["С ",e.jsx(n.code,{children:"resizable: false"})," ресайз выключен, и размер берётся по содержимому: ширина от 360 до 700px, высота до 80% окна, дальше содержимое прокручивается."]}),`
`,e.jsx(n.h2,{id:"размещение-фильтров-внутри-popover",children:"Размещение фильтров внутри Popover"}),`
`,e.jsxs(n.p,{children:[e.jsxs(n.strong,{children:["Контент Popover (",e.jsx(n.code,{children:"FiltersActions.FiltersButtonWithPopover"}),") полностью контролируется использующей стороной."]})," Компонент предоставляет layout (шапка, контент, футер) — всё остальное (логика, стили, компоненты) реализуется на стороне проекта."]}),`
`,e.jsx(n.p,{children:"Ниже — рекомендации, которые помогут избежать типичных проблем с шириной и позиционированием элементов внутри Popover."}),`
`,e.jsxs(n.h3,{id:"1-реф-на-popover--popoverref",children:["1. Реф на Popover — ",e.jsx(n.code,{children:"popoverRef"})]}),`
`,e.jsxs(n.p,{children:["Создайте реф и передайте его в ",e.jsx(n.code,{children:"popoverProps.ref"}),". Этот реф нужен дочерним компонентам внутри Popover:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`const popoverRef = useRef<HTMLDivElement>(null);

<FiltersActions.FiltersButtonWithPopover
  popoverProps={{ ref: popoverRef }} // Важно
  content={...}
/>
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Зачем:"})," Popover рендерится через портал (вне основного DOM-дерева). Без ",e.jsx(n.code,{children:"popoverRef"})," выпадающие списки Combobox и тултипы будут рендериться в основном дереве — позади Popover или с обрезкой по ",e.jsx(n.code,{children:"overflow"}),"."]}),`
`,e.jsxs(n.h3,{id:"2-combobox-portal-и-zindex",children:["2. Combobox: ",e.jsx(n.code,{children:"portal"})," и ",e.jsx(n.code,{children:"zIndex"})]}),`
`,e.jsxs(n.p,{children:["Каждому Combobox внутри Popover передайте ",e.jsx(n.code,{children:"portal={popoverRef}"})," и ",e.jsx(n.code,{children:'zIndex="9001"'}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<Combobox
  portal={popoverRef}  // Важно — dropdown рендерится внутри Popover
  zIndex="9001"         // Важно — dropdown поверх контента Popover
  ...
/>
`})}),`
`,e.jsxs(n.h3,{id:"3-tooltiplist-frame-и-fullwidth",children:["3. TooltipList: ",e.jsx(n.code,{children:"frame"})," и ",e.jsx(n.code,{children:"fullWidth"})]}),`
`,e.jsxs(n.p,{children:["Если Combobox обёрнут в ",e.jsx(n.code,{children:"FiltersActions.TooltipList"}),", передайте ",e.jsx(n.code,{children:"frame={popoverRef}"})," и ",e.jsx(n.code,{children:"fullWidth"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<FiltersActions.TooltipList
  groupLabel="Название фильтра"
  fullWidth // Важно — растягивает обёртки тултипа на 100% ширины
  frame={popoverRef} // Важно — тултип позиционируется внутри Popover
  items={selectedLabels}
  trigger={selectedValues.length > 0 ? 'hover' : 'none'}
>
  ...
</FiltersActions.TooltipList>
`})}),`
`,e.jsxs(n.p,{children:["Проп ",e.jsx(n.code,{children:"fullWidth"})," устанавливает ",e.jsx(n.code,{children:"width: 100%"})," на внутренние обёртки Tooltip (",e.jsx(n.code,{children:".popover-target"}),", ",e.jsx(n.code,{children:".popover-wrapper"}),"), чтобы дочерний элемент занял всю доступную ширину контента Popover."]}),`
`,e.jsxs(n.h3,{id:"4-combobox-обёртка-div-с-width-100",children:["4. Combobox: обёртка ",e.jsx(n.code,{children:"div"})," с ",e.jsx(n.code,{children:"width: 100%"})]}),`
`,e.jsxs(n.p,{children:["Combobox по умолчанию занимает ширину по содержимому. Оберните его в ",e.jsx(n.code,{children:"div"})," с ",e.jsx(n.code,{children:"width: 100%"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<div style={{ width: '100%' }}>
  <Combobox
    portal={popoverRef}
    zIndex="9001"
    ...
  />
</div>
`})}),`
`,e.jsx(n.h3,{id:"5-контейнер-каждого-фильтра",children:"5. Контейнер каждого фильтра"}),`
`,e.jsxs(n.p,{children:["Каждый элемент внутри ",e.jsx(n.code,{children:"content"})," оберните в ",e.jsx(n.code,{children:"div"})," с ",e.jsx(n.code,{children:"width: 100%"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`content={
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
`,e.jsx(n.h3,{id:"итого-полный-пример-фильтра-в-popover",children:"Итого: полный пример фильтра в Popover"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`const popoverRef = useRef<HTMLDivElement>(null);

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
`,e.jsx(n.h2,{id:"редактирование-применённых-фильтров",children:"Редактирование применённых фильтров"}),`
`,e.jsxs(n.p,{children:["В ",e.jsx(n.a,{href:"?path=/story/%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%B7%D0%B8%D1%86%D0%B8%D0%B8-filtersactions--simple-filters-actions-story",children:"истории FiltersActions без адаптивности"})," переключите режим чипов. Применённые фильтры сохраняются, поэтому одни и те же значения можно сравнить в обоих режимах. Код примера доступен в Show code."]}),`
`,e.jsxs(n.h3,{id:"compact-по-умолчанию",children:[e.jsx(n.code,{children:"compact"})," по умолчанию"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Отображение выбора."})," При выборе из списка одно значение показывается своей подписью, несколько — одним чипом с названием фильтра и числом выбранных значений."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Клик по чипу."})," Открывает редактор, если он задан."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Сброс."})," Крестик сбрасывает целое поле в ",e.jsx(n.code,{children:"clearedValue"}),". Снятие последней отметки в стандартном меню тоже применяет ",e.jsx(n.code,{children:"clearedValue"})," и закрывает список."]}),`
`]}),`
`,e.jsx(n.h3,{id:"legacy",children:e.jsx(n.code,{children:"legacy"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Отображение выбора."})," Отдельный чип на каждое видимое значение группы."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Клик по чипу."})," Вызывает обработчик элемента. У групп, собранных через ",e.jsx(n.code,{children:"useFiltersList"}),", удаляет выбранное значение."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Сброс."})," Действия задаются на уровне отдельных чипов."]}),`
`]}),`
`,e.jsx(n.h3,{id:"как-хук-выбирает-меню",children:"Как хук выбирает меню"}),`
`,e.jsxs(n.p,{children:["В ",e.jsx(n.code,{children:"filters[key]"})," хранится применённый выбор, а в ",e.jsx(n.code,{children:"options[key]"})," — доступные варианты в виде массива ",e.jsx(n.code,{children:"{ label, value }"}),". Сначала хук проверяет ",e.jsx(n.code,{children:"chipOptions[key].editor"}),". Переданная функция открывает ваш редактор, а ",e.jsx(n.code,{children:"editor: false"})," отключает меню и оставляет сброс."]}),`
`,e.jsxs(n.p,{children:["Для автоматического меню передайте ",e.jsx(n.code,{children:"options[key]"}),". Даже ",e.jsx(n.code,{children:"[]"})," считается переданным списком, в котором пока нет вариантов. Хук выбирает вид меню по типу применённого значения."]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"filters.city = 'moscow'"})," и ",e.jsx(n.code,{children:"options.city"})," дают одиночный выбор в Dropdown S с галочкой. Подходит строковый или числовой идентификатор."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"filters.cities = ['moscow']"})," и ",e.jsx(n.code,{children:"options.cities"})," дают множественный выбор в Dropdown S с Checkbox S, даже если выбран один город. Подходит массив строковых или числовых идентификаторов."]}),`
`]}),`
`,e.jsxs(n.p,{children:["Для массива без ",e.jsx(n.code,{children:"options[key]"})," автоматическое меню недоступно. У применённого булевого фильтра по умолчанию доступен сброс. При постраничной загрузке выбранные идентификаторы вне текущих опций сохраняются."]}),`
`,e.jsx(n.h3,{id:"где-задавать-настройки",children:"Где задавать настройки"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Режим"})," передавайте в ",e.jsx(n.code,{children:"FiltersActions.ListOfFilters"})," через ",e.jsx(n.code,{children:'chipPresentation="compact"'})," или ",e.jsx(n.code,{children:'chipPresentation="legacy"'}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Подпись"})," всего значения задаёт ",e.jsx(n.code,{children:"chipOptions[key].renderLabel"}),". В компактном режиме она имеет приоритет над ",e.jsx(n.code,{children:"renderChipLabel"})," для одного значения и ",e.jsx(n.code,{children:"renderGroupLabel"})," для группы. В режиме ",e.jsx(n.code,{children:"legacy"})," подписи задаются через ",e.jsx(n.code,{children:"renderChipLabel"})," и ",e.jsx(n.code,{children:"renderGroupLabel"}),", а стиль отдельных чипов передаётся через ",e.jsx(n.code,{children:"chipStyle"}),". В ",e.jsx(n.code,{children:"compact"})," ",e.jsx(n.code,{children:"chipStyle"})," получает группу и её первое выбранное значение. В ",e.jsx(n.code,{children:"legacy"})," для видимых значений группы он вызывается с каждым отображаемым элементом. Для самостоятельного ",e.jsx(n.code,{children:"Item"})," второй аргумент — ",e.jsx(n.code,{children:"undefined"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Черновик"})," храните внутри кастомного редактора. ",e.jsx(n.code,{children:"onChange"})," применяет значение, ",e.jsx(n.code,{children:"onClose"})," закрывает редактор. Закрытие по Escape или кнопке отмены сохраняет применённое значение, пока редактор не вызвал ",e.jsx(n.code,{children:"onChange"}),". Для живого ввода ",e.jsx(n.code,{children:"keepEditorOnEmpty"})," сохраняет открытый редактор, когда поле уже очищено и чип скрыт."]}),`
`]}),`
`,e.jsxs(n.p,{children:["Ручные ",e.jsx(n.code,{children:"Item"})," и ",e.jsx(n.code,{children:"Group"})," без поля ",e.jsx(n.code,{children:"chip"})," и массивы без ",e.jsx(n.code,{children:"options[key]"})," и без ",e.jsx(n.code,{children:"chipOptions[key]"})," отображаются как отдельные значения в обоих режимах."]}),`
`,e.jsx(n.p,{children:"Меню чипа выводится за пределами прокручиваемого ряда. В диалоге оно остаётся внутри диалога. Контролы внутри «Ещё фильтры» используют настройки портала своих компонентов."}),`
`,e.jsx(n.h3,{id:"пример-с-диапазоном-цен",children:"Пример с диапазоном цен"}),`
`,e.jsxs(n.p,{children:["В ",e.jsx(n.code,{children:"filters.price = [100, 200]"})," числа хранят нижнюю и верхнюю границы цены. Оставьте ключ ",e.jsx(n.code,{children:"price"})," вне ",e.jsx(n.code,{children:"options"})," и передайте свой редактор в ",e.jsx(n.code,{children:"chipOptions.price.editor"}),". В ",e.jsx(n.code,{children:"chipOptions.price.renderLabel"})," можно оформить весь диапазон одной подписью, например «100–200 ₽»."]}),`
`,e.jsxs(n.h2,{id:"хук-usefilterslist",children:["Хук ",e.jsx(n.code,{children:"useFiltersList"})]}),`
`,e.jsxs(n.p,{children:["Базовый хук для управления списком активных фильтров. Принимает текущие значения фильтров, метаинформацию и опции — возвращает готовый список для отображения в ",e.jsx(n.code,{children:"FiltersActions.ListOfFilters"}),", а также функцию сброса."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`const { filterList, filterListOpened, clearAll } = useFiltersList({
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
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Параметры:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"filters"})})," — объект с текущими значениями фильтров (",e.jsx(n.code,{children:"Record<FilterKey, unknown>"}),")"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"filtersInfo"})})," — метаинформация: ",e.jsx(n.code,{children:"label"})," (отображаемое имя группы) и ",e.jsx(n.code,{children:"clearedValue"})," (значение при сбросе)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"options"})})," — массивы ",e.jsx(n.code,{children:"{ label, value }"})," для фильтров с выбором из списка. Используются для подписей и автоматического меню."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"chipOptions"})})," — переопределение редактора или подписи по ключу фильтра."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"updateFilters"})})," — колбек для обновления конкретного фильтра"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"updateAllFilters"})})," — необязательный колбек для общего сброса одним объектом. Если передан, ",e.jsx(n.code,{children:"clearAll"})," вызывает только его, передавая ",e.jsx(n.code,{children:"clearedValue"})," всех полей из ",e.jsx(n.code,{children:"filtersInfo"}),". Без него сохраняются отдельные вызовы ",e.jsx(n.code,{children:"updateFilters"})," для каждого поля. Очистка отдельных чипов всегда использует ",e.jsx(n.code,{children:"updateFilters"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"order"})})," — порядок отображения групп: массив ключей, функция сортировки или ",e.jsx(n.code,{children:"'default'"})]}),`
`]}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Возвращает:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"filterList"})})," — массив групп с элементами (для передачи в ",e.jsx(n.code,{children:"ListOfFilters"}),")"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"filterListOpened"})})," — ",e.jsx(n.code,{children:"true"}),", если есть хотя бы один активный фильтр"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"clearAll"})})," — функция сброса всех фильтров в ",e.jsx(n.code,{children:"clearedValue"})]}),`
`]}),`
`,e.jsx(n.h3,{id:"резюме",children:"Резюме"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"FiltersActions"})," — набор строительных блоков"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"useFiltersList"})})," — хук для управления списком активных фильтров"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Адаптивность"})," — опциональная, реализуется на стороне проекта"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"onResize"})})," — для получения размеров контейнера"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"useAdaptiveFilters"})})," — пример хука для управления брейкпоинтами"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Контент Popover"})," — ответственность проекта"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"buttonProps"})})," — кастомизация кнопки-таргета Popover"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"renderTarget"})})," — полная замена таргета Popover своим элементом (с сохранением открытия и красной точки)"]}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsxs(n.p,{children:["Описание compound-компонентов и информация о ренейминге — в разделе ",e.jsx(n.a,{href:"/docs/%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%B7%D0%B8%D1%86%D0%B8%D0%B8-filtersactions-api--docs",children:"API"}),"."]}),`
`,e.jsx(l,{})]})}function E(i={}){const{wrapper:n}={...r(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(s,{...i})}):s(i)}export{E as default};
