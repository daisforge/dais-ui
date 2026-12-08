import{c as N}from"./constants-NblCJRVg.js";import{G as m,dH as s,dp as k}from"./@sddsjs/sdds_finai-n2SDaNy4.js";import{q as C,A as v}from"./styled-components-BPgNlLKU.js";import{r as x,b as a}from"./react-UEdzNlUe.js";import{t as d}from"./chartColors-C_buAQpL.js";const h=.35;function P(r=h){const e=Number.isFinite(r)?Math.max(0,Math.min(1,r)):h;return Math.round(e*26)}const f=`color-mix(in srgb, ${s} 51.5152%, ${m})`,j=C.article`
  --chart-card-point-ring: ${m};

  @supports (color: color-mix(in srgb, black, white)) {
    --chart-card-point-ring: ${f};
  }

  @supports (color: rgb(from black r g b / 1)) {
    --chart-card-point-ring: rgb(from ${f} r g b / 1);
  }

  --chart-card-glow: ${({$glow:r})=>P(r)}%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  border-radius: ${N.l};
  background-color: ${({$solid:r})=>r?m:s};
  background-image: ${({$solid:r})=>r?`linear-gradient(${s}, ${s})`:"none"};

  @supports (color: color-mix(in oklab, currentColor, transparent)) {
    background-image: radial-gradient(
        120% 90% at 100% 100%,
        color-mix(
            in ${({$glowSpace:r="oklab"})=>r},
            ${({$cardAccent:r=k})=>r}
              var(--chart-card-glow),
            transparent
          )
          0%,
        transparent 62%
      )
      ${({$solid:r})=>r?`, linear-gradient(${s}, ${s})`:""};
  }
`,D=v`
  .recharts-wrapper:focus:not(:focus-visible),
  .recharts-wrapper *:focus:not(:focus-visible),
  [role='application']:focus:not(:focus-visible),
  [role='slider']:focus:not(:focus-visible) {
    outline: none;
  }
`;function b({cx:r,cy:e,color:i,ring:t,r:l=4.5}){const u=`point-glow-${x.useId().replace(/:/g,"")}`;if(r==null||e==null)return null;const c=l*2.7;return a.jsxDEV("g",{pointerEvents:"none",children:[a.jsxDEV("defs",{children:a.jsxDEV("filter",{id:u,x:"-1",y:"-1",width:"3",height:"3",children:a.jsxDEV("feGaussianBlur",{stdDeviation:c*.42},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/PointGlow/PointGlow.tsx",lineNumber:20,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/PointGlow/PointGlow.tsx",lineNumber:19,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/PointGlow/PointGlow.tsx",lineNumber:18,columnNumber:7},this),a.jsxDEV("circle",{cx:r,cy:e,r:c,fill:i,opacity:.45,filter:`url(#${u})`},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/PointGlow/PointGlow.tsx",lineNumber:23,columnNumber:7},this),a.jsxDEV("circle",{cx:r,cy:e,r:l,fill:i,stroke:t,strokeWidth:2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/PointGlow/PointGlow.tsx",lineNumber:31,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/PointGlow/PointGlow.tsx",lineNumber:17,columnNumber:5},this)}try{b.displayName="PointGlow",b.__docgenInfo={description:"",displayName:"PointGlow",props:{cx:{defaultValue:null,description:"",name:"cx",required:!1,type:{name:"number"}},cy:{defaultValue:null,description:"",name:"cy",required:!1,type:{name:"number"}},color:{defaultValue:null,description:"",name:"color",required:!0,type:{name:"string"}},ring:{defaultValue:null,description:"",name:"ring",required:!0,type:{name:"string"}},r:{defaultValue:{value:"4.5"},description:"",name:"r",required:!1,type:{name:"number"}}}}}catch{}const G=C.button`
  appearance: none;
  border: 0;
  padding: 0;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -3px;
  }
`;function g({action:r,className:e}){return r?a.jsxDEV(G,{className:e,type:"button","aria-label":r.label,onClick:()=>r.onClick(),children:a.jsxDEV("svg",{width:"14",height:"14",viewBox:"0 0 16 16","aria-hidden":"true",children:a.jsxDEV("path",{d:"M3 8h10M9 4l4 4-4 4",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx",lineNumber:38,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx",lineNumber:37,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx",lineNumber:31,columnNumber:5},this):null}try{g.displayName="ChartCardArrow",g.__docgenInfo={description:"",displayName:"ChartCardArrow",props:{action:{defaultValue:null,description:"",name:"action",required:!1,type:{name:"ChartCardAction"}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}}}}}catch{}function w(r,e){const i=new Set,t=[];for(const o of new Set(r)){const n=e.get(o);n===void 0||i.has(n)?t.push(o):i.add(n)}if(!t.length)return e;const l=new Set(e.values()),u=d.filter(o=>!i.has(o)),c=[...u.filter(o=>!l.has(o)),...u.filter(o=>l.has(o))],p=new Map(e);return t.forEach((o,n)=>{p.set(o,c[n]??e.get(o)??d[n%d.length]??k)}),p}function A(r){const[e,i]=x.useState(()=>({keys:r,colors:w(r,new Map)}));if(e.keys===r)return e.colors;const t=w(r,e.colors);return i({keys:r,colors:t}),t}export{j as C,b as P,g as a,D as c,A as u};
