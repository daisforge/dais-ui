import{j as e}from"./react-UEdzNlUe.js";import{e2 as s}from"./vendor-CZrWEE8O.js";import{M as o,S as c}from"./WithTooltip-KJL26V4Q-CEwxIQ2c.js";import{P as l}from"./PageAlert.stories-SAcrqAEo.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-B-g-VIbD.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./storySourceDoc-DI6d-aYW.js";import"./index-Dgmteq0e.js";import"./index-BFB8ouFt.js";import"./PageAlert-DNiXbyxx.js";import"./Typography-CxpDUTEJ.js";import"./@salutejs/sdds-finai-_scqjQWU.js";import"./@sddsjs/sdds_finai-n2SDaNy4.js";import"./utils-DQMZXMwj.js";import"./constants-NblCJRVg.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-BcalPu-S.js";function r(i){const n={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...s(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:l,name:"Docs"}),`
`,e.jsx(n.h1,{id:"pagealert",children:"PageAlert"}),`
`,e.jsx(n.p,{children:"Информационный баннер платформы. Размещается под хедером на всю ширину страницы и сообщает о статусе сервиса: сбое, плановых работах, успешном событии."}),`
`,e.jsx(n.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Пять видов ",e.jsx(n.code,{children:"view"}),": ",e.jsx(n.code,{children:"info"}),", ",e.jsx(n.code,{children:"positive"}),", ",e.jsx(n.code,{children:"negative"}),", ",e.jsx(n.code,{children:"warning"})," и ",e.jsx(n.code,{children:"custom"}),". Вид задаёт фон и иконку, отдельно их не настроить"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"title"})," и ",e.jsx(n.code,{children:"description"})," — текст в одну строку; при обрезке показывается тултип. Нужен хотя бы один из них"]}),`
`,e.jsxs(n.li,{children:["Кнопка закрытия показывается, если передан ",e.jsx(n.code,{children:"onClose"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"custom"})," — без иконки, фон — изображение из ",e.jsx(n.code,{children:"backgroundImage"})]}),`
`]}),`
`,e.jsx(n.h2,{id:"особенности",children:"Особенности"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Алерт сам не скрывается и не хранит состояние: показом управляет приложение. По ",e.jsx(n.code,{children:"onClose"})," уберите алерт из разметки"]}),`
`,e.jsx(n.li,{children:"Позицию задаёт приложение: алерт ставится сразу под хедером, без отступа сверху, и игнорирует боковые отступы страницы 32px"}),`
`,e.jsxs(n.li,{children:["Длина ",e.jsx(n.code,{children:"title"})," и ",e.jsx(n.code,{children:"description"})," вместе — до 190 символов. Длиннее текст обрезается многоточием"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"negative"})," и ",e.jsx(n.code,{children:"warning"})," получают ",e.jsx(n.code,{children:'role="alert"'})," — скринридер зачитывает их сразу. Остальные виды — ",e.jsx(n.code,{children:'role="status"'}),". Роль можно переопределить пропом ",e.jsx(n.code,{children:"role"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"custom"})," используется только по согласованию с дизайн-системой и командой уведомлений. Изображение готовится по размеру алерта 1920 × 48 и экспортируется в ×2 (3840 × 96): на ретина-экранах ×1 выглядит размыто. Для веба экспорт лучше сконвертировать в WebP"]}),`
`,e.jsxs(n.li,{children:["Фон масштабируется по ",e.jsx(n.code,{children:"background-size: cover"})," с центрированием: на экранах уже 1920px края картинки обрезаются. Яркий декор держите ближе к центру, а не у правого края — там кнопка закрытия"]}),`
`]}),`
`,e.jsx(n.h2,{id:"соответствие-свойствам-в-figma",children:"Соответствие свойствам в Figma"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["View — ",e.jsx(n.code,{children:"view"})]}),`
`,e.jsxs(n.li,{children:["Title и TitleText — ",e.jsx(n.code,{children:"title"}),": передайте текст или не передавайте проп"]}),`
`,e.jsxs(n.li,{children:["Description и DescText — ",e.jsx(n.code,{children:"description"}),": так же"]}),`
`,e.jsxs(n.li,{children:["hasClose — ",e.jsx(n.code,{children:"onClose"}),": передан — кнопка показана. В playground это контрол hasClose"]}),`
`,e.jsxs(n.li,{children:["Image в виде Custom — ",e.jsx(n.code,{children:"backgroundImage"})]}),`
`]}),`
`,e.jsx(n.h2,{id:"базовый-пример",children:"Базовый пример"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { PageAlert } from '@daisforge/ui';
import { useState } from 'react';

const [opened, setOpened] = useState(true);

return opened ? (
  <PageAlert
    view="warning"
    title="Плановые работы"
    description="Сервис будет недоступен 10 августа с 9:00 до 10:00 мск"
    onClose={() => setOpened(false)}
  />
) : null;
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:["Подробнее о типах и пропсах — ",e.jsx(n.a,{href:"?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-pagealert-api--docs",children:"PageAlert API"})]}),`
`]}),`
`,e.jsx(c,{})]})}function T(i={}){const{wrapper:n}={...s(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(r,{...i})}):r(i)}export{T as default};
