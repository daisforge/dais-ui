import{j as e}from"./react-UEdzNlUe.js";import{e2 as l}from"./vendor-CZrWEE8O.js";import{M as s,S as c}from"./WithTooltip-KJL26V4Q-C1aG6Cgw.js";import{T as t}from"./TableCanvas.filtering.stories-BfVr6Zfb.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-BYa1eQWS.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./tableData-DKA5H0bF.js";import"./DocStoryTemplate-DMsTgj4h.js";import"./storySourceDoc-DI6d-aYW.js";import"./Box-BoXglW4y.js";import"./Combobox-gd-YJ9ET.js";import"./sharedUtilsInputs-DeVwaUPF.js";import"./constants-HIhwMQet.js";import"./@sddsjs/sdds_finai-CepF4cr1.js";import"./@salutejs/sdds-finai-Dacuv2JO.js";import"./@salutejs/plasma-icons-6IHu7Q6a.js";import"./TableCanvas-Cxx0V1kd.js";import"./utils-3QWChMRE.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-DwdlSVZv.js";import"./Collapse-BG7wtjwi.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./TableGlide-CZ31mBWJ.js";import"./@daisforge/glide-data-grid-BbLlhQP0.js";import"./canvas-hypertxt-DsokSIOX.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableTabs-DT2urjTB.js";import"./sharedUiSearch-D_2mH4m0.js";import"./TextField-CWkckAX7.js";import"./Typography-RYEsUaTh.js";import"./ListOfFilters-PaLU274u.js";import"./FiltersActions-D76rjQF2.js";import"./IconButton-BHsr9_Lb.js";import"./Tooltip-BwYdRQ7n.js";import"./lodash.isequal-mFNAsUE8.js";import"./NumberFormat-ckeplbdI.js";import"./EmptyState-wKEk4p_y.js";import"./unidentified@3x-B0PJlmJi.js";import"./ErrorPage-BzDaV793.js";import"./Autocomplete-Bt2SZVQA.js";function r(n){const i={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...l(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:t,name:"Docs"}),`
`,e.jsx(i.h1,{id:"filtering",children:"Filtering"}),`
`,e.jsx(i.p,{children:e.jsx(i.strong,{children:"tableConfig.filtering"})}),`
`,e.jsx(i.p,{children:"Фильтрация данных таблицы с поддержкой автоматического и ручного режимов."}),`
`,e.jsxs(i.p,{children:["Фильтр в шапке открывается под иконкой. При нехватке места справа список выравнивается по её правому краю. Автоматическая ширина списка составляет 120–300 px для XS, 120–380 px для S и 140–440 px для M. При достижении максимума длинные подписи переносятся. Ширину формы с ",e.jsx(i.code,{children:"customRender"})," задаёт приложение. У публичного ",e.jsx(i.code,{children:"TableFilterSelect"})," минимальная высота пункта по размерам строки составляет 24, 40 и 48 px. Галочка одиночного выбора в строке ",e.jsx(i.code,{children:"medium"})," имеет размер 16 px."]}),`
`,e.jsx(i.p,{children:"В примере Filtering Table откройте фильтр в заголовке Priority, чтобы увидеть перенос длинных подписей. В столбце Issue Type над вариантами находятся поиск, подсказка и массовый выбор, а под ними — действия «Сбросить выбор» и «Закрыть». Кнопка размера строки на панели меняет плотность таблицы. В примере Manual короткий список открывается у Priority, а поле ввода — у Title."}),`
`,e.jsx(i.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsxs(i.li,{children:["Три типа фильтров: ",e.jsx(i.code,{children:"input"}),", ",e.jsx(i.code,{children:"select"}),", ",e.jsx(i.code,{children:"custom"})]}),`
`,e.jsxs(i.li,{children:["Автоматическая фильтрация по умолчанию, ручная через ",e.jsx(i.code,{children:"manualFiltering: true"})]}),`
`,e.jsx(i.li,{children:"Отображение активных фильтров в виде chip-элементов"}),`
`,e.jsx(i.li,{children:"Поддержка фильтрации через sidebar с настройкой порядка и глобальных фильтров"}),`
`,e.jsx(i.li,{children:"Кастомизация chip-стилей и лейблов"}),`
`]}),`
`,e.jsx(i.h2,{id:"типы-фильтров",children:"Типы фильтров"}),`
`,e.jsx(i.h3,{id:"input",children:"Input"}),`
`,e.jsxs(i.p,{children:["Текстовый фильтр с режимами: ",e.jsx(i.code,{children:"'includes'"}),", ",e.jsx(i.code,{children:"'startWith'"}),", ",e.jsx(i.code,{children:"'equal'"})," или кастомная функция."]}),`
`,e.jsx(i.h3,{id:"select",children:"Select"}),`
`,e.jsxs(i.p,{children:["Фильтр выбором из списка. Поддержка одиночного (",e.jsx(i.code,{children:"'single'"}),") и множественного (",e.jsx(i.code,{children:"'multiple'"}),") выбора. В заголовке таблицы список сохраняет ширину при вводе и очистке поискового запроса. При следующем открытии ширина снова определяется по содержимому."]}),`
`,e.jsxs(i.p,{children:["В режиме ",e.jsx(i.code,{children:"listControls: 'slots'"})," без слотов видны только варианты. Аргумент ",e.jsx(i.code,{children:"beforeList"})," содержит готовые ",e.jsx(i.code,{children:"search"})," и ",e.jsx(i.code,{children:"selectAll"}),". Верните нужные элементы в любом порядке, при желании добавьте свой JSX. Нижний блок подключается отдельно через ",e.jsx(i.code,{children:"afterList"}),". У самого ",e.jsx(i.code,{children:"TableFilterSelect"})," верхний слот принимает как JSX, так и функцию с теми же элементами."]}),`
`,e.jsxs(i.p,{children:["В ",e.jsx(i.a,{href:"?path=/story/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-filtering--filter-slots",children:"примере «Слоты фильтра»"})," выберите верхний блок и нижнюю кнопку в Controls, затем откройте фильтр «Город». Исходный код примера доступен в блоке истории ниже. В ",e.jsx(i.a,{href:"?path=/story/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-filtering--filtering-table",children:"Filtering Table"})," обычный Issue Type применяет значения сразу, а Issue Type (custom render) показывает черновик с кнопками «Отменить» и «Применить»."]}),`
`,e.jsxs(i.p,{children:["По умолчанию поиск закреплён над списком. Под ним вместе прокручиваются ",e.jsx(i.code,{children:"beforeList"}),", «Выбрать всё», варианты и ",e.jsx(i.code,{children:"afterList"}),". В режиме ",e.jsx(i.code,{children:"slots"})," закреплены оба слота, прокручиваются только варианты. ",e.jsx(i.code,{children:"listMaxHeight"})," по умолчанию равен 360 px. В режиме ",e.jsx(i.code,{children:"slots"})," таблица оставляет место минимум для одной строки, даже когда слоты занимают весь лимит. Подбирайте высоту содержимого слотов с учётом доступного места в окне. Сайдбар использует собственные элементы поиска и выбора."]}),`
`,e.jsxs(i.p,{children:["Обе конфигурации ниже можно использовать в ",e.jsx(i.code,{children:"filtering"})," колонки. Первая сохраняет штатный поиск и общую прокрутку. Вторая закрепляет поиск, «Выбрать всё» и кнопку «Готово»."]}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`import type { ColumnConfig } from '@daisforge/ui/components/TableCanvas';

type CityFilter = Extract<
  NonNullable<ColumnConfig<{ city: string }>['filtering']>,
  { component: 'select' }
>;

const cityFilter = {
  component: 'select',
  keyInFilterState: 'city',
  valueInRow: (row) => row.city,
  filter: {
    typeOfValue: 'multiple',
    filteringType: (cities, city) => !cities?.length || cities.includes(city),
  },
  selectOptions: {
    type: 'constant',
    options: ['Москва', 'Самара', 'Казань'].map((city) => ({ value: city, text: city })),
  },
} satisfies CityFilter;

const pinnedCityFilter = {
  ...cityFilter,
  listControls: 'slots',
  beforeList: ({ search, selectAll }) => <>{search}{selectAll}</>,
  afterList: ({ setPopoverIsOpen }) => (
    <button type="button" onClick={() => setPopoverIsOpen(false)}>Готово</button>
  ),
} satisfies CityFilter;
`})}),`
`,e.jsx(i.p,{children:"«Выбрать всё» появляется при двух и более видимых вариантах и переключает весь исходный набор."}),`
`,e.jsxs(i.p,{children:["В режиме ",e.jsx(i.code,{children:"multiple"})," при отсутствующем ключе меню показывает пустой выбор. Открытие меню сохраняет состояние приложения. Пользовательский предикат ",e.jsx(i.code,{children:"filteringType"})," получает исходное значение, включая ",e.jsx(i.code,{children:"undefined"})," при отсутствующем ключе. Для прямого использования ",e.jsx(i.code,{children:"TableFilterSelect"})," передайте ",e.jsx(i.code,{children:"value={[]}"})," при пустом выборе."]}),`
`,e.jsxs(i.p,{children:["Индикатор в заголовке сравнивает набор выбранных значений с очищенным. Без пользовательского предиката пустой массив и отсутствующее значение равнозначны. При пользовательском ",e.jsx(i.code,{children:"filteringType"})," значения ",e.jsx(i.code,{children:"undefined"})," и ",e.jsx(i.code,{children:"[]"})," различаются и для индикатора. Если пустой массив означает сброс, задайте ",e.jsx(i.code,{children:"clearedValue: []"}),". Tab переводит фокус на «Выбрать всё» и список, стрелки перемещают фокус между вариантами, Enter и пробел выбирают вариант."]}),`
`,e.jsxs(i.p,{children:["Если вы собираете свой список с ",e.jsx(i.code,{children:"TableFilterSelectListItem"})," из ",e.jsx(i.code,{children:"@daisforge/ui/components/TableCanvas"}),", пункт сам задаёт расстояние между иконкой или чекбоксом и подписью. Для строк ",e.jsx(i.code,{children:"small"})," и ",e.jsx(i.code,{children:"medium"})," это 6 px, для ",e.jsx(i.code,{children:"big"})," — 8 px. Если раньше вы задавали иконке или чекбоксу ",e.jsx(i.code,{children:"marginRight"})," для этого отступа, уберите его, иначе отступы сложатся."]}),`
`,e.jsx(i.h3,{id:"custom",children:"Custom"}),`
`,e.jsxs(i.p,{children:["Полностью кастомный компонент фильтра через ",e.jsx(i.code,{children:"customRender"}),"."]}),`
`,e.jsx(i.h2,{id:"конфигурация-filteringconfig",children:"Конфигурация FilteringConfig"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:e.jsx(i.code,{children:"state"})})," ",e.jsx(i.code,{children:"[T, setState]"})," — стейт фильтров (обязательный)"]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:e.jsx(i.code,{children:"manualFiltering"})})," ",e.jsx(i.code,{children:"boolean"})," — ручная фильтрация (данные не фильтруются таблицей)"]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:e.jsx(i.code,{children:"filtersInfo"})})," ",e.jsx(i.code,{children:"Record<keyof T, { label, clearedValue }>"})," — метки и дефолтные значения фильтров"]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:e.jsx(i.code,{children:"sidebarConfig"})})," ",e.jsx(i.code,{children:"{ order?, items }"})," — конфигурация sidebar с фильтрами"]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:e.jsx(i.code,{children:"chipStyle"})})," ",e.jsx(i.code,{children:"(itemOrGroup, item) => CSSObject"})," — кастомные стили для chip-элементов"]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:e.jsx(i.code,{children:"renderGroupLabel"})})," ",e.jsx(i.code,{children:"(group) => string"})," — кастомный заголовок группы чипсов"]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:e.jsx(i.code,{children:"renderChipLabel"})})," ",e.jsx(i.code,{children:"(group, item) => string"})," — кастомный текст чипса"]}),`
`]}),`
`,e.jsx(i.h2,{id:"редактирование-применённых-фильтров",children:"Редактирование применённых фильтров"}),`
`,e.jsx(i.p,{children:"В истории «Редактируемые чипы фильтров» поиск и все фильтры применяются к одним заявкам. В примере есть фильтр по тексту, города с поиском и массовым выбором, срочность, флаг активности и редактор статуса с подтверждением. Таблицу можно развернуть в полноэкранный режим."}),`
`,e.jsxs(i.p,{children:["При выборе одного варианта чип использует его подпись, а при нескольких показывает название фильтра и счётчик. Крестик применяет ",e.jsx(i.code,{children:"clearedValue"})," для всего поля. Клик по телу открывает редактор колонки с теми же настройками, что в шапке. Доступны поиск, слоты и ",e.jsx(i.code,{children:"customRender"}),". Встроенный список закрывается после снятия последнего значения. Если вы очистили текстовый фильтр во время ввода, редактор остаётся открыт до закрытия, чтобы вы могли продолжить ввод."]}),`
`,e.jsxs(i.p,{children:["У глобального фильтра без колонки по умолчанию доступен сброс. Чтобы задать редактор или подпись всего значения, укажите ",e.jsx(i.code,{children:"filtering.chipOptions"})," по ключу состояния. Для отключения открытия чипа используйте ",e.jsx(i.code,{children:"editor: false"}),". Если нужны исходное представление отдельных значений и их стили, задайте ",e.jsx(i.code,{children:"filtering.chipPresentation: 'legacy'"}),"."]}),`
`,e.jsx(i.p,{children:"Поповер колонки получает применённое значение. Кастомный редактор отвечает за свой черновик и вызывает setter только при применении. При закрытии без применения чип остаётся прежним. Настройки и черновик сайдбара остаются в редакторе сайдбара."}),`
`,e.jsx(i.h2,{id:"кастомизация-чипсов",children:"Кастомизация чипсов"}),`
`,e.jsx(i.h3,{id:"chipstyle",children:"chipStyle"}),`
`,e.jsx(i.p,{children:"Позволяет динамически задавать стили для каждого чипа фильтра в зависимости от его типа и содержимого."}),`
`,e.jsx(i.h3,{id:"rendergrouplabel",children:"renderGroupLabel"}),`
`,e.jsx(i.p,{children:"Форматтер заголовка группы чипсов. Полезен для i18n или добавления счётчика выбранных элементов."}),`
`,e.jsx(i.h3,{id:"renderchiplabel",children:"renderChipLabel"}),`
`,e.jsxs(i.p,{children:["Форматтер текста внутри чипса. Полезен при серверной пагинации, когда в стейте хранится только ",e.jsx(i.code,{children:"value"}),", а ",e.jsx(i.code,{children:"label"})," подставляется из кэша."]}),`
`,e.jsx(i.h2,{id:"особенности",children:"Особенности"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsxs(i.li,{children:["При ",e.jsx(i.code,{children:"manualFiltering: true"})," таблица не фильтрует данные — ожидается внешняя логика (серверная)"]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.code,{children:"sidebarConfig"})," позволяет добавлять глобальные фильтры, не привязанные к колонкам"]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.code,{children:"filtersInfo"})," задаёт лейблы и значения по умолчанию для каждого фильтра"]}),`
`]}),`
`,e.jsxs(i.blockquote,{children:[`
`,e.jsxs(i.p,{children:["Подробнее о типах — ",e.jsx(i.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-filtering-api--docs",children:"Filtering API"})]}),`
`]}),`
`,e.jsx(c,{})]})}function re(n={}){const{wrapper:i}={...l(),...n.components};return i?e.jsx(i,{...n,children:e.jsx(r,{...n})}):r(n)}export{re as default};
