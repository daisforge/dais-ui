import{a as P,c as D}from"./chartColors-B3g9mDlh.js";import{w as q,b as j}from"./chartUtils-DSf3bq4H.js";import{dn as V,F as T,dx as z,dy as E,dd as M,E as w,dL as A,dC as K}from"./@sddsjs/sdds_finai-DP4jjeRt.js";import{r as v,b as C}from"./react-UEdzNlUe.js";import{c as R}from"./chartCardState-CHtmOade.js";import{C as I}from"./chartPeriodSelect-DCxKNPQ-.js";import{s as c}from"./constants-21JrdrBx.js";import{q as m,A as _}from"./styled-components-CxzYahXk.js";import{c as L,C as B,a as H}from"./chartPresentation-BuuHZSek.js";const G={0:new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}),1:new Intl.NumberFormat("ru-RU",{minimumFractionDigits:1,maximumFractionDigits:1})};function U(e,a){return e===0?a?"<0,1%":"<1%":`${G[a].format(e)}%`}function ce(e){return`color-mix(in oklch, ${e} 34%, transparent)`}function ue(e=5){return Number.isFinite(e)?Math.max(2,Math.min(6,Math.trunc(e))):5}function y(e){return e>0&&Number.isFinite(e)}function de(e,a){const n=new Set;for(const{id:t,value:s}of e)if(y(s)&&n.add(t),n.size===a)break;return n.size}function $(e){return e.reduce((a,n)=>a+n,0)}function W(e,a){const n=10**a,t=100*n,s=e.map(r=>r*t),d=s.map(Math.floor),p=s.map((r,u)=>({index:u,remainder:r-Math.floor(r)})).sort((r,u)=>u.remainder-r.remainder);for(const{index:r}of p.slice(0,t-$(d)))d[r]=(d[r]??0)+1;return d.map(r=>r/n)}function me(e,a,n){const t=new Map,s=e.map(({value:i})=>i).filter(y),d=Number.isFinite($(s))?1:s.reduce((i,o)=>Math.max(i,o),0);e.forEach(i=>{if(!y(i.value))return;const o=`item:${i.id}`,b=t.get(o);if(b){b.value+=i.value,b.weight+=i.value/d;return}t.set(o,{key:o,name:i.name,value:i.value,weight:i.value/d,color:i.color})});const p=[...t.values()].sort((i,o)=>o.weight-i.weight),r=p.length>a?a-1:a,u=p.slice(0,r),f=p.slice(r);if(f.length){const i=new Set(f.map(({key:o})=>o));u.push({key:"other",name:"Прочее",value:$(f.map(({value:o})=>o)),weight:$(f.map(({weight:o})=>o)),color:V,members:[...t.values()].filter(({key:o})=>i.has(o)).map(({name:o})=>o)})}const x=$(u.map(({weight:i})=>i)),g=u.map(({weight:i})=>i/x),h=W(g,n),l=new Set(u.map(({color:i})=>i)),k=P.filter(i=>!l.has(i)).values();return u.map(({weight:i,color:o,...b},F)=>({...b,color:o??k.next().value??V,fraction:g[F]??0,share:h[F]??0}))}function pe(e,a,n,t){return`${e.name}, ${U(e.share,a)}, ${q(j(e.value,t),n??"")}`}const X={s:250,m:510},fe=186,J=m(B).attrs(({$ring:e})=>({$cardAccent:"var(--composition-accent)",$glowSpace:e?"oklab":"oklch"}))`
  ${L}
  --composition-accent: ${({$accent:e="blue"})=>D[e]};
  position: relative;
  width: ${({$width:e})=>e}px;
  height: 250px;
  padding: ${c.x8};
  color: ${T};
  ${z}
  font-size: ${({$ring:e})=>e?16:14}px;
  line-height: 1.3;
  letter-spacing: normal;
  font-synthesis: none;
  font-variant-numeric: ${({$ring:e})=>e?"normal":"tabular-nums"};
  overflow: ${({$ring:e,$hasPeriodSelect:a})=>e&&!a?"hidden":"visible"};
`,O=m.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${c.x4};
  height: ${({$ring:e})=>e?c.x12:c.x10};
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
  padding: ${({$ring:e})=>e?c.x2:c.x1} calc(${c.x4} + ${c.x1});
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
  margin-top: ${c.x4};
