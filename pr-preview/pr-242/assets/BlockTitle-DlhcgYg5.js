import{b as e}from"./react-UEdzNlUe.js";import{B as g}from"./Box-BoXglW4y.js";import{T as F,a as b}from"./Typography-BOmoDEth.js";import{h,U as N}from"./UsefulKnowledgeButton-BG1tHEqj.js";import{b as c,e as v,s as S,E as y}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{q as l}from"./styled-components-BPgNlLKU.js";import{j as C}from"./utils-B7bmSnyV.js";import{I as _}from"./@salutejs/sdds-finai-DcpuUoX7.js";import{s as w}from"./@salutejs/plasma-icons-CnF5H68z.js";const t={backButton:"block-title__back-button",container:"block-title__container",contentLeft:"block-title__content-left",description:"block-title__description",topBlock:"block-title__top-block",rightBlock:"block-title__right-block",title:"block-title__title",titleBlock:"block-title__title-block"},V=l.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: ${()=>v};
`,j=l.div`
  display: flex;
  align-items: center;
  gap: ${()=>c};
  margin-bottom: ${()=>c};
`,z=l.div`
  width: 100%;
  margin-bottom: ${()=>c};
`,q=l(F)`
  color: ${()=>y};
  padding-left: ${({$hasLeftSlot:u})=>u?"28px":"0"};
`,$=l.div`
  display: flex;
  min-height: 100%;
  flex-direction: column;
  justify-content: end;
`,I=l.div`
  display: flex;
  min-height: 100%;
  align-items: end;

  ${h}
`,L=l.div`
  display: flex;
  align-items: flex-start;
  gap: ${()=>S};
  flex: 1;
  min-width: 0;
`,H=l.div`
  margin-top: 3px;
`,f={titleBadgeSize:"m",titleIconSize:"s"},K=u=>u==="H4"||u==="H5"?{titleBadgeSize:"s",titleIconSize:"xs"}:f,R=(u,i)=>({...i?K(u):f,buttonSize:i?"xs":"s",actionIconSize:i?"xs":"s"}),U=u=>u?"xxs":"xs",a=(u,i)=>typeof u=="function"?u(i):u,E=({title:u,titleSize:i="H2",titleTooltipProps:r,titleLeftSlot:s,titleRightSlot:d,description:m,topSlot:D,rightSlot:x,usefulKnowledge:p,disableMediaAdaptive:T=!1,containerProps:o,onBackButtonClick:B})=>{const{down:A}=C(),k=!T&&A("xl"),n=R(i,k);return e.jsxDEV(g,{...o,className:`${t.container} ${(o==null?void 0:o.className)??""}`,children:[e.jsxDEV(z,{className:t.topBlock,children:a(D,n)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:49,columnNumber:7},void 0),e.jsxDEV(V,{children:[e.jsxDEV(L,{className:t.contentLeft,children:[B&&e.jsxDEV(H,{className:t.backButton,children:e.jsxDEV(_,{size:U(k),view:"secondary",pin:"circle-circle",onClick:B,children:e.jsxDEV(w,{size:"xs",color:"inherit"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:62,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:56,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:55,columnNumber:13},void 0),e.jsxDEV($,{children:[e.jsxDEV(j,{className:t.titleBlock,children:[a(s,n),e.jsxDEV(b,{tooltipText:typeof u=="string"?u:void 0,variant:i,className:t.title,lines:2,tooltipProps:r,children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:69,columnNumber:15},void 0),a(d,n)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:67,columnNumber:13},void 0),m&&e.jsxDEV(q,{variant:"BodyS",className:t.description,$hasLeftSlot:!!s,children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:81,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:66,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:53,columnNumber:9},void 0),e.jsxDEV(I,{className:t.rightBlock,children:[p&&e.jsxDEV(N,{...p},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:92,columnNumber:31},void 0),a(x,n)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:91,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:52,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/BlockTitle/BlockTitle.tsx",lineNumber:45,columnNumber:5},void 0)};try{E.displayName="BlockTitle",E.__docgenInfo={description:"",displayName:"BlockTitle",props:{title:{defaultValue:null,description:"Текст заголовка",name:"title",required:!1,type:{name:"string"}},titleSize:{defaultValue:{value:"H2"},description:"Размер заголовка",name:"titleSize",required:!1,type:{name:"any"}},titleTooltipProps:{defaultValue:null,description:"Пропсы тултипа, которым оборачивается обрезанный `title`.\n@remarks Тултип показывается автоматически, когда `title` не помещается в две строки.\nПо умолчанию ширина тултипа не ограничена, из-за чего длинный заголовок\nрастягивается в одну строку — ограничьте её через `maxWidth`.\n@example ```tsx\n<BlockTitle\n  title=\"Очень длинный заголовок\"\n  titleTooltipProps={{ maxWidth: '300px', placement: 'auto-start' }}\n/>\n```",name:"titleTooltipProps",required:!1,type:{name:'TypographyWithAutoTooltipProps<"H2">'}},titleLeftSlot:{defaultValue:null,description:"Иконка слева от заголовка (обычно используется иконка)",name:"titleLeftSlot",required:!1,type:{name:"BlockTitleAdaptiveSlot"}},titleRightSlot:{defaultValue:null,description:"Иконка справа от заголовка (обычно используется иконка)",name:"titleRightSlot",required:!1,type:{name:"BlockTitleAdaptiveSlot"}},description:{defaultValue:null,description:"Текст Заголовка",name:"description",required:!1,type:{name:"string"}},topSlot:{defaultValue:null,description:"Слот для верхней части",name:"topSlot",required:!1,type:{name:"BlockTitleAdaptiveSlot"}},rightSlot:{defaultValue:null,description:"Слот для правой части",name:"rightSlot",required:!1,type:{name:"BlockTitleAdaptiveSlot"}},usefulKnowledge:{defaultValue:null,description:`Настройки кнопки «Полезно знать». Кнопка появляется слева от действий
после подтверждения наличия контента. Требуется EventBusProvider.
Приложение управляет компактным видом через compact.`,name:"usefulKnowledge",required:!1,type:{name:"UsefulKnowledgeOptions"}},disableMediaAdaptive:{defaultValue:{value:"false"},description:`Отключает принудительный адаптив компонента на viewport <= 1280px.
@deprecated Используйте только в крайних случаях, когда команда временно не готова адаптировать вёрстку под 1280px.
@remarks При \`true\` компонент использует desktop-размеры для слотов и кнопки назад даже на viewport <= 1280px.
Это временный escape hatch, не основной сценарий использования.`,name:"disableMediaAdaptive",required:!1,type:{name:"boolean"}},containerProps:{defaultValue:null,description:"Передача props в контейнер",name:"containerProps",required:!1,type:{name:"any"}},onBackButtonClick:{defaultValue:null,description:"Callback при клике на кнопку со стрелкой назад слева от заголовка",name:"onBackButtonClick",required:!1,type:{name:"() => void"}}}}}catch{}export{E as B,t as b};
