import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-B-XZhjbA.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Xt as u,Yt as d}from"./@salutejs/sdds-finai-U-QjT7rt.js";import{c as f,m as p}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{a as m,i as h,o as g,r as _}from"./Typography-Dczt9O6C.js";import{p as v,u as y}from"./chartUtils-C3mC2GFU.js";function b(e,{lines:t=1,lineClamped:n=!1,checkChildOverflow:r=!1,always:i=!1,mouseEnterDelay:a=500,mouseLeaveDelay:o=0,maxWidth:s}={}){let c=(0,x.useRef)(null),l=(0,x.useRef)(),[u,f]=(0,x.useState)(!1),[p,m]=(0,x.useState)(null),[_,v]=(0,x.useState)(`top`),{schedule:y,getContainerId:b,createContainer:T}=g();return(0,x.useEffect)(()=>T(),[T]),(0,x.useEffect)(()=>()=>{clearTimeout(l.current),y()},[y]),C(()=>{let e=c.current,t=p?.ownerDocument.defaultView;if(!p||!e||!t)return;let n=t.visualViewport,r=()=>{let r=n?.offsetTop??0,i=r+(n?.height??t.innerHeight),a=e.getBoundingClientRect(),o=p.getBoundingClientRect().height+w[1],s=a.top-r,c=i-a.bottom;v(s>=o||s>=c?`top`:`bottom`)};r();let i=typeof ResizeObserver>`u`?void 0:new ResizeObserver(r);return i?.observe(p),i?.observe(e),t.addEventListener(`scroll`,r,!0),t.addEventListener(`resize`,r),n?.addEventListener(`scroll`,r),n?.addEventListener(`resize`,r),()=>{i?.disconnect(),t.removeEventListener(`scroll`,r,!0),t.removeEventListener(`resize`,r),n?.removeEventListener(`scroll`,r),n?.removeEventListener(`resize`,r)}},[p]),{ref:c,onMouseEnter:(0,x.useCallback)(()=>{let o=c.current;clearTimeout(l.current),o&&e&&(i||h(o,t,n)||r&&Array.from(o.children).some(e=>e.scrollWidth>e.clientWidth))&&(l.current=setTimeout(()=>f(!0),a))},[i,r,n,t,a,e]),onMouseLeave:(0,x.useCallback)(()=>{clearTimeout(l.current);let e=()=>{f(!1),y()};o>0?l.current=setTimeout(e,o):e()},[o,y]),tooltip:u&&e?(0,S.jsx)(d,{opened:!0,text:e,ref:m,placement:p?_:`top`,offset:w,target:c,frame:b(),maxWidth:s}):null}}var x,S,C,w;function T(){return(T=e((()=>{u(),m(),_(),x=t(),S=n(),C=typeof window>`u`?x.useEffect:x.useLayoutEffect,w=[3,8]})))()}function E({text:e,tooltip:t=e,lines:n=1,lineClamp:r,tooltipProps:i,alwaysTooltip:a=!1,as:o,onMouseEnter:s,onMouseLeave:c,...l}){let[u,d]=(0,D.useState)(`text`),f=(0,D.useRef)(),p=r!==void 0&&u!==`text`,m=v(e),h=b(t,{...i,lines:r??n,lineClamped:r!==void 0,checkChildOverflow:p,always:a}),{ref:g}=h;return k(()=>{let e=g.current;if(r===void 0||!e)return;let t=()=>{let t=Array.from(e.querySelectorAll(String(A))),n=p?t.some(e=>e.scrollWidth>e.clientWidth):e.scrollWidth>e.clientWidth,i=`${e.clientWidth}|${r}|${m}`,a=p&&f.current===i;if(!n&&!a){f.current=void 0,d(`text`);return}f.current=i;let o=new Set(t.map(e=>e.offsetTop)).size;d(o>r?`words-clamped`:`words`)};t();let n=typeof ResizeObserver>`u`?void 0:new ResizeObserver(t);n?.observe(e);for(let t of Array.from(e.children))n?.observe(t);let i=e.ownerDocument.fonts,a=()=>{f.current=void 0,t()};return i?.addEventListener?.(`loadingdone`,a),()=>{n?.disconnect(),i?.removeEventListener?.(`loadingdone`,a)}},[o,m,r,g,p]),(0,O.jsxs)(M,{...l,as:o,$lineClamp:u===`words`?void 0:r,ref:g,onMouseEnter:e=>{s?.(e),h.onMouseEnter()},onMouseLeave:e=>{c?.(e),h.onMouseLeave()},children:[p?Array.from(m.matchAll(j),({0:e,index:t})=>e.trim()?(0,O.jsx)(A,{children:e},t):e):m,h.tooltip]})}var D,O,k,A,j,M;function N(){return(N=e((()=>{y(),D=t(),r(),T(),O=n(),k=typeof window>`u`?D.useEffect:D.useLayoutEffect,A=a.span`
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  vertical-align: middle;
  white-space: nowrap;
`,j=/[^ \t\n\r\f]+|[ \t\n\r\f]+/gu,M=a.span`
  position: relative;
  ${({$lineClamp:e})=>e!==void 0&&i`
      -webkit-line-clamp: ${e};
    `}
`})))()}function P({as:e,text:t,fullText:n=t,id:r,className:i,titleLines:a=2,titleTooltipProps:o}){let{text:s=n,...c}=o??{},l=Number.isInteger(a)&&a>=1?a:2;return(0,I.jsx)(E,{as:e,id:r,className:i,text:t,tooltip:s,tooltipProps:{...c,maxWidth:`min(320px, calc(100vw - 24px))`},lineClamp:l})}function F({period:e,className:t}){return(0,I.jsx)(R,{className:t,children:(0,I.jsx)(E,{as:z,text:e})})}var I,L,R,z;function B(){return(B=e((()=>{f(),l(),s(),r(),N(),I=n(),L=i`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  overflow-wrap: normal;
  white-space: normal;
`,R=a.span`
  ${c.textXS}
  box-sizing: border-box;
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 50%;
  height: ${p.x12};
  padding: 0 calc(${p.x4} + ${p.x1});
  border-radius: 999px;
  background: ${o.surfaceTransparentSecondary};
  color: ${o.textPrimary};
  letter-spacing: normal;
  white-space: nowrap;
`,z=a.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`})))()}export{E as a,b as c,B as i,F as n,N as o,L as r,T as s,P as t};