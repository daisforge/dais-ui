import{r as f,j as x}from"./react-DYHuXpTF.js";import{c as F}from"./chartCardState-ChIObNNM.js";import{C as P}from"./chartPeriodSelect-Da40COWo.js";import{w as V,f as j}from"./chartUtils-CRArHKaZ.js";import{c as M,C as N,a as T,u as q}from"./chartPresentation-CnnlFK5C.js";import{F as z,dX as E,dT as S,dd as A,E as w,dS as K,dR as R,dV as I,dp as B}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{s as d}from"./constants-l3qHCBZY.js";import{q as m,A as _}from"./styled-components-ESRxc3qb.js";import{c as D}from"./chartColors-CIuw3P3n.js";const H={0:new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}),1:new Intl.NumberFormat("ru-RU",{minimumFractionDigits:1,maximumFractionDigits:1})};function L(e,n){return e===0?n?"<0,1%":"<1%":`${H[n].format(e)}%`}function le(e){return`color-mix(in oklch, ${e} 34%, transparent)`}function ce(e=5){return Number.isFinite(e)?Math.max(2,Math.min(6,Math.trunc(e))):5}function b(e){return e>0&&Number.isFinite(e)}function ue(e,n){const a=new Set;for(const{id:o,value:s}of e)if(b(s)&&a.add(o),a.size===n)break;return a.size}function y(e){return e.reduce((n,a)=>n+a,0)}function U(e,n){const a=10**n,o=100*a,s=e.map(l=>l*o),c=s.map(Math.floor),i=s.map((l,u)=>({index:u,remainder:l-Math.floor(l)})).sort((l,u)=>u.remainder-l.remainder);for(const{index:l}of i.slice(0,o-y(c)))c[l]=(c[l]??0)+1;return c.map(l=>l/a)}function W(e,n,a){const o=new Map,s=e.map(({value:t})=>t).filter(b),c=Number.isFinite(y(s))?1:s.reduce((t,r)=>Math.max(t,r),0);e.forEach(t=>{if(!b(t.value))return;const r=`item:${t.id}`,v=o.get(r);if(v){v.value+=t.value,v.weight+=t.value/c;return}o.set(r,{key:r,name:t.name,value:t.value,weight:t.value/c})});const i=[...o.values()].sort((t,r)=>r.weight-t.weight),l=i.length>n?n-1:n,u=i.slice(0,l),p=i.slice(l);if(p.length){const t=new Set(p.map(({key:r})=>r));u.push({key:"other",name:"Прочее",value:y(p.map(({value:r})=>r)),weight:y(p.map(({weight:r})=>r)),members:[...o.values()].filter(({key:r})=>t.has(r)).map(({name:r})=>r)})}const h=y(u.map(({weight:t})=>t)),$=u.map(({weight:t})=>t/h),g=U($,a);return u.map(({weight:t,...r},v)=>({...r,fraction:$[v]??0,share:g[v]??0}))}function de(e,n,a,o){return`${e.name}, ${L(e.share,n)}, ${V(j(e.value,o),a??"")}`}const X={s:250,m:510},me=186,G=m(N).attrs(({$ring:e})=>({$cardAccent:"var(--composition-accent)",$glowSpace:e?"oklab":"oklch"}))`
  ${M}
  --composition-accent: ${({$accent:e="blue"})=>D[e]};
  position: relative;
  width: ${({$width:e})=>e}px;
  height: 250px;
  padding: ${d.x8};
  color: ${z};
  ${E}
  font-size: ${({$ring:e})=>e?16:14}px;
  line-height: 1.3;
  letter-spacing: normal;
  font-synthesis: none;
  font-variant-numeric: ${({$ring:e})=>e?"normal":"tabular-nums"};
  overflow: ${({$ring:e,$hasPeriodSelect:n})=>e&&!n?"hidden":"visible"};
`,J=m.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${d.x4};
  height: ${({$ring:e})=>e?d.x12:d.x10};
