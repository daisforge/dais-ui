import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-CuDsc-c9.js";import{Tn as a,wn as o}from"./vendor-ByV3uNCx.js";import{n as s,t as c}from"./Table.sidebar.stories-DHfDWWz-.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`sidebar-tablecanvas`,children:`Sidebar (TableCanvas)`}),`
`,(0,d.jsxs)(t.p,{children:[`Боковые панели таблицы с независимыми вкладками и произвольным React-контентом. Левая панель задаётся через `,(0,d.jsx)(t.code,{children:`tableConfig.leftSidebarConfig`}),`, правая — через `,(0,d.jsx)(t.code,{children:`tableConfig.rightSidebarConfig`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Пользовательские вкладки с обеих сторон: навигация, сведения, дополнительные действия.`}),`
`,(0,d.jsx)(t.li,{children:`Встроенные настройки таблицы, колонок и фильтров в правой панели.`}),`
`,(0,d.jsx)(t.li,{children:`Независимое управление открытием и активной вкладкой каждой панели.`}),`
`,(0,d.jsxs)(t.li,{children:[`Динамическая ширина в пикселях, CSS-единицах, процентах и `,(0,d.jsx)(t.code,{children:`calc()`}),`.`]}),`
`,(0,d.jsx)(t.li,{children:`Разная ширина панели для разных вкладок.`}),`
`,(0,d.jsxs)(t.li,{children:[`Совместимость правой панели с `,(0,d.jsx)(t.code,{children:`tableConfig.sidebarConfig`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`левая-и-правая-панели`,children:`Левая и правая панели`}),`
`,(0,d.jsx)(t.p,{children:`Настройки пользовательских вкладок, ширины и открытия одинаковы для обеих сторон. Панелями можно управлять независимо.`}),`
`,(0,d.jsxs)(t.p,{children:[`Слева доступны пользовательские вкладки. Справа дополнительно поддерживается `,(0,d.jsx)(t.code,{children:`defaultTabs`}),` для встроенных настроек таблицы, колонок и фильтров. Обе панели могут быть открыты одновременно на разных вкладках.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для правой панели `,(0,d.jsx)(t.code,{children:`sidebarConfig`}),` поддерживается как алиас `,(0,d.jsx)(t.code,{children:`rightSidebarConfig`}),`. Если переданы оба имени, используется `,(0,d.jsx)(t.code,{children:`rightSidebarConfig`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`пользовательские-вкладки`,children:`Пользовательские вкладки`}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`customTabs`}),` передайте вкладки с уникальным `,(0,d.jsx)(t.code,{children:`id`}),`, текстом подсказки `,(0,d.jsx)(t.code,{children:`label`}),`, иконкой `,(0,d.jsx)(t.code,{children:`icon`}),` и содержимым `,(0,d.jsx)(t.code,{children:`content: ReactNode`}),`. На полоске вкладок показывается иконка. `,(0,d.jsx)(t.code,{children:`title`}),` задаёт заголовок открытого контента; если его нет, используется `,(0,d.jsx)(t.code,{children:`label`}),`. `,(0,d.jsx)(t.code,{children:`titleRightSlot`}),` добавляет элемент справа от заголовка. `,(0,d.jsx)(t.code,{children:`domMetadata`}),` позволяет добавить data-атрибуты и классы для тестирования и аналитики.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Тип пользовательской вкладки импортируется как `,(0,d.jsx)(t.code,{children:`TableCanvasSidebarTab`}),` из `,(0,d.jsx)(t.code,{children:`@daisforge/ui/components/TableCanvas`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`showInSidebar: false`}),` скрывает вкладку. Через `,(0,d.jsx)(t.code,{children:`customTabsOrder`}),` можно изменить порядок пользовательских вкладок. Клик по вкладке открывает её; повторный клик по активной вкладке или крестик закрывает соответствующую панель. `,(0,d.jsx)(t.code,{children:`enabled: false`}),` отключает интерфейс панели.`]}),`
`,(0,d.jsx)(t.h2,{id:`встроенные-настройки-справа`,children:`Встроенные настройки справа`}),`
`,(0,d.jsx)(t.p,{children:`Настройки открываются одной кнопкой-шестерёнкой. Внутри доступны разделы:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Общие настройки`}),` (`,(0,d.jsx)(t.code,{children:`tableSettings`}),`) — итоговые строки, выбор строк и пользовательские возможности из ControlBlock. `,(0,d.jsx)(t.code,{children:`customGeneralSettingsSlot`}),` добавляет контент после общих настроек.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Колонки`}),` (`,(0,d.jsx)(t.code,{children:`columns`}),`) — видимость, порядок и закрепление колонок. Доступен при включённом `,(0,d.jsx)(t.code,{children:`columnsControl`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Фильтры`}),` (`,(0,d.jsx)(t.code,{children:`filtering`}),`) — управление фильтрацией данных. Доступен при включённом `,(0,d.jsx)(t.code,{children:`filtering`}),`.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Через `,(0,d.jsx)(t.code,{children:`defaultTabs`}),` можно переопределить подпись `,(0,d.jsx)(t.code,{children:`label`}),`, заголовок `,(0,d.jsx)(t.code,{children:`title`}),`, слот `,(0,d.jsx)(t.code,{children:`titleRightSlot`}),`, метаданные `,(0,d.jsx)(t.code,{children:`domMetadata`}),` и видимость `,(0,d.jsx)(t.code,{children:`showInSidebar`}),`. Для `,(0,d.jsx)(t.code,{children:`tableSettings`}),` также доступны `,(0,d.jsx)(t.code,{children:`customGeneralSettingsSlot`}),` и `,(0,d.jsx)(t.code,{children:`iconTooltipText`}),` — тултип кнопки-шестерёнки.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Чтобы убрать все встроенные вкладки, передайте `,(0,d.jsx)(t.code,{children:`showInSidebar: false`}),` для каждого ID: `,(0,d.jsx)(t.code,{children:`tableSettings`}),`, `,(0,d.jsx)(t.code,{children:`columns`}),` и `,(0,d.jsx)(t.code,{children:`filtering`}),`. Пустой массив `,(0,d.jsx)(t.code,{children:`defaultTabs`}),` не отключает автоматически появляющиеся настройки.`]}),`
`,(0,d.jsx)(t.h2,{id:`управление-открытием-и-вкладкой`,children:`Управление открытием и вкладкой`}),`
`,(0,d.jsx)(t.p,{children:`По умолчанию каждая панель закрыта. Можно задать начальное открытие и вкладку или управлять ими из своего компонента.`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`defaultOpen`}),` открывает панель при первом рендере.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`defaultActiveTabId`}),` выбирает начальную вкладку. Если её нет или она скрыта, используется первая доступная.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`openState: [open, setOpen]`}),` управляет открытием извне; при его наличии `,(0,d.jsx)(t.code,{children:`defaultOpen`}),` игнорируется.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`activeTabState: [activeTabId, setActiveTabId]`}),` управляет активной вкладкой извне; при его наличии `,(0,d.jsx)(t.code,{children:`defaultActiveTabId`}),` игнорируется.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`onActiveTabChange(id, tab)`}),` сообщает о выборе вкладки. При закрытии `,(0,d.jsx)(t.code,{children:`id`}),` равен `,(0,d.jsx)(t.code,{children:`null`}),`.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для внешнего открытия конкретной вкладки передайте `,(0,d.jsx)(t.code,{children:`openState`}),` и `,(0,d.jsx)(t.code,{children:`activeTabState`}),`, затем установите нужный ID и `,(0,d.jsx)(t.code,{children:`open: true`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ширина`,children:`Ширина`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`width`}),` задаёт ширину контента без полоски вкладок 44px. Слева ширина контента по умолчанию 300px, справа — 400px; целиком открытые панели занимают 344px и 444px соответственно.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Число означает пиксели; строка позволяет задать CSS-размер: `,(0,d.jsx)(t.code,{children:`'320px'`}),`, `,(0,d.jsx)(t.code,{children:`'25%'`}),`, `,(0,d.jsx)(t.code,{children:`'calc(20% + 40px)'`}),`. Проценты считаются от общей ширины рабочей области TableCanvas. Изменение `,(0,d.jsx)(t.code,{children:`width`}),` обновляет размер открытой панели; переход анимируется за 0.5 секунды.`]}),`
`,(0,d.jsxs)(t.p,{children:[`У отдельной вкладки нет собственного `,(0,d.jsx)(t.code,{children:`width`}),`. Для разных размеров вкладок меняйте ширину панели по ID в `,(0,d.jsx)(t.code,{children:`onActiveTabChange`}),`. При `,(0,d.jsx)(t.code,{children:`null`}),` оставляйте прежний размер. Примеры ниже показывают 300px слева и 400px справа для вкладки «Отчёты», а для «Книги» — 35%.`]}),`
`,(0,d.jsx)(t.p,{children:`На узком контейнере с левой или обеими панелями их контент сжимается, оставляя место для данных; полоски вкладок сохраняют ширину 44px. Если задана только правая панель, её ширина не сжимается.`}),`
`,(0,d.jsx)(t.h2,{id:`хуки-внутри-контента`,children:`Хуки внутри контента`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import {
  useLeftSidebar,
  useRightSidebar,
  useSidebar,
} from '@daisforge/ui/components/TableCanvas';
`})}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`useLeftSidebar()`}),` возвращает `,(0,d.jsx)(t.code,{children:`isOpen`}),`, `,(0,d.jsx)(t.code,{children:`width: string | number`}),` и `,(0,d.jsx)(t.code,{children:`toggle()`}),`. Шириной слева управляет `,(0,d.jsx)(t.code,{children:`leftSidebarConfig.width`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`useRightSidebar()`}),` и его алиас `,(0,d.jsx)(t.code,{children:`useSidebar()`}),` возвращают `,(0,d.jsx)(t.code,{children:`isOpen`}),`, `,(0,d.jsx)(t.code,{children:`width: number`}),`, `,(0,d.jsx)(t.code,{children:`toggle()`}),` и `,(0,d.jsx)(t.code,{children:`setWidth(number)`}),`. Если ширина не задана через `,(0,d.jsx)(t.code,{children:`rightSidebarConfig.width`}),`, её можно менять вызовом `,(0,d.jsx)(t.code,{children:`setWidth(number)`}),`; по умолчанию она равна 400px. Ширина из конфига имеет приоритет.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Используйте эти хуки в компонентах, переданных в `,(0,d.jsx)(t.code,{children:`content`}),` вкладки. `,(0,d.jsx)(t.code,{children:`useLeftSidebar`}),` и `,(0,d.jsx)(t.code,{children:`useRightSidebar`}),` также доступны из `,(0,d.jsx)(t.code,{children:`@daisforge/ui`}),`. Для TableCanvas импортируйте `,(0,d.jsx)(t.code,{children:`useSidebar`}),` из `,(0,d.jsx)(t.code,{children:`@daisforge/ui/components/TableCanvas`}),`: `,(0,d.jsx)(t.code,{children:`useSidebar`}),` из корневого `,(0,d.jsx)(t.code,{children:`@daisforge/ui`}),` относится к компоненту `,(0,d.jsx)(t.code,{children:`Table`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsx)(t.p,{children:`Панели отображаются в режиме строк. При сворачивании таблицы они скрываются и исключаются из фокуса; размеры и выбранные вкладки сохраняются до разворачивания. Поддерживаются полноэкранный режим и совместная работа с нижней панелью BottomSheet.`}),`
`,(0,d.jsx)(t.p,{children:`Открытие любой Sidebar автоматически сворачивает панель массовых действий. Она автоматически разворачивается после закрытия всех Sidebar. Ручное сворачивание и разворачивание остаются доступными.`}),`
`,(0,d.jsxs)(t.p,{children:[`Нижняя панель и совместный пример со сворачиванием, пагинацией и другими возможностями — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-bottomsheet--docs`,children:`BottomSheet`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`примеры`,children:`Примеры`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`С кастомной вкладкой`}),` — информация о строках и текущем выделении в правой панели.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Открыт по умолчанию`}),` — начальная пользовательская вкладка.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Внешнее управление активной вкладкой`}),` — открытие выбранной вкладки и закрытие панели кнопками.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Колбэк активной вкладки`}),` — текущая вкладка по уведомлениям панели.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Левая панель`}),` — пользовательская навигация с поиском, управлением открытием и шириной по ID вкладки.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Правая панель`}),` — пользовательский контент с разной шириной вкладок и отключёнными встроенными настройками.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-sidebar-api--docs`,children:`Sidebar API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};