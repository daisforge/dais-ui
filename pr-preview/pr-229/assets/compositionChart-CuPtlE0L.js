import{r as C,b as x}from"./react-UEdzNlUe.js";import{C as T}from"./chartPeriodSelect-P05wBTQ5.js";import{d as z,C as M,a as R}from"./chartCardState-C6b9zRV0.js";import{dA as A,F as K,dr as I,E as w,dL as B,dp as V,dd as G,dC as H,ds as E}from"./@sddsjs/sdds_finai-Cbyj5MhD.js";import{l as L,C as U,w as W,j as X}from"./utils-tG4u-YB2.js";import{s as d,c as J}from"./constants-D5C7AFMA.js";import{q as p,A as S}from"./styled-components-CxzYahXk.js";import{c as O}from"./chartCardAccents-Dm5vb_0D.js";const D={s:250,m:510},de=186,P=p.article`
  ${L}
  --composition-accent: ${({$accent:e="blue"})=>O[e]};
  --chart-card-glow: ${({$glow:e})=>z(e)}%;
  box-sizing: border-box;
  position: relative;
  width: ${({$width:e})=>e}px;
  height: 250px;
  display: flex;
  flex-direction: column;
  padding: ${d.x8};
  border-radius: ${({$radius:e})=>e===void 0?J.l:`${e}px`};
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
    ${A};
  color: ${K};
  ${I}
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
  gap: ${d.x4};
  height: ${({$ring:e})=>e?d.x12:d.x10};
`,y=S`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Q=p.h3`
  ${y}
  margin: 0;
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`,Y=p.span`
  ${V}
  letter-spacing: normal;
  display: inline-flex;
  flex: none;
  align-items: center;
  max-width: 45%;
  padding: ${({$ring:e})=>e?d.x2:d.x1} calc(${d.x4} + ${d.x1});
  border-radius: 999px;
  background: ${G};

  span {
    ${y}
  }
`,q=p.div`
  position: relative;
  flex: 1;
  min-height: 0;
  margin-top: ${d.x4};
`,me=p(U)`
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: ${d.x16};
  height: ${d.x16};
  border-radius: 50%;
  color: ${B};
  background: var(--composition-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklch, var(--composition-accent) 45%, transparent);
`,pe=p.i`
  width: ${d.x4};
  height: ${d.x4};
  border-radius: 50%;
  flex: none;
  background: ${({$color:e})=>e};
`,fe=S`
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-align: left;

  &:focus-visible {
    outline: 1px solid ${H};
    outline-offset: -1px;
  }
`,he=p.div`
  display: grid;
  place-items: center;
  height: 100%;
  color: ${w};
