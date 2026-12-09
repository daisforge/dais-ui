import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-BbZoaVv8.js";import{Tn as a,wn as o}from"./vendor-DmuD6Mrv.js";import{n as s,t as c}from"./TableCanvas.filtering.stories-B8H87lGw.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`filtering`,children:`Filtering`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.filtering`})}),`
`,(0,d.jsx)(t.p,{children:`Фильтрация данных таблицы с поддержкой автоматического и ручного режимов.`}),`
`,(0,d.jsxs)(t.p,{children:[`Фильтр в шапке открывается под иконкой. При нехватке места справа список выравнивается по её правому краю. Автоматическая ширина списка составляет 120–300 px для XS, 120–380 px для S и 140–440 px для M. При достижении максимума длинные подписи переносятся. Ширину формы с `,(0,d.jsx)(t.code,{children:`customRender`}),` задаёт приложение. У публичного `,(0,d.jsx)(t.code,{children:`TableFilterSelect`}),` минимальная высота пункта по размерам строки составляет 24, 40 и 48 px. Галочка одиночного выбора в строке `,(0,d.jsx)(t.code,{children:`medium`}),` имеет размер 16 px.`]}),`
`,(0,d.jsx)(t.p,{children:`В примере Filtering Table откройте фильтр в заголовке Priority, чтобы увидеть перенос длинных подписей. Кнопка размера строки на панели меняет плотность таблицы. В примере Manual короткий список открывается у Priority, а поле ввода — у Title.`}),`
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
`,(0,d.jsxs)(t.p,{children:[`Если вы собираете свой список с `,(0,d.jsx)(t.code,{children:`TableFilterSelectListItem`}),` из `,(0,d.jsx)(t.code,{children:`@daisforge/ui/components/TableCanvas`}),`, пункт сам задаёт расстояние между иконкой или чекбоксом и подписью. Для строк `,(0,d.jsx)(t.code,{children:`small`}),` и `,(0,d.jsx)(t.code,{children:`medium`}),` это 6 px, для `,(0,d.jsx)(t.code,{children:`big`}),` — 8 px. Если раньше вы задавали иконке или чекбоксу `,(0,d.jsx)(t.code,{children:`marginRight`}),` для этого отступа, уберите его, иначе отступы сложатся.`]}),`
`,(0,d.jsx)(t.h3,{id:`custom`,children:`Custom`}),`
`,(0,d.jsxs)(t.p,{children:[`Полностью кастомный компонент фильтра через `,(0,d.jsx)(t.code,{children:`customRender`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`конфигурация-filteringconfig`,children:`Конфигурация FilteringConfig`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`state`})}),` `,(0,d.jsx)(t.code,{children:`[T, setState]`}),` — стейт фильтров (обязательный)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`manualFiltering`})}),` `,(0,d.jsx)(t.code,{children:`boolean`}),` — ручная фильтрация (данные не фильтруются таблицей)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`filtersInfo`})}),` `,(0,d.jsx)(t.code,{children:`Record<keyof T, { label, clearedValue }>`}),` — метки и дефолтные значения фильтров`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`sidebarConfig`})}),` `,(0,d.jsx)(t.code,{children:`{ order?, items }`}),` — конфигурация sidebar с фильтрами`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`chipStyle`})}),` `,(0,d.jsx)(t.code,{children:`(itemOrGroup, item) => CSSObject`}),` — кастомные стили для chip-элементов`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`renderGroupLabel`})}),` `,(0,d.jsx)(t.code,{children:`(group) => string`}),` — кастомный заголовок группы чипсов`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`renderChipLabel`})}),` `,(0,d.jsx)(t.code,{children:`(group, item) => string`}),` — кастомный текст чипса`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`кастомизация-чипсов`,children:`Кастомизация чипсов`}),`
`,(0,d.jsx)(t.h3,{id:`chipstyle`,children:`chipStyle`}),`
`,(0,d.jsx)(t.p,{children:`Позволяет динамически задавать стили для каждого чипа фильтра в зависимости от его типа и содержимого.`}),`
`,(0,d.jsx)(t.h3,{id:`rendergrouplabel`,children:`renderGroupLabel`}),`
`,(0,d.jsx)(t.p,{children:`Форматтер заголовка группы чипсов. Полезен для i18n или добавления счётчика выбранных элементов.`}),`
`,(0,d.jsx)(t.h3,{id:`renderchiplabel`,children:`renderChipLabel`}),`
`,(0,d.jsxs)(t.p,{children:[`Форматтер текста внутри чипса. Полезен при серверной пагинации, когда в стейте хранится только `,(0,d.jsx)(t.code,{children:`value`}),`, а `,(0,d.jsx)(t.code,{children:`label`}),` подставляется из кэша.`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`При `,(0,d.jsx)(t.code,{children:`manualFiltering: true`}),` таблица не фильтрует данные — ожидается внешняя логика (серверная)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`sidebarConfig`}),` позволяет добавлять глобальные фильтры, не привязанные к колонкам`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`filtersInfo`}),` задаёт лейблы и значения по умолчанию для каждого фильтра`]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-filtering-api--docs`,children:`Filtering API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};