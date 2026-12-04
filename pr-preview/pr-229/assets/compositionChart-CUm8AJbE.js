import{a as P,c as D}from"./chartColors-GQhmEMJK.js";import{w as j,b as q}from"./chartUtils-DSf3bq4H.js";import{dn as V,F as T,dx as z,dy as E,dd as M,E as w,dL as A,dC as K}from"./@sddsjs/sdds_finai-InENm507.js";import{r as C,b as g}from"./react-UEdzNlUe.js";import{c as I}from"./chartCardState-D_uhvw8t.js";import{C as R}from"./chartPeriodSelect-DrXciXpz.js";import{s as u}from"./constants-Cmpxmn6w.js";import{q as m,A as _}from"./styled-components-CxzYahXk.js";import{c as L,C as B,a as H}from"./chartPresentation-CMx3rqHi.js";const U={0:new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}),1:new Intl.NumberFormat("ru-RU",{minimumFractionDigits:1,maximumFractionDigits:1})};function W(e,t){return e===0?t?"<0,1%":"<1%":`${U[t].format(e)}%`}function ce(e){return`color-mix(in oklch, ${e} 34%, transparent)`}function ue(e=5){return Number.isFinite(e)?Math.max(2,Math.min(6,Math.trunc(e))):5}function y(e){return e>0&&Number.isFinite(e)}function de(e,t){const o=new Set;for(const{id:n,value:s}of e)if(y(s)&&o.add(n),o.size===t)break;return o.size}function $(e){return e.reduce((t,o)=>t+o,0)}function G(e,t){const o=10**t,n=100*o,s=e.map(r=>r*n),d=s.map(Math.floor),p=s.map((r,l)=>({index:l,remainder:r-Math.floor(r)})).sort((r,l)=>l.remainder-r.remainder);for(const{index:r}of p.slice(0,n-$(d)))d[r]=(d[r]??0)+1;return d.map(r=>r/o)}function me(e,t,o){const n=new Map,s=e.map(({value:i})=>i).filter(y),d=Number.isFinite($(s))?1:s.reduce((i,a)=>Math.max(i,a),0);e.forEach(i=>{if(!y(i.value))return;const a=`item:${i.id}`,b=n.get(a);if(b){b.value+=i.value,b.weight+=i.value/d;return}n.set(a,{key:a,name:i.name,value:i.value,weight:i.value/d,color:i.color})});const p=[...n.values()].sort((i,a)=>a.weight-i.weight),r=p.length>t?t-1:t,l=p.slice(0,r),f=p.slice(r);if(f.length){const i=new Set(f.map(({key:a})=>a));l.push({key:"other",name:"Прочее",value:$(f.map(({value:a})=>a)),weight:$(f.map(({weight:a})=>a)),color:V,members:[...n.values()].filter(({key:a})=>i.has(a)).map(({name:a})=>a)})}const h=$(l.map(({weight:i})=>i)),v=l.map(({weight:i})=>i/h),x=G(v,o),c=new Set(l.map(({color:i})=>i)),k=P.filter(i=>!c.has(i)).values();return l.map(({weight:i,color:a,...b},F)=>({...b,color:a??k.next().value??V,fraction:v[F]??0,share:x[F]??0}))}function pe(e,t,o,n){return`${e.name}, ${W(e.share,t)}, ${j(q(e.value,n),o??"")}`}const X={s:250,m:510},fe=186,J=m(B).attrs(({$ring:e})=>({$cardAccent:"var(--composition-accent)",$glowSpace:e?"oklab":"oklch"}))`
  ${L}
  --composition-accent: ${({$accent:e="blue"})=>D[e]};
  position: relative;
  width: ${({$width:e})=>e}px;
  height: 250px;
  padding: ${u.x8};
  color: ${T};
  ${z}
  font-size: ${({$ring:e})=>e?16:14}px;
  line-height: 1.3;
  letter-spacing: normal;
  font-synthesis: none;
  font-variant-numeric: ${({$ring:e})=>e?"normal":"tabular-nums"};
  overflow: ${({$ring:e,$hasPeriodSelect:t})=>e&&!t?"hidden":"visible"};
`,O=m.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${u.x4};
  height: ${({$ring:e})=>e?u.x12:u.x10};
