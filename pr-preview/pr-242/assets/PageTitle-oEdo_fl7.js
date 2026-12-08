import{r as C,b as e}from"./react-UEdzNlUe.js";import{a as D}from"./Typography-BOmoDEth.js";import{h as v,U as w}from"./UsefulKnowledgeButton-BG1tHEqj.js";import{E as S}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{b as B,j as V,f as j}from"./utils-B7bmSnyV.js";import{s as n}from"./constants-l3qHCBZY.js";import{q as l,A as $}from"./styled-components-BPgNlLKU.js";import{a8 as q,I as R}from"./@salutejs/sdds-finai-DcpuUoX7.js";import{s as _}from"./@salutejs/plasma-icons-CnF5H68z.js";const a="PageTitle__",t={root:`${a}root`,breadcrumbs:`${a}breadcrumbs`,content:`${a}content`,leftBlock:`${a}left-block`,titleBlock:`${a}title-block`,titleRow:`${a}title-row`,title:`${a}title`,subtitle:`${a}subtitle`,titleSlot:`${a}title-slot`,rightBlock:`${a}right-block`,backIconButton:`${a}back-icon-block`},I=l.div.attrs({className:t.root})`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${()=>n.x8};
`,W=l.div.attrs({className:t.breadcrumbs})``,z=l.div.attrs({className:t.content})`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${()=>n.x12};
`,H=l.div.attrs({className:t.leftBlock})`
  display: flex;
  align-items: flex-start;
  gap: ${()=>n.x8};
  flex: 1;
  min-width: 0;
`,O=l.div.attrs({className:t.titleBlock})`
  display: flex;
  flex-direction: column;
  gap: ${()=>n.x2};
  flex-shrink: 1;
  min-width: 0;
`,U=l.div.attrs({className:t.backIconButton})`
  margin-top: 4px;
  ${({$isAdaptive1280:u})=>u&&$`
      ${B.exact(960,1280)`
        margin-top: 2px;
      `}
      ${B.exact(0,959)`
        margin-top: 0;
      `}
    `}
`,K=l.div.attrs({className:t.titleRow})`
  display: flex;
  align-items: center;
  gap: ${()=>n.x8};
  min-width: 0;
`,L=l.div.attrs({className:t.title})`
  min-width: 0;
`,M=l.div.attrs({className:t.subtitle})``,G=l.div.attrs({className:t.titleSlot})`
  display: flex;
  flex-shrink: 0;
`,J=l.div.attrs({className:t.rightBlock})`
  display: flex;
  &:empty {
    display: ${({$withUsefulKnowledge:u})=>u&&"none"};
  }
  align-items: flex-end;
  flex-shrink: 0;
  align-self: flex-end;

  ${v}
`,Q=u=>({buttonSize:u?"xs":"s"}),f=(u,i)=>typeof u=="function"?u(i):u,X=({isAdaptive1280:u,...i})=>e.jsxDEV(U,{$isAdaptive1280:u,children:e.jsxDEV(R,{size:"xs",view:"secondary",className:t.backIconButton,pin:"circle-circle",...i,children:e.jsxDEV(_,{size:"xs",color:"inherit"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:45,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:38,columnNumber:5},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:37,columnNumber:3},void 0),Y=({breadcrumbs:u})=>{if(!u)return null;const i={size:"m",...u};return e.jsxDEV(W,{children:e.jsxDEV(q,{...i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:64,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:63,columnNumber:5},void 0)},Z=({title:u,titleTypographyProps:i})=>u?e.jsxDEV(L,{children:e.jsxDEV(D,{variant:"H2",bold:!0,tooltipText:(i&&"tooltipText"in i?i.tooltipText:void 0)??u,...i,children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:80,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:79,columnNumber:5},void 0):null,u4=({subtitle:u,subtitleTypographyProps:i})=>u?e.jsxDEV(M,{children:e.jsxDEV(D,{variant:"BodyS",color:S,tooltipText:(i&&"tooltipText"in i?i.tooltipText:void 0)??u,...i,children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:107,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:106,columnNumber:5},void 0):null,r=C.forwardRef(({title:u,titleTypographyProps:i,subtitle:d,subtitleTypographyProps:g,titleSlot:k,rightSlot:F,usefulKnowledge:o,disableMediaAdaptive:A=!1,breadcrumbs:c,$css:b,className:x,showBackButton:T,onBackClick:N,...h},y)=>{const{down:P}=V(),m=!A&&P("xl"),E=Q(m),s=f(k,E),p=f(F,E);return e.jsxDEV(I,{ref:y,$css:b,className:j(t.root,x),...h,children:[c&&e.jsxDEV(Y,{breadcrumbs:c},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:170,columnNumber:25},void 0),e.jsxDEV(z,{children:[e.jsxDEV(H,{children:[T&&e.jsxDEV(X,{isAdaptive1280:m,onClick:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:175,columnNumber:15},void 0),(u||d||s)&&e.jsxDEV(O,{children:[(u||s)&&e.jsxDEV(K,{children:[e.jsxDEV(Z,{title:u,titleTypographyProps:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:184,columnNumber:21},void 0),s&&e.jsxDEV(G,{children:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:189,columnNumber:23},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:183,columnNumber:19},void 0),e.jsxDEV(u4,{subtitle:d,subtitleTypographyProps:g},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:193,columnNumber:17},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:181,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:173,columnNumber:11},void 0),(o||p)&&e.jsxDEV(J,{$withUsefulKnowledge:!!o,children:[o&&e.jsxDEV(w,{...o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:204,columnNumber:17},void 0),p]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:202,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:172,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageTitle/PageTitle.tsx",lineNumber:164,columnNumber:7},void 0)});r.displayName="PageTitle";try{r.displayName="PageTitle",r.__docgenInfo={description:'Компонент `PageTitle` предназначен для отображения заголовка страницы с опциональными breadcrumbs, кнопкой «назад», заголовком, подзаголовком и правым блоком действий.\nКомпонент автоматически обрабатывает длинные тексты через `TypographyWithAutoTooltip`, показывая тултип при обрезке.\n- `title` — заголовок страницы (текст). Оборачивается в `TypographyWithAutoTooltip` с `variant="H2"` и `bold={true}`.\n- `subtitle` — подзаголовок/описание страницы (текст). Оборачивается в `TypographyWithAutoTooltip` с `variant="BodyS"`.\n- `titleTypographyProps` / `subtitleTypographyProps` — пропсы для настройки `TypographyWithAutoTooltip` (включая `tooltipText`, `tooltipProps`, `lines` и другие).\n- `breadcrumbs` — пропсы для компонента `Breadcrumbs`. По умолчанию `size=\'m\'`, но можно переопределить.\n- `showBackButton` / `onBackClick` — управление отображением кнопки «назад» слева от заголовка.\n- `titleSlot` — кастомный слот правее заголовка.\n- `rightSlot` — контент справа, прижатый к правому краю и к нижней границе компонента.',displayName:"PageTitle",props:{title:{defaultValue:null,description:"Заголовок страницы (текст)",name:"title",required:!1,type:{name:"string"}},className:{defaultValue:null,description:"Дополнительный className для корневого элемента",name:"className",required:!1,type:{name:"string"}},subtitle:{defaultValue:null,description:"Подзаголовок/описание страницы (текст)",name:"subtitle",required:!1,type:{name:"string"}},$css:{defaultValue:null,description:"Кастомные стили styled-components для основного контейнера",name:"$css",required:!1,type:{name:"string | CSSObject | FlattenSimpleInterpolation"}},showBackButton:{defaultValue:null,description:"Показывать ли кнопку со стрелкой назад слева от title",name:"showBackButton",required:!1,type:{name:"boolean"}},onBackClick:{defaultValue:null,description:"Callback при клике на кнопку назад",name:"onBackClick",required:!1,type:{name:"() => void"}},rightSlot:{defaultValue:null,description:`Контент справа (прижат к правому краю и к нижней границе).
Можно передать ReactNode или callback с размерами для адаптива.`,name:"rightSlot",required:!1,type:{name:"PageTitleAdaptiveSlot"}},usefulKnowledge:{defaultValue:null,description:`Настройки кнопки «Полезно знать». Кнопка появляется слева от действий
после подтверждения наличия контента. Требуется EventBusProvider.
Приложение управляет компактным видом через compact.`,name:"usefulKnowledge",required:!1,type:{name:"UsefulKnowledgeOptions"}},disableMediaAdaptive:{defaultValue:{value:"false"},description:`Отключает принудительный адаптив компонента на viewport <= 1280px.
@deprecated Используйте только в крайних случаях, когда команда временно не готова адаптировать вёрстку под 1280px.
@remarks При \`true\` компонент использует desktop-размеры для кастомных слотов и кнопки назад даже на viewport <= 1280px.
Это временный escape hatch, не основной сценарий использования.`,name:"disableMediaAdaptive",required:!1,type:{name:"boolean"}},titleTypographyProps:{defaultValue:null,description:"Пропсы для TypographyWithAutoTooltip в который обернут title",name:"titleTypographyProps",required:!1,type:{name:'Omit<TypographyWithAutoTooltipProps<"H2">, "children" | "variant">'}},subtitleTypographyProps:{defaultValue:null,description:"Пропсы для  TypographyWithAutoTooltip в который обернут subtitle",name:"subtitleTypographyProps",required:!1,type:{name:'Omit<TypographyWithAutoTooltipProps<"BodyS">, "children" | "variant">'}},titleSlot:{defaultValue:null,description:"Кастомный слот правее заголовка, обычно для Badge.\nСтоит сразу за текстом `title` и выровнен по центру его строки.\nМожно передать ReactNode или callback с размерами для адаптива.",name:"titleSlot",required:!1,type:{name:"PageTitleAdaptiveSlot"}},breadcrumbs:{defaultValue:null,description:`Пропсы для Breadcrumbs компонента
По умолчанию size='m'`,name:"breadcrumbs",required:!1,type:{name:"BreadcrumbsPropsComp"}}}}}catch{}export{r as P,t as p};
