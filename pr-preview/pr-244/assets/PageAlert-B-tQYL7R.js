import{j as e}from"./react-UEdzNlUe.js";import{e2 as r}from"./vendor-CZrWEE8O.js";import{M as c,S as d}from"./WithTooltip-KJL26V4Q-CEwxIQ2c.js";import{P as l}from"./PageAlert.stories-CC9CidFx.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-B-g-VIbD.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./storySourceDoc-DI6d-aYW.js";import"./index-Dgmteq0e.js";import"./index-BFB8ouFt.js";import"./PageAlert-Ctfuw8td.js";import"./Typography-D3wi5g_w.js";import"./@salutejs/sdds-finai-_scqjQWU.js";import"./@sddsjs/sdds_finai-n2SDaNy4.js";import"./utils-B7fKbgdG.js";import"./constants-NblCJRVg.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./new-year-1920-B5w1doJ0.js";import"./@salutejs/plasma-icons-BcalPu-S.js";import"./PageLayout-2K8bolcO.js";function s(i){const n={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...r(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:l,name:"Docs"}),`
`,e.jsx(n.h1,{id:"pagealert",children:"PageAlert"}),`
`,e.jsx(n.p,{children:"Информационный баннер платформы. Размещается под хедером на всю ширину страницы и сообщает о статусе сервиса: сбое, плановых работах, успешном событии."}),`
`,e.jsx(n.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Шесть видов ",e.jsx(n.code,{children:"view"}),": ",e.jsx(n.code,{children:"info"}),", ",e.jsx(n.code,{children:"positive"}),", ",e.jsx(n.code,{children:"negative"}),", ",e.jsx(n.code,{children:"warning"}),", ",e.jsx(n.code,{children:"custom"})," и ",e.jsx(n.code,{children:"newYear"}),". Вид задаёт фон и иконку, отдельно их не настроить"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"title"})," и ",e.jsx(n.code,{children:"description"})," — текст в одну строку; при обрезке показывается тултип. Нужен хотя бы один из них"]}),`
`,e.jsxs(n.li,{children:["Кнопка закрытия показывается, если передан ",e.jsx(n.code,{children:"onClose"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"custom"})," — без иконки, фон — изображение из ",e.jsx(n.code,{children:"image"}),": URL, массив картинок по медиа-запросам или свой элемент"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"newYear"})," — готовый новогодний баннер: иллюстрация встроена, ничего настраивать не нужно"]}),`
`]}),`
`,e.jsx(n.h2,{id:"особенности",children:"Особенности"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Алерт сам не скрывается и не хранит состояние: показом управляет приложение. По ",e.jsx(n.code,{children:"onClose"})," уберите алерт из разметки"]}),`
`,e.jsx(n.li,{children:"Позицию задаёт приложение: алерт ставится сразу под хедером, без отступа сверху, и игнорирует боковые отступы страницы 32px"}),`
`,e.jsxs(n.li,{children:["Длина ",e.jsx(n.code,{children:"title"})," и ",e.jsx(n.code,{children:"description"})," вместе — до 190 символов. Длиннее текст обрезается многоточием"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"negative"})," и ",e.jsx(n.code,{children:"warning"})," получают ",e.jsx(n.code,{children:'role="alert"'})," — скринридер зачитывает их сразу. Остальные виды — ",e.jsx(n.code,{children:'role="status"'}),". Роль можно переопределить пропом ",e.jsx(n.code,{children:"role"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"custom"})," используется только по согласованию с дизайн-системой и командой уведомлений. Изображения экспортируются в ×2: на ретина-экранах ×1 выглядит размыто. Для веба экспорт лучше сконвертировать в WebP"]}),`
`]}),`
`,e.jsx(n.h2,{id:"newyear",children:"NewYear"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:'view="newYear"'})," — новогодний баннер из коробки."]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Иллюстрация нарисована под ширину 1280 и 1920 px. Картинку выбирает браузер через ",e.jsx(n.code,{children:"<picture>"})," и медиа-запрос, без JS: до 1599 px — картинка 1280, с 1600 px — 1920. Загружается только одна"]}),`
`,e.jsx(n.li,{children:"Высота всегда 48 px, как в макете. Иллюстрация показана в своём размере в сетке PageLayout, не шире 1920 px. Всё, что за её пределами, — заливка цветом неба"}),`
`,e.jsxs(n.li,{children:["Между размерами картинок края иллюстрации обрезаются или открывают заливку — не больше 160 px с каждой стороны. Края растворяются в заливке через ",e.jsx(n.code,{children:"mask-image"}),": обрезанный декор не обрывается и не ложится под крестик"]}),`
`]}),`
`,e.jsxs(n.p,{children:["Три варианта переключения картинок показаны в stories «Вариант 1–3». Вариант выбирается с дизайном; ",e.jsx(n.code,{children:"newYear"})," сейчас работает как вариант 3."]}),`
`,e.jsx(n.h2,{id:"фон-в-custom",children:"Фон в Custom"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"image"})," принимает строку, массив источников или React-элемент."]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Строка"})," — URL картинки. Баннер заполняется библиотечным ",e.jsx(n.code,{children:"Image"}),": картинка сохраняет пропорции, обрезается по краям и центрируется"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Массив"})," ",e.jsx(n.code,{children:"PageAlertImageSource[]"})," — картинки под разные ширины экрана. Рисуется как ",e.jsx(n.code,{children:"<picture>"}),": браузер берёт первый источник, чей ",e.jsx(n.code,{children:"media"})," совпал. Источник без ",e.jsx(n.code,{children:"media"})," — запасной, ставьте его последним. В ",e.jsx(n.code,{children:"srcSet"})," можно указать дескриптор: для экспорта ×2 — ",e.jsx(n.code,{children:"banner.webp 2x"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Элемент"})," — отрисовывается в слое фона как есть, со своими пропсами и стилями"]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { PageAlert } from '@daisforge/ui';

<PageAlert
  view="custom"
  title="Плановые работы"
  image={[
    { media: '(min-width: 1600px)', srcSet: \`\${banner1920} 2x\` },
    { srcSet: \`\${banner1280} 2x\` },
  ]}
/>;
`})}),`
`,e.jsxs(n.p,{children:["Отдельных пропов для подгонки и позиции картинки нет. Стили задаются через ",e.jsx(n.code,{children:"imageClassName"})," или ",e.jsx(n.code,{children:"className"}),": класс слоя фона — ",e.jsx(n.code,{children:"pageAlertClassNames.image"}),", картинка внутри — ",e.jsx(n.code,{children:"img"}),". Так настраивают заливку, ",e.jsx(n.code,{children:"object-fit"}),", ",e.jsx(n.code,{children:"object-position"}),", ",e.jsx(n.code,{children:"mask-image"}),". Готовый пример — в коде stories «Вариант 1–3»: они повторяют ",e.jsx(n.code,{children:"newYear"})," через ",e.jsx(n.code,{children:"custom"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { PageAlert, pageAlertClassNames } from '@daisforge/ui';
import styled from 'styled-components';

const Banner = styled(PageAlert)\`
  background-color: #d2edff; /* заливка по бокам */

  .\${pageAlertClassNames.image} img {
    max-width: 1920px;
    margin-inline: auto;
    object-fit: none; /* картинка в своём размере */
  }
\`;
`})}),`
`,e.jsxs(n.p,{children:["Слой занимает всю площадь баннера под текстом и кнопкой. Он скрыт от скринридеров (",e.jsx(n.code,{children:"aria-hidden"}),") и предназначен только для декора, поэтому ",e.jsx(n.code,{children:"alt"})," картинке не нужен: для своего ",e.jsx(n.code,{children:"<img>"})," оставьте ",e.jsx(n.code,{children:'alt=""'}),". Если в картинке есть смысл, передайте его текстом в ",e.jsx(n.code,{children:"title"})," или ",e.jsx(n.code,{children:"description"}),"."]}),`
`,e.jsx(n.h2,{id:"соответствие-свойствам-в-figma",children:"Соответствие свойствам в Figma"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["View — ",e.jsx(n.code,{children:"view"})]}),`
`,e.jsxs(n.li,{children:["Title и TitleText — ",e.jsx(n.code,{children:"title"}),": передайте текст или не передавайте проп"]}),`
`,e.jsxs(n.li,{children:["Description и DescText — ",e.jsx(n.code,{children:"description"}),": так же"]}),`
`,e.jsxs(n.li,{children:["hasClose — ",e.jsx(n.code,{children:"onClose"}),": передан — кнопка показана. В playground это контрол hasClose"]}),`
`,e.jsxs(n.li,{children:["Image в виде Custom — ",e.jsx(n.code,{children:"image"})]}),`
`,e.jsxs(n.li,{children:["Новогодний баннер — ",e.jsx(n.code,{children:'view="newYear"'})]}),`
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
`,e.jsx(d,{})]})}function I(i={}){const{wrapper:n}={...r(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(s,{...i})}):s(i)}export{I as default};
