import{r as f,b as C}from"./react-UEdzNlUe.js";import{c as V}from"./chartCardState-BneICYqy.js";import{c as P,C as S,b as _,a as E,u as T}from"./chartPresentation-dTJ327wW.js";import{C as q}from"./chartPeriodSelect-CUCO9xUF.js";import{w as D,f as M}from"./chartUtils-CRArHKaZ.js";import{F as j,dX as z,dT as w,dd as A,E as $,dS as K,dR as B,dV as R,dp as I}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{s as c}from"./constants-l3qHCBZY.js";import{q as p,A as N}from"./styled-components-BPgNlLKU.js";import{c as L}from"./chartColors-CIuw3P3n.js";const H={0:new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}),1:new Intl.NumberFormat("ru-RU",{minimumFractionDigits:1,maximumFractionDigits:1})};function U(e,i){return e===0?i?"<0,1%":"<1%":`${H[i].format(e)}%`}function le(e){return`color-mix(in oklch, ${e} 34%, transparent)`}function ue(e=5){return Number.isFinite(e)?Math.max(2,Math.min(6,Math.trunc(e))):5}function k(e){return e>0&&Number.isFinite(e)}function ce(e,i){const a=new Set;for(const{id:o,value:l}of e)if(k(l)&&a.add(o),a.size===i)break;return a.size}function b(e){return e.reduce((i,a)=>i+a,0)}function W(e,i){const a=10**i,o=100*a,l=e.map(r=>r*o),d=l.map(Math.floor),s=l.map((r,u)=>({index:u,remainder:r-Math.floor(r)})).sort((r,u)=>u.remainder-r.remainder);for(const{index:r}of s.slice(0,o-b(d)))d[r]=(d[r]??0)+1;return d.map(r=>r/a)}function X(e,i,a){const o=new Map,l=e.map(({value:t})=>t).filter(k),d=Number.isFinite(b(l))?1:l.reduce((t,n)=>Math.max(t,n),0);e.forEach(t=>{if(!k(t.value))return;const n=`item:${t.id}`,v=o.get(n);if(v){v.value+=t.value,v.weight+=t.value/d;return}o.set(n,{key:n,name:t.name,value:t.value,weight:t.value/d})});const s=[...o.values()].sort((t,n)=>n.weight-t.weight),r=s.length>i?i-1:i,u=s.slice(0,r),m=s.slice(r);if(m.length){const t=new Set(m.map(({key:n})=>n));u.push({key:"other",name:"Прочее",value:b(m.map(({value:n})=>n)),weight:b(m.map(({weight:n})=>n)),members:[...o.values()].filter(({key:n})=>t.has(n)).map(({name:n})=>n)})}const x=b(u.map(({weight:t})=>t)),h=u.map(({weight:t})=>t/x),g=W(h,a);return u.map(({weight:t,...n},v)=>({...n,fraction:h[v]??0,share:g[v]??0}))}function de(e,i,a,o){return`${e.name}, ${U(e.share,i)}, ${D(M(e.value,o),a??"")}`}const G={s:250,m:510},me=186,J=p(S).attrs(({$ring:e})=>({$cardAccent:"var(--composition-accent)",$glowSpace:e?"oklab":"oklch"}))`
  ${P}
  --composition-accent: ${({$accent:e="blue"})=>L[e]};
  position: relative;
  width: ${({$width:e})=>e}px;
  height: 250px;
  padding: ${c.x8};
  color: ${j};
  ${z}
  font-size: ${({$ring:e})=>e?16:14}px;
  line-height: 1.3;
  letter-spacing: normal;
  font-synthesis: none;
  font-variant-numeric: ${({$ring:e})=>e?"normal":"tabular-nums"};
  overflow: ${({$ring:e,$hasPeriodSelect:i})=>e&&!i?"hidden":"visible"};
`,O=p.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${c.x4};
  min-height: ${({$ring:e})=>e?c.x12:c.x10};
