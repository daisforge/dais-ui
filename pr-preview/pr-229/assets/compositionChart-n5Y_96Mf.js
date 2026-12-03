import{w as T,b as z}from"./chartUtils-BBp4vsx5.js";import{dn as V,dA as M,F as R,dx as A,E as w,dL as K,dy as E,dd as I,dC as B}from"./@sddsjs/sdds_finai-CVC5YMFI.js";import{r as g,b as C}from"./react-UEdzNlUe.js";import{C as G,a as H}from"./chartCardState-TgyntpDb.js";import{C as L}from"./chartPeriodSelect-BkbemqD_.js";import{s as u,c as U}from"./constants-BFl4eytV.js";import{q as p,A as S}from"./styled-components-CxzYahXk.js";import{c as W}from"./chartCardAccents-CuZ1Mz6r.js";import{c as X,a as J,C as O}from"./chartPresentation-UIPhQMNq.js";const Q=`color-mix(in oklch, ${V} 70%, transparent)`,Y={0:new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}),1:new Intl.NumberFormat("ru-RU",{minimumFractionDigits:1,maximumFractionDigits:1})};function Z(e,i){return e===0?i?"<0,1%":"<1%":`${Y[i].format(e)}%`}function me(e){return`color-mix(in oklch, ${e} 34%, transparent)`}function pe(e=5){return Number.isFinite(e)?Math.max(2,Math.min(6,Math.trunc(e))):5}function N(e){return e>0&&Number.isFinite(e)}function fe(e,i){const r=new Set;for(const{id:s,value:n}of e)if(N(n)&&r.add(s),r.size===i)break;return r.size}function $(e){return e.reduce((i,r)=>i+r,0)}function ee(e,i){const r=10**i,s=100*r,n=e.map(o=>o*s),l=n.map(Math.floor),f=n.map((o,m)=>({index:m,remainder:o-Math.floor(o)})).sort((o,m)=>m.remainder-o.remainder);for(const{index:o}of f.slice(0,s-$(l)))l[o]=(l[o]??0)+1;return l.map(o=>o/r)}function he(e,i,r,s){const n=new Map,l=e.map(({value:a})=>a).filter(N),f=Number.isFinite($(l))?1:l.reduce((a,t)=>Math.max(a,t),0);e.forEach((a,t)=>{if(!N(a.value))return;const v=`item:${a.id}`,k=n.get(v);if(k){k.value+=a.value,k.weight+=a.value/f;return}n.set(v,{key:v,name:a.name,value:a.value,weight:a.value/f,color:a.color??i[t%i.length]??V})});const o=[...n.values()].sort((a,t)=>t.weight-a.weight),m=o.length>r?r-1:r,d=o.slice(0,m),h=o.slice(m);if(h.length){const a=new Set(h.map(({key:t})=>t));d.push({key:"other",name:"Прочее",value:$(h.map(({value:t})=>t)),weight:$(h.map(({weight:t})=>t)),color:Q,members:[...n.values()].filter(({key:t})=>a.has(t)).map(({name:t})=>t)})}const b=$(d.map(({weight:a})=>a)),x=d.map(({weight:a})=>a/b),c=ee(x,s);return d.map(({weight:a,...t},v)=>({...t,fraction:x[v]??0,share:c[v]??0}))}function Ce(e,i,r,s){return`${e.name}, ${Z(e.share,i)}, ${T(z(e.value,s),r??"")}`}const D={s:250,m:510},xe=186,P=p.article`
  ${X}
  --composition-accent: ${({$accent:e="blue"})=>W[e]};
  --chart-card-glow: ${({$glow:e})=>J(e)}%;
  box-sizing: border-box;
  position: relative;
  width: ${({$width:e})=>e}px;
  height: 250px;
  display: flex;
  flex-direction: column;
  padding: ${u.x8};
  border-radius: ${({$radius:e})=>e===void 0?U.l:`${e}px`};
  background: radial-gradient(
      120% 90% at 100% 100%,
      color-mix(
          in ${({$ring:e})=>e?"oklab":"oklch"},
          var(--composition-accent) var(--chart-card-glow),
          transparent
        )
        0%,
      transparent 62%
    ),
    ${M};
  color: ${R};
  ${A}
  font-size: ${({$ring:e})=>e?16:14}px;
  line-height: 1.3;
  letter-spacing: normal;
  font-synthesis: none;
  font-variant-numeric: ${({$ring:e})=>e?"normal":"tabular-nums"};
  overflow: ${({$ring:e,$hasPeriodSelect:i})=>e&&!i?"hidden":"visible"};
`,j=p.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${u.x4};
  height: ${({$ring:e})=>e?u.x12:u.x10};
