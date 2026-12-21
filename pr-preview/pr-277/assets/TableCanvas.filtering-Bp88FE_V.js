import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DCyYL5AQ.js";import{vi as a,yi as o}from"./vendor-BkL9tTI9.js";import{n as s,t as c}from"./TableCanvas.filtering.stories-CUOG59P2.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`filtering`,children:`Filtering`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.filtering`})}),`
`,(0,d.jsx)(t.p,{children:`Фильтрация данных таблицы с поддержкой автоматического и ручного режимов.`}),`
`,(0,d.jsxs)(t.p,{children:[`Фильтр в шапке открывается под иконкой. При нехватке места справа список выравнивается по её правому краю. Автоматическая ширина списка составляет 120–300 px для XS, 120–380 px для S и 140–440 px для M. При достижении максимума длинные подписи переносятся. Ширину формы с `,(0,d.jsx)(t.code,{children:`customRender`}),` задаёт приложение. У публичного `,(0,d.jsx)(t.code,{children:`TableFilterSelect`}),` минимальная высота пункта по размерам строки составляет 24, 40 и 48 px. Галочка одиночного выбора в строке `,(0,d.jsx)(t.code,{children:`medium`}),` имеет размер 16 px.`]}),`
`,(0,d.jsx)(t.p,{children:`В примере Filtering Table откройте фильтр в заголовке Priority, чтобы увидеть перенос длинных подписей. В столбце Issue Type над вариантами находятся поиск, подсказка и массовый выбор, а под ними — действия «Сбросить выбор» и «Закрыть». Кнопка размера строки на панели меняет плотность таблицы. В примере Manual короткий список открывается у Priority, а поле ввода — у Title.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Три типа фильтров: `,(0,d.jsx)(t.code,{children:`input`}),`, `,(0,d.jsx)(t.code,{children:`select`}),`, `,(0,d.jsx)(t.code,{children:`custom`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Автоматическая фильтрация по умолчанию, ручная через `,(0,d.jsx)(t.code,{children:`manualFiltering: true`})]}),`
`,(0,d.jsx)(t.li,{children:`Отображение активных фильтров в виде chip-элементов`}),`
`,(0,d.jsx)(t.li,{children:`Поддержка фильтрации через sidebar с настройкой порядка и глобальных фильтров`}),`
`,(0,d.jsx)(t.li,{children:`Кастомизация chip-стилей и лейблов`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`типы-фильтров`,children:`Типы фильтров`}),`
`,(0,d.jsx)(t.h3,{id:`input`,children:`Input`}),`
`,(0,d.jsxs)(t.p,{children:[`Текстовый фильтр с режимами: `,(0,d.jsx)(t.code,{children:`'includes'`}),`, `,(0,d.jsx)(t.code,{children:`'startWith'`}),`, `,(0,d.jsx)(t.code,{children:`'equal'`}),` или кастомная функция.`]}),`
`,(0,d.jsx)(t.h3,{id:`select`,children:`Select`}),`
`,(0,d.jsxs)(t.p,{children:[`Фильтр выбором из списка. Поддержка одиночного (`,(0,d.jsx)(t.code,{children:`'single'`}),`) и множественного (`,(0,d.jsx)(t.code,{children:`'multiple'`}),`) выбора. В заголовке таблицы список сохраняет ширину при вводе и очистке поискового запроса. При следующем открытии ширина снова определяется по содержимому.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В режиме `,(0,d.jsx)(t.code,{children:`listControls: 'slots'`}),` без слотов видны только варианты. Аргумент `,(0,d.jsx)(t.code,{children:`beforeList`}),` содержит готовые `,(0,d.jsx)(t.code,{children:`search`}),` и `,(0,d.jsx)(t.code,{children:`selectAll`}),`. Верните нужные элементы в любом порядке, при желании добавьте свой JSX. Нижний блок подключается отдельно через `,(0,d.jsx)(t.code,{children:`afterList`}),`. У самого `,(0,d.jsx)(t.code,{children:`TableFilterSelect`}),` верхний слот принимает как JSX, так и функцию с теми же элементами.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.a,{href:`?path=/story/organisms-tablecanvas-filtering--filter-slots`,children:`примере «Слоты фильтра»`}),` выберите верхний блок и нижнюю кнопку в Controls, затем откройте фильтр «Город». Исходный код примера доступен в блоке истории ниже. В `,(0,d.jsx)(t.a,{href:`?path=/story/organisms-tablecanvas-filtering--filtering-table`,children:`Filtering Table`}),` обычный Issue Type применяет значения сразу, а Issue Type (custom render) показывает черновик с кнопками «Отменить» и «Применить».`]}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию поиск закреплён над списком. Под ним вместе прокручиваются `,(0,d.jsx)(t.code,{children:`beforeList`}),`, «Выбрать всё», варианты и `,(0,d.jsx)(t.code,{children:`afterList`}),`. В режиме `,(0,d.jsx)(t.code,{children:`slots`}),` закреплены оба слота, прокручиваются только варианты. `,(0,d.jsx)(t.code,{children:`listMaxHeight`}),` по умолчанию равен 360 px. В режиме `,(0,d.jsx)(t.code,{children:`slots`}),` таблица оставляет место минимум для одной строки, даже когда слоты занимают весь лимит. Подбирайте высоту содержимого слотов с учётом доступного места в окне. Сайдбар использует собственные элементы поиска и выбора.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Обе конфигурации ниже можно использовать в `,(0,d.jsx)(t.code,{children:`filtering`}),` колонки. Первая сохраняет штатный поиск и общую прокрутку. Вторая закрепляет поиск, «Выбрать всё» и кнопку «Готово».`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import type { ColumnConfig } from '@daisforge/ui/components/TableCanvas';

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
    options: ['Москва', 'Самара', 'Казань'].map((city) => ({
      value: city,
      text: city,
    })),
  },
} satisfies CityFilter;

const pinnedCityFilter = {
  ...cityFilter,
  listControls: 'slots',
  beforeList: ({ search, selectAll }) => (
    <>
      {search}
      {selectAll}
    </>
  ),
  afterList: ({ setPopoverIsOpen }) => (
    <button type="button" onClick={() => setPopoverIsOpen(false)}>
      Готово
    </button>
  ),
} satisfies CityFilter;
`})}),`
`,(0,d.jsx)(t.p,{children:`«Выбрать всё» появляется при двух и более видимых вариантах и переключает весь исходный набор.`}),`
`,(0,d.jsxs)(t.p,{children:[`В режиме `,(0,d.jsx)(t.code,{children:`multiple`}),` при отсутствующем ключе меню показывает пустой выбор. Открытие меню сохраняет состояние приложения. Пользовательский предикат `,(0,d.jsx)(t.code,{children:`filteringType`}),` получает исходное значение, включая `,(0,d.jsx)(t.code,{children:`undefined`}),` при отсутствующем ключе. Для прямого использования `,(0,d.jsx)(t.code,{children:`TableFilterSelect`}),` передайте `,(0,d.jsx)(t.code,{children:`value={[]}`}),` при пустом выборе.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Индикатор в заголовке сравнивает набор выбранных значений с очищенным. Без пользовательского предиката пустой массив и отсутствующее значение равнозначны. При пользовательском `,(0,d.jsx)(t.code,{children:`filteringType`}),` значения `,(0,d.jsx)(t.code,{children:`undefined`}),` и `,(0,d.jsx)(t.code,{children:`[]`}),` различаются и для индикатора. Если пустой массив означает сброс, задайте `,(0,d.jsx)(t.code,{children:`clearedValue: []`}),`. Tab переводит фокус на «Выбрать всё» и список, стрелки перемещают фокус между вариантами, Enter и пробел выбирают вариант.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если вы собираете свой список с `,(0,d.jsx)(t.code,{children:`TableFilterSelectListItem`}),` из `,(0,d.jsx)(t.code,{children:`@daisforge/ui/components/TableCanvas`}),`, пункт сам задаёт расстояние между иконкой или чекбоксом и подписью. Для строк `,(0,d.jsx)(t.code,{children:`small`}),` и `,(0,d.jsx)(t.code,{children:`medium`}),` это 6 px, для `,(0,d.jsx)(t.code,{children:`big`}),` — 8 px. Если раньше вы задавали иконке или чекбоксу `,(0,d.jsx)(t.code,{children:`marginRight`}),` для этого отступа, уберите его, иначе отступы сложатся. Проп `,(0,d.jsx)(t.code,{children:`$css`}),` у `,(0,d.jsx)(t.code,{children:`TableFilterSelectListItem`}),` устарел — используйте `,(0,d.jsx)(t.code,{children:`className`}),` или `,(0,d.jsx)(t.code,{children:`style`}),`; `,(0,d.jsx)(t.code,{children:`$css`}),` будет удалён в следующей major-версии.`]}),`
`,(0,d.jsx)(t.h3,{id:`custom`,children:`Custom`}),`
`,(0,d.jsxs)(t.p,{children:[`Полностью кастомный компонент фильтра через `,(0,d.jsx)(t.code,{children:`customRender`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`конфигурация-filteringconfig`,children:`Конфигурация FilteringConfig`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`state`})}),` `,(0,d.jsx)(t.code,{children:`[T, setState]`}),` — стейт фильтров (обязательный)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`manualFiltering`})}),` `,(0,d.jsx)(t.code,{children:`boolean`}),` — ручная фильтрация (данные не фильтруются таблицей)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`filtersInfo`})}),` `,(0,d.jsx)(t.code,{children:`Record<keyof T, { label, clearedValue }>`}),` — метки и дефолтные значения фильтров`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`sidebarConfig`})}),` `,(0,d.jsx)(t.code,{children:`{ order?, items }`}),` — конфигурация sidebar с фильтрами`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`chipPresentation`})}),` `,(0,d.jsx)(t.code,{children:`'compact' | 'legacy'`}),` — компактный чип на поле (по умолчанию) или отдельные чипы видимых значений`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`chipOptions`})}),` — редактор и подпись чипа по ключу состояния фильтра. Для фильтра колонки это `,(0,d.jsx)(t.code,{children:`keyInFilterState`}),` или ключ самой колонки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`chipClassName`})}),` `,(0,d.jsx)(t.code,{children:`(itemOrGroup, item) => string | undefined`}),` — класс chip-элемента`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`chipStyle`})}),` `,(0,d.jsx)(t.code,{children:`(itemOrGroup, item) => CSSObject`}),` — кастомные стили для chip-элементов. `,(0,d.jsx)(t.strong,{children:`Устарел`}),`: используйте `,(0,d.jsx)(t.code,{children:`chipClassName`}),`, будет удалён в следующей major-версии`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`renderGroupLabel`})}),` `,(0,d.jsx)(t.code,{children:`(group) => string`}),` — кастомный заголовок группы чипсов`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`renderChipLabel`})}),` `,(0,d.jsx)(t.code,{children:`(group, item) => string`}),` — кастомный текст чипса`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`редактирование-применённых-фильтров`,children:`Редактирование применённых фильтров`}),`
`,(0,d.jsxs)(t.p,{children:[`В истории `,(0,d.jsx)(t.a,{href:`?path=/story/organisms-tablecanvas-filtering--editable-filter-chips`,children:`«Редактируемые чипы фильтров»`}),` поиск и фильтры работают на одном списке заявок. В примере есть фильтр по тексту, города с поиском и массовым выбором, стандартные списки одиночного выбора для приоритета и статуса и флаг «Только активные» на `,(0,d.jsx)(t.code,{children:`Checkbox`}),` через `,(0,d.jsx)(t.code,{children:`customRender`}),`. Таблицу можно развернуть в полноэкранный режим. Код примера доступен в Show code.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для фильтра со списком вариантов чип одного значения использует его подпись, а чип нескольких значений показывает название фильтра и счётчик. Крестик применяет `,(0,d.jsx)(t.code,{children:`clearedValue`}),` для всего поля. Редактор колонки доступен из чипа и шапки с одними настройками. Доступны поиск, слоты и `,(0,d.jsx)(t.code,{children:`customRender`}),`. Встроенный список закрывается после снятия последнего значения. Если вы очистили текстовый фильтр во время ввода, редактор остаётся открыт до закрытия, чтобы вы могли продолжить ввод.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В режиме `,(0,d.jsx)(t.code,{children:`compact`}),` тело чипа открывает редактор из `,(0,d.jsx)(t.code,{children:`filtering.chipOptions[key].editor`}),`, если передана функция. `,(0,d.jsx)(t.code,{children:`editor: false`}),` отключает открытие, сохраняя сброс. Без переопределения открывается редактор колонки. У глобального фильтра без колонки и без своего редактора доступен сброс.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`compact`}),` при двух и более видимых активных чипах в конце ряда появляется серый чип «Сбросить фильтры». Чип со счётчиком считается одним.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В режиме `,(0,d.jsx)(t.code,{children:`legacy`}),` чипы показывают отдельные видимые значения. Клик по значению удаляет его из группы.`]}),`
`,(0,d.jsx)(t.p,{children:`Поповер колонки получает применённое значение. Кастомный редактор отвечает за свой черновик и вызывает setter только при применении. При закрытии без применения чип остаётся прежним. Настройки и черновик сайдбара остаются в редакторе сайдбара.`}),`
`,(0,d.jsx)(t.h2,{id:`кастомизация-чипсов`,children:`Кастомизация чипсов`}),`
`,(0,d.jsx)(t.h3,{id:`chipclassname`,children:`chipClassName`}),`
`,(0,d.jsxs)(t.p,{children:[`Возвращает класс чипа. Аргументы и элемент — те же, что у `,(0,d.jsx)(t.code,{children:`chipStyle`}),`: класс добавляется вместе с `,(0,d.jsx)(t.code,{children:`listOfFiltersClassNames.chip`}),`. Собственные стили чипа перекрывайте селектором специфичнее одного класса, например `,(0,d.jsx)(t.code,{children:`.list-of-filters__chip.my-chip`}),`.`]}),`
`,(0,d.jsx)(t.h3,{id:`chipstyle`,children:`chipStyle`}),`
`,(0,d.jsxs)(t.p,{children:[`Проп устарел — используйте `,(0,d.jsx)(t.code,{children:`chipClassName`}),`; `,(0,d.jsx)(t.code,{children:`chipStyle`}),` будет удалён в следующей major-версии.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`compact`}),` стиль применяется к чипу всего поля. Для группы `,(0,d.jsx)(t.code,{children:`chipStyle`}),` получает группу и её первое выбранное значение. В `,(0,d.jsx)(t.code,{children:`legacy`}),` он получает группу и очередное отображаемое значение. Для самостоятельного `,(0,d.jsx)(t.code,{children:`Item`}),` в любом режиме первый аргумент — этот элемент, второй — `,(0,d.jsx)(t.code,{children:`undefined`}),`.`]}),`
`,(0,d.jsx)(t.h3,{id:`rendergrouplabel`,children:`renderGroupLabel`}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`compact`}),` форматирует название группы в чипе с несколькими выбранными вариантами из списка. Число выбранных вариантов выводится отдельно. В `,(0,d.jsx)(t.code,{children:`legacy`}),` форматирует заголовок группы.`]}),`
`,(0,d.jsx)(t.h3,{id:`renderchiplabel`,children:`renderChipLabel`}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`compact`}),` форматирует подпись одиночного значения. В `,(0,d.jsx)(t.code,{children:`legacy`}),` форматирует подпись каждого значения, в том числе в подсказке для скрытых значений группы. Для самостоятельного элемента первый аргумент — `,(0,d.jsx)(t.code,{children:`null`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`compact`}),` подпись из `,(0,d.jsx)(t.code,{children:`filtering.chipOptions[key].renderLabel`}),` имеет приоритет над обоими форматтерами. В `,(0,d.jsx)(t.code,{children:`legacy`}),` используются форматтеры списка.`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`При `,(0,d.jsx)(t.code,{children:`manualFiltering: true`}),` таблица не фильтрует данные — ожидается внешняя логика (серверная)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`sidebarConfig`}),` позволяет добавлять глобальные фильтры, не привязанные к колонкам`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`filtersInfo`}),` задаёт лейблы и значения по умолчанию для каждого фильтра`]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-filtering-api--docs`,children:`Filtering API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};