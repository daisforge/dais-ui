import{r as f,b as x}from"./react-UEdzNlUe.js";import{c as V}from"./chartCardState-6MC6HqQ0.js";import{C as S}from"./chartPeriodSelect-CUCO9xUF.js";import{w as _,f as E}from"./chartUtils-CRArHKaZ.js";import{c as P,C as D,a as M,u as T}from"./chartPresentation-JMqdQqBd.js";import{F as j,dX as q,dT as N,dd as z,E as $,dS as A,dR as K,dV as R,dp as I}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{s as d}from"./constants-l3qHCBZY.js";import{q as m,A as F}from"./styled-components-BPgNlLKU.js";import{c as B}from"./chartColors-CIuw3P3n.js";const H={0:new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}),1:new Intl.NumberFormat("ru-RU",{minimumFractionDigits:1,maximumFractionDigits:1})};function L(e,t){return e===0?t?"<0,1%":"<1%":`${H[t].format(e)}%`}function le(e){return`color-mix(in oklch, ${e} 34%, transparent)`}function ce(e=5){return Number.isFinite(e)?Math.max(2,Math.min(6,Math.trunc(e))):5}function k(e){return e>0&&Number.isFinite(e)}function ue(e,t){const n=new Set;for(const{id:i,value:s}of e)if(k(s)&&n.add(i),n.size===t)break;return n.size}function b(e){return e.reduce((t,n)=>t+n,0)}function U(e,t){const n=10**t,i=100*n,s=e.map(l=>l*i),c=s.map(Math.floor),r=s.map((l,u)=>({index:u,remainder:l-Math.floor(l)})).sort((l,u)=>u.remainder-l.remainder);for(const{index:l}of r.slice(0,i-b(c)))c[l]=(c[l]??0)+1;return c.map(l=>l/n)}function W(e,t,n){const i=new Map,s=e.map(({value:o})=>o).filter(k),c=Number.isFinite(b(s))?1:s.reduce((o,a)=>Math.max(o,a),0);e.forEach(o=>{if(!k(o.value))return;const a=`item:${o.id}`,v=i.get(a);if(v){v.value+=o.value,v.weight+=o.value/c;return}i.set(a,{key:a,name:o.name,value:o.value,weight:o.value/c})});const r=[...i.values()].sort((o,a)=>a.weight-o.weight),l=r.length>t?t-1:t,u=r.slice(0,l),p=r.slice(l);if(p.length){const o=new Set(p.map(({key:a})=>a));u.push({key:"other",name:"Прочее",value:b(p.map(({value:a})=>a)),weight:b(p.map(({weight:a})=>a)),members:[...i.values()].filter(({key:a})=>o.has(a)).map(({name:a})=>a)})}const h=b(u.map(({weight:o})=>o)),C=u.map(({weight:o})=>o/h),g=U(C,n);return u.map(({weight:o,...a},v)=>({...a,fraction:C[v]??0,share:g[v]??0}))}function de(e,t,n,i){return`${e.name}, ${L(e.share,t)}, ${_(E(e.value,i),n??"")}`}const X={s:250,m:510},me=186,G=m(D).attrs(({$ring:e})=>({$cardAccent:"var(--composition-accent)",$glowSpace:e?"oklab":"oklch"}))`
  ${P}
  --composition-accent: ${({$accent:e="blue"})=>B[e]};
  position: relative;
  width: ${({$width:e})=>e}px;
  height: 250px;
  padding: ${d.x8};
  color: ${j};
  ${q}
  font-size: ${({$ring:e})=>e?16:14}px;
  line-height: 1.3;
  letter-spacing: normal;
  font-synthesis: none;
  font-variant-numeric: ${({$ring:e})=>e?"normal":"tabular-nums"};
  overflow: ${({$ring:e,$hasPeriodSelect:t})=>e&&!t?"hidden":"visible"};
`,J=m.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${d.x4};
  height: ${({$ring:e})=>e?d.x12:d.x10};
