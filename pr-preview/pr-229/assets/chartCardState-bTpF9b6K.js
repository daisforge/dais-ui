import{b as a}from"./react-UEdzNlUe.js";import{e as n,E as h}from"./EmptyState-DjVhDi8G.js";import{s as u,c as C}from"./constants-C6GWE--G.js";import{dr as y,dE as k}from"./@sddsjs/sdds_finai-CTcnfA4b.js";import{v as _}from"./utils-MTCRjxJY.js";import{q as r,A as S}from"./styled-components-IKYyaUSI.js";import{dp as g}from"./vendor-CMrD1JJm.js";import"./@salutejs/sdds-finai-0eFQVzMO.js";const d=.35;function B(e=d){const t=Number.isFinite(e)?Math.max(0,Math.min(1,e)):d;return Math.round(t*26)}const N=r.span`
  position: absolute;
  ${_}
`,x=r.div`
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
`,b=r.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
`,i=r(g).attrs({customGradientColor:k,animationDuration:1600})`
  flex-shrink: 0;
  background-color: ${y};

  @media (prefers-reduced-motion: reduce) {
    &&::before {
      animation: none;
    }
  }
`,o=r(i)`
  border-radius: ${C.xs};
  max-height: 100%;
`,l=r.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: ${u.x2};
`;function s({period:e,compact:t}){return a.jsxDEV(a.Fragment,{children:[a.jsxDEV(i,{"data-chart-placeholder":"title",width:"58%",height:t?u.x8:u.x10},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/chartCardState/ChartCardState.tsx",lineNumber:72,columnNumber:7},this),e&&a.jsxDEV(i,{"data-chart-placeholder":"header-period",width:"24%",height:t?u.x8:u.x12},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/chartCardState/ChartCardState.tsx",lineNumber:78,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/chartCardState/ChartCardState.tsx",lineNumber:71,columnNumber:5},this)}const v=r(h)`
  min-width: 0;
  min-height: 0;
  flex: 1;
  overflow-wrap: anywhere;

  ${({$compact:e})=>e&&S`
      .${n.icon.trim()} {
        display: none;
      }

      .${n.title}, .${n.subtitle} {
        margin-bottom: ${u.x2};
      }

      .${n.buttons} {
        margin-bottom: 0;
      }
    `}
`;function c(e){return e.loadState==="loading"||e.loadState==="error"}function m({loadState:e,onRetry:t,children:p,compact:f=!1}){return e==="error"?a.jsxDEV(v,{$compact:f,centered:!0,size:"s",variant:"no-content",title:a.jsxDEV("span",{role:"alert",children:"Не удалось загрузить"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/chartCardState/ChartCardState.tsx",lineNumber:134,columnNumber:16},this),subtitle:"Проверьте соединение и повторите",buttons:t&&[{type:"button",props:{type:"button",view:"secondary",text:"Обновить",onClick:()=>t()}}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/chartCardState/ChartCardState.tsx",lineNumber:129,columnNumber:7},this):a.jsxDEV(a.Fragment,{children:[a.jsxDEV(N,{role:"status",children:"Загрузка данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/chartCardState/ChartCardState.tsx",lineNumber:155,columnNumber:7},this),a.jsxDEV(x,{"aria-busy":"true",children:a.jsxDEV(b,{"aria-hidden":"true",children:p},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/chartCardState/ChartCardState.tsx",lineNumber:157,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/chartCardState/ChartCardState.tsx",lineNumber:156,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/chartCardState/ChartCardState.tsx",lineNumber:154,columnNumber:5},this)}try{s.displayName="CardSkeletonHeading",s.__docgenInfo={description:"",displayName:"CardSkeletonHeading",props:{period:{defaultValue:null,description:"",name:"period",required:!1,type:{name:"boolean"}},compact:{defaultValue:null,description:"",name:"compact",required:!1,type:{name:"boolean"}}}}}catch{}try{c.displayName="isChartCardPending",c.__docgenInfo={description:"",displayName:"isChartCardPending",props:{loadState:{defaultValue:{value:"'ready'"},description:"Управляемое состояние карточки.",name:"loadState",required:!1,type:{name:"enum",value:[{value:'"loading"'},{value:'"error"'},{value:'"ready"'}]}},onRetry:{defaultValue:null,description:"Действие кнопки «Обновить» в состоянии error.",name:"onRetry",required:!1,type:{name:"() => void"}}}}}catch{}try{m.displayName="ChartCardState",m.__docgenInfo={description:"",displayName:"ChartCardState",props:{loadState:{defaultValue:null,description:"Для загрузки или ошибки данные можно не передавать.",name:"loadState",required:!0,type:{name:"enum",value:[{value:'"loading"'},{value:'"error"'}]}},onRetry:{defaultValue:null,description:"",name:"onRetry",required:!1,type:{name:"() => void"}},compact:{defaultValue:{value:"false"},description:"",name:"compact",required:!1,type:{name:"boolean"}}}}}catch{}try{i.displayName="CardSkeletonBlock",i.__docgenInfo={description:"",displayName:"CardSkeletonBlock",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{o.displayName="CardSkeletonPlot",o.__docgenInfo={description:"",displayName:"CardSkeletonPlot",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{l.displayName="CardSkeletonStack",l.__docgenInfo={description:"",displayName:"CardSkeletonStack",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}export{m as C,s as a,o as b,i as c,B as d,l as e,c as i};
