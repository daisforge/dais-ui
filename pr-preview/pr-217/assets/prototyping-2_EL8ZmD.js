import{j as i}from"./react-UEdzNlUe.js";import{df as n}from"./vendor-DBQTdBSO.js";import{M as e,a as d}from"./WithTooltip-KJL26V4Q-C5sYzWIX.js";import{t as r}from"./@salutejs/sdds-finai-CvOd907Z.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-heZVaJrT.js";import"./@tanstack/react-virtual-zy3BDrqT.js";import"./preload-helper-DUkwVDNV.js";import"./index-Cu4lwwaE.js";import"./index-gkeHlKcH.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";function t(s){const o={code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",...n(),...s.components};return i.jsxs(i.Fragment,{children:[i.jsx(e,{title:"Skills/Прототипирование"}),`
`,i.jsxs("div",{className:"dais-prototyping-guide",children:[i.jsx(o.h1,{id:"прототипирование-на-dais-ui",children:"Прототипирование на DAIS UI"}),i.jsxs(o.p,{children:["Соберите кликабельный интерфейс в чате с агентом. Проверьте его на ",i.jsx(o.code,{children:"localhost"})," и передайте коллегам один HTML-файл, который откроется без сети."]}),i.jsxs("section",{className:"dais-prototyping-section",children:[i.jsx(o.h2,{id:"как-подключить-скилл",children:"Как подключить скилл"}),i.jsxs(o.ol,{children:[`
`,i.jsxs(o.li,{children:[`
`,i.jsx(r,{as:"a",className:"dais-prototyping-download sb-unstyled",href:"./skills/dais-prototypes/SKILL.md",download:"SKILL.md",text:"Скачать SKILL.md",view:"black",size:"s"}),`
`]}),`
`,i.jsxs(o.li,{children:["Откройте локальный чат с доступом к файлам и терминалу. В ",i.jsx(o.strong,{children:"GigaCode Desktop"})," используйте встроенный CLI, в ",i.jsx(o.strong,{children:"Codex Desktop"})," — локальный режим, в ",i.jsx(o.strong,{children:"Claude Desktop"})," — вкладку Code с локальной папкой."]}),`
`,i.jsxs(o.li,{children:["Прикрепите ",i.jsx(o.code,{children:"SKILL.md"})," или укажите его полный путь. Скопируйте запрос ниже и отправьте его агенту."]}),`
`]}),i.jsx(d,{language:"text",code:`Прочитай скачанный SKILL.md и настрой прототипирование DAIS.
Запусти демо и дай ссылку на localhost.
Укажи папку проекта и путь к скиллу для новых чатов.`}),i.jsxs(o.p,{children:[i.jsx(o.strong,{children:"Если агент попросит переоткрыть проект для MCP"}),", откройте указанный путь и напишите «Продолжи прототипирование DAIS». В GigaCode CLI заново запустите ",i.jsx(o.code,{children:"gigacode"})," из этой папки."]}),i.jsx(o.p,{children:"Для установки нужны Git, Node.js 22.14+ в ветке 22 или Node.js 24+, npm 10+, доступ к репозиторию шаблона и реестру npm."})]}),i.jsxs("section",{className:"dais-prototyping-section",children:[i.jsx(o.h2,{id:"как-продолжить-в-новом-чате",children:"Как продолжить в новом чате"}),i.jsx(o.p,{children:"В том же клиенте напишите «Продолжи мой последний прототип DAIS и выгрузи его в HTML». Если проектов несколько, откройте нужную папку или укажите её в запросе."})]})]}),`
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
  `})]})}function C(s={}){const{wrapper:o}={...n(),...s.components};return o?i.jsx(o,{...s,children:i.jsx(t,{...s})}):t(s)}export{C as default};
