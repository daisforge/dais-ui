import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-BbZoaVv8.js";import{Tn as a,wn as o}from"./vendor-DmuD6Mrv.js";import{n as s,t as c}from"./TableCanvasContextMenu.stories-ClXWnzU9.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`context-menu`,children:`Context Menu`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.onHeaderContextMenu / onCellContextMenu / onHeaderContextMenuDropdown / onCellContextMenuDropdown`})}),`
`,(0,d.jsx)(t.p,{children:`Контекстное меню для заголовков колонок и ячеек.`}),`
`,(0,d.jsxs)(t.p,{children:[`Если список нужен по левому клику или наведению на конкретный элемент внутри ячейки (кнопка «три точки», кнопка действий), используйте проп `,(0,d.jsx)(t.code,{children:`dropdown`}),` на Canvas-элементе: раздел `,(0,d.jsx)(t.a,{href:`/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-dropdown--docs`,children:`Dropdown`}),`. Пункты и их асинхронная подгрузка там устроены похоже.`]}),`
`,(0,d.jsx)(t.p,{children:`В примере «Кастомные свойства Dropdown» откройте Controls, задайте «Ширина меню ПКМ, px» и нажмите правой кнопкой на ячейку Title. По умолчанию в этом примере задано 580 px. Для проверки границ попробуйте 600 и 96 px.`}),`
`,(0,d.jsx)(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Правый клик по заголовку колонки или ячейке открывает контекстное меню`}),`
`,(0,d.jsx)(t.li,{children:`Поддержка многоуровневых dropdown-меню (на основе компонента Dropdown)`}),`
`,(0,d.jsx)(t.li,{children:`Кастомизация пунктов меню в зависимости от контекста (колонка/ячейка)`}),`
`,(0,d.jsx)(t.li,{children:`Обработка выбора пунктов меню с передачей соответствующего контекста`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`варианты-использования`,children:`Варианты использования`}),`
`,(0,d.jsx)(t.h3,{id:`1-простой-обработчик-клика-без-меню`,children:`1. Простой обработчик клика (без меню)`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`onHeaderContextMenu`}),` — для заголовков колонок`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`onCellContextMenu`}),` — для ячеек таблицы`]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`2-dropdown-меню-расширенный-вариант`,children:`2. Dropdown-меню (расширенный вариант)`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`onHeaderContextMenuDropdown`}),` — для заголовков`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`onCellContextMenuDropdown`}),` — для ячеек`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`приоритет-вызова`,children:`Приоритет вызова`}),`
`,(0,d.jsx)(t.p,{children:`Если определены оба варианта (и обработчик, и dropdown):`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Сначала вызывается `,(0,d.jsx)(t.code,{children:`onHeaderContextMenu`}),` / `,(0,d.jsx)(t.code,{children:`onCellContextMenu`})]}),`
`,(0,d.jsx)(t.li,{children:`Затем происходит обработка dropdown-меню`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`конфигурация-dropdown`,children:`Конфигурация Dropdown`}),`
`,(0,d.jsx)(t.p,{children:`Для конфигурации dropdown-меню используются специальные пропсы, исключающие некоторые параметры стандартного Dropdown, которые управляются таблицей (например, позиционирование, триггеры и т.д.).`}),`
`,(0,d.jsx)(t.h2,{id:`асинхронная-подгрузка-пунктов`,children:`Асинхронная подгрузка пунктов`}),`
`,(0,d.jsx)(t.p,{children:`Когда пункты меню неизвестны заранее и подгружаются по правому клику. Запросом и его состоянием (загрузка / данные / ошибка) владеет потребитель — таблица только открывает меню и реактивно перечитывает пункты.`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`onOpen`}),` — вызывается при каждом открытии меню, в том числе повторном на той же ячейке; здесь потребитель стартует запрос и хранит своё состояние. Если задан, меню открывается даже при пустом результате `,(0,d.jsx)(t.code,{children:`getDropdownItems`}),`. В `,(0,d.jsx)(t.code,{children:`onOpen`}),` синхронно переводите состояние в загрузку и принимайте только ответ последнего запроса, иначе после действия над строкой меню покажет устаревший список.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`getDropdownItems`}),` — читается реактивно при отрисовке, пока меню открыто: во время загрузки верните скелетон-пункты, после — реальные. Меню обновляется само, без переоткрытия, когда меняется объект настроек меню. Побочных действий в `,(0,d.jsx)(t.code,{children:`getDropdownItems`}),` не делайте.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Индикатор загрузки — скелетон-пункты (через `,(0,d.jsx)(t.code,{children:`renderItem`}),`) или произвольный узел в `,(0,d.jsx)(t.code,{children:`beforeList`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Ошибка — узел в `,(0,d.jsx)(t.code,{children:`beforeList`}),` (например `,(0,d.jsx)(t.code,{children:`EmptyState`}),` с кнопкой повтора, вызывающей повторную загрузку).`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Пример со скелетонами, успешной загрузкой и ошибкой — в стори ниже.`}),`
`,(0,d.jsxs)(t.p,{children:[`Подробное описание API и типов доступно в разделе `,(0,d.jsx)(t.a,{href:`/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-contextmenu-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};