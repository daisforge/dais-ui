import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-C3wlQf7o.js";import{C as o,E as s,T as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as u,o as d}from"./constants-D3NXEKFV.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{i as f,r as p}from"./chartColors-YVlYWc1m.js";import{c as m,d as ee,o as h}from"./chartUtils-BIAOtGDp.js";import{n as te,o as ne}from"./chartCardState-CR8OcDgB.js";import{n as re,t as g}from"./chartPeriodSelect-BzBIXZ0V.js";import{c as ie,i as ae,l as oe,n as _,r as v,s as se,t as ce,u as le}from"./chartPresentation-YSP4mhkD.js";function y(e,t){return e===0?t?`<0,1%`:`<1%`:`${T[t].format(e)}%`}function ue(e){return`color-mix(in oklch, ${e} 34%, transparent)`}function b(e=5){return Number.isFinite(e)?Math.max(2,Math.min(6,Math.trunc(e))):5}function x(e){return e>0&&Number.isFinite(e)}function S(e,t){let n=new Set;for(let{id:r,value:i}of e)if(x(i)&&n.add(r),n.size===t)break;return n.size}function C(e){return e.reduce((e,t)=>e+t,0)}function w(e,t){let n=10**t,r=100*n,i=e.map(e=>e*r),a=i.map(Math.floor),o=i.map((e,t)=>({index:t,remainder:e-Math.floor(e)})).sort((e,t)=>t.remainder-e.remainder);for(let{index:e}of o.slice(0,r-C(a)))a[e]=(a[e]??0)+1;return a.map(e=>e/n)}function de(e,t,n){let r=new Map,i=e.map(({value:e})=>e).filter(x),a=Number.isFinite(C(i))?1:i.reduce((e,t)=>Math.max(e,t),0);e.forEach(e=>{if(!x(e.value))return;let t=`item:${e.id}`,n=r.get(t);n?(n.value+=e.value,n.weight+=e.value/a):r.set(t,{key:t,name:e.name,value:e.value,weight:e.value/a})});let o=[...r.values()].sort((e,t)=>t.weight-e.weight),s=o.length>t?t-1:t,c=o.slice(0,s),l=o.slice(s);if(l.length){let e=new Set(l.map(({key:e})=>e));c.push({key:`other`,name:`Прочее`,value:C(l.map(({value:e})=>e)),weight:C(l.map(({weight:e})=>e)),members:[...r.values()].filter(({key:t})=>e.has(t)).map(({name:e})=>e)})}let u=C(c.map(({weight:e})=>e)),d=c.map(({weight:e})=>e/u),f=w(d,n);return c.map(({weight:e,...t},n)=>({...t,fraction:d[n]??0,share:f[n]??0}))}function fe(e,t,n,r){return`${e.name}, ${y(e.share,t)}, ${ee(h(e.value,r),n??``)}`}var T;function E(){return(E=e((()=>{m(),T={0:new Intl.NumberFormat(`ru-RU`,{maximumFractionDigits:0}),1:new Intl.NumberFormat(`ru-RU`,{minimumFractionDigits:1,maximumFractionDigits:1})}})))()}var D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{f(),ae(),le(),ie(),d(),s(),l(),r(),D={s:250,m:510},O=a(oe).attrs(({$ring:e})=>({$cardAccent:`var(--composition-accent)`,$glowSpace:e?`oklab`:`oklch`}))`
  ${se}
  --composition-accent: ${({$accent:e=`blue`})=>p[e]};
  position: relative;
  width: ${({$width:e})=>e}px;
  height: 250px;
  padding: ${u.x8};
  color: ${c.textPrimary};
  ${o.textS}
  font-size: ${({$ring:e})=>e?16:14}px;
  line-height: 1.3;
  letter-spacing: normal;
  font-synthesis: none;
  font-variant-numeric: ${({$ring:e})=>e?`normal`:`tabular-nums`};
  overflow: ${({$ring:e,$hasPeriodSelect:t})=>e&&!t?`hidden`:`visible`};
`,k=a.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${u.x4};
  height: ${({$ring:e})=>e?u.x12:u.x10};
`,A=i`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,j=a.h3`
  ${A}
  margin: 0;
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`,M=a.span`
  ${o.textXS}
  letter-spacing: normal;
  display: inline-flex;
  flex: none;
  align-items: center;
  max-width: 45%;
  padding: ${({$ring:e})=>e?u.x2:u.x1} calc(${u.x4} + ${u.x1});
  border-radius: 999px;
  background: ${c.surfaceTransparentSecondary};

  span {
    ${A}
  }
`,N=a.div`
  display: ${({$pending:e})=>e?`flex`:`block`};
  position: relative;
  flex: 1;
  min-height: 0;
  margin-top: ${u.x4};
`,P=a(v)`
  position: absolute;
  right: 0;
  bottom: 0;
  display: grid;
  place-items: center;
  width: ${u.x16};
  height: ${u.x16};
  border-radius: 50%;
  color: ${c.onDarkTextPrimary};
  background: var(--composition-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklch, var(--composition-accent) 45%, transparent);
`,F=a.i`
  width: ${u.x4};
  height: ${u.x4};
  border-radius: 50%;
  flex: none;
  background: ${({$color:e})=>e};
`,I=i`
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-align: left;

  &:focus-visible {
    outline: 1px solid ${c.outlineAccent};
    outline-offset: -1px;
  }
`,L=a.div`
  display: grid;
  place-items: center;
  height: 100%;
  color: ${c.textSecondary};
`})))()}function z(e,t){return{onMouseEnter:()=>e.hover(t),onMouseLeave:e.leave,onFocus:n=>{n.currentTarget.matches(`:focus-visible`)&&e.focus(t)},onBlur:()=>e.focus(null),onClick:()=>e.toggle(t)}}var B,V,H;function U(){return(U=e((()=>{ne(),re(),B=t(),R(),V=n(),H=(0,B.forwardRef)(({children:e,className:t,size:n,title:r,loadState:i,period:a,headerSelect:o,accent:s,ring:c=!1},l)=>{let u=(0,B.useId)();return(0,V.jsxs)(O,{ref:l,"aria-labelledby":r?u:void 0,className:t,$width:D[n],$accent:s,$ring:c,$hasPeriodSelect:o!==void 0,children:[(0,V.jsxs)(k,{$ring:c,children:[r&&(0,V.jsx)(j,{id:u,title:r,children:r}),!r&&i===`loading`&&(0,V.jsx)(te,{}),o?(0,V.jsx)(g,{...o}):a&&(0,V.jsx)(M,{title:a,$ring:c,children:(0,V.jsx)(`span`,{children:a})})]}),(0,V.jsx)(N,{$pending:i===`loading`||i===`error`,children:e})]})})})))()}function pe(e,t,n){let r=(0,W.useMemo)(()=>e?de(e,t,n):[],[e,t,n]),i=(0,W.useMemo)(()=>r.filter(({key:e})=>e!==`other`).map(({key:e})=>e),[r]),a=_(i);return(0,W.useMemo)(()=>r.map(e=>({...e,color:e.key===`other`?c.dataGray:a.get(e.key)??c.dataBlue})),[a,r])}var W;function G(){return(G=e((()=>{E(),ce(),s(),W=t()})))()}function me(e,t,n=0){let[r,i]=(0,K.useState)(null),[a,o]=(0,K.useState)(null),[s,c]=(0,K.useState)(()=>t===`first`&&e[0]?.key||null),l=(0,K.useRef)(),u=e.find(({key:e})=>e===r),d=e.find(({key:e})=>e===a),f=e.find(({key:e})=>e===s);return(0,K.useEffect)(()=>()=>clearTimeout(l.current),[]),(0,K.useEffect)(()=>{u||i(null),d||o(null),f||c(null)},[u,d,f]),{active:u??d??f,pinnedKey:f?.key,hover(e){clearTimeout(l.current),i(e)},leave(){clearTimeout(l.current),n?l.current=setTimeout(()=>i(null),n):i(null)},focus:o,toggle(e){c(t=>t===e?null:e)}}}var K;function q(){return(q=e((()=>{K=t()})))()}var J,Y,X,Z,Q;function $(){return($=e((()=>{d(),s(),l(),r(),R(),J=a.div`
  display: flex;
  height: 100%;
  gap: ${u.x12};
`,Y=a.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${u.x1};
`,X=a.span`
  color: ${c.textSecondary};
  font-size: 14px;
  line-height: 18px;
`,Z=a.div`
  ${A}
  display: block;
  flex-shrink: 0;
  font-weight: 400;
  font-size: ${({$wide:e})=>e?40:32}px;
  line-height: ${({$wide:e})=>e?46:38}px;
  letter-spacing: -0.02em;

  small {
    margin-left: ${({$percent:e})=>e?0:`5px`};
    font-size: 14px;
    letter-spacing: normal;
    color: ${c.textSecondary};
  }
`,Q=a.span`
  ${o.textXS}
  flex-shrink: 0;
  letter-spacing: normal;
  color: ${c.textSecondary};
  overflow: hidden;
  text-overflow: ellipsis;
`})))()}export{ue as C,b as E,E as S,S as T,D as _,Z as a,I as b,me as c,H as d,U as f,F as g,L as h,Y as i,G as l,P as m,J as n,$ as o,z as p,Q as r,q as s,X as t,pe as u,A as v,fe as w,y as x,R as y};