`,y=S`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ie=p.h3`
  ${y}
  margin: 0;
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`,re=p.span`
  ${E}
  letter-spacing: normal;
  display: inline-flex;
  flex: none;
  align-items: center;
  max-width: 45%;
  padding: ${({$ring:e})=>e?u.x2:u.x1} calc(${u.x4} + ${u.x1});
  border-radius: 999px;
  background: ${I};

  span {
    ${y}
  }
`,q=p.div`
  position: relative;
  flex: 1;
  min-height: 0;
  margin-top: ${u.x4};
`,ge=p(O)`
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: ${u.x16};
  height: ${u.x16};
  border-radius: 50%;
  color: ${K};
  background: var(--composition-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklch, var(--composition-accent) 45%, transparent);
`,be=p.i`
  width: ${u.x4};
  height: ${u.x4};
  border-radius: 50%;
  flex: none;
  background: ${({$color:e})=>e};
`,ve=S`
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-align: left;

  &:focus-visible {
    outline: 1px solid ${B};
    outline-offset: -1px;
  }
`,$e=p.div`
  display: grid;
  place-items: center;
  height: 100%;
  color: ${w};
`,F=g.forwardRef(({children:e,className:i,size:r,cardRadius:s,accent:n,cardGlow:l,ring:f=!1,hasPeriod:o,loadState:m,onRetry:d},h)=>C.jsxDEV(P,{ref:h,className:i,$width:D[r],$radius:s,$accent:n,$glow:l,$ring:f,$hasPeriodSelect:!1,children:C.jsxDEV(G,{loadState:m,onRetry:d,children:[C.jsxDEV(j,{$ring:f,children:C.jsxDEV(H,{period:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:79,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:78,columnNumber:9},void 0),C.jsxDEV(q,{children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:81,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:77,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:67,columnNumber:5},void 0)),_=g.forwardRef(({children:e,className:i,size:r,title:s,period:n,headerSelect:l,cardRadius:f,accent:o,cardGlow:m,ring:d=!1},h)=>{const b=g.useId();return C.jsxDEV(P,{ref:h,"aria-labelledby":b,className:i,$width:D[r],$radius:f,$accent:o,$glow:m,$ring:d,$hasPeriodSelect:l!==void 0,children:[C.jsxDEV(j,{$ring:d,children:[C.jsxDEV(ie,{id:b,title:s,children:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:120,columnNumber:11},void 0),l?C.jsxDEV(L,{...l},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:124,columnNumber:13},void 0):n&&C.jsxDEV(re,{title:n,$ring:d,children:C.jsxDEV("span",{children:n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:128,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:127,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:119,columnNumber:9},void 0),C.jsxDEV(q,{children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:133,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:108,columnNumber:7},void 0)});function we(e,i){return{onMouseEnter:()=>e.hover(i),onMouseLeave:e.leave,onFocus:r=>{r.currentTarget.matches(":focus-visible")&&e.focus(i)},onBlur:()=>e.focus(null),onClick:()=>e.toggle(i)}}try{F.displayName="CompositionCardStateFrame",F.__docgenInfo={description:"",displayName:"CompositionCardStateFrame",props:{}}}catch{}try{_.displayName="CompositionCardFrame",_.__docgenInfo={description:"",displayName:"CompositionCardFrame",props:{className:{defaultValue:null,description:"",name:"className",required:!0,type:{name:"string"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'}]}},title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},period:{defaultValue:null,description:"",name:"period",required:!1,type:{name:"string"}},headerSelect:{defaultValue:null,description:"",name:"headerSelect",required:!1,type:{name:"ChartPeriodSelectProps"}},cardRadius:{defaultValue:null,description:"",name:"cardRadius",required:!1,type:{name:"number"}},accent:{defaultValue:null,description:"",name:"accent",required:!1,type:{name:"ChartCardAccent"}},cardGlow:{defaultValue:null,description:"",name:"cardGlow",required:!1,type:{name:"number"}},ring:{defaultValue:{value:"false"},description:"",name:"ring",required:!1,type:{name:"boolean"}}}}}catch{}function ke(e,i,r=0){const[s,n]=g.useState(null),[l,f]=g.useState(null),[o,m]=g.useState(()=>{var c;return i==="first"&&((c=e[0])==null?void 0:c.key)||null}),d=g.useRef(),h=e.find(({key:c})=>c===s),b=e.find(({key:c})=>c===l),x=e.find(({key:c})=>c===o);return g.useEffect(()=>()=>clearTimeout(d.current),[]),g.useEffect(()=>{h||n(null),b||f(null),x||m(null)},[h,b,x]),{active:h??b??x,pinnedKey:x==null?void 0:x.key,hover(c){clearTimeout(d.current),n(c)},leave(){clearTimeout(d.current),r?d.current=setTimeout(()=>n(null),r):n(null)},focus:f,toggle(c){m(a=>a===c?null:c)}}}const Ne=298,ye=p.div`
  display: flex;
  height: 100%;
  gap: ${u.x12};
`,Fe=p.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${u.x1};
`,_e=p.span`
  color: ${w};
  font-size: 14px;
  line-height: 18px;
`,Ve=p.div`
  ${y}
  display: block;
  flex-shrink: 0;
  font-weight: 400;
  font-size: ${({$wide:e})=>e?40:32}px;
  line-height: ${({$wide:e})=>e?46:38}px;
  letter-spacing: -0.02em;

  small {
    margin-left: ${({$percent:e})=>e?0:"5px"};
    font-size: 14px;
    letter-spacing: normal;
    color: ${w};
  }
`,Ee=p.span`
  ${E}
  flex-shrink: 0;
  letter-spacing: normal;
  color: ${w};
  overflow: hidden;
  text-overflow: ellipsis;
`;export{F as C,$e as E,Ee as N,be as P,Fe as T,Ve as V,fe as a,he as b,xe as c,_ as d,y as e,Z as f,Ce as g,we as h,ge as i,D as j,ye as k,_e as l,me as m,ve as p,ke as u,pe as v,Ne as w};