`,N=_`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Q=m.h3`
  ${N}
  margin: 0;
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`,Y=m.span`
  ${E}
  letter-spacing: normal;
  display: inline-flex;
  flex: none;
  align-items: center;
  max-width: 45%;
  padding: ${({$ring:e})=>e?u.x2:u.x1} calc(${u.x4} + ${u.x1});
  border-radius: 999px;
  background: ${M};

  span {
    ${N}
  }
`,Z=m.div`
  display: ${({$pending:e})=>e?"flex":"block"};
  position: relative;
  flex: 1;
  min-height: 0;
  margin-top: ${u.x4};
`,he=m(H)`
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: ${u.x16};
  height: ${u.x16};
  border-radius: 50%;
  color: ${A};
  background: var(--composition-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklch, var(--composition-accent) 45%, transparent);
`,xe=m.i`
  width: ${u.x4};
  height: ${u.x4};
  border-radius: 50%;
  flex: none;
  background: ${({$color:e})=>e};
`,ge=_`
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
`,Ce=m.div`
  display: grid;
  place-items: center;
  height: 100%;
  color: ${w};
`,S=C.forwardRef(({children:e,className:t,size:o,title:n,loadState:s,period:d,headerSelect:p,accent:r,ring:l=!1},f)=>{const h=C.useId();return g.jsxDEV(J,{ref:f,"aria-labelledby":n?h:void 0,className:t,$width:X[o],$accent:r,$ring:l,$hasPeriodSelect:p!==void 0,children:[g.jsxDEV(O,{$ring:l,children:[n&&g.jsxDEV(Q,{id:h,title:n,children:n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:60,columnNumber:13},void 0),!n&&s==="loading"&&g.jsxDEV(I,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:64,columnNumber:49},void 0),p?g.jsxDEV(R,{...p},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:66,columnNumber:13},void 0):d&&g.jsxDEV(Y,{title:d,$ring:l,children:g.jsxDEV("span",{children:d},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:70,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:69,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:58,columnNumber:9},void 0),g.jsxDEV(Z,{$pending:s==="loading"||s==="error",children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:75,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:49,columnNumber:7},void 0)});function ve(e,t){return{onMouseEnter:()=>e.hover(t),onMouseLeave:e.leave,onFocus:o=>{o.currentTarget.matches(":focus-visible")&&e.focus(t)},onBlur:()=>e.focus(null),onClick:()=>e.toggle(t)}}try{S.displayName="CompositionCardFrame",S.__docgenInfo={description:"",displayName:"CompositionCardFrame",props:{className:{defaultValue:null,description:"",name:"className",required:!0,type:{name:"string"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'}]}},title:{defaultValue:null,description:"",name:"title",required:!1,type:{name:"string"}},loadState:{defaultValue:null,description:"",name:"loadState",required:!1,type:{name:"ChartCardLoadState"}},period:{defaultValue:null,description:"",name:"period",required:!1,type:{name:"string"}},headerSelect:{defaultValue:null,description:"",name:"headerSelect",required:!1,type:{name:"ChartPeriodSelectProps"}},accent:{defaultValue:null,description:"",name:"accent",required:!1,type:{name:"ChartCardAccent"}},ring:{defaultValue:{value:"false"},description:"",name:"ring",required:!1,type:{name:"boolean"}}}}}catch{}function be(e,t,o=0){const[n,s]=C.useState(null),[d,p]=C.useState(null),[r,l]=C.useState(()=>{var c;return t==="first"&&((c=e[0])==null?void 0:c.key)||null}),f=C.useRef(),h=e.find(({key:c})=>c===n),v=e.find(({key:c})=>c===d),x=e.find(({key:c})=>c===r);return C.useEffect(()=>()=>clearTimeout(f.current),[]),C.useEffect(()=>{h||s(null),v||p(null),x||l(null)},[h,v,x]),{active:h??v??x,pinnedKey:x==null?void 0:x.key,hover(c){clearTimeout(f.current),s(c)},leave(){clearTimeout(f.current),o?f.current=setTimeout(()=>s(null),o):s(null)},focus:p,toggle(c){l(k=>k===c?null:c)}}}const $e=298,we=m.div`
  display: flex;
  height: 100%;
  gap: ${u.x12};
`,ke=m.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${u.x1};
`,ye=m.span`
  color: ${w};
  font-size: 14px;
  line-height: 18px;
`,Ne=m.div`
  ${N}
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
`,Fe=m.span`
  ${E}
  flex-shrink: 0;
  letter-spacing: normal;
  color: ${w};
  overflow: hidden;
  text-overflow: ellipsis;
`;export{S as C,Ce as E,Fe as N,xe as P,ke as T,Ne as V,de as a,me as b,fe as c,pe as d,N as e,W as f,ve as g,he as h,X as i,we as j,ye as k,ce as m,ge as p,be as u,ue as v,$e as w};
