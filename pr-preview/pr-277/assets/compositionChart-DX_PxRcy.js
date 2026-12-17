import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-Ld94tcEN.js";import{c as o,m as s}from"./constants-k-vhEGuj.js";import{di as c,ni as l,ri as u,ui as d}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{i as f,r as p}from"./chartColors-CvliGY_f.js";import{c as m,m as h,u as g}from"./chartUtils-C3mC2GFU.js";import{n as ee,o as _}from"./chartCardState-XtS9m7Hs.js";import{n as te,t as ne}from"./chartPeriodSelect-MAhYGkxk.js";import{i as v,n as re,r as ie,t as ae}from"./chartCardText-BPWrOu4U.js";import{a as oe,c as se,f as ce,h as le,i as ue,m as de,o as fe,p as pe,r as me,s as he}from"./chartPresentation-C0SLjCDX.js";function y(e,t){return e===0?t?`<0,1%`:`<1%`:`${S[t].format(e)}%`}function ge(e){return`color-mix(in oklch, ${e} 55%, transparent)`}function _e(e=5){return Number.isFinite(e)?Math.max(2,Math.min(6,Math.trunc(e))):5}function b(e){return e>0&&Number.isFinite(e)}function ve(e,t){let n=new Set;for(let{id:r,value:i}of e)if(b(i)&&n.add(r),n.size===t)break;return n.size}function x(e){return e.reduce((e,t)=>e+t,0)}function ye(e,t){let n=10**t,r=100*n,i=e.map(e=>e*r),a=i.map(Math.floor),o=i.map((e,t)=>({index:t,remainder:e-Math.floor(e)})).sort((e,t)=>t.remainder-e.remainder);for(let{index:e}of o.slice(0,r-x(a)))a[e]=(a[e]??0)+1;return a.map(e=>e/n)}function be(e,t,n){let r=new Map,i=e.map(({value:e})=>e).filter(b),a=Number.isFinite(x(i))?1:i.reduce((e,t)=>Math.max(e,t),0);e.forEach(e=>{if(!b(e.value))return;let t=`item:${e.id}`,n=r.get(t);n?(n.value+=e.value,n.weight+=e.value/a):r.set(t,{key:t,name:e.name,value:e.value,weight:e.value/a})});let o=[...r.values()].sort((e,t)=>t.weight-e.weight),s=o.length>t?t-1:t,c=o.slice(0,s),l=o.slice(s);if(l.length){let e=new Set(l.map(({key:e})=>e));c.push({key:`other`,name:`Прочее`,value:x(l.map(({value:e})=>e)),weight:x(l.map(({weight:e})=>e)),members:[...r.values()].filter(({key:t})=>e.has(t)).map(({name:e})=>e)})}let u=x(c.map(({weight:e})=>e)),d=c.map(({weight:e})=>e/u),f=ye(d,n);return c.map(({weight:e,...t},n)=>({...t,fraction:d[n]??0,share:f[n]??0}))}function xe(e,t,n,r){return`${e.name}, ${y(e.share,t)}, ${h(m(e.value,r),n??``)}`}function Se(e){return e.members?`${e.name}: ${e.members.join(`, `)}`:e.name}var S;function C(){return(C=e((()=>{g(),S={0:new Intl.NumberFormat(`ru-RU`,{maximumFractionDigits:0}),1:new Intl.NumberFormat(`ru-RU`,{minimumFractionDigits:1,maximumFractionDigits:1})}})))()}var w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{f(),fe(),v(),le(),pe(),o(),c(),u(),r(),w={s:250,m:510},T=a(de).attrs(({$ring:e})=>({$cardAccent:`var(--composition-accent)`,$glowSpace:e?`oklab`:`oklch`}))`
  ${ce}
  --composition-accent: ${({$accent:e=`blue`})=>p[e]};
  position: relative;
  width: ${({$width:e})=>e}px;
  --chart-card-height: ${250}px;
  height: ${250}px;
  padding: ${s.x8};
  color: ${d.textPrimary};
  ${l.textS}
  font-size: ${({$ring:e})=>e?16:14}px;
  line-height: 1.3;
  letter-spacing: normal;
  font-synthesis: none;
  font-variant-numeric: ${({$ring:e})=>e?`normal`:`tabular-nums`};
  overflow: ${({$ring:e,$hasPeriodSelect:t})=>e&&!t?`hidden`:`visible`};
`,E=a.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${s.x4};
  min-height: ${({$ring:e})=>e?s.x12:s.x10};
`,D=i`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,O=a.h3`
  ${ie}
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`,k=a.div`
  display: ${({$pending:e})=>e?`flex`:`block`};
  position: relative;
  flex: 1;
  min-height: 0;
  margin-top: ${s.x4};
`,A=a(oe)`
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: ${s.x16};
  height: ${s.x16};
  border-radius: 50%;
  color: ${d.onDarkTextPrimary};
  background: var(--composition-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklch, var(--composition-accent) 45%, transparent);
`,j=a.i`
  width: ${s.x4};
  height: ${s.x4};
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
    outline: 1px solid ${d.outlineAccent};
    outline-offset: -1px;
  }
`,N=a.div`
  display: grid;
  place-items: center;
  height: 100%;
  color: ${d.textSecondary};
`})))()}function Ce(e){let[t,n]=(0,F.useState)(null),[r,i]=(0,F.useState)();return L(()=>{if(!t||typeof ResizeObserver>`u`)return;let e=()=>i(t.clientHeight||void 0);e();let n=new ResizeObserver(e);return n.observe(t),()=>n.disconnect()},[t]),[n,Math.min(e,r??e)]}function we(e,t,{hover:n=!1}={}){return{...n&&{onMouseEnter:()=>e.hover(t),onMouseLeave:e.leave},onFocus:n=>{n.currentTarget.matches(`:focus-visible`)&&e.focus(t)},onBlur:()=>e.focus(null),onClick:()=>e.toggle(t)}}var F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{_(),te(),v(),he(),F=t(),P(),I=n(),L=typeof window>`u`?F.useEffect:F.useLayoutEffect,R=32,z=(0,F.createContext)(w.s-R),B=(0,F.createContext)(186),V=()=>(0,F.useContext)(z),H=()=>(0,F.useContext)(B),U=(0,F.forwardRef)(({children:e,className:t,size:n,title:r,fullTitle:i=r,titleLines:a,titleTooltipProps:o,loadState:s,period:c,headerSelect:l,accent:u,ring:d=!1,stretch:f=!1},p)=>{let m=(0,F.useId)(),[h,g,_]=se({width:w[n],height:250},f,p),[te,v]=Ce(186+Math.max(0,_-250));return(0,I.jsxs)(T,{ref:h,"aria-labelledby":r?m:void 0,className:t,$width:w[n],$stretch:f,$accent:u,$ring:d,$hasPeriodSelect:l!==void 0,children:[(0,I.jsxs)(E,{$ring:d,children:[r&&(0,I.jsx)(ae,{as:O,id:m,text:r,fullText:i,titleLines:a,titleTooltipProps:o}),!r&&s===`loading`&&(0,I.jsx)(ee,{}),l?(0,I.jsx)(ne,{...l}):c&&(0,I.jsx)(re,{period:c})]}),(0,I.jsx)(k,{ref:te,$pending:s===`loading`||s===`error`,children:(0,I.jsx)(z.Provider,{value:g-R,children:(0,I.jsx)(B.Provider,{value:v,children:e})})})]})})})))()}function Te(e,t,n){let r=(0,G.useMemo)(()=>e?be(e,t,n):[],[e,t,n]),i=(0,G.useMemo)(()=>r.filter(({key:e})=>e!==`other`).map(({key:e})=>e),[r]),a=ue(i);return(0,G.useMemo)(()=>r.map(e=>({...e,color:e.key===`other`?d.dataGray:a.get(e.key)??d.dataBlue})),[a,r])}var G;function K(){return(K=e((()=>{C(),me(),c(),G=t()})))()}function Ee(e,t,n=0){let[r,i]=(0,q.useState)(null),[a,o]=(0,q.useState)(null),[s,c]=(0,q.useState)(()=>t===`first`&&e[0]?.key||null),l=(0,q.useRef)(),u=e.find(({key:e})=>e===r),d=e.find(({key:e})=>e===a),f=e.find(({key:e})=>e===s),p=(0,q.useCallback)(()=>{clearTimeout(l.current),i(null)},[]);return(0,q.useEffect)(()=>()=>clearTimeout(l.current),[]),(0,q.useEffect)(()=>{u||i(null),d||o(null),f||c(null)},[u,d,f]),{active:u??d??f,pinnedKey:f?.key,clearHover:p,hover(e){clearTimeout(l.current),i(e)},leave(){clearTimeout(l.current),n?l.current=setTimeout(()=>i(null),n):i(null)},focus:o,toggle(e){c(t=>t===e?null:e)}}}var q;function J(){return(J=e((()=>{q=t()})))()}var Y,X,Z,Q,De,Oe,ke;function $(){return($=e((()=>{o(),c(),u(),r(),P(),Y=w.m-32-298,X=e=>Math.max(298,e-Y),Z=a.div`
  display: flex;
  height: 100%;
  gap: ${s.x12};
`,Q=a.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${s.x1};
`,De=a.span`
  color: ${d.textSecondary};
  font-size: 14px;
  line-height: 18px;
`,Oe=a.div`
  ${D}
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
    color: ${d.textSecondary};
  }
`,ke=a.span`
  ${l.textXS}
  flex-shrink: 0;
  letter-spacing: normal;
  color: ${d.textSecondary};
  overflow: hidden;
  text-overflow: ellipsis;
`})))()}export{ve as A,P as C,ge as D,C as E,xe as O,D as S,y as T,V as _,Oe as a,j as b,Y as c,K as d,Te as f,H as g,we as h,Q as i,_e as j,Se as k,J as l,W as m,Z as n,$ as o,U as p,ke as r,X as s,De as t,Ee as u,A as v,M as w,w as x,N as y};