import{c as s}from"./constants-21JrdrBx.js";import{G as l,dA as e,dh as c}from"./@sddsjs/sdds_finai-DP4jjeRt.js";import{q as n,A as d}from"./styled-components-CxzYahXk.js";import{b as o}from"./react-UEdzNlUe.js";const i=.35;function u(r=i){const a=Number.isFinite(r)?Math.max(0,Math.min(1,r)):i;return Math.round(a*26)}const C=n.article`
  --chart-card-glow: ${({$glow:r})=>u(r)}%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  border-radius: ${({$radius:r})=>r==null?s.l:`${r}px`};
  background-color: ${({$solid:r})=>r?l:e};
  background-image: ${({$solid:r})=>r?`linear-gradient(${e}, ${e})`:"none"};

  @supports (color: color-mix(in oklab, currentColor, transparent)) {
    background-image: radial-gradient(
        120% 90% at 100% 100%,
        color-mix(
            in ${({$glowSpace:r="oklab"})=>r},
            ${({$cardAccent:r=c})=>r}
              var(--chart-card-glow),
            transparent
          )
          0%,
        transparent 62%
      )
      ${({$solid:r})=>r?`, linear-gradient(${e}, ${e})`:""};
  }
`,g=d`
  .recharts-wrapper:focus:not(:focus-visible),
  .recharts-wrapper *:focus:not(:focus-visible),
  [role='application']:focus:not(:focus-visible),
  [role='slider']:focus:not(:focus-visible) {
    outline: none;
  }
`,p=n.button`
  appearance: none;
  border: 0;
  padding: 0;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -3px;
  }
`;function t({action:r,className:a}){return r?o.jsxDEV(p,{className:a,type:"button","aria-label":r.label,onClick:()=>r.onClick(),children:o.jsxDEV("svg",{width:"14",height:"14",viewBox:"0 0 16 16","aria-hidden":"true",children:o.jsxDEV("path",{d:"M3 8h10M9 4l4 4-4 4",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx",lineNumber:38,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx",lineNumber:37,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx",lineNumber:31,columnNumber:5},this):null}try{t.displayName="ChartCardArrow",t.__docgenInfo={description:"",displayName:"ChartCardArrow",props:{action:{defaultValue:null,description:"",name:"action",required:!1,type:{name:"ChartCardAction"}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}}}}}catch{}export{C,t as a,g as c};
