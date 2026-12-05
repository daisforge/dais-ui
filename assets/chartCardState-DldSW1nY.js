import{j as a}from"./react-DYHuXpTF.js";import{e as o,E as m}from"./EmptyState-mFfgFEFV.js";import{s as r,c as f}from"./constants-l3qHCBZY.js";import{dd as y,dG as h}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{v as _}from"./utils-Dr-pGeBJ.js";import{q as t,A as g}from"./styled-components-CLO3DtMU.js";import{cz as x}from"./vendor-CaCP_DZ2.js";import"./@salutejs/sdds-finai-D91-XRRK.js";function D(e){return e.loadState==="loading"||e.loadState==="error"}const S=t.span`
  position: absolute;
  ${_}
`,C=t.div`
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
`,k=t.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
`,d=t(x).attrs({customGradientColor:h,animationDuration:1600})`
  flex-shrink: 0;
  background-color: ${y};

  @media (prefers-reduced-motion: reduce) {
    &&::before {
      animation: none;
    }
  }
`,i=t(d)`
  border-radius: ${f.xs};
  max-height: 100%;
`,l=t.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: ${r.x2};
`;function u({period:e,compact:n}){return a.jsxs(a.Fragment,{children:[a.jsx(d,{"data-chart-placeholder":"title",width:"58%",height:n?r.x8:r.x10}),e&&a.jsx(d,{"data-chart-placeholder":"header-period",width:"24%",height:n?r.x8:r.x12})]})}const b=t(m)`
  min-width: 0;
  min-height: 0;
  flex: 1;
  overflow-wrap: anywhere;

  ${({$compact:e})=>e&&g`
      .${o.icon.trim()} {
        display: none;
      }

      .${o.title}, .${o.subtitle} {
        margin-bottom: ${r.x2};
      }

      .${o.buttons} {
        margin-bottom: 0;
      }
    `}
`;function s({loadState:e,onRetry:n,children:c,compact:p=!1}){return e==="error"?a.jsx(b,{$compact:p,centered:!0,size:"s",variant:"no-content",title:a.jsx("span",{role:"alert",children:"Не удалось загрузить"}),subtitle:"Проверьте соединение и повторите",buttons:n&&[{type:"button",props:{type:"button",view:"secondary",text:"Обновить",onClick:()=>n()}}]}):a.jsxs(a.Fragment,{children:[a.jsx(S,{role:"status",children:"Загрузка данных"}),a.jsx(C,{"aria-busy":"true",children:a.jsx(k,{"aria-hidden":"true",children:c})})]})}try{u.displayName="CardSkeletonHeading",u.__docgenInfo={description:"",displayName:"CardSkeletonHeading",props:{period:{defaultValue:null,description:"",name:"period",required:!1,type:{name:"boolean"}},compact:{defaultValue:null,description:"",name:"compact",required:!1,type:{name:"boolean"}}}}}catch{}try{s.displayName="ChartCardState",s.__docgenInfo={description:"",displayName:"ChartCardState",props:{loadState:{defaultValue:null,description:"Для загрузки или ошибки данные можно не передавать.",name:"loadState",required:!0,type:{name:"enum",value:[{value:'"loading"'},{value:'"error"'}]}},onRetry:{defaultValue:null,description:"",name:"onRetry",required:!1,type:{name:"() => void"}},compact:{defaultValue:{value:"false"},description:"",name:"compact",required:!1,type:{name:"boolean"}}}}}catch{}try{d.displayName="CardSkeletonBlock",d.__docgenInfo={description:"",displayName:"CardSkeletonBlock",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{i.displayName="CardSkeletonPlot",i.__docgenInfo={description:"",displayName:"CardSkeletonPlot",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{l.displayName="CardSkeletonStack",l.__docgenInfo={description:"",displayName:"CardSkeletonStack",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}export{s as C,i as a,d as b,u as c,l as d,D as i};