`,w=F`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,O=m.h3`
  ${w}
  margin: 0;
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`,Q=m.span`
  ${N}
  letter-spacing: normal;
  display: inline-flex;
  flex: none;
  align-items: center;
  max-width: 45%;
  padding: ${({$ring:e})=>e?d.x2:d.x1} calc(${d.x4} + ${d.x1});
  border-radius: 999px;
  background: ${z};

  span {
    ${w}
  }
`,Y=m.div`
  display: ${({$pending:e})=>e?"flex":"block"};
  position: relative;
  flex: 1;
  min-height: 0;
  margin-top: ${d.x4};
`,pe=m(M)`
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: ${d.x16};
  height: ${d.x16};
  border-radius: 50%;
  color: ${A};
  background: var(--composition-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklch, var(--composition-accent) 45%, transparent);
`,fe=m.i`
  width: ${d.x4};
  height: ${d.x4};
  border-radius: 50%;
  flex: none;
  background: ${({$color:e})=>e};
`,he=F`
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-align: left;

  &:focus-visible {
    outline: 1px solid ${K};
    outline-offset: -1px;
  }
`,ge=m.div`
  display: grid;
  place-items: center;
  height: 100%;
  color: ${$};
`,y=f.forwardRef(({children:e,className:t,size:n,title:i,loadState:s,period:c,headerSelect:r,accent:l,ring:u=!1},p)=>{const h=f.useId();return x.jsxDEV(G,{ref:p,"aria-labelledby":i?h:void 0,className:t,$width:X[n],$accent:l,$ring:u,$hasPeriodSelect:r!==void 0,children:[x.jsxDEV(J,{$ring:u,children:[i&&x.jsxDEV(O,{id:h,title:i,children:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:60,columnNumber:13},void 0),!i&&s==="loading"&&x.jsxDEV(V,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:64,columnNumber:49},void 0),r?x.jsxDEV(S,{...r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:66,columnNumber:13},void 0):c&&x.jsxDEV(Q,{title:c,$ring:u,children:x.jsxDEV("span",{children:c},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:70,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:69,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:58,columnNumber:9},void 0),x.jsxDEV(Y,{$pending:s==="loading"||s==="error",children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:75,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:49,columnNumber:7},void 0)});function xe(e,t){return{onMouseEnter:()=>e.hover(t),onMouseLeave:e.leave,onFocus:n=>{n.currentTarget.matches(":focus-visible")&&e.focus(t)},onBlur:()=>e.focus(null),onClick:()=>e.toggle(t)}}try{y.displayName="CompositionCardFrame",y.__docgenInfo={description:"",displayName:"CompositionCardFrame",props:{className:{defaultValue:null,description:"",name:"className",required:!0,type:{name:"string"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'}]}},title:{defaultValue:null,description:"",name:"title",required:!1,type:{name:"string"}},loadState:{defaultValue:null,description:"",name:"loadState",required:!1,type:{name:"ChartCardLoadState"}},period:{defaultValue:null,description:"",name:"period",required:!1,type:{name:"string"}},headerSelect:{defaultValue:null,description:"",name:"headerSelect",required:!1,type:{name:"ChartPeriodSelectProps"}},accent:{defaultValue:null,description:"",name:"accent",required:!1,type:{name:"ChartCardAccent"}},ring:{defaultValue:{value:"false"},description:"",name:"ring",required:!1,type:{name:"boolean"}}}}}catch{}function Ce(e,t,n){const i=f.useMemo(()=>e?W(e,t,n):[],[e,t,n]),s=f.useMemo(()=>i.filter(({key:r})=>r!=="other").map(({key:r})=>r),[i]),c=T(s);return f.useMemo(()=>i.map(r=>({...r,color:r.key==="other"?R:c.get(r.key)??I})),[c,i])}function ve(e,t,n=0){const[i,s]=f.useState(null),[c,r]=f.useState(null),[l,u]=f.useState(()=>{var o;return t==="first"&&((o=e[0])==null?void 0:o.key)||null}),p=f.useRef(),h=e.find(({key:o})=>o===i),C=e.find(({key:o})=>o===c),g=e.find(({key:o})=>o===l);return f.useEffect(()=>()=>clearTimeout(p.current),[]),f.useEffect(()=>{h||s(null),C||r(null),g||u(null)},[h,C,g]),{active:h??C??g,pinnedKey:g==null?void 0:g.key,hover(o){clearTimeout(p.current),s(o)},leave(){clearTimeout(p.current),n?p.current=setTimeout(()=>s(null),n):s(null)},focus:r,toggle(o){u(a=>a===o?null:o)}}}const be=298,$e=m.div`
  display: flex;
  height: 100%;
  gap: ${d.x12};
`,ke=m.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${d.x1};
`,we=m.span`
  color: ${$};
  font-size: 14px;
  line-height: 18px;
`,ye=m.div`
  ${w}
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
    color: ${$};
  }
`,Ne=m.span`
  ${N}
  flex-shrink: 0;
  letter-spacing: normal;
  color: ${$};
  overflow: hidden;
  text-overflow: ellipsis;
`;export{y as C,ge as E,Ne as N,fe as P,ke as T,ye as V,ue as a,ve as b,me as c,de as d,w as e,L as f,xe as g,pe as h,X as i,$e as j,we as k,le as m,he as p,Ce as u,ce as v,be as w};
