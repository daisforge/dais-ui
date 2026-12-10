import{b as t,r as x}from"./react-UEdzNlUe.js";import{a as v}from"./Typography-CdVJdXF-.js";import{q as h,A as y}from"./styled-components-BPgNlLKU.js";import{c as _}from"./constants-l3qHCBZY.js";import{G as p,dH as c,dp as N}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{t as m}from"./chartColors-CIuw3P3n.js";const P=h.div`
  flex: 1;
  min-width: 0;

  h3,
  h4 {
    width: 100%;
    min-width: 0;
    margin: 0;
    letter-spacing: normal;
    overflow-wrap: anywhere;
  }
`;function f({title:e,fullTitle:r=e,id:i,level:o=4,compact:l=!1,titleLines:n=2,titleTooltipProps:u}){const{text:d=r,...a}=u??{},s=Number.isInteger(n)&&n>=1?n:2;return t.jsxDEV(P,{children:t.jsxDEV(v,{as:o===3?"h3":"h4",id:i,variant:l?"BodyS":"BodyM",bold:!0,lines:s,tooltipText:d,tooltipProps:{...a,maxWidth:"min(320px, calc(100vw - 24px))"},children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardTitle.tsx",lineNumber:43,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardTitle.tsx",lineNumber:42,columnNumber:5},this)}try{f.displayName="ChartCardTitle",f.__docgenInfo={description:"",displayName:"ChartCardTitle",props:{title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},fullTitle:{defaultValue:null,description:"",name:"fullTitle",required:!1,type:{name:"string"}},id:{defaultValue:null,description:"",name:"id",required:!1,type:{name:"string"}},level:{defaultValue:{value:"4"},description:"",name:"level",required:!1,type:{name:"enum",value:[{value:"3"},{value:"4"}]}},compact:{defaultValue:{value:"false"},description:"",name:"compact",required:!1,type:{name:"boolean"}},titleTooltipProps:{defaultValue:null,description:"",name:"titleTooltipProps",required:!0,type:{name:"ChartCardBaseProps"}},titleLines:{defaultValue:{value:"2"},description:"",name:"titleLines",required:!1,type:{name:"ChartCardBaseProps"}}}}}catch{}const g=.35;function V(e=g){const r=Number.isFinite(e)?Math.max(0,Math.min(1,e)):g;return Math.round(r*26)}const b=`color-mix(in srgb, ${c} 51.5152%, ${p})`,A=h.article`
  --chart-card-point-ring: ${p};

  @supports (color: color-mix(in srgb, black, white)) {
    --chart-card-point-ring: ${b};
  }

  @supports (color: rgb(from black r g b / 1)) {
    --chart-card-point-ring: rgb(from ${b} r g b / 1);
  }

  --chart-card-glow: ${({$glow:e})=>V(e)}%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  border-radius: ${_.l};
  background-color: ${({$solid:e})=>e?p:c};
  background-image: ${({$solid:e})=>e?`linear-gradient(${c}, ${c})`:"none"};

  @supports (color: color-mix(in oklab, currentColor, transparent)) {
    background-image: radial-gradient(
        120% 90% at 100% 100%,
        color-mix(
            in ${({$glowSpace:e="oklab"})=>e},
            ${({$cardAccent:e=N})=>e}
              var(--chart-card-glow),
            transparent
          )
          0%,
        transparent 62%
      )
      ${({$solid:e})=>e?`, linear-gradient(${c}, ${c})`:""};
  }
`,M=y`
  .recharts-wrapper:focus:not(:focus-visible),
  .recharts-wrapper *:focus:not(:focus-visible),
  [role='application']:focus:not(:focus-visible),
  [role='slider']:focus:not(:focus-visible) {
    outline: none;
  }
`;function w({cx:e,cy:r,color:i,ring:o,r:l=4.5}){const n=`point-glow-${x.useId().replace(/:/g,"")}`;if(e==null||r==null)return null;const u=l*2.7;return t.jsxDEV("g",{pointerEvents:"none",children:[t.jsxDEV("defs",{children:t.jsxDEV("filter",{id:n,x:"-1",y:"-1",width:"3",height:"3",children:t.jsxDEV("feGaussianBlur",{stdDeviation:u*.42},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/PointGlow/PointGlow.tsx",lineNumber:20,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/PointGlow/PointGlow.tsx",lineNumber:19,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/PointGlow/PointGlow.tsx",lineNumber:18,columnNumber:7},this),t.jsxDEV("circle",{cx:e,cy:r,r:u,fill:i,opacity:.45,filter:`url(#${n})`},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/PointGlow/PointGlow.tsx",lineNumber:23,columnNumber:7},this),t.jsxDEV("circle",{cx:e,cy:r,r:l,fill:i,stroke:o,strokeWidth:2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/PointGlow/PointGlow.tsx",lineNumber:31,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/PointGlow/PointGlow.tsx",lineNumber:17,columnNumber:5},this)}try{w.displayName="PointGlow",w.__docgenInfo={description:"",displayName:"PointGlow",props:{cx:{defaultValue:null,description:"",name:"cx",required:!1,type:{name:"number"}},cy:{defaultValue:null,description:"",name:"cy",required:!1,type:{name:"number"}},color:{defaultValue:null,description:"",name:"color",required:!0,type:{name:"string"}},ring:{defaultValue:null,description:"",name:"ring",required:!0,type:{name:"string"}},r:{defaultValue:{value:"4.5"},description:"",name:"r",required:!1,type:{name:"number"}}}}}catch{}const G=h.button`
  appearance: none;
  border: 0;
  padding: 0;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -3px;
  }
`;function C({action:e,className:r}){return e?t.jsxDEV(G,{className:r,type:"button","aria-label":e.label,onClick:()=>e.onClick(),children:t.jsxDEV("svg",{width:"14",height:"14",viewBox:"0 0 16 16","aria-hidden":"true",children:t.jsxDEV("path",{d:"M3 8h10M9 4l4 4-4 4",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx",lineNumber:38,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx",lineNumber:37,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx",lineNumber:31,columnNumber:5},this):null}try{C.displayName="ChartCardArrow",C.__docgenInfo={description:"",displayName:"ChartCardArrow",props:{action:{defaultValue:null,description:"",name:"action",required:!1,type:{name:"ChartCardAction"}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}}}}}catch{}function k(e,r){const i=new Set,o=[];for(const a of new Set(e)){const s=r.get(a);s===void 0||i.has(s)?o.push(a):i.add(s)}if(!o.length)return r;const l=new Set(r.values()),n=m.filter(a=>!i.has(a)),u=[...n.filter(a=>!l.has(a)),...n.filter(a=>l.has(a))],d=new Map(r);return o.forEach((a,s)=>{d.set(a,u[s]??r.get(a)??m[s%m.length]??N)}),d}function B(e){const[r,i]=x.useState(()=>({keys:e,colors:k(e,new Map)}));if(r.keys===e)return r.colors;const o=k(e,r.colors);return i({keys:e,colors:o}),o}export{A as C,w as P,f as a,C as b,M as c,B as u};
