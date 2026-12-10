import{j as n}from"./react-UEdzNlUe.js";import{e2 as t}from"./vendor-CZrWEE8O.js";import{M as c,S as l}from"./WithTooltip-KJL26V4Q-ykIPC0m4.js";import{B as o}from"./UsefulKnowledgeButton.stories-EMMqJMkv.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-CJcH1IIV.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./storySourceDoc-DI6d-aYW.js";import"./usefulKnowledgeStory-B5Ngc-hQ.js";import"./index-Dgmteq0e.js";import"./index-BFB8ouFt.js";import"./utils-B9ySzT77.js";import"./constants-l3qHCBZY.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./UsefulKnowledgeButton-CCi8QG40.js";import"./@salutejs/sdds-finai-DcpuUoX7.js";import"./@salutejs/plasma-icons-CnF5H68z.js";function i(s){const e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",ul:"ul",...t(),...s.components};return n.jsxs(n.Fragment,{children:[n.jsx(c,{of:o,name:"Docs"}),`
`,n.jsx(e.h1,{id:"usefulknowledgebutton",children:"UsefulKnowledgeButton"}),`
`,n.jsx(e.p,{children:"Кнопка «Полезно знать» открывает материалы сервиса для текущей страницы."}),`
`,n.jsx(e.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Появляется после подтверждения, что у сервиса есть контент по указанному идентификатору."}),`
`,n.jsx(e.li,{children:"Поддерживает обычный вид с подписью и компактный вид с лампочкой и подсказкой."}),`
`,n.jsxs(e.li,{children:["Построена на атомах sdds-finai: обычный вид — ",n.jsx(e.code,{children:"LinkButton"})," (",n.jsx(e.code,{children:'<a role="button">'}),", открывается и по Enter или пробелу), компактный — ",n.jsx(e.code,{children:"EmbedIconButton"})," (",n.jsx(e.code,{children:"<button>"}),"). Поэтому ",n.jsx(e.code,{children:"ref"})," имеет тип ",n.jsx(e.code,{children:"HTMLElement"}),"."]}),`
`,n.jsxs(e.li,{children:["Принимает HTML-атрибуты, в том числе ",n.jsx(e.code,{children:"disabled"}),", ",n.jsx(e.code,{children:"className"}),", ",n.jsx(e.code,{children:"style"}),", ",n.jsx(e.code,{children:"aria-label"})," и ",n.jsx(e.code,{children:"data-test-id"}),"."]}),`
`]}),`
`,n.jsx(e.h2,{id:"подключение",children:"Подключение"}),`
`,n.jsxs(e.p,{children:["Кнопка использует шину из ",n.jsx(e.code,{children:"EventBusProvider"}),", который микрофронт подключает в корне приложения. Отдельно оборачивать кнопку не нужно. Если провайдера нет, кнопка не показывается."]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.a,{href:"?path=/docs/utils-eventbus-docs--docs",children:"Как подключить EventBus в микрофронте"}),"."]}),`
`,n.jsxs(e.p,{children:["Передайте ",n.jsx(e.code,{children:"contentId"}),", согласованный с сервисом."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`<UsefulKnowledgeButton contentId="my-tasks-list" />
`})}),`
`,n.jsxs(e.p,{children:["Проп ",n.jsx(e.code,{children:"size"})," задаёт высоту кнопки."]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"s"})," — 40 px, размер по умолчанию."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"xs"})," — 32 px."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"xxs"})," — 24 px."]}),`
`]}),`
`,n.jsxs(e.p,{children:["Проп ",n.jsx(e.code,{children:"compact"})," оставляет лампочку с подсказкой."]}),`
`,n.jsxs(e.p,{children:["Пользовательский ",n.jsx(e.code,{children:"onClick"})," выполняется перед отправкой запроса на открытие. Вызовите ",n.jsx(e.code,{children:"event.preventDefault()"}),", чтобы отменить запрос."]}),`
`,n.jsx(e.h2,{id:"протокол-шины",children:"Протокол шины"}),`
`,n.jsxs(e.p,{children:["Канал — ",n.jsx(e.code,{children:"USEFUL_KNOWLEDGE"}),". Топик — ",n.jsx(e.code,{children:"USEFUL_KNOWLEDGE_SERVICE"}),"."]}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[`Кнопка подписывается на ответ и отправляет запрос на проверку контента.
`,n.jsx(e.code,{children:"{ action: 'CHECK_CONTENT', contentId }"})]}),`
`,n.jsxs(e.li,{children:["Сервис сообщает, есть ли контент. Кнопка появляется при ",n.jsx(e.code,{children:"exists: true"})," для того же ",n.jsx(e.code,{children:"contentId"}),`.
`,n.jsx(e.code,{children:"{ action: 'CONTENT_EXISTS', contentId, exists }"})]}),`
`,n.jsxs(e.li,{children:[`При нажатии кнопка запрашивает открытие контента.
`,n.jsx(e.code,{children:"{ action: 'OPEN_MODAL', contentId }"})]}),`
`]}),`
`,n.jsx(e.h2,{id:"типичные-композиции",children:"Типичные композиции"}),`
`,n.jsxs(e.p,{children:["Размещайте кнопку вместе с соседними действиями в ",n.jsx(e.code,{children:"Flow"}),". У правых блоков ",n.jsx(e.code,{children:"PageTitle"})," и ",n.jsx(e.code,{children:"BlockTitle"})," нет собственного межэлементного отступа. Если кнопке нужен дополнительный отступ, задайте его на отдельной обёртке и скройте её через ",n.jsx(e.code,{children:":empty"}),", чтобы она не занимала место без кнопки."]}),`
`,n.jsx(e.h3,{id:"pagetitle",children:"PageTitle"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`<PageTitle
  title="Мои задачи"
  rightSlot={({ buttonSize }) => (
    <Flow mainAxisGap={8}>
      <PageTitle.UsefulKnowledgeButton
        contentId="my-tasks-list"
        size={buttonSize}
      />
      <Button size={buttonSize}>Создать</Button>
    </Flow>
  )}
/>
`})}),`
`,n.jsx(e.h3,{id:"blocktitle",children:"BlockTitle"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`<BlockTitle
  title="Статистика"
  rightSlot={({ buttonSize }) => (
    <Flow mainAxisGap={8}>
      <BlockTitle.UsefulKnowledgeButton
        contentId="tasks-statistics"
        size={buttonSize}
      />
      <Button size={buttonSize}>Обновить</Button>
    </Flow>
  )}
/>
`})}),`
`,n.jsx(e.h3,{id:"filtersactions",children:"FiltersActions"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`<FiltersActions
  activeButtonsBlock={
    <Flow mainAxisGap={8}>
      <FiltersActions.UsefulKnowledgeButton contentId="tasks-filters" compact />
      <Button size="s">Применить</Button>
    </Flow>
  }
/>
`})}),`
`,n.jsxs(e.p,{children:["Описание пропсов — в разделе ",n.jsx(e.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-usefulknowledgebutton-api--docs",children:"API"}),"."]}),`
`,n.jsx(l,{})]})}function A(s={}){const{wrapper:e}={...t(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(i,{...s})}):i(s)}export{A as default};