`,C=_`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,O=m.h3`
  ${C}
  margin: 0;
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`,Q=m.span`
  ${S}
  letter-spacing: normal;
  display: inline-flex;
  flex: none;
  align-items: center;
  max-width: 45%;
  padding: ${({$ring:e})=>e?d.x2:d.x1} calc(${d.x4} + ${d.x1});
  border-radius: 999px;
  background: ${A};

  span {
    ${C}
  }
`,Y=m.div`
  display: ${({$pending:e})=>e?"flex":"block"};
  position: relative;
  flex: 1;
  min-height: 0;
  margin-top: ${d.x4};
`,pe=m(T)`
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: ${d.x16};
  height: ${d.x16};
  border-radius: 50%;
  color: ${K};
  background: var(--composition-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklch, var(--composition-accent) 45%, transparent);
`,fe=m.i`
  width: ${d.x4};
  height: ${d.x4};
  border-radius: 50%;
  flex: none;
  background: ${({$color:e})=>e};
`,he=_`
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-align: left;

  &:focus-visible {
    outline: 1px solid ${R};
    outline-offset: -1px;
  }
`,ge=m.div`
  display: grid;
  place-items: center;
  height: 100%;
  color: ${w};
`,k=f.forwardRef(({children:e,className:n,size:a,title:o,loadState:s,period:c,headerSelect:i,accent:l,ring:u=!1},p)=>{const h=f.useId();return x.jsxs(G,{ref:p,"aria-labelledby":o?h:void 0,className:n,$width:X[a],$accent:l,$ring:u,$hasPeriodSelect:i!==void 0,children:[x.jsxs(J,{$ring:u,children:[o&&x.jsx(O,{id:h,title:o,children:o}),!o&&s==="loading"&&x.jsx(F,{}),i?x.jsx(P,{...i}):c&&x.jsx(Q,{title:c,$ring:u,children:x.jsx("span",{children:c})})]}),x.jsx(Y,{$pending:s==="loading"||s==="error",children:e})]})});function xe(e,n){return{onMouseEnter:()=>e.hover(n),onMouseLeave:e.leave,onFocus:a=>{a.currentTarget.matches(":focus-visible")&&e.focus(n)},onBlur:()=>e.focus(null),onClick:()=>e.toggle(n)}}try{k.displayName="CompositionCardFrame",k.__docgenInfo={description:"",displayName:"CompositionCardFrame",props:{className:{defaultValue:null,description:"",name:"className",required:!0,type:{name:"string"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'}]}},title:{defaultValue:null,description:"",name:"title",required:!1,type:{name:"string"}},loadState:{defaultValue:null,description:"",name:"loadState",required:!1,type:{name:"ChartCardLoadState"}},period:{defaultValue:null,description:"",name:"period",required:!1,type:{name:"string"}},headerSelect:{defaultValue:null,description:"",name:"headerSelect",required:!1,type:{name:"ChartPeriodSelectProps"}},accent:{defaultValue:null,description:"",name:"accent",required:!1,type:{name:"ChartCardAccent"}},ring:{defaultValue:{value:"false"},description:"",name:"ring",required:!1,type:{name:"boolean"}}}}}catch{}function $e(e,n,a){const o=f.useMemo(()=>e?W(e,n,a):[],[e,n,a]),s=f.useMemo(()=>o.filter(({key:i})=>i!=="other").map(({key:i})=>i),[o]),c=q(s);return f.useMemo(()=>o.map(i=>({...i,color:i.key==="other"?I:c.get(i.key)??B})),[c,o])}function ve(e,n,a=0){const[o,s]=f.useState(null),[c,i]=f.useState(null),[l,u]=f.useState(()=>{var t;return n==="first"&&((t=e[0])==null?void 0:t.key)||null}),p=f.useRef(),h=e.find(({key:t})=>t===o),$=e.find(({key:t})=>t===c),g=e.find(({key:t})=>t===l);return f.useEffect(()=>()=>clearTimeout(p.current),[]),f.useEffect(()=>{h||s(null),$||i(null),g||u(null)},[h,$,g]),{active:h??$??g,pinnedKey:g==null?void 0:g.key,hover(t){clearTimeout(p.current),s(t)},leave(){clearTimeout(p.current),a?p.current=setTimeout(()=>s(null),a):s(null)},focus:i,toggle(t){u(r=>r===t?null:t)}}}const ye=298,we=m.div`
  display: flex;
  height: 100%;
  gap: ${d.x12};
`,be=m.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${d.x1};
`,Ce=m.span`
  color: ${w};
  font-size: 14px;
  line-height: 18px;
`,ke=m.div`
  ${C}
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
`,Se=m.span`
  ${S}
  flex-shrink: 0;
  letter-spacing: normal;
  color: ${w};
  overflow: hidden;
  text-overflow: ellipsis;
`;export{k as C,ge as E,Se as N,fe as P,be as T,ke as V,ue as a,ve as b,me as c,de as d,C as e,L as f,xe as g,pe as h,X as i,we as j,Ce as k,le as m,he as p,$e as u,ce as v,ye as w};
