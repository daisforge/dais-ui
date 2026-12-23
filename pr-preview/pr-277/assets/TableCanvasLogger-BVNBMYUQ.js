import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,r as a,v as o}from"./blocks-DCyYL5AQ.js";import{vi as s,yi as c}from"./vendor-BkL9tTI9.js";import{a as l,c as u,d,f,g as p,h as m,i as h,l as g,m as _,n as v,o as y,p as b,r as x,s as S,t as C,u as w}from"./TableCanvasLogger.stories-QQHqGxP5.js";var T,E,D;function O(){return(O=e((()=>{o(),T=t(n(),1),E=r(),D=({placeholderHeight:e=240,...t})=>{let n=(0,T.useRef)(null),[r,i]=(0,T.useState)(!1);return(0,T.useEffect)(()=>{let e=n.current;if(r||!e)return;if(typeof IntersectionObserver>`u`){i(!0);return}let t=new IntersectionObserver(([e])=>{e?.isIntersecting&&(i(!0),t.disconnect())},{rootMargin:`300px 0px`});return t.observe(e),()=>t.disconnect()},[r]),(0,E.jsx)(`div`,{ref:n,style:r?void 0:{minHeight:e},children:r&&(0,E.jsx)(a,{...t})})};try{D.displayName=`LazyCanvas`,D.__docgenInfo={description:`Canvas, который монтирует стори только при подлёте к экрану.
Нужен на docs-страницах с большим количеством тяжёлых примеров.`,displayName:`LazyCanvas`,filePath:`packages/storybook/src/utils/LazyCanvas.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`node_modules/@storybook/addon-docs/dist/blocks.d.ts`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},withToolbar:{defaultValue:null,declarations:[{fileName:`node_modules/@storybook/addon-docs/dist/blocks.d.ts`,name:`TypeLiteral`}],description:``,name:`withToolbar`,required:!1,tags:{},type:{name:`boolean | undefined`}},additionalActions:{defaultValue:null,declarations:[{fileName:`node_modules/@storybook/addon-docs/dist/blocks.d.ts`,name:`TypeLiteral`}],description:``,name:`additionalActions`,required:!1,tags:{},type:{name:`ActionItem[] | undefined`}},of:{defaultValue:null,declarations:[{fileName:`node_modules/@storybook/addon-docs/dist/blocks.d.ts`,name:`TypeLiteral`}],description:`Pass the export defining a story to render that story

\`\`\`jsx
import { Meta, Canvas } from '@storybook/addon-docs/blocks';
import * as ButtonStories from './Button.stories';

<Meta of={ButtonStories} />
<Canvas of={ButtonStories.Primary} />
\`\`\``,name:`of`,required:!1,tags:{},type:{name:`any`}},meta:{defaultValue:null,declarations:[{fileName:`node_modules/@storybook/addon-docs/dist/blocks.d.ts`,name:`TypeLiteral`}],description:`Pass all exports of the CSF file if this MDX file is unattached

\`\`\`jsx
import { Canvas } from '@storybook/addon-docs/blocks';
import * as ButtonStories from './Button.stories';

<Canvas of={ButtonStories.Primary} meta={ButtonStories} />;
\`\`\``,name:`meta`,required:!1,tags:{},type:{name:`ModuleExports$1 | undefined`}},sourceState:{defaultValue:{value:`'hidden'`},declarations:[{fileName:`node_modules/@storybook/addon-docs/dist/blocks.d.ts`,name:`TypeLiteral`}],description:`Specify the initial state of the source panel hidden: the source panel is hidden by default
shown: the source panel is shown by default none: the source panel is not available and the
button to show it is hidden`,name:`sourceState`,required:!1,tags:{default:`'hidden'`},type:{name:`"hidden" | "none" | "shown" | undefined`}},layout:{defaultValue:{value:`'padded'`},declarations:[{fileName:`node_modules/@storybook/addon-docs/dist/blocks.d.ts`,name:`TypeLiteral`}],description:`How to layout the story within the canvas padded: the story has padding within the canvas
fullscreen: the story is rendered edge to edge within the canvas centered: the story is
centered within the canvas`,name:`layout`,required:!1,tags:{default:`'padded'`},type:{name:`Layout | undefined`}},source:{defaultValue:null,declarations:[{fileName:`node_modules/@storybook/addon-docs/dist/blocks.d.ts`,name:`TypeLiteral`}],description:``,name:`source`,required:!1,tags:{},type:{name:`Omit<SourceProps, "dark"> | undefined`}},story:{defaultValue:null,declarations:[{fileName:`node_modules/@storybook/addon-docs/dist/blocks.d.ts`,name:`TypeLiteral`}],description:``,name:`story`,required:!1,tags:{},type:{name:`Pick<StoryProps, "__forceInitialArgs" | "height" | "inline" | "autoplay" | "__primary"> | undefined`}},placeholderHeight:{defaultValue:{value:`240`},declarations:[{fileName:`storybook/src/utils/LazyCanvas.tsx`,name:`TypeLiteral`}],description:`Высота заглушки до появления примера, чтобы страница не прыгала`,name:`placeholderHeight`,required:!1,tags:{},type:{name:`number | undefined`}}},tags:{}}}catch{}})))()}function k(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...c(),...e.components};return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(i,{of:m,name:`Docs`}),`
`,(0,j.jsx)(t.h1,{id:`tablecanvaslogger`,children:`TableCanvasLogger`}),`
`,(0,j.jsx)(t.p,{children:`Панель системных сообщений таблицы: шапка со счётчиками и фильтрами по статусам, список сообщений с группами, подробностями и копированием идентификатора трассировки.`}),`
`,(0,j.jsxs)(t.p,{children:[`Компонент входит в `,(0,j.jsx)(t.code,{children:`TableCanvas`}),` и предназначен для нижней панели таблицы: передайте его в `,(0,j.jsx)(t.code,{children:`tableConfig.bottomSheetConfig.content`})," (пример — сторис «В нижней панели таблицы»). Если обёртка растягивается на высоту панели, а ``, шапка остаётся на месте и прокручивается только список."]}),`
`,(0,j.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsxs)(t.li,{children:[`Четыре статуса: `,(0,j.jsx)(t.code,{children:`error`}),`, `,(0,j.jsx)(t.code,{children:`warning`}),`, `,(0,j.jsx)(t.code,{children:`info`}),`, `,(0,j.jsx)(t.code,{children:`success`})]}),`
`,(0,j.jsx)(t.li,{children:`Группы любой вложенности`}),`
`,(0,j.jsx)(t.li,{children:`Фильтр по статусу учитывает вложенные сообщения: группа остаётся в списке, если в ней есть подходящее сообщение`}),`
`,(0,j.jsxs)(t.li,{children:[`Кнопки сообщения: «Подробнее», «Скопировать ID», код сообщения (например `,(0,j.jsx)(t.code,{children:`F23`}),`) и собственные `,(0,j.jsx)(t.code,{children:`actions`})]}),`
`,(0,j.jsx)(t.li,{children:`Состояние панели, фильтра и раскрытых элементов можно задавать извне или оставить компоненту`}),`
`]}),`
`,(0,j.jsx)(t.h2,{id:`основная-структура`,children:`Основная структура`}),`
`,(0,j.jsx)(t.pre,{children:(0,j.jsx)(t.code,{className:`language-tsx`,children:`import {
  TableCanvas,
  TableCanvasLogger,
} from '@daisforge/ui/components/TableCanvas';

<TableCanvas
  rows={rows}
  columnConfig={columns}
  tableConfig={{
    bottomSheetConfig: {
      height: open ? 280 : 40,
      content: (
        <TableCanvasLogger items={items} open={open} onOpenChange={setOpen} />
      ),
    },
  }}
/>;
`})}),`
`,(0,j.jsx)(t.h2,{id:`составные-части`,children:`Составные части`}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.code,{children:`TableCanvasLoggerList`}),` — список сообщений без шапки, принимает те же `,(0,j.jsx)(t.code,{children:`items`}),` и настройки отображения`]}),`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.code,{children:`TableCanvasLoggerMessage`}),` и `,(0,j.jsx)(t.code,{children:`TableCanvasLoggerGroup`}),` — можно использовать отдельно: раскрытие управляется пропами `,(0,j.jsx)(t.code,{children:`open`}),` и `,(0,j.jsx)(t.code,{children:`onOpenChange`}),` или хранится внутри`]}),`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.code,{children:`TableCanvasLoggerFilters`}),` — чипсы «Все» и по одному на статус`]}),`
`,(0,j.jsxs)(t.li,{children:[(0,j.jsx)(t.code,{children:`useTableCanvasLogger`}),`, `,(0,j.jsx)(t.code,{children:`TableCanvasLoggerProvider`}),` и `,(0,j.jsx)(t.code,{children:`TableCanvasLoggerItems`}),` — для полностью своей вёрстки`]}),`
`]}),`
`,(0,j.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,j.jsxs)(t.ul,{children:[`
`,(0,j.jsxs)(t.li,{children:[`Счётчики считаются по всем элементам: группа учитывается наравне с сообщениями. Например, одна группа `,(0,j.jsx)(t.code,{children:`error`}),` с тремя вложенными сообщениями даёт «Все (4)». Если нужен другой подсчёт или загружена только часть данных, передайте итоговые значения в `,(0,j.jsx)(t.code,{children:`counts`})]}),`
`,(0,j.jsx)(t.li,{children:`Описание сообщения можно скопировать, только если оно передано строкой`}),`
`,(0,j.jsx)(t.li,{children:`Закрытие панели сбрасывает фильтр на «Все», в закрытой панели чипсы не выделены. Выбор фильтра в закрытой панели открывает её`}),`
`,(0,j.jsxs)(t.li,{children:[`Начальное состояние задаётся `,(0,j.jsx)(t.code,{children:`defaultOpen`}),`, `,(0,j.jsx)(t.code,{children:`defaultFilter`}),` и `,(0,j.jsx)(t.code,{children:`defaultExpandedIds`})]}),`
`,(0,j.jsxs)(t.li,{children:[`Без сообщений показывается «Сообщений нет»: текст меняется через `,(0,j.jsx)(t.code,{children:`labels.empty`}),`, разметка целиком — через `,(0,j.jsx)(t.code,{children:`emptyContent`})]}),`
`,(0,j.jsxs)(t.li,{children:[`Названия статусов для скринридера задаются в `,(0,j.jsx)(t.code,{children:`labels.error`}),`, `,(0,j.jsx)(t.code,{children:`labels.warning`}),`, `,(0,j.jsx)(t.code,{children:`labels.info`}),`, `,(0,j.jsx)(t.code,{children:`labels.success`})]}),`
`,(0,j.jsxs)(t.li,{children:[`Внутренние отступы панели входят в компонент и рассчитаны на нижнюю панель таблицы. Переопределить их можно через `,(0,j.jsx)(t.code,{children:`className`}),` или `,(0,j.jsx)(t.code,{children:`style`}),` корня`]}),`
`,(0,j.jsxs)(t.li,{children:[`Проп `,(0,j.jsx)(t.code,{children:`$css`}),` устарел — используйте `,(0,j.jsx)(t.code,{children:`className`}),` или `,(0,j.jsx)(t.code,{children:`style`}),`: у `,(0,j.jsx)(t.code,{children:`TableCanvasLogger`}),` они попадают на корень панели, у `,(0,j.jsx)(t.code,{children:`TableCanvasLoggerList`}),` — на список. `,(0,j.jsx)(t.code,{children:`$css`}),` будет удалён в следующей major-версии`]}),`
`,(0,j.jsxs)(t.li,{children:[`Логгер занимает высоту родителя, а список прокручивается. Ограничить высоту списка можно через `,(0,j.jsx)(t.code,{children:`maxHeight`})]}),`
`]}),`
`,(0,j.jsxs)(t.p,{children:[`Описание типов и пропсов — в разделе `,(0,j.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-bottomsheet-logger-api--docs`,children:`API`}),`.`]}),`
`,(0,j.jsx)(t.h3,{id:`в-нижней-панели-таблицы`,children:`В нижней панели таблицы`}),`
`,(0,j.jsx)(D,{of:f}),`
`,(0,j.jsx)(t.h3,{id:`базовый-пример`,children:`Базовый пример`}),`
`,(0,j.jsx)(D,{of:g}),`
`,(0,j.jsx)(t.h3,{id:`управляемое-состояние`,children:`Управляемое состояние`}),`
`,(0,j.jsx)(D,{of:C}),`
`,(0,j.jsx)(t.h3,{id:`только-список-tablecanvasloggerlist`,children:`Только список (TableCanvasLoggerList)`}),`
`,(0,j.jsx)(D,{of:b}),`
`,(0,j.jsx)(t.h3,{id:`свои-действия-сообщений`,children:`Свои действия сообщений`}),`
`,(0,j.jsx)(D,{of:x}),`
`,(0,j.jsx)(t.h3,{id:`свои-тексты-и-иконки`,children:`Свои тексты и иконки`}),`
`,(0,j.jsx)(D,{of:y}),`
`,(0,j.jsx)(t.h3,{id:`свой-рендер-сообщения`,children:`Свой рендер сообщения`}),`
`,(0,j.jsx)(D,{of:S}),`
`,(0,j.jsx)(t.h3,{id:`свой-рендер-группы`,children:`Свой рендер группы`}),`
`,(0,j.jsx)(D,{of:l}),`
`,(0,j.jsx)(t.h3,{id:`расширение-строки-действий-и-описания`,children:`Расширение строки действий и описания`}),`
`,(0,j.jsx)(D,{of:h}),`
`,(0,j.jsx)(t.h3,{id:`обработка-копирования-и-кода`,children:`Обработка копирования и кода`}),`
`,(0,j.jsx)(D,{of:v}),`
`,(0,j.jsx)(t.h3,{id:`шапка-заголовок-иконка-доп-контент`,children:`Шапка: заголовок, иконка, доп. контент`}),`
`,(0,j.jsx)(D,{of:w}),`
`,(0,j.jsx)(t.h3,{id:`стилизация-classes-и-css`,children:`Стилизация: classes и $css`}),`
`,(0,j.jsx)(D,{of:u}),`
`,(0,j.jsx)(t.h3,{id:`headless-usetablecanvaslogger--собственная-вёрстка`,children:`Headless: useTableCanvasLogger + собственная вёрстка`}),`
`,(0,j.jsx)(D,{of:d}),`
`,(0,j.jsx)(t.h3,{id:`отдельные-части-tablecanvasloggermessage-и-tablecanvasloggergroup`,children:`Отдельные части: TableCanvasLoggerMessage и TableCanvasLoggerGroup`}),`
`,(0,j.jsx)(D,{of:_})]})}function A(e={}){let{wrapper:t}={...c(),...e.components};return t?(0,j.jsx)(t,{...e,children:(0,j.jsx)(k,{...e})}):k(e)}var j;function M(){return(M=e((()=>{j=r(),s(),o(),O(),p()})))()}M();export{A as default};