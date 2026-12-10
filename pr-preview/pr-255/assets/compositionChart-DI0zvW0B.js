import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-COPvLerv.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as u,o as d}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{i as f,r as p}from"./chartColors-C2kIPOEj.js";import{c as m,m as h,u as g}from"./chartUtils-C3mC2GFU.js";import{n as ee,o as _}from"./chartCardState-CWK_3dl1.js";import{n as v,t as te}from"./chartPeriodSelect-CryZkMNS.js";import{i as y,n as ne,r as re,t as ie}from"./chartCardText-BUuBc711.js";import{a as ae,c as oe,f as se,h as ce,i as le,m as ue,o as de,p as fe,r as pe,s as me}from"./chartPresentation-D_v0YukO.js";function b(e,t){return e===0?t?`<0,1%`:`<1%`:`${C[t].format(e)}%`}function he(e){return`color-mix(in oklch, ${e} 55%, transparent)`}function ge(e=5){return Number.isFinite(e)?Math.max(2,Math.min(6,Math.trunc(e))):5}function x(e){return e>0&&Number.isFinite(e)}function _e(e,t){let n=new Set;for(let{id:r,value:i}of e)if(x(i)&&n.add(r),n.size===t)break;return n.size}function S(e){return e.reduce((e,t)=>e+t,0)}function ve(e,t){let n=10**t,r=100*n,i=e.map(e=>e*r),a=i.map(Math.floor),o=i.map((e,t)=>({index:t,remainder:e-Math.floor(e)})).sort((e,t)=>t.remainder-e.remainder);for(let{index:e}of o.slice(0,r-S(a)))a[e]=(a[e]??0)+1;return a.map(e=>e/n)}function ye(e,t,n){let r=new Map,i=e.map(({value:e})=>e).filter(x),a=Number.isFinite(S(i))?1:i.reduce((e,t)=>Math.max(e,t),0);e.forEach(e=>{if(!x(e.value))return;let t=`item:${e.id}`,n=r.get(t);n?(n.value+=e.value,n.weight+=e.value/a):r.set(t,{key:t,name:e.name,value:e.value,weight:e.value/a})});let o=[...r.values()].sort((e,t)=>t.weight-e.weight),s=o.length>t?t-1:t,c=o.slice(0,s),l=o.slice(s);if(l.length){let e=new Set(l.map(({key:e})=>e));c.push({key:`other`,name:`Прочее`,value:S(l.map(({value:e})=>e)),weight:S(l.map(({weight:e})=>e)),members:[...r.values()].filter(({key:t})=>e.has(t)).map(({name:e})=>e)})}let u=S(c.map(({weight:e})=>e)),d=c.map(({weight:e})=>e/u),f=ve(d,n);return c.map(({weight:e,...t},n)=>({...t,fraction:d[n]??0,share:f[n]??0}))}function be(e,t,n,r){return`${e.name}, ${b(e.share,t)}, ${h(m(e.value,r),n??``)}`}function xe(e){return e.members?`${e.name}: ${e.members.join(`, `)}`:e.name}var C;function w(){return(w=e((()=>{g(),C={0:new Intl.NumberFormat(`ru-RU`,{maximumFractionDigits:0}),1:new Intl.NumberFormat(`ru-RU`,{minimumFractionDigits:1,maximumFractionDigits:1})}})))()}var T,E,D,O,k,A,j,Se,M,N;function P(){return(P=e((()=>{f(),de(),y(),ce(),fe(),d(),l(),s(),r(),T={s:250,m:510},E=a(ue).attrs(({$ring:e})=>({$cardAccent:`var(--composition-accent)`,$glowSpace:e?`oklab`:`oklch`}))`
  ${se}
  --composition-accent: ${({$accent:e=`blue`})=>p[e]};
  position: relative;
  width: ${({$width:e})=>e}px;
  --chart-card-height: ${250}px;
  height: ${250}px;
  padding: ${u.x8};
  color: ${o.textPrimary};
  ${c.textS}
  font-size: ${({$ring:e})=>e?16:14}px;
  line-height: 1.3;
  letter-spacing: normal;
  font-synthesis: none;
  font-variant-numeric: ${({$ring:e})=>e?`normal`:`tabular-nums`};
  overflow: ${({$ring:e,$hasPeriodSelect:t})=>e&&!t?`hidden`:`visible`};
`,D=a.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${u.x4};
  min-height: ${({$ring:e})=>e?u.x12:u.x10};
`,O=i`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,k=a.h3`
  ${re}
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`,A=a.div`
  display: ${({$pending:e})=>e?`flex`:`block`};
  position: relative;
  flex: 1;
  min-height: 0;
  margin-top: ${u.x4};
`,j=a(ae)`
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: ${u.x16};
  height: ${u.x16};
  border-radius: 50%;
  color: ${o.onDarkTextPrimary};
  background: var(--composition-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklch, var(--composition-accent) 45%, transparent);
`,Se=a.i`
  width: ${u.x4};
  height: ${u.x4};
  border-radius: 50%;
  flex: none;
  background: ${({$color:e})=>e};
`,M=i`
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-align: left;

  &:focus-visible {
    outline: 1px solid ${o.outlineAccent};
    outline-offset: -1px;
  }
`,N=a.div`
  display: grid;
  place-items: center;
  height: 100%;
  color: ${o.textSecondary};
`})))()}function Ce(e){let[t,n]=(0,F.useState)(null),[r,i]=(0,F.useState)();return L(()=>{if(!t||typeof ResizeObserver>`u`)return;let e=()=>i(t.clientHeight||void 0);e();let n=new ResizeObserver(e);return n.observe(t),()=>n.disconnect()},[t]),[n,Math.min(e,r??e)]}function we(e,t,{hover:n=!1}={}){return{...n&&{onMouseEnter:()=>e.hover(t),onMouseLeave:e.leave},onFocus:n=>{n.currentTarget.matches(`:focus-visible`)&&e.focus(t)},onBlur:()=>e.focus(null),onClick:()=>e.toggle(t)}}var F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{_(),v(),y(),me(),F=t(),P(),I=n(),L=typeof window>`u`?F.useEffect:F.useLayoutEffect,R=32,z=(0,F.createContext)(T.s-R),B=(0,F.createContext)(186),V=()=>(0,F.useContext)(z),H=()=>(0,F.useContext)(B),U=(0,F.forwardRef)(({children:e,className:t,size:n,title:r,fullTitle:i=r,titleLines:a,titleTooltipProps:o,loadState:s,period:c,headerSelect:l,accent:u,ring:d=!1,stretch:f=!1},p)=>{let m=(0,F.useId)(),[h,g,_]=oe({width:T[n],height:250},f,p),[v,y]=Ce(186+Math.max(0,_-250));return(0,I.jsxs)(E,{ref:h,"aria-labelledby":r?m:void 0,className:t,$width:T[n],$stretch:f,$accent:u,$ring:d,$hasPeriodSelect:l!==void 0,children:[(0,I.jsxs)(D,{$ring:d,children:[r&&(0,I.jsx)(ie,{as:k,id:m,text:r,fullText:i,titleLines:a,titleTooltipProps:o}),!r&&s===`loading`&&(0,I.jsx)(ee,{}),l?(0,I.jsx)(te,{...l}):c&&(0,I.jsx)(ne,{period:c})]}),(0,I.jsx)(A,{ref:v,$pending:s===`loading`||s===`error`,children:(0,I.jsx)(z.Provider,{value:g-R,children:(0,I.jsx)(B.Provider,{value:y,children:e})})})]})})})))()}function Te(e,t,n){let r=(0,G.useMemo)(()=>e?ye(e,t,n):[],[e,t,n]),i=(0,G.useMemo)(()=>r.filter(({key:e})=>e!==`other`).map(({key:e})=>e),[r]),a=le(i);return(0,G.useMemo)(()=>r.map(e=>({...e,color:e.key===`other`?o.dataGray:a.get(e.key)??o.dataBlue})),[a,r])}var G;function K(){return(K=e((()=>{w(),pe(),l(),G=t()})))()}function Ee(e,t,n=0){let[r,i]=(0,q.useState)(null),[a,o]=(0,q.useState)(null),[s,c]=(0,q.useState)(()=>t===`first`&&e[0]?.key||null),l=(0,q.useRef)(),u=e.find(({key:e})=>e===r),d=e.find(({key:e})=>e===a),f=e.find(({key:e})=>e===s),p=(0,q.useCallback)(()=>{clearTimeout(l.current),i(null)},[]);return(0,q.useEffect)(()=>()=>clearTimeout(l.current),[]),(0,q.useEffect)(()=>{u||i(null),d||o(null),f||c(null)},[u,d,f]),{active:u??d??f,pinnedKey:f?.key,clearHover:p,hover(e){clearTimeout(l.current),i(e)},leave(){clearTimeout(l.current),n?l.current=setTimeout(()=>i(null),n):i(null)},focus:o,toggle(e){c(t=>t===e?null:e)}}}var q;function J(){return(J=e((()=>{q=t()})))()}var Y,X,Z,Q,De,Oe,ke;function $(){return($=e((()=>{d(),l(),s(),r(),P(),Y=T.m-32-298,X=e=>Math.max(298,e-Y),Z=a.div`
  display: flex;
  height: 100%;
  gap: ${u.x12};
`,Q=a.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${u.x1};
`,De=a.span`
  color: ${o.textSecondary};
  font-size: 14px;
  line-height: 18px;
`,Oe=a.div`
  ${O}
  display: block;
  flex-shrink: 0;
  font-weight: 400;
  font-size: ${({$wide:e})=>e?40:32}px;
  line-height: ${({$wide:e})=>e?46:38}px;
  letter-spacing: -0.02em;

  /* Своя строка у единицы: с межстрочным числа она раздувает строку числа. */
  small {
    margin-left: ${({$percent:e})=>e?0:`5px`};
    font-size: 14px;
    line-height: normal;
    letter-spacing: normal;
    color: ${o.textSecondary};
  }
`,ke=a.span`
  ${c.textXS}
  flex-shrink: 0;
  letter-spacing: normal;
  color: ${o.textSecondary};
  overflow: hidden;
  text-overflow: ellipsis;
`})))()}export{ge as A,M as C,be as D,he as E,xe as O,P as S,w as T,j as _,Oe as a,T as b,J as c,Te as d,U as f,V as g,H as h,Q as i,_e as k,Ee as l,we as m,Z as n,$ as o,W as p,ke as r,X as s,De as t,K as u,N as v,b as w,O as x,Se as y};