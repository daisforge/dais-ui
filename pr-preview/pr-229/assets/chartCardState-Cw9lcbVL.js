import{b as a}from"./react-UEdzNlUe.js";import{e as d,E as p}from"./EmptyState-Bae4NjWu.js";import{s as r,c as h}from"./constants-Cn9HIX1x.js";import{dd as f,dK as C}from"./@sddsjs/sdds_finai-Dje_i9XU.js";import{v as k}from"./utils-DZ6wXK3z.js";import{q as t,A as y}from"./styled-components-CxzYahXk.js";import{dp as S}from"./vendor-BV0gV1VS.js";import"./@salutejs/sdds-finai-D9V7Q0dR.js";function $(e){return e.loadState==="loading"||e.loadState==="error"}const _=t.span`
  position: absolute;
  ${k}
`,g=t.div`
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
`,x=t.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
`,n=t(S).attrs({customGradientColor:C,animationDuration:1600})`
  flex-shrink: 0;
  background-color: ${f};

  @media (prefers-reduced-motion: reduce) {
    &&::before {
      animation: none;
    }
  }
`,o=t(n)`
  border-radius: ${h.xs};
  max-height: 100%;
`,s=t.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: ${r.x2};
`;function u({period:e,compact:i}){return a.jsxDEV(a.Fragment,{children:[a.jsxDEV(n,{"data-chart-placeholder":"title",width:"58%",height:i?r.x8:r.x10},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardState/ChartCardState.tsx",lineNumber:72,columnNumber:7},this),e&&a.jsxDEV(n,{"data-chart-placeholder":"header-period",width:"24%",height:i?r.x8:r.x12},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardState/ChartCardState.tsx",lineNumber:78,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardState/ChartCardState.tsx",lineNumber:71,columnNumber:5},this)}const N=t(p)`
  min-width: 0;
  min-height: 0;
  flex: 1;
  overflow-wrap: anywhere;

  ${({$compact:e})=>e&&y`
      .${d.icon.trim()} {
        display: none;
      }

      .${d.title}, .${d.subtitle} {
        margin-bottom: ${r.x2};
      }

      .${d.buttons} {
        margin-bottom: 0;
      }
    `}
`;function l({loadState:e,onRetry:i,children:m,compact:c=!1}){return e==="error"?a.jsxDEV(N,{$compact:c,centered:!0,size:"s",variant:"no-content",title:a.jsxDEV("span",{role:"alert",children:"Не удалось загрузить"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardState/ChartCardState.tsx",lineNumber:128,columnNumber:16},this),subtitle:"Проверьте соединение и повторите",buttons:i&&[{type:"button",props:{type:"button",view:"secondary",text:"Обновить",onClick:()=>i()}}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardState/ChartCardState.tsx",lineNumber:123,columnNumber:7},this):a.jsxDEV(a.Fragment,{children:[a.jsxDEV(_,{role:"status",children:"Загрузка данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardState/ChartCardState.tsx",lineNumber:149,columnNumber:7},this),a.jsxDEV(g,{"aria-busy":"true",children:a.jsxDEV(x,{"aria-hidden":"true",children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardState/ChartCardState.tsx",lineNumber:151,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardState/ChartCardState.tsx",lineNumber:150,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardState/ChartCardState.tsx",lineNumber:148,columnNumber:5},this)}try{u.displayName="CardSkeletonHeading",u.__docgenInfo={description:"",displayName:"CardSkeletonHeading",props:{period:{defaultValue:null,description:"",name:"period",required:!1,type:{name:"boolean"}},compact:{defaultValue:null,description:"",name:"compact",required:!1,type:{name:"boolean"}}}}}catch{}try{l.displayName="ChartCardState",l.__docgenInfo={description:"",displayName:"ChartCardState",props:{loadState:{defaultValue:null,description:"Для загрузки или ошибки данные можно не передавать.",name:"loadState",required:!0,type:{name:"enum",value:[{value:'"loading"'},{value:'"error"'}]}},onRetry:{defaultValue:null,description:"",name:"onRetry",required:!1,type:{name:"() => void"}},compact:{defaultValue:{value:"false"},description:"",name:"compact",required:!1,type:{name:"boolean"}}}}}catch{}try{n.displayName="CardSkeletonBlock",n.__docgenInfo={description:"",displayName:"CardSkeletonBlock",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{o.displayName="CardSkeletonPlot",o.__docgenInfo={description:"",displayName:"CardSkeletonPlot",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{s.displayName="CardSkeletonStack",s.__docgenInfo={description:"",displayName:"CardSkeletonStack",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}export{l as C,o as a,n as b,u as c,s as d,$ as i};
