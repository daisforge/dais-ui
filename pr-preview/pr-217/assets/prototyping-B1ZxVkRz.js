import{j as n}from"./react-UEdzNlUe.js";import{df as s}from"./vendor-DBQTdBSO.js";import{M as d}from"./WithTooltip-KJL26V4Q-C5sYzWIX.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-heZVaJrT.js";import"./@tanstack/react-virtual-zy3BDrqT.js";import"./preload-helper-DUkwVDNV.js";import"./index-Cu4lwwaE.js";import"./index-gkeHlKcH.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",...s(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(d,{title:"Skills/Прототипирование"}),`
`,n.jsx(e.h1,{id:"кликабельные-прототипы-на-dais-ui",children:"Кликабельные прототипы на DAIS UI"}),`
`,n.jsxs(e.p,{children:["Опишите сценарий в чате с кодовым агентом. Он соберёт экран на компонентах DAIS UI, запустит его на ",n.jsx(e.code,{children:"localhost"})," и по запросу подготовит один HTML-файл. Коллега сможет открыть этот файл в браузере и пройти сценарий без сети."]}),`
`,n.jsx("a",{href:"./skills/dais-prototypes/SKILL.md",download:"SKILL.md",children:n.jsx(e.p,{children:"Скачать SKILL.md"})}),`
`,n.jsx(e.h2,{id:"первый-запуск",children:"Первый запуск"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:["Прикрепите ",n.jsx(e.code,{children:"SKILL.md"})," к локальному чату с доступом к файлам и терминалу. Для пилота начните с Codex. В Claude Desktop используйте вкладку Code, в GigaCode можно открыть терминальный клиент."]}),`
`,n.jsx(e.li,{children:"Напишите «Настрой прототипирование DAIS и покажи демо». Агент скачает шаблон из Git, настроит MCP в папке проекта и сохранит скилл для следующих чатов."}),`
`,n.jsx(e.li,{children:"Если агент попросит переоткрыть папку проекта для MCP, откройте указанный путь в клиенте и напишите «Продолжи прототипирование DAIS»."}),`
`]}),`
`,n.jsx(e.p,{children:"Для установки нужны Git, Node.js 22.14 или новее в ветке 22 либо Node.js 24 и новее, npm 10 и доступ к репозиторию шаблона и реестру npm."}),`
`,n.jsx(e.h2,{id:"следующий-чат",children:"Следующий чат"}),`
`,n.jsxs(e.p,{children:["В том же клиенте напишите «Продолжи мой прототип DAIS» или вызовите скилл ",n.jsx(e.code,{children:"dais-prototypes"}),". Например, попросите «Добавь фильтр по статусу и скачай этот вариант в HTML»."]}),`
`,n.jsx(e.p,{children:"Пилотный скилл запоминает последний проект на компьютере. Если вы работаете с несколькими проектами, откройте нужную папку в клиенте или укажите её в запросе."})]})}function u(i={}){const{wrapper:e}={...s(),...i.components};return e?n.jsx(e,{...i,children:n.jsx(o,{...i})}):o(i)}export{u as default};
