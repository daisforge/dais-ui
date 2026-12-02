import{j as s}from"./react-UEdzNlUe.js";import{df as t}from"./vendor-DBQTdBSO.js";import{M as i,a as r}from"./WithTooltip-KJL26V4Q-C5sYzWIX.js";import{t as d}from"./@salutejs/sdds-finai-CvOd907Z.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-heZVaJrT.js";import"./@tanstack/react-virtual-zy3BDrqT.js";import"./preload-helper-DUkwVDNV.js";import"./index-Cu4lwwaE.js";import"./index-gkeHlKcH.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";function n(e){const o={code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",...t(),...e.components};return s.jsxs(s.Fragment,{children:[s.jsx(i,{title:"Skills/Прототипирование"}),`
`,s.jsx(o.h1,{id:"кликабельные-прототипы-на-dais-ui",children:"Кликабельные прототипы на DAIS UI"}),`
`,s.jsxs(o.p,{children:["Опишите сценарий в чате с кодовым агентом. Он соберёт экран на компонентах DAIS UI, запустит его на ",s.jsx(o.code,{children:"localhost"})," и по запросу подготовит один HTML-файл. Коллега сможет открыть этот файл в браузере и пройти сценарий без сети."]}),`
`,s.jsx(d,{as:"a",className:"sb-unstyled",href:"./skills/dais-prototypes/SKILL.md",download:"SKILL.md",text:"Скачать SKILL.md",view:"black",size:"s"}),`
`,s.jsx(o.h2,{id:"как-подключить-скилл",children:"Как подключить скилл"}),`
`,s.jsxs(o.ol,{children:[`
`,s.jsxs(o.li,{children:["Откройте локальный сеанс с доступом к файлам и терминалу. В ",s.jsx(o.strong,{children:"Codex Desktop"})," выберите локальный режим, в ",s.jsx(o.strong,{children:"Claude Desktop"})," — вкладку Code и локальную папку, в ",s.jsx(o.strong,{children:"GigaCode Desktop"})," откройте встроенный CLI."]}),`
`,s.jsxs(o.li,{children:["Прикрепите скачанный ",s.jsx(o.code,{children:"SKILL.md"})," к чату. Если клиент принимает только текст, укажите в запросе полный путь к скачанному файлу."]}),`
`,s.jsx(o.li,{children:"Скопируйте запрос и отправьте его агенту."}),`
`]}),`
`,s.jsx(r,{language:"text",code:`Прочитай скачанный SKILL.md и настрой прототипирование DAIS.
Запусти демо и дай ссылку на localhost.
Укажи папку проекта и путь к скиллу для новых чатов.`}),`
`,s.jsxs(o.p,{children:["Агент скачает шаблон из Git, настроит MCP в проекте и сохранит скилл для следующих чатов. Если агент попросит переоткрыть папку для MCP, откройте указанный путь в клиенте и напишите «Продолжи прототипирование DAIS». В GigaCode CLI для этого заново запустите ",s.jsx(o.code,{children:"gigacode"})," из папки проекта."]}),`
`,s.jsx(o.p,{children:"Для установки нужны Git, Node.js 22.14 или новее в ветке 22 либо Node.js 24 и новее, npm 10 или новее и доступ к репозиторию шаблона и реестру npm."}),`
`,s.jsx(o.h2,{id:"как-продолжить-в-новом-чате",children:"Как продолжить в новом чате"}),`
`,s.jsxs(o.p,{children:["В том же клиенте напишите «Продолжи мой последний прототип DAIS и выгрузи его в HTML». Скилл ",s.jsx(o.code,{children:"dais-prototypes"})," найдёт сохранённую папку проекта и последний вариант. Если проектов несколько, откройте нужную папку в клиенте или укажите её в запросе."]})]})}function D(e={}){const{wrapper:o}={...t(),...e.components};return o?s.jsx(o,{...e,children:s.jsx(n,{...e})}):n(e)}export{D as default};
