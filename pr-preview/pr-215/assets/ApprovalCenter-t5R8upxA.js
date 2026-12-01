import{j as e}from"./react-UEdzNlUe.js";import{df as r}from"./vendor-DTHFTCxs.js";import{M as c,S as o}from"./WithTooltip-KJL26V4Q-CtvfEdV5.js";import{A as t}from"./ApprovalCenter.stories-B2N7-3cK.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BDqbx52B.js";import"./@tanstack/react-virtual-Cc6cMCGC.js";import"./preload-helper-Dk-h54hj.js";import"./index-Cu4lwwaE.js";import"./index-D2sVbA6U.js";import"./index-Dgmteq0e.js";import"./index-BFB8ouFt.js";import"./ApprovalCenter-DttS-1wE.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./@salutejs/plasma-icons-DJ3-tGKn.js";import"./constants-YnncqoDz.js";import"./@salutejs/sdds-finai-Jb2Onqi_.js";import"./EmptyState-BnyT6lsu.js";import"./utils-Cc8UerBz.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./unidentified@3x-Dbmvvk1Y.js";import"./Typography-Czzgz7xh.js";function s(i){const n={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...r(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:t,name:"Docs"}),`
`,e.jsx(n.h1,{id:"approvalcenter",children:"ApprovalCenter"}),`
`,e.jsx(n.p,{children:"Компонент согласований. Используется в случаях, когда необходимо необходимо отобразить последовательные согласования между группами лиц. Показывает текущее состояние, а также общую историю."}),`
`,e.jsx(n.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Поддержка превью ",e.jsx(n.code,{children:"preview"})," - экран, необходимый для кейсов, когда данные ещё не были получены"]}),`
`,e.jsxs(n.li,{children:["Возможность переключения и скрытия вкладок ",e.jsx(n.code,{children:"tabs"})," - управление состоянием вкладок (",e.jsx(n.code,{children:"Tabs"}),")"]}),`
`,e.jsxs(n.li,{children:["Переименование встроенных вкладок ",e.jsx(n.code,{children:"tabs.titles"})," - например, «История согласования» вместо «История изменений»"]}),`
`,e.jsxs(n.li,{children:["Собственные вкладки ",e.jsx(n.code,{children:"customTabs"})," - вкладка со своим названием и произвольным содержимым рядом со встроенными"]}),`
`,e.jsxs(n.li,{children:["Управление жизненным циклом ",e.jsx(n.code,{children:"lifeCycle"})," - параметры отображения вкладки жизненного цикла"]}),`
`,e.jsxs(n.li,{children:["Управление историей ",e.jsx(n.code,{children:"history"})," - параметры отображения вкладки истории"]}),`
`,e.jsxs(n.li,{children:["Раскрывающиеся пункты истории ",e.jsx(n.code,{children:"history[].content"})," - пункт с дополнительным содержимым становится аккордеоном"]}),`
`,e.jsxs(n.li,{children:["Кастомизация через ",e.jsx(n.code,{children:"$css"})," - передача собственных CSS стилей в корневой элемент компонента"]}),`
`]}),`
`,e.jsx(n.h2,{id:"особенности",children:"Особенности"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Набор и порядок вкладок задаёт ",e.jsx(n.code,{children:"tabs.available"}),": в нём перечисляются встроенные вкладки (",e.jsx(n.code,{children:"LIFE_CYCLE"}),", ",e.jsx(n.code,{children:"HISTORY"}),") и ",e.jsx(n.code,{children:"key"})," собственных вкладок. Чтобы скрыть встроенную вкладку, не указывайте её в ",e.jsx(n.code,{children:"available"}),"."]}),`
`,e.jsxs(n.li,{children:["Собственная вкладка отображается, только если её ",e.jsx(n.code,{children:"key"})," есть и в ",e.jsx(n.code,{children:"tabs.available"}),", и в ",e.jsx(n.code,{children:"customTabs"}),". Ключ не должен совпадать со встроенными вкладками."]}),`
`,e.jsxs(n.li,{children:["Если доступна одна вкладка, шапка вкладок не отображается. Если ",e.jsx(n.code,{children:"tabs.active"})," нет среди доступных вкладок, открывается первая."]}),`
`,e.jsx(n.li,{children:"Содержимое собственной вкладки прокручивается так же, как встроенные вкладки."}),`
`,e.jsxs(n.li,{children:["Пункт истории с ",e.jsx(n.code,{children:"content"})," раскрывается по клику на строку пункта, ",e.jsx(n.code,{children:"open"})," задаёт состояние при первом рендере."]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { ApprovalCenter } from '@daisforge/ui';

<ApprovalCenter
  tabs={{
    active: 'LIFE_CYCLE',
    available: ['LIFE_CYCLE', 'HISTORY', 'documents'],
    titles: { HISTORY: 'История согласования' },
  }}
  customTabs={[
    { key: 'documents', title: 'Документы', content: <DocumentsList /> },
  ]}
  lifeCycle={lifeCycle}
  history={[
    {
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
`,e.jsx(o,{})]})}function F(i={}){const{wrapper:n}={...r(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(s,{...i})}):s(i)}export{F as default};
