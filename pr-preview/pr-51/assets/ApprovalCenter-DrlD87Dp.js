import{j as e}from"./react-UEdzNlUe.js";import{e2 as s}from"./vendor-CZrWEE8O.js";import{M as c,S as o}from"./WithTooltip-KJL26V4Q-CClw2CYl.js";import{A as t}from"./ApprovalCenter.stories-Bs7YFhgP.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-ByAByWgw.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./getFuncAsString-Dt58955V.js";import"./getTypeAsString-DJ8YQRzv.js";import"./types.string-4rhgWdwH.js";import"./storySourceDoc-DI6d-aYW.js";import"./index-Dgmteq0e.js";import"./index-BFB8ouFt.js";import"./ApprovalCenter-Xm3DNWsf.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./@salutejs/plasma-icons-gMxe_GlC.js";import"./constants-l3qHCBZY.js";import"./@salutejs/sdds-finai-DcpuUoX7.js";import"./EmptyState-bEgc85Zz.js";import"./utils-jLvLYJxn.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./unidentified@3x-Dft7iYeR.js";import"./Typography-CdVJdXF-.js";function r(i){const n={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...s(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:t,name:"Docs"}),`
`,e.jsx(n.h1,{id:"approvalcenter",children:"ApprovalCenter"}),`
`,e.jsx(n.p,{children:"Компонент согласований. Используется в случаях, когда необходимо необходимо отобразить последовательные согласования между группами лиц. Показывает текущее состояние, а также общую историю."}),`
`,e.jsx(n.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Поддержка превью ",e.jsx(n.code,{children:"preview"})," - экран, необходимый для кейсов, когда данные ещё не были получены"]}),`
`,e.jsxs(n.li,{children:["Возможность переключения и скрытия вкладок ",e.jsx(n.code,{children:"tabs"})," - управление состоянием вкладок (",e.jsx(n.code,{children:"Tabs"}),")"]}),`
`,e.jsxs(n.li,{children:["Переименование встроенных вкладок ",e.jsx(n.code,{children:"tabs.titles"})," - например, «История согласования» вместо «История изменений»"]}),`
`,e.jsxs(n.li,{children:["Собственные вкладки ",e.jsx(n.code,{children:"customTabs"})," - вкладки со своим названием и произвольным содержимым после встроенных"]}),`
`,e.jsxs(n.li,{children:["Управление жизненным циклом ",e.jsx(n.code,{children:"lifeCycle"})," - параметры отображения вкладки жизненного цикла"]}),`
`,e.jsxs(n.li,{children:["Управление историей ",e.jsx(n.code,{children:"history"})," - параметры отображения вкладки истории"]}),`
`,e.jsxs(n.li,{children:["Раскрывающиеся пункты истории ",e.jsx(n.code,{children:"history[].content"})," - пункт с дополнительным содержимым становится аккордеоном"]}),`
`,e.jsxs(n.li,{children:["Кастомизация через ",e.jsx(n.code,{children:"$css"})," - передача собственных CSS стилей в корневой элемент компонента"]}),`
`]}),`
`,e.jsx(n.h2,{id:"особенности",children:"Особенности"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Встроенные вкладки (",e.jsx(n.code,{children:"LIFE_CYCLE"}),", ",e.jsx(n.code,{children:"HISTORY"}),") и их порядок задаёт ",e.jsx(n.code,{children:"tabs.available"}),". Чтобы скрыть встроенную вкладку, не указывайте её: например, ",e.jsx(n.code,{children:"available: ['LIFE_CYCLE']"}),". Вместо строк можно использовать константу ",e.jsx(n.code,{children:"APPROVAL_CENTER_TAB"}),"."]}),`
`,e.jsxs(n.li,{children:["Собственные вкладки из ",e.jsx(n.code,{children:"customTabs"})," отображаются после встроенных в порядке массива. ",e.jsx(n.code,{children:"key"})," должен быть уникальным и не совпадать со встроенными вкладками."]}),`
`,e.jsxs(n.li,{children:["При первом рендере открыта вкладка ",e.jsx(n.code,{children:"tabs.active"}),", а если её нет в ",e.jsx(n.code,{children:"tabs.available"})," — первая вкладка."]}),`
`,e.jsx(n.li,{children:"Если доступна одна вкладка, шапка вкладок не отображается."}),`
`,e.jsx(n.li,{children:"Содержимое собственной вкладки прокручивается так же, как встроенные вкладки."}),`
`,e.jsxs(n.li,{children:["Пункт истории с ",e.jsx(n.code,{children:"content"})," раскрывается по клику на строку пункта, ",e.jsx(n.code,{children:"open"})," задаёт состояние при первом рендере."]}),`
`,e.jsxs(n.li,{children:["Передавайте в пункты истории ",e.jsx(n.code,{children:"id"})," события. Без него ключ пункта строится из ",e.jsx(n.code,{children:"actionDate"})," и ",e.jsx(n.code,{children:"actionTitle"}),": записи с одинаковыми датой и заголовком различаются только порядком, и при изменении списка раскрытие может перейти к другой записи. Если ",e.jsx(n.code,{children:"actionDate"})," приходит без секунд, совпадут все одноимённые записи в одну минуту."]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { ApprovalCenter } from '@daisforge/ui';

<ApprovalCenter
  tabs={{
    active: 'LIFE_CYCLE',
    available: ['LIFE_CYCLE', 'HISTORY'],
    titles: { HISTORY: 'История согласования' },
  }}
  customTabs={[
    { key: 'documents', title: 'Документы', content: <DocumentsList /> },
  ]}
  lifeCycle={lifeCycle}
  history={[
    {
      id: 'event-2',
      status: 'WAIT',
      actionTitle: 'Менеджер услуги внес изменения',
      actionDate: '2026-06-28T08:15:00.000Z',
      content: <ServiceChanges />,
      open: true,
    },
  ]}
/>;
`})}),`
`,e.jsxs(n.p,{children:["Описание типов — в разделе ",e.jsx(n.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-approvalcenter-api--docs",children:"API"}),"."]}),`
`,e.jsx(o,{})]})}function H(i={}){const{wrapper:n}={...s(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(r,{...i})}):r(i)}export{H as default};