`,F=N`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Q=p.span`
  ${w}
  letter-spacing: normal;
  display: inline-flex;
  flex: none;
  align-items: center;
  max-width: 45%;
  padding: ${({$ring:e})=>e?c.x2:c.x1} calc(${c.x4} + ${c.x1});
  border-radius: 999px;
  background: ${A};

  span {
    ${F}
  }
`,Y=p.div`
  display: ${({$pending:e})=>e?"flex":"block"};
  position: relative;
  flex: 1;
  min-height: 0;
  margin-top: ${c.x4};
`,pe=p(_)`
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: ${c.x16};
  height: ${c.x16};
  border-radius: 50%;
  color: ${K};
  background: var(--composition-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklch, var(--composition-accent) 45%, transparent);
`,fe=p.i`
  width: ${c.x4};
  height: ${c.x4};
  border-radius: 50%;
  flex: none;
  background: ${({$color:e})=>e};
`,he=N`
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
`,ge=p.div`
  display: grid;
  place-items: center;
  height: 100%;
  color: ${$};
`,y=f.forwardRef(({children:e,className:i,size:a,title:o,fullTitle:l,titleLines:d,titleTooltipProps:s,loadState:r,period:u,headerSelect:m,accent:x,ring:h=!1},g)=>{const t=f.useId();return C.jsxDEV(J,{ref:g,"aria-labelledby":o?t:void 0,className:i,$width:G[a],$accent:x,$ring:h,$hasPeriodSelect:m!==void 0,children:[C.jsxDEV(O,{$ring:h,children:[o&&C.jsxDEV(E,{id:t,title:o,fullTitle:l,level:3,titleLines:d,titleTooltipProps:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:60,columnNumber:13},void 0),!o&&r==="loading"&&C.jsxDEV(V,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:69,columnNumber:49},void 0),m?C.jsxDEV(q,{...m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:71,columnNumber:13},void 0):u&&C.jsxDEV(Q,{title:u,$ring:h,children:C.jsxDEV("span",{children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:75,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:74,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:58,columnNumber:9},void 0),C.jsxDEV(Y,{$pending:r==="loading"||r==="error",children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:80,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:49,columnNumber:7},void 0)});function Ce(e,i){return{onMouseEnter:()=>e.hover(i),onMouseLeave:e.leave,onFocus:a=>{a.currentTarget.matches(":focus-visible")&&e.focus(i)},onBlur:()=>e.focus(null),onClick:()=>e.toggle(i)}}try{y.displayName="CompositionCardFrame",y.__docgenInfo={description:"",displayName:"CompositionCardFrame",props:{className:{defaultValue:null,description:"",name:"className",required:!0,type:{name:"string"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'}]}},title:{defaultValue:null,description:"",name:"title",required:!1,type:{name:"string"}},fullTitle:{defaultValue:null,description:"",name:"fullTitle",required:!1,type:{name:"string"}},loadState:{defaultValue:null,description:"",name:"loadState",required:!1,type:{name:"ChartCardLoadState"}},period:{defaultValue:null,description:"",name:"period",required:!1,type:{name:"string"}},headerSelect:{defaultValue:null,description:"",name:"headerSelect",required:!1,type:{name:"ChartPeriodSelectProps"}},accent:{defaultValue:null,description:"",name:"accent",required:!1,type:{name:"ChartCardAccent"}},ring:{defaultValue:{value:"false"},description:"",name:"ring",required:!1,type:{name:"boolean"}},titleTooltipProps:{defaultValue:null,description:"",name:"titleTooltipProps",required:!0,type:{name:"ChartCardBaseProps"}},titleLines:{defaultValue:null,description:"",name:"titleLines",required:!0,type:{name:"ChartCardBaseProps"}}}}}catch{}function xe(e,i,a){const o=f.useMemo(()=>e?X(e,i,a):[],[e,i,a]),l=f.useMemo(()=>o.filter(({key:s})=>s!=="other").map(({key:s})=>s),[o]),d=T(l);return f.useMemo(()=>o.map(s=>({...s,color:s.key==="other"?R:d.get(s.key)??I})),[d,o])}function ve(e,i,a=0){const[o,l]=f.useState(null),[d,s]=f.useState(null),[r,u]=f.useState(()=>{var t;return i==="first"&&((t=e[0])==null?void 0:t.key)||null}),m=f.useRef(),x=e.find(({key:t})=>t===o),h=e.find(({key:t})=>t===d),g=e.find(({key:t})=>t===r);return f.useEffect(()=>()=>clearTimeout(m.current),[]),f.useEffect(()=>{x||l(null),h||s(null),g||u(null)},[x,h,g]),{active:x??h??g,pinnedKey:g==null?void 0:g.key,hover(t){clearTimeout(m.current),l(t)},leave(){clearTimeout(m.current),a?m.current=setTimeout(()=>l(null),a):l(null)},focus:s,toggle(t){u(n=>n===t?null:t)}}}const be=298,$e=p.div`
  display: flex;
  height: 100%;
  gap: ${c.x12};
`,ke=p.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${c.x1};
`,ye=p.span`
  color: ${$};
  font-size: 14px;
  line-height: 18px;
`,we=p.div`
  ${F}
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
`,Ne=p.span`
  ${w}
  flex-shrink: 0;
  letter-spacing: normal;
  color: ${$};
  overflow: hidden;
  text-overflow: ellipsis;
`;export{y as C,ge as E,Ne as N,fe as P,ke as T,we as V,ce as a,ve as b,me as c,de as d,F as e,U as f,Ce as g,pe as h,G as i,$e as j,ye as k,le as m,he as p,xe as u,ue as v,be as w};
