import{j as i}from"./react-UEdzNlUe.js";import{df as n}from"./vendor-yeW7oXin.js";import{M as e,a as r}from"./WithTooltip-KJL26V4Q-aC6UzphQ.js";import{t as d}from"./@salutejs/sdds-finai-BpKUYiZ5.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-D4vVH3N7.js";import"./@tanstack/react-virtual-k7j9O0lm.js";import"./preload-helper-DUkwVDNV.js";import"./index-Cu4lwwaE.js";import"./index-6DL4hqtk.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";function t(o){const s={code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",...n(),...o.components};return i.jsxs(i.Fragment,{children:[i.jsx(e,{title:"Skills/Прототипирование"}),`
`,i.jsxs("div",{className:"dais-prototyping-guide",children:[i.jsx(s.h1,{id:"прототипирование-на-dais-ui",children:"Прототипирование на DAIS UI"}),i.jsxs(s.p,{children:["Соберите кликабельный интерфейс в чате с агентом. Проверьте его на ",i.jsx(s.code,{children:"localhost"})," и передайте коллегам один HTML-файл, который откроется без сети."]}),i.jsxs("section",{className:"dais-prototyping-section",children:[i.jsx(s.h2,{id:"как-подключить-скилл",children:"Как подключить скилл"}),i.jsxs(s.ol,{children:[`
`,i.jsxs(s.li,{children:[`
`,i.jsx(d,{as:"a",className:"dais-prototyping-download sb-unstyled",href:"./skills/dais-prototypes/SKILL.md",download:"SKILL.md",text:"Скачать SKILL.md",view:"black",size:"s"}),`
`]}),`
`,i.jsxs(s.li,{children:["Откройте локальный чат с доступом к файлам и терминалу. В ",i.jsx(s.strong,{children:"GigaCode Desktop"})," используйте встроенный CLI, в ",i.jsx(s.strong,{children:"Codex Desktop"})," — локальный режим, в ",i.jsx(s.strong,{children:"Claude Desktop"})," — вкладку Code с локальной папкой."]}),`
`,i.jsxs(s.li,{children:["Прикрепите ",i.jsx(s.code,{children:"SKILL.md"})," или укажите его полный путь. Скопируйте запрос ниже и отправьте его агенту."]}),`
`]}),i.jsx(r,{language:"text",code:`Прочитай скачанный SKILL.md и настрой прототипирование DAIS.
Запусти демо и дай ссылку на localhost.
Укажи папку проекта и путь к скиллу для новых чатов.`}),i.jsxs(s.p,{children:[i.jsx(s.strong,{children:"Если агент попросит перезапустить GigaCode"}),", сделайте это, чтобы клиент загрузил MCP. Если агент нашёл проект, но не может открыть его файлы, откройте указанный путь в GigaCode и повторите запрос."]}),i.jsx(s.p,{children:"Для установки нужны Git, Node.js 22.14+ в ветке 22 или Node.js 24+, npm 10+, доступ к репозиторию шаблона и реестру npm."})]}),i.jsxs("section",{className:"dais-prototyping-section",children:[i.jsx(s.h2,{id:"как-продолжить-в-новом-чате",children:"Как продолжить в новом чате"}),i.jsx(s.p,{children:"В том же клиенте напишите «Продолжи мой последний прототип DAIS». Скилл найдёт установленный проект и последний вариант. Если проектов несколько, укажите папку в запросе."}),i.jsxs(s.p,{children:["Чтобы передать прототип, откройте его страницу на localhost и нажмите ",i.jsx(s.strong,{children:"Скачать HTML"})," в шапке. Получатель сможет открыть скачанный файл в браузере без сети."]})]})]}),`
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
  `})]})}function I(o={}){const{wrapper:s}={...n(),...o.components};return s?i.jsx(s,{...o,children:i.jsx(t,{...o})}):t(o)}export{I as default};