`,he=m(H)`
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: ${c.x16};
  height: ${c.x16};
  border-radius: 50%;
  color: ${A};
  background: var(--composition-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklch, var(--composition-accent) 45%, transparent);
`,xe=m.i`
  width: ${c.x4};
  height: ${c.x4};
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
`,S=v.forwardRef(({children:e,className:a,size:n,title:t,loadState:s,period:d,headerSelect:p,cardRadius:r,accent:u,cardGlow:f,ring:x=!1},g)=>{const h=v.useId();return C.jsxDEV(J,{ref:g,"aria-labelledby":t?h:void 0,className:a,$width:X[n],$radius:r,$accent:u,$glow:f,$ring:x,$hasPeriodSelect:p!==void 0,children:[C.jsxDEV(O,{$ring:x,children:[t&&C.jsxDEV(Q,{id:h,title:t,children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:66,columnNumber:13},void 0),!t&&s==="loading"&&C.jsxDEV(R,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:70,columnNumber:49},void 0),p?C.jsxDEV(I,{...p},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:72,columnNumber:13},void 0):d&&C.jsxDEV(Y,{title:d,$ring:x,children:C.jsxDEV("span",{children:d},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:76,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:75,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:64,columnNumber:9},void 0),C.jsxDEV(Z,{$pending:s==="loading"||s==="error",children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:81,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/CompositionCard/CompositionCardFrame.tsx",lineNumber:53,columnNumber:7},void 0)});function ve(e,a){return{onMouseEnter:()=>e.hover(a),onMouseLeave:e.leave,onFocus:n=>{n.currentTarget.matches(":focus-visible")&&e.focus(a)},onBlur:()=>e.focus(null),onClick:()=>e.toggle(a)}}try{S.displayName="CompositionCardFrame",S.__docgenInfo={description:"",displayName:"CompositionCardFrame",props:{className:{defaultValue:null,description:"",name:"className",required:!0,type:{name:"string"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'}]}},title:{defaultValue:null,description:"",name:"title",required:!1,type:{name:"string"}},loadState:{defaultValue:null,description:"",name:"loadState",required:!1,type:{name:"ChartCardLoadState"}},period:{defaultValue:null,description:"",name:"period",required:!1,type:{name:"string"}},headerSelect:{defaultValue:null,description:"",name:"headerSelect",required:!1,type:{name:"ChartPeriodSelectProps"}},cardRadius:{defaultValue:null,description:"",name:"cardRadius",required:!1,type:{name:"number"}},accent:{defaultValue:null,description:"",name:"accent",required:!1,type:{name:"ChartCardAccent"}},cardGlow:{defaultValue:null,description:"",name:"cardGlow",required:!1,type:{name:"number"}},ring:{defaultValue:{value:"false"},description:"",name:"ring",required:!1,type:{name:"boolean"}}}}}catch{}function be(e,a,n=0){const[t,s]=v.useState(null),[d,p]=v.useState(null),[r,u]=v.useState(()=>{var l;return a==="first"&&((l=e[0])==null?void 0:l.key)||null}),f=v.useRef(),x=e.find(({key:l})=>l===t),g=e.find(({key:l})=>l===d),h=e.find(({key:l})=>l===r);return v.useEffect(()=>()=>clearTimeout(f.current),[]),v.useEffect(()=>{x||s(null),g||p(null),h||u(null)},[x,g,h]),{active:x??g??h,pinnedKey:h==null?void 0:h.key,hover(l){clearTimeout(f.current),s(l)},leave(){clearTimeout(f.current),n?f.current=setTimeout(()=>s(null),n):s(null)},focus:p,toggle(l){u(k=>k===l?null:l)}}}const $e=298,we=m.div`
  display: flex;
  height: 100%;
  gap: ${c.x12};
`,ke=m.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${c.x1};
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
`;export{S as C,Ce as E,Fe as N,xe as P,ke as T,Ne as V,de as a,me as b,fe as c,pe as d,N as e,U as f,ve as g,he as h,X as i,we as j,ye as k,ce as m,ge as p,be as u,ue as v,$e as w};
