import{r as C,b as e}from"./react-UEdzNlUe.js";import{a as f}from"./Typography-DknQ4Vqe.js";import{U as v}from"./UsefulKnowledgeButton-CNBYiXpP.js";import{E as w}from"./@sddsjs/sdds_finai-CAt7x2Yy.js";import{b as E,i as S,f as V}from"./utils-CGy2SqDy.js";import{s as n}from"./constants-B_vwEq3S.js";import{q as l,A as j}from"./styled-components-BPgNlLKU.js";import{a8 as $,I as q}from"./@salutejs/sdds-finai-TQ1noU9v.js";import{s as R}from"./@salutejs/plasma-icons-CnF5H68z.js";const a="PageTitle__",t={root:`${a}root`,breadcrumbs:`${a}breadcrumbs`,content:`${a}content`,leftBlock:`${a}left-block`,titleBlock:`${a}title-block`,titleRow:`${a}title-row`,title:`${a}title`,subtitle:`${a}subtitle`,titleSlot:`${a}title-slot`,rightBlock:`${a}right-block`,backIconButton:`${a}back-icon-block`},_=l.div.attrs({className:t.root})`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${()=>n.x8};
`,I=l.div.attrs({className:t.breadcrumbs})``,W=l.div.attrs({className:t.content})`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${()=>n.x12};
`,z=l.div.attrs({className:t.leftBlock})`
  display: flex;
  align-items: flex-start;
  gap: ${()=>n.x8};
  flex: 1;
  min-width: 0;
`,H=l.div.attrs({className:t.titleBlock})`
  display: flex;
  flex-direction: column;
  gap: ${()=>n.x2};
  flex-shrink: 1;
  min-width: 0;
`,O=l.div.attrs({className:t.backIconButton})`
  margin-top: 4px;
  ${({$isAdaptive1280:u})=>u&&j`
      ${E.exact(960,1280)`
        margin-top: 2px;
      `}
      ${E.exact(0,959)`
        margin-top: 0;
      `}
    `}
`,L=l.div.attrs({className:t.titleRow})`
  display: flex;
  align-items: center;
  gap: ${()=>n.x8};
  min-width: 0;
`,M=l.div.attrs({className:t.title})`
  min-width: 0;
`,U=l.div.attrs({className:t.subtitle})``,K=l.div.attrs({className:t.titleSlot})`
  display: flex;
  flex-shrink: 0;
`,G=l.div.attrs({className:t.rightBlock})`
  display: flex;
  align-items: flex-end;
  flex-shrink: 0;
  align-self: flex-end;
`,J=u=>({buttonSize:u?"xs":"s"}),p=(u,i)=>typeof u=="function"?u(i):u,Q=({isAdaptive1280:u,...i})=>e.jsxDEV(O,{$isAdaptive1280:u,children:e.jsxDEV(q,{size:"xs",view:"secondary",className:t.backIconButton,pin:"circle-circle",...i,children:e.jsxDEV(R,{size:"xs",color:"inherit"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:45,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:38,columnNumber:5},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:37,columnNumber:3},void 0),X=({breadcrumbs:u})=>{if(!u)return null;const i={size:"m",...u};return e.jsxDEV(I,{children:e.jsxDEV($,{...i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:64,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:63,columnNumber:5},void 0)},Y=({title:u,titleTypographyProps:i})=>u?e.jsxDEV(M,{children:e.jsxDEV(f,{variant:"H2",bold:!0,tooltipText:(i&&"tooltipText"in i?i.tooltipText:void 0)??u,...i,children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:80,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:79,columnNumber:5},void 0):null,Z=({subtitle:u,subtitleTypographyProps:i})=>u?e.jsxDEV(U,{children:e.jsxDEV(f,{variant:"BodyS",color:w,tooltipText:(i&&"tooltipText"in i?i.tooltipText:void 0)??u,...i,children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:107,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:106,columnNumber:5},void 0):null,g=C.forwardRef(({title:u,titleTypographyProps:i,subtitle:s,subtitleTypographyProps:D,titleSlot:k,rightSlot:b,disableMediaAdaptive:T=!1,breadcrumbs:r,$css:x,className:A,showBackButton:F,onBackClick:N,...h},P)=>{const{down:y}=S(),d=!T&&y("xl"),c=J(d),o=p(k,c),m=p(b,c);return e.jsxDEV(_,{ref:P,$css:x,className:V(t.root,A),...h,children:[r&&e.jsxDEV(X,{breadcrumbs:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:158,columnNumber:25},void 0),e.jsxDEV(W,{children:[e.jsxDEV(z,{children:[F&&e.jsxDEV(Q,{isAdaptive1280:d,onClick:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:163,columnNumber:15},void 0),(u||s||o)&&e.jsxDEV(H,{children:[(u||o)&&e.jsxDEV(L,{children:[e.jsxDEV(Y,{title:u,titleTypographyProps:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:172,columnNumber:21},void 0),o&&e.jsxDEV(K,{children:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:177,columnNumber:23},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:171,columnNumber:19},void 0),e.jsxDEV(Z,{subtitle:s,subtitleTypographyProps:D},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:181,columnNumber:17},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:169,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:161,columnNumber:11},void 0),m&&e.jsxDEV(G,{children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:190,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:160,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:152,columnNumber:7},void 0)});g.displayName="PageTitle";const B=Object.assign(g,{UsefulKnowledgeButton:v});try{B.displayName="PageTitle",B.__docgenInfo={description:'Компонент `PageTitle` предназначен для отображения заголовка страницы с опциональными breadcrumbs, кнопкой «назад», заголовком, подзаголовком и правым блоком действий.\nКомпонент автоматически обрабатывает длинные тексты через `TypographyWithAutoTooltip`, показывая тултип при обрезке.\n- `title` — заголовок страницы (текст). Оборачивается в `TypographyWithAutoTooltip` с `variant="H2"` и `bold={true}`.\n- `subtitle` — подзаголовок/описание страницы (текст). Оборачивается в `TypographyWithAutoTooltip` с `variant="BodyS"`.\n- `titleTypographyProps` / `subtitleTypographyProps` — пропсы для настройки `TypographyWithAutoTooltip` (включая `tooltipText`, `tooltipProps`, `lines` и другие).\n- `breadcrumbs` — пропсы для компонента `Breadcrumbs`. По умолчанию `size=\'m\'`, но можно переопределить.\n- `showBackButton` / `onBackClick` — управление отображением кнопки «назад» слева от заголовка.\n- `titleSlot` — кастомный слот правее заголовка.\n- `rightSlot` — контент справа, прижатый к правому краю и к нижней границе компонента.',displayName:"PageTitle",props:{title:{defaultValue:null,description:"Заголовок страницы (текст)",name:"title",required:!1,type:{name:"string"}},className:{defaultValue:null,description:"Дополнительный className для корневого элемента",name:"className",required:!1,type:{name:"string"}},rightSlot:{defaultValue:null,description:`Контент справа (прижат к правому краю и к нижней границе).
Можно передать ReactNode или callback с размерами для адаптива.`,name:"rightSlot",required:!1,type:{name:"PageTitleAdaptiveSlot"}},disableMediaAdaptive:{defaultValue:{value:"false"},description:`Отключает принудительный адаптив компонента на viewport <= 1280px.
@deprecated Используйте только в крайних случаях, когда команда временно не готова адаптировать вёрстку под 1280px.
@remarks При \`true\` компонент использует desktop-размеры для кастомных слотов и кнопки назад даже на viewport <= 1280px.
Это временный escape hatch, не основной сценарий использования.`,name:"disableMediaAdaptive",required:!1,type:{name:"boolean"}},$css:{defaultValue:null,description:"Кастомные стили styled-components для основного контейнера",name:"$css",required:!1,type:{name:"string | CSSObject | FlattenSimpleInterpolation"}},showBackButton:{defaultValue:null,description:"Показывать ли кнопку со стрелкой назад слева от title",name:"showBackButton",required:!1,type:{name:"boolean"}},onBackClick:{defaultValue:null,description:"Callback при клике на кнопку назад",name:"onBackClick",required:!1,type:{name:"() => void"}},subtitle:{defaultValue:null,description:"Подзаголовок/описание страницы (текст)",name:"subtitle",required:!1,type:{name:"string"}},titleTypographyProps:{defaultValue:null,description:"Пропсы для TypographyWithAutoTooltip в который обернут title",name:"titleTypographyProps",required:!1,type:{name:'Omit<TypographyWithAutoTooltipProps<"H2">, "children" | "variant">'}},subtitleTypographyProps:{defaultValue:null,description:"Пропсы для  TypographyWithAutoTooltip в который обернут subtitle",name:"subtitleTypographyProps",required:!1,type:{name:'Omit<TypographyWithAutoTooltipProps<"BodyS">, "children" | "variant">'}},titleSlot:{defaultValue:null,description:"Кастомный слот правее заголовка, обычно для Badge.\nСтоит сразу за текстом `title` и выровнен по центру его строки.\nМожно передать ReactNode или callback с размерами для адаптива.",name:"titleSlot",required:!1,type:{name:"PageTitleAdaptiveSlot"}},breadcrumbs:{defaultValue:null,description:`Пропсы для Breadcrumbs компонента
По умолчанию size='m'`,name:"breadcrumbs",required:!1,type:{name:"BreadcrumbsPropsComp"}}}}}catch{}export{B as P,t as p};
