import{A as s,q as t}from"./styled-components-CxzYahXk.js";import{b as o}from"./react-UEdzNlUe.js";const a=.35;function c(r=a){const e=Number.isFinite(r)?Math.max(0,Math.min(1,r)):a;return Math.round(e*26)}const d=s`
  .recharts-wrapper:focus:not(:focus-visible),
  .recharts-wrapper *:focus:not(:focus-visible),
  [role='application']:focus:not(:focus-visible),
  [role='slider']:focus:not(:focus-visible) {
    outline: none;
  }
`,n=t.button`
  appearance: none;
  border: 0;
  padding: 0;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -3px;
  }
`;function i({action:r,className:e}){return r?o.jsxDEV(n,{className:e,type:"button","aria-label":r.label,onClick:()=>r.onClick(),children:o.jsxDEV("svg",{width:"14",height:"14",viewBox:"0 0 16 16","aria-hidden":"true",children:o.jsxDEV("path",{d:"M3 8h10M9 4l4 4-4 4",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx",lineNumber:38,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx",lineNumber:37,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx",lineNumber:31,columnNumber:5},this):null}try{i.displayName="ChartCardArrow",i.__docgenInfo={description:"",displayName:"ChartCardArrow",props:{action:{defaultValue:null,description:"",name:"action",required:!1,type:{name:"ChartCardAction"}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}}}}}catch{}export{i as C,c as a,d as c};
