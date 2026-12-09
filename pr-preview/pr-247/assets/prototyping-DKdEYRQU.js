import{j as i}from"./react-UEdzNlUe.js";import{e2 as e}from"./vendor-CZrWEE8O.js";import{M as r,a as t}from"./WithTooltip-KJL26V4Q-B0hPesEI.js";import{t as d}from"./@salutejs/sdds-finai-DcpuUoX7.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-BkoJL8Sz.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";function o(n){const s={code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",...e(),...n.components};return i.jsxs(i.Fragment,{children:[i.jsx(r,{title:"Skills/Прототипирование"}),`
`,i.jsxs("div",{className:"dais-prototyping-guide",children:[i.jsx(s.h1,{id:"прототипирование-на-dais-ui",children:"Прототипирование на DAIS UI"}),i.jsxs(s.p,{children:["Соберите кликабельный интерфейс в чате с агентом. Проверьте его на ",i.jsx(s.code,{children:"localhost"})," и передайте коллегам один HTML-файл, который откроется без сети."]}),i.jsxs("section",{className:"dais-prototyping-section",children:[i.jsx(s.h2,{id:"как-подключить-скилл",children:"Как подключить скилл"}),i.jsxs(s.ol,{children:[`
`,i.jsxs(s.li,{children:[`
`,i.jsx(d,{as:"a",className:"dais-prototyping-download sb-unstyled",href:"./skills/dais-prototypes/SKILL.md",download:"SKILL.md",text:"Скачать SKILL.md",view:"black",size:"s"}),`
`]}),`
`,i.jsx(s.li,{children:"Откройте локальный чат с агентом, у которого есть доступ к файлам и терминалу."}),`
`,i.jsxs(s.li,{children:["Прикрепите ",i.jsx(s.code,{children:"SKILL.md"})," или укажите его полный путь и отправьте запрос."]}),`
`]}),i.jsx(t,{language:"text",code:`Прочитай SKILL.md и настрой прототипирование DAIS.
Запусти встроенное демо и дай ссылку.`})]}),i.jsxs("section",{className:"dais-prototyping-section",children:[i.jsx(s.h2,{id:"как-продолжить-в-новом-чате",children:"Как продолжить в новом чате"}),i.jsx(s.p,{children:"В том же клиенте отправьте запрос и добавьте, что хотите изменить."}),i.jsx(t,{language:"text",code:"Продолжи мой последний прототип DAIS."}),i.jsxs(s.p,{children:["Чтобы поделиться прототипом, откройте шестерёнку ",i.jsx(s.strong,{children:"Действия прототипа"})," и выберите ",i.jsx(s.strong,{children:"Скачать HTML"}),". Файл откроется в браузере без сети."]})]}),i.jsxs("section",{className:"dais-prototyping-section",children:[i.jsx(s.h2,{id:"как-передать-правки-агенту",children:"Как передать правки агенту"}),i.jsxs(s.ol,{children:[`
`,i.jsxs(s.li,{children:["Откройте макет в галерее прототипов. В меню шестерёнки ",i.jsx(s.strong,{children:"Действия прототипа"})," выберите ",i.jsx(s.strong,{children:"Режим правок"}),"."]}),`
`,i.jsxs(s.li,{children:["Чтобы заменить текст, дважды нажмите на него. Чтобы оставить замечание, зажмите ",i.jsx(s.strong,{children:"Alt"}),", нажмите на нужный элемент и введите комментарий в панели справа."]}),`
`,i.jsxs(s.li,{children:["На нижней панели нажмите ",i.jsx(s.strong,{children:"Скопировать правки"}),". Вставьте список в чат проекта и попросите агента применить его к этому макету. Если удобнее отправить файл, нажмите ",i.jsx(s.strong,{children:"Скачать TXT"})," и приложите его к запросу."]}),`
`]})]}),i.jsxs("section",{className:"dais-prototyping-section",children:[i.jsx(s.h2,{id:"как-обновить-dais",children:"Как обновить DAIS"}),i.jsx(s.p,{children:"В том же клиенте отправьте запрос. Агент обновит проект и установленный скилл."}),i.jsx(t,{language:"text",code:"Обнови DAIS и открой мой последний прототип."})]})]}),`
`,i.jsx("style",{children:`
    .dais-prototyping-guide {
      max-inline-size: 46rem;
      font-family: system-ui, sans-serif;
    }

    .dais-prototyping-guide :is(h1, h2, p, li, button, .dais-prototyping-download) {
      font-family: inherit;
    }

    .dais-prototyping-guide h1 {
      margin: 0 0 12px;
    }

    .dais-prototyping-guide h2 {
      margin: 0 0 12px;
      padding: 0;
      border: 0;
    }

    .dais-prototyping-guide :is(p, ol) {
      margin: 0 0 12px;
    }

    .dais-prototyping-guide :is(p, li) {
      font-size: 16px;
      line-height: 1.55;
    }

    .dais-prototyping-guide li + li {
      margin-block-start: 8px;
    }

    .dais-prototyping-section {
      margin-block-start: 28px;
    }

    .dais-prototyping-guide .docblock-source {
      margin: 12px 0 16px;
    }
  `})]})}function I(n={}){const{wrapper:s}={...e(),...n.components};return s?i.jsx(s,{...n,children:i.jsx(o,{...n})}):o(n)}export{I as default};