`,F=C.forwardRef(({children:e,className:i,size:r,cardRadius:s,accent:o,cardGlow:l,ring:f=!1,hasPeriod:a,loadState:m,onRetry:u},h)=>x.jsxDEV(P,{ref:h,className:i,$width:D[r],$radius:s,$accent:o,$glow:l,$ring:f,$hasPeriodSelect:!1,children:x.jsxDEV(M,{loadState:m,onRetry:u,children:[x.jsxDEV(j,{$ring:f,children:x.jsxDEV(R,{period:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/compositionChart/CompositionCardFrame.tsx",lineNumber:81,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/compositionChart/CompositionCardFrame.tsx",lineNumber:80,columnNumber:9},void 0),x.jsxDEV(q,{children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/compositionChart/CompositionCardFrame.tsx",lineNumber:83,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/compositionChart/CompositionCardFrame.tsx",lineNumber:79,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/compositionChart/CompositionCardFrame.tsx",lineNumber:69,columnNumber:5},void 0)),_=C.forwardRef(({children:e,className:i,size:r,title:s,period:o,headerSelect:l,cardRadius:f,accent:a,cardGlow:m,ring:u=!1},h)=>{const b=C.useId();return x.jsxDEV(P,{ref:h,"aria-labelledby":b,className:i,$width:D[r],$radius:f,$accent:a,$glow:m,$ring:u,$hasPeriodSelect:l!==void 0,children:[x.jsxDEV(j,{$ring:u,children:[x.jsxDEV(Q,{id:b,title:s,children:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/compositionChart/CompositionCardFrame.tsx",lineNumber:122,columnNumber:11},void 0),l?x.jsxDEV(T,{...l},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/compositionChart/CompositionCardFrame.tsx",lineNumber:126,columnNumber:13},void 0):o&&x.jsxDEV(Y,{title:o,$ring:u,children:x.jsxDEV("span",{children:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/compositionChart/CompositionCardFrame.tsx",lineNumber:130,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/compositionChart/CompositionCardFrame.tsx",lineNumber:129,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/compositionChart/CompositionCardFrame.tsx",lineNumber:121,columnNumber:9},void 0),x.jsxDEV(q,{children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/compositionChart/CompositionCardFrame.tsx",lineNumber:135,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/utils/compositionChart/CompositionCardFrame.tsx",lineNumber:110,columnNumber:7},void 0)});function xe(e,i){return{onMouseEnter:()=>e.hover(i),onMouseLeave:e.leave,onFocus:r=>{r.currentTarget.matches(":focus-visible")&&e.focus(i)},onBlur:()=>e.focus(null),onClick:()=>e.toggle(i)}}try{F.displayName="CompositionCardStateFrame",F.__docgenInfo={description:"",displayName:"CompositionCardStateFrame",props:{}}}catch{}try{_.displayName="CompositionCardFrame",_.__docgenInfo={description:"",displayName:"CompositionCardFrame",props:{className:{defaultValue:null,description:"",name:"className",required:!0,type:{name:"string"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'}]}},title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},period:{defaultValue:null,description:"",name:"period",required:!1,type:{name:"string"}},headerSelect:{defaultValue:null,description:"",name:"headerSelect",required:!1,type:{name:"ChartPeriodSelectProps"}},cardRadius:{defaultValue:null,description:"",name:"cardRadius",required:!1,type:{name:"number"}},accent:{defaultValue:null,description:"",name:"accent",required:!1,type:{name:"ChartCardAccent"}},cardGlow:{defaultValue:null,description:"",name:"cardGlow",required:!1,type:{name:"number"}},ring:{defaultValue:{value:"false"},description:"",name:"ring",required:!1,type:{name:"boolean"}}}}}catch{}const Z=`color-mix(in oklch, ${E} 70%, transparent)`,ee={0:new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}),1:new Intl.NumberFormat("ru-RU",{minimumFractionDigits:1,maximumFractionDigits:1})};function ie(e,i){return e===0?i?"<0,1%":"<1%":`${ee[i].format(e)}%`}function ge(e){return`color-mix(in oklch, ${e} 34%, transparent)`}function Ce(e=5){return Number.isFinite(e)?Math.max(2,Math.min(6,Math.trunc(e))):5}function N(e){return e>0&&Number.isFinite(e)}function be(e,i){const r=new Set;for(const{id:s,value:o}of e)if(N(o)&&r.add(s),r.size===i)break;return r.size}function $(e){return e.reduce((i,r)=>i+r,0)}function re(e,i){const r=10**i,s=100*r,o=e.map(a=>a*s),l=o.map(Math.floor),f=o.map((a,m)=>({index:m,remainder:a-Math.floor(a)})).sort((a,m)=>m.remainder-a.remainder);for(const{index:a}of f.slice(0,s-$(l)))l[a]=(l[a]??0)+1;return l.map(a=>a/r)}function ve(e,i,r,s){const o=new Map,l=e.map(({value:t})=>t).filter(N),f=Number.isFinite($(l))?1:l.reduce((t,n)=>Math.max(t,n),0);e.forEach((t,n)=>{if(!N(t.value))return;const v=`item:${t.id}`,k=o.get(v);if(k){k.value+=t.value,k.weight+=t.value/f;return}o.set(v,{key:v,name:t.name,value:t.value,weight:t.value/f,color:t.color??i[n%i.length]??E})});const a=[...o.values()].sort((t,n)=>n.weight-t.weight),m=a.length>r?r-1:r,u=a.slice(0,m),h=a.slice(m);if(h.length){const t=new Set(h.map(({key:n})=>n));u.push({key:"other",name:"Прочее",value:$(h.map(({value:n})=>n)),weight:$(h.map(({weight:n})=>n)),color:Z,members:[...o.values()].filter(({key:n})=>t.has(n)).map(({name:n})=>n)})}const b=$(u.map(({weight:t})=>t)),g=u.map(({weight:t})=>t/b),c=re(g,s);return u.map(({weight:t,...n},v)=>({...n,fraction:g[v]??0,share:c[v]??0}))}function $e(e,i,r,s){return`${e.name}, ${ie(e.share,i)}, ${W(X(e.value,s),r??"")}`}function we(e,i,r=0){const[s,o]=C.useState(null),[l,f]=C.useState(null),[a,m]=C.useState(()=>{var c;return i==="first"&&((c=e[0])==null?void 0:c.key)||null}),u=C.useRef(),h=e.find(({key:c})=>c===s),b=e.find(({key:c})=>c===l),g=e.find(({key:c})=>c===a);return C.useEffect(()=>()=>clearTimeout(u.current),[]),C.useEffect(()=>{h||o(null),b||f(null),g||m(null)},[h,b,g]),{active:h??b??g,pinnedKey:g==null?void 0:g.key,hover(c){clearTimeout(u.current),o(c)},leave(){clearTimeout(u.current),r?u.current=setTimeout(()=>o(null),r):o(null)},focus:f,toggle(c){m(t=>t===c?null:c)}}}const ke=298,Ne=p.div`
  display: flex;
  height: 100%;
  gap: ${d.x12};
`,ye=p.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${d.x1};
`,Fe=p.span`
  color: ${w};
  font-size: 14px;
  line-height: 18px;
`,_e=p.div`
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
`,Ve=p.span`
  ${V}
  flex-shrink: 0;
  letter-spacing: normal;
  color: ${w};
  overflow: hidden;
  text-overflow: ellipsis;
`;export{F as C,he as E,Ve as N,pe as P,ye as T,_e as V,be as a,ve as b,de as c,_ as d,y as e,ie as f,$e as g,xe as h,me as i,D as j,Ne as k,Fe as l,ge as m,fe as p,we as u,Ce as v,ke as w};
