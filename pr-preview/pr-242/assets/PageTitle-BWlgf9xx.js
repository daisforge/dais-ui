import{j as e}from"./react-UEdzNlUe.js";import{e2 as o}from"./vendor-CZrWEE8O.js";import{M as l,S as c}from"./WithTooltip-KJL26V4Q-ykIPC0m4.js";import{P as s}from"./PageTitle.stories-BeLk3WeE.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-CJcH1IIV.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./storySourceDoc-DI6d-aYW.js";import"./usefulKnowledgeStory-Iqm2K8eF.js";import"./index-Dgmteq0e.js";import"./index-BFB8ouFt.js";import"./utils-B9ySzT77.js";import"./constants-l3qHCBZY.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./PageTitle-BAb9c91F.js";import"./Typography-CWQoPcli.js";import"./@salutejs/sdds-finai-DcpuUoX7.js";import"./UsefulKnowledgeButton-CCi8QG40.js";import"./@salutejs/plasma-icons-CnF5H68z.js";function t(i){const n={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...o(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:s,name:"Docs"}),`
`,e.jsx(n.h1,{id:"pagetitle",children:"PageTitle"}),`
`,e.jsx(n.p,{children:"Компонент заголовка страницы с опциональными breadcrumbs, кнопкой «назад», подзаголовком и блоком действий."}),`
`,e.jsx(n.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Опциональные breadcrumbs с настраиваемым размером (по умолчанию ",e.jsx(n.code,{children:"size='m'"}),")"]}),`
`,e.jsxs(n.li,{children:["Кнопка «назад» слева от заголовка (",e.jsx(n.code,{children:"showBackButton"}),", ",e.jsx(n.code,{children:"onBackClick"}),")"]}),`
`,e.jsx(n.li,{children:"Заголовок и подзаголовок с автоматическим тултипом при обрезке текста"}),`
`,e.jsxs(n.li,{children:["Кастомный слот правее заголовка (",e.jsx(n.code,{children:"titleSlot"}),"), обычно для Badge. Стоит сразу за текстом заголовка, а не за подзаголовком, и выровнен по центру строки заголовка"]}),`
`,e.jsxs(n.li,{children:["Правый блок действий (",e.jsx(n.code,{children:"rightSlot"}),"), прижатый к правому краю"]}),`
`]}),`
`,e.jsx(n.h2,{id:"compound-компоненты",children:"Compound-компоненты"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"PageTitle.UsefulKnowledgeButton"})," — кнопка «Полезно знать» для ",e.jsx(n.code,{children:"rightSlot"}),". ",e.jsx(n.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-usefulknowledgebutton--docs",children:"Документация компонента"}),"."]}),`
`]}),`
`,e.jsx(n.h2,{id:"особенности",children:"Особенности"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Компонент всегда использует ",e.jsx(n.code,{children:"TypographyWithAutoTooltip"})," для ",e.jsx(n.code,{children:"title"})," и ",e.jsx(n.code,{children:"subtitle"})]}),`
`,e.jsxs(n.li,{children:["Если ",e.jsx(n.code,{children:"tooltipText"})," не передан, текстом тултипа используется сам ",e.jsx(n.code,{children:"title"})," или ",e.jsx(n.code,{children:"subtitle"})]}),`
`,e.jsxs(n.li,{children:["Слоты ",e.jsx(n.code,{children:"titleSlot"})," и ",e.jsx(n.code,{children:"rightSlot"})," принимают ",e.jsx(n.code,{children:"ReactNode"})," или callback с размерами для адаптива"]}),`
`,e.jsxs(n.li,{children:["По умолчанию адаптив на viewport ",e.jsx(n.code,{children:"<= 1280px"})," включен; временно отключить его можно через deprecated-проп ",e.jsx(n.code,{children:"disableMediaAdaptive"})]}),`
`,e.jsxs(n.li,{children:["Код примеров отображается через ",e.jsx(n.code,{children:"storySourceDoc"}),", вкладка ",e.jsx(n.code,{children:"Show code"})," синхронизирована с реализацией"]}),`
`]}),`
`,e.jsx(n.h2,{id:"использование-адаптивных-слотов",children:"Использование адаптивных слотов"}),`
`,e.jsxs(n.p,{children:["Если слот не должен менять размеры, передавайте обычный ",e.jsx(n.code,{children:"ReactNode"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<PageTitle
  title="Заголовок страницы"
  titleSlot={<Badge size="m" view="default" text="Черновик" />}
/>
`})}),`
`,e.jsxs(n.p,{children:["Если в слоте есть кнопки, которые должны уменьшаться на 1280px, передавайте callback и используйте ",e.jsx(n.code,{children:"buttonSize"})," из аргумента:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<PageTitle
  title="Заголовок страницы"
  rightSlot={({ buttonSize }) => (
    <Flow mainAxisGap={8}>
      <Button size={buttonSize} view="secondary">
        Отмена
      </Button>
      <Button size={buttonSize} view="accent">
        Сохранить
      </Button>
    </Flow>
  )}
/>
`})}),`
`,e.jsx(n.p,{children:"Размер, который приходит в callback:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`buttonSize
| viewport <= 1280px | viewport > 1280px |
| xs                 | s                 |
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:["Подробнее о типах и пропсах — ",e.jsx(n.a,{href:"?path=/docs/%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%B7%D0%B8%D1%86%D0%B8%D0%B8-pagetitle-api--docs",children:"PageTitle API"})]}),`
`]}),`
`,e.jsx(c,{})]})}function F(i={}){const{wrapper:n}={...o(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(t,{...i})}):t(i)}export{F as default};
