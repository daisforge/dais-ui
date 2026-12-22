import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DCyYL5AQ.js";import{vi as a,yi as o}from"./vendor-BkL9tTI9.js";import{n as s,t as c}from"./TableTabs.stories-Qgu1nXBm.js";function l(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`tabletabs`,children:`TableTabs`}),`
`,(0,d.jsxs)(t.p,{children:[`Компонент для организации нескольких таблиц (или произвольного контента) в табах. Работает как с `,(0,d.jsx)(t.code,{children:`Table`}),`, так и с `,(0,d.jsx)(t.code,{children:`TableCanvas`}),` — или с обоими одновременно.`]}),`
`,(0,d.jsx)(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Единый контекст табов для `,(0,d.jsx)(t.code,{children:`Table`}),` и `,(0,d.jsx)(t.code,{children:`TableCanvas`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Поддержка контролируемого и неконтролируемого режимов (`,(0,d.jsx)(t.code,{children:`activeTabIdState`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомные табы через `,(0,d.jsx)(t.code,{children:`custom`}),` поле`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`TabPanel`}),` с возможностью unmount/hide при переключении`]}),`
`,(0,d.jsxs)(t.li,{children:[`Автоматическое скрытие скругления `,(0,d.jsx)(t.code,{children:`ControlBlock`}),` у таблиц внутри табов`]}),`
`,(0,d.jsxs)(t.li,{children:[`Опциональное ограничение ширины контейнера табов (`,(0,d.jsx)(t.code,{children:`tabsContainerOptions.maxWidth`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Класс и инлайн-стили контейнера табов и панелей — `,(0,d.jsx)(t.code,{children:`tabsAndPanelsContainerClassName`}),` и `,(0,d.jsx)(t.code,{children:`tabsAndPanelsContainerStyle`}),`. Проп `,(0,d.jsx)(t.code,{children:`tabsAndPanelsContainerCss`}),` устарел и будет удалён в следующей major-версии`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`использование`,children:`Использование`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { TableTabs } from '@daisforge/ui/components/TableTabs';
`})}),`
`,(0,d.jsx)(t.p,{children:`Или из корневого экспорта:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { TableTabs } from '@daisforge/ui';
`})}),`
`,(0,d.jsx)(t.h2,{id:`базовый-пример`,children:`Базовый пример`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const [activeTabId, setActiveTabId] = useState('tab1');

<TableTabs
  activeTabIdState={[activeTabId, setActiveTabId]}
  tabs={[
    { tabId: 'tab1', label: 'Первый таб' },
    { tabId: 'tab2', label: 'Второй таб' },
  ]}
>
  <TableTabs.TabPanel tabId="tab1">
    <Table tableConfig={...} columnConfig={...} rows={...} />
  </TableTabs.TabPanel>
  <TableTabs.TabPanel tabId="tab2">
    <TableCanvas tableConfig={...} columnConfig={...} rows={...} />
  </TableTabs.TabPanel>
</TableTabs>
`})}),`
`,(0,d.jsx)(t.h2,{id:`размер`,children:`Размер`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`size`}),` задаёт размер табов: `,(0,d.jsx)(t.code,{children:`m`}),`, `,(0,d.jsx)(t.code,{children:`s`}),` или `,(0,d.jsx)(t.code,{children:`xs`}),`. На `,(0,d.jsx)(t.code,{children:`xs`}),` уменьшаются и сами вкладки, и кнопка сворачивания над ними. Удобно вместе с `,(0,d.jsx)(t.code,{children:`controlBlock.size: 'xs'`}),` у таблицы внутри.`]}),`
`,(0,d.jsx)(t.h2,{id:`слот-справа`,children:`Слот справа`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`rightSlot`}),` рисует свой контент справа от ряда табов: бейдж, кнопку, статус и подобное.`]}),`
`,(0,d.jsx)(t.h2,{id:`сворачивание-над-табами`,children:`Сворачивание над табами`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`collapsing`}),` добавляет над табами строку с кнопкой свернуть и развернуть таблицу. У неё свой `,(0,d.jsx)(t.code,{children:`rightSlot`}),` под контент справа от кнопки.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TableTabs
  size="xs"
  rightSlot={<Badge text="Online" />}
  collapsing={{
    enabled: true,
    collapseText: 'Свернуть таблицу',
    expandText: 'Развернуть таблицу',
    rightSlot: <Badge view="warning" text="3 новых" />,
  }}
  tabs={[
    { tabId: 'tab1', label: 'Основная' },
    { tabId: 'tab2', label: 'Архив' },
  ]}
>
  ...
</TableTabs>
`})}),`
`,(0,d.jsx)(t.h2,{id:`tabpanel`,children:`TabPanel`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`TableTabs.TabPanel`}),` — дочерний компонент для содержимого каждого таба.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`tabId`}),` — идентификатор таба (должен совпадать с `,(0,d.jsx)(t.code,{children:`tabId`}),` в массиве `,(0,d.jsx)(t.code,{children:`tabs`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`unmountOnClose`}),` — если `,(0,d.jsx)(t.code,{children:`true`}),` (по умолчанию), контент размонтируется при переключении. Если `,(0,d.jsx)(t.code,{children:`false`}),` — скрывается через `,(0,d.jsx)(t.code,{children:`display: none`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};