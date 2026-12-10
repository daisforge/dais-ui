import{b as e}from"./react-UEdzNlUe.js";import{B as b}from"./Box-BoXglW4y.js";import{T as h,a as g}from"./Typography-B5kD67hp.js";import{U as A}from"./UsefulKnowledgeButton-CCi8QG40.js";import{b as c,e as N,s as F,E as v}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{q as l}from"./styled-components-BPgNlLKU.js";import{i as S}from"./utils-B9ySzT77.js";import{I as y}from"./@salutejs/sdds-finai-DcpuUoX7.js";import{s as _}from"./@salutejs/plasma-icons-CnF5H68z.js";const t={backButton:"block-title__back-button",container:"block-title__container",contentLeft:"block-title__content-left",description:"block-title__description",topBlock:"block-title__top-block",rightBlock:"block-title__right-block",title:"block-title__title",titleBlock:"block-title__title-block"},C=l.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: ${()=>N};
`,V=l.div`
  display: flex;
  align-items: center;
  gap: ${()=>c};
  margin-bottom: ${()=>c};
`,w=l.div`
  width: 100%;
  margin-bottom: ${()=>c};
`,j=l(h)`
  color: ${()=>v};
  padding-left: ${({$hasLeftSlot:u})=>u?"28px":"0"};
`,z=l.div`
  display: flex;
  min-height: 100%;
  flex-direction: column;
  justify-content: end;
`,q=l.div`
  display: flex;
  min-height: 100%;
  align-items: end;
`,I=l.div`
  display: flex;
  align-items: flex-start;
  gap: ${()=>F};
  flex: 1;
  min-width: 0;
`,L=l.div`
  margin-top: 3px;
`,E={titleBadgeSize:"m",titleIconSize:"s"},$=u=>u==="H4"||u==="H5"?{titleBadgeSize:"s",titleIconSize:"xs"}:E,H=(u,i)=>({...i?$(u):E,buttonSize:i?"xs":"s",actionIconSize:i?"xs":"s"}),R=u=>u?"xxs":"xs",a=(u,i)=>typeof u=="function"?u(i):u,W=({title:u,titleSize:i="H2",titleTooltipProps:r,titleLeftSlot:s,titleRightSlot:d,description:m,topSlot:f,rightSlot:D,disableMediaAdaptive:T=!1,containerProps:o,onBackButtonClick:p})=>{const{down:x}=S(),k=!T&&x("xl"),n=H(i,k);return e.jsxDEV(b,{...o,className:`${t.container} ${(o==null?void 0:o.className)??""}`,children:[e.jsxDEV(w,{className:t.topBlock,children:a(f,n)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:48,columnNumber:7},void 0),e.jsxDEV(C,{children:[e.jsxDEV(I,{className:t.contentLeft,children:[p&&e.jsxDEV(L,{className:t.backButton,children:e.jsxDEV(y,{size:R(k),view:"secondary",pin:"circle-circle",onClick:p,children:e.jsxDEV(_,{size:"xs",color:"inherit"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:61,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:55,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:54,columnNumber:13},void 0),e.jsxDEV(z,{children:[e.jsxDEV(V,{className:t.titleBlock,children:[a(s,n),e.jsxDEV(g,{tooltipText:typeof u=="string"?u:void 0,variant:i,className:t.title,lines:2,tooltipProps:r,children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:68,columnNumber:15},void 0),a(d,n)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:66,columnNumber:13},void 0),m&&e.jsxDEV(j,{variant:"BodyS",className:t.description,$hasLeftSlot:!!s,children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:80,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:65,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:52,columnNumber:9},void 0),e.jsxDEV(q,{className:t.rightBlock,children:a(D,n)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:90,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:51,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:44,columnNumber:5},void 0)},B=Object.assign(W,{UsefulKnowledgeButton:A});try{B.displayName="BlockTitle",B.__docgenInfo={description:"",displayName:"BlockTitle",props:{title:{defaultValue:null,description:"Текст заголовка",name:"title",required:!1,type:{name:"string"}},titleSize:{defaultValue:{value:"H2"},description:"Размер заголовка",name:"titleSize",required:!1,type:{name:"any"}},titleTooltipProps:{defaultValue:null,description:"Пропсы тултипа, которым оборачивается обрезанный `title`.\n@remarks Тултип показывается автоматически, когда `title` не помещается в две строки.\nПо умолчанию ширина тултипа не ограничена, из-за чего длинный заголовок\nрастягивается в одну строку — ограничьте её через `maxWidth`.\n@example ```tsx\n<BlockTitle\n  title=\"Очень длинный заголовок\"\n  titleTooltipProps={{ maxWidth: '300px', placement: 'auto-start' }}\n/>\n```",name:"titleTooltipProps",required:!1,type:{name:'TypographyWithAutoTooltipProps<"H2">'}},titleLeftSlot:{defaultValue:null,description:"Иконка слева от заголовка (обычно используется иконка)",name:"titleLeftSlot",required:!1,type:{name:"BlockTitleAdaptiveSlot"}},titleRightSlot:{defaultValue:null,description:"Иконка справа от заголовка (обычно используется иконка)",name:"titleRightSlot",required:!1,type:{name:"BlockTitleAdaptiveSlot"}},description:{defaultValue:null,description:"Текст Заголовка",name:"description",required:!1,type:{name:"string"}},topSlot:{defaultValue:null,description:"Слот для верхней части",name:"topSlot",required:!1,type:{name:"BlockTitleAdaptiveSlot"}},rightSlot:{defaultValue:null,description:"Слот для правой части",name:"rightSlot",required:!1,type:{name:"BlockTitleAdaptiveSlot"}},disableMediaAdaptive:{defaultValue:{value:"false"},description:`Отключает принудительный адаптив компонента на viewport <= 1280px.
@deprecated Используйте только в крайних случаях, когда команда временно не готова адаптировать вёрстку под 1280px.
@remarks При \`true\` компонент использует desktop-размеры для слотов и кнопки назад даже на viewport <= 1280px.
Это временный escape hatch, не основной сценарий использования.`,name:"disableMediaAdaptive",required:!1,type:{name:"boolean"}},containerProps:{defaultValue:null,description:"Передача props в контейнер",name:"containerProps",required:!1,type:{name:"any"}},onBackButtonClick:{defaultValue:null,description:"Callback при клике на кнопку со стрелкой назад слева от заголовка",name:"onBackButtonClick",required:!1,type:{name:"() => void"}}}}}catch{}export{B,t as b};
