import{c as $}from"./constants-l3qHCBZY.js";import{G as p,dH as l,dp as w}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{q as C,A as y}from"./styled-components-CLO3DtMU.js";import{r as _,j as t}from"./react-DYHuXpTF.js";import{t as d}from"./chartColors-CIuw3P3n.js";const m=.35;function j(r=m){const e=Number.isFinite(r)?Math.max(0,Math.min(1,r)):m;return Math.round(e*26)}const h=`color-mix(in srgb, ${l} 51.5152%, ${p})`,G=C.article`
  --chart-card-point-ring: ${p};

  @supports (color: color-mix(in srgb, black, white)) {
    --chart-card-point-ring: ${h};
  }

  @supports (color: rgb(from black r g b / 1)) {
    --chart-card-point-ring: rgb(from ${h} r g b / 1);
  }

  --chart-card-glow: ${({$glow:r})=>j(r)}%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  border-radius: ${$.l};
  background-color: ${({$solid:r})=>r?p:l};
  background-image: ${({$solid:r})=>r?`linear-gradient(${l}, ${l})`:"none"};

  @supports (color: color-mix(in oklab, currentColor, transparent)) {
    background-image: radial-gradient(
        120% 90% at 100% 100%,
        color-mix(
            in ${({$glowSpace:r="oklab"})=>r},
            ${({$cardAccent:r=w})=>r}
              var(--chart-card-glow),
            transparent
          )
          0%,
        transparent 62%
      )
      ${({$solid:r})=>r?`, linear-gradient(${l}, ${l})`:""};
  }
`,N=y`
  .recharts-wrapper:focus:not(:focus-visible),
  .recharts-wrapper *:focus:not(:focus-visible),
  [role='application']:focus:not(:focus-visible),
  [role='slider']:focus:not(:focus-visible) {
    outline: none;
  }
`;function g({cx:r,cy:e,color:n,ring:a,r:s=4.5}){const c=`point-glow-${_.useId().replace(/:/g,"")}`;if(r==null||e==null)return null;const u=s*2.7;return t.jsxs("g",{pointerEvents:"none",children:[t.jsx("defs",{children:t.jsx("filter",{id:c,x:"-1",y:"-1",width:"3",height:"3",children:t.jsx("feGaussianBlur",{stdDeviation:u*.42})})}),t.jsx("circle",{cx:r,cy:e,r:u,fill:n,opacity:.45,filter:`url(#${c})`}),t.jsx("circle",{cx:r,cy:e,r:s,fill:n,stroke:a,strokeWidth:2})]})}try{g.displayName="PointGlow",g.__docgenInfo={description:"",displayName:"PointGlow",props:{cx:{defaultValue:null,description:"",name:"cx",required:!1,type:{name:"number"}},cy:{defaultValue:null,description:"",name:"cy",required:!1,type:{name:"number"}},color:{defaultValue:null,description:"",name:"color",required:!0,type:{name:"string"}},ring:{defaultValue:null,description:"",name:"ring",required:!0,type:{name:"string"}},r:{defaultValue:{value:"4.5"},description:"",name:"r",required:!1,type:{name:"number"}}}}}catch{}const k=C.button`
  appearance: none;
  border: 0;
  padding: 0;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -3px;
  }
`;function b({action:r,className:e}){return r?t.jsx(k,{className:e,type:"button","aria-label":r.label,onClick:()=>r.onClick(),children:t.jsx("svg",{width:"14",height:"14",viewBox:"0 0 16 16","aria-hidden":"true",children:t.jsx("path",{d:"M3 8h10M9 4l4 4-4 4",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})}):null}try{b.displayName="ChartCardArrow",b.__docgenInfo={description:"",displayName:"ChartCardArrow",props:{action:{defaultValue:null,description:"",name:"action",required:!1,type:{name:"ChartCardAction"}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}}}}}catch{}function x(r,e){const n=new Set,a=[];for(const o of new Set(r)){const i=e.get(o);i===void 0||n.has(i)?a.push(o):n.add(i)}if(!a.length)return e;const s=new Set(e.values()),c=d.filter(o=>!n.has(o)),u=[...c.filter(o=>!s.has(o)),...c.filter(o=>s.has(o))],f=new Map(e);return a.forEach((o,i)=>{f.set(o,u[i]??e.get(o)??d[i%d.length]??w)}),f}function V(r){const[e,n]=_.useState(()=>({keys:r,colors:x(r,new Map)}));if(e.keys===r)return e.colors;const a=x(r,e.colors);return n({keys:r,colors:a}),a}export{G as C,g as P,b as a,N as c,V as u};
