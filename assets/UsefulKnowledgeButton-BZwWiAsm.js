import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DdepsKkJ.js";import{Tn as a,wn as o}from"./vendor-DzpQI87D.js";import{n as s,t as c}from"./UsefulKnowledgeButton.stories-CFnlfOuk.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`usefulknowledgebutton`,children:`UsefulKnowledgeButton`}),`
`,(0,d.jsx)(t.p,{children:`Кнопка «Полезно знать» открывает материалы сервиса для текущей страницы.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Появляется после подтверждения, что у сервиса есть контент по указанному идентификатору.`}),`
`,(0,d.jsx)(t.li,{children:`Поддерживает обычный вид с подписью и компактный вид с лампочкой и подсказкой.`}),`
`,(0,d.jsxs)(t.li,{children:[`Построена на атомах sdds-finai: обычный вид — `,(0,d.jsx)(t.code,{children:`LinkButton`}),` (`,(0,d.jsx)(t.code,{children:`<a role="button">`}),`, открывается и по Enter или пробелу), компактный — `,(0,d.jsx)(t.code,{children:`EmbedIconButton`}),` (`,(0,d.jsx)(t.code,{children:`<button>`}),`). Поэтому `,(0,d.jsx)(t.code,{children:`ref`}),` имеет тип `,(0,d.jsx)(t.code,{children:`HTMLElement`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Принимает HTML-атрибуты, в том числе `,(0,d.jsx)(t.code,{children:`disabled`}),`, `,(0,d.jsx)(t.code,{children:`className`}),`, `,(0,d.jsx)(t.code,{children:`style`}),`, `,(0,d.jsx)(t.code,{children:`aria-label`}),` и `,(0,d.jsx)(t.code,{children:`data-test-id`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`подключение`,children:`Подключение`}),`
`,(0,d.jsxs)(t.p,{children:[`Кнопка использует шину из `,(0,d.jsx)(t.code,{children:`EventBusProvider`}),`, который микрофронт подключает в корне приложения. Отдельно оборачивать кнопку не нужно. Если провайдера нет, кнопка не показывается.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.a,{href:`?path=/docs/utils-eventbus-docs--docs`,children:`Как подключить EventBus в микрофронте`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Передайте `,(0,d.jsx)(t.code,{children:`contentId`}),`, согласованный с сервисом.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<UsefulKnowledgeButton contentId="my-tasks-list" />
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Проп `,(0,d.jsx)(t.code,{children:`size`}),` задаёт высоту кнопки.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`s`}),` — 40 px, размер по умолчанию.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`xs`}),` — 32 px.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`xxs`}),` — 24 px.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Проп `,(0,d.jsx)(t.code,{children:`compact`}),` оставляет лампочку с подсказкой.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Опциональные `,(0,d.jsx)(t.code,{children:`marginRight`}),` и `,(0,d.jsx)(t.code,{children:`marginLeft`}),` задают внешние боковые отступы. Числа задают отступ в пикселях, строки принимают CSS-значения. В обычном виде отступ получает `,(0,d.jsx)(t.code,{children:`LinkButton`}),`, в компактном — внутренняя обёртка `,(0,d.jsx)(t.code,{children:`Tooltip`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Пользовательский `,(0,d.jsx)(t.code,{children:`onClick`}),` выполняется перед отправкой запроса на открытие. Вызовите `,(0,d.jsx)(t.code,{children:`event.preventDefault()`}),`, чтобы отменить запрос.`]}),`
`,(0,d.jsx)(t.h2,{id:`протокол-шины`,children:`Протокол шины`}),`
`,(0,d.jsxs)(t.p,{children:[`Канал — `,(0,d.jsx)(t.code,{children:`USEFUL_KNOWLEDGE`}),`. Топик — `,(0,d.jsx)(t.code,{children:`USEFUL_KNOWLEDGE_SERVICE`}),`.`]}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Кнопка подписывается на ответ и отправляет запрос на проверку контента.
`,(0,d.jsx)(t.code,{children:`{ action: 'CHECK_CONTENT', contentId }`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Сервис сообщает, есть ли контент. Кнопка появляется при `,(0,d.jsx)(t.code,{children:`exists: true`}),` для того же `,(0,d.jsx)(t.code,{children:`contentId`}),`.
`,(0,d.jsx)(t.code,{children:`{ action: 'CONTENT_EXISTS', contentId, exists }`})]}),`
`,(0,d.jsxs)(t.li,{children:[`При нажатии кнопка запрашивает открытие контента.
`,(0,d.jsx)(t.code,{children:`{ action: 'OPEN_MODAL', contentId }`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`типичные-композиции`,children:`Типичные композиции`}),`
`,(0,d.jsxs)(t.p,{children:[`Для `,(0,d.jsx)(t.code,{children:`PageTitle`}),` и `,(0,d.jsx)(t.code,{children:`BlockTitle`}),` общий отступ между действиями задаёт `,(0,d.jsx)(t.code,{children:`Flow`}),`. Передайте `,(0,d.jsx)(t.code,{children:`marginRight={8}`}),`, чтобы добавить ещё 8 px справа от кнопки. Отступ исчезает вместе с кнопкой, если сервис не подтвердил наличие контента.`]}),`
`,(0,d.jsx)(t.h3,{id:`pagetitle`,children:`PageTitle`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<PageTitle
  title="Мои задачи"
  rightSlot={({ buttonSize }) => (
    <Flow mainAxisGap={8}>
      <PageTitle.UsefulKnowledgeButton
        contentId="my-tasks-list"
        size={buttonSize}
        marginRight={8}
      />
      <Button size={buttonSize}>Создать</Button>
    </Flow>
  )}
/>
`})}),`
`,(0,d.jsx)(t.h3,{id:`blocktitle`,children:`BlockTitle`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<BlockTitle
  title="Статистика"
  rightSlot={({ buttonSize }) => (
    <Flow mainAxisGap={8}>
      <BlockTitle.UsefulKnowledgeButton
        contentId="tasks-statistics"
        size={buttonSize}
        marginRight={8}
      />
      <Button size={buttonSize}>Обновить</Button>
    </Flow>
  )}
/>
`})}),`
`,(0,d.jsx)(t.h3,{id:`filtersactions`,children:`FiltersActions`}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`FiltersActions`}),` дополнительный отступ кнопки складывается со штатным отступом 8 px между действиями.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<FiltersActions
  activeButtonsBlock={
    <>
      <FiltersActions.UsefulKnowledgeButton
        contentId="tasks-filters"
        compact
        marginRight={8}
      />
      <Button size="s">Применить</Button>
    </>
  }
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Описание пропсов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-usefulknowledgebutton-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};