import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-COPvLerv.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{at as u,ot as d}from"./@salutejs/sdds-finai-BUIUzlRP.js";import{f,o as p}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{a as m,i as h,o as g,r as _}from"./Typography-aJJxoxrR.js";import{p as v,u as y}from"./chartUtils-C3mC2GFU.js";function b(e,{lines:t=1,lineClamped:n=!1,always:r=!1,mouseEnterDelay:i=500,mouseLeaveDelay:a=0,maxWidth:o}={}){let s=(0,x.useRef)(null),c=(0,x.useRef)(),[l,d]=(0,x.useState)(!1),{schedule:f,getContainerId:p,createContainer:m}=g();return(0,x.useEffect)(()=>m(),[m]),(0,x.useEffect)(()=>()=>{clearTimeout(c.current),f()},[f]),{ref:s,onMouseEnter:(0,x.useCallback)(()=>{let a=s.current;clearTimeout(c.current),a&&e&&(r||h(a,t,n))&&(c.current=setTimeout(()=>d(!0),i))},[r,n,t,i,e]),onMouseLeave:(0,x.useCallback)(()=>{clearTimeout(c.current);let e=()=>{d(!1),f()};a>0?c.current=setTimeout(e,a):e()},[a,f]),tooltip:l&&e?(0,S.jsx)(u,{opened:!0,text:e,target:s,frame:p(),maxWidth:o}):null}}var x,S;function C(){return(C=e((()=>{d(),m(),_(),x=t(),S=n()})))()}function w({text:e,tooltip:t=e,lines:n=1,lineClamp:r,tooltipProps:i,alwaysTooltip:a=!1,as:o,onMouseEnter:s,onMouseLeave:c,...l}){let u=b(t,{...i,lines:r??n,lineClamped:r!==void 0,always:a});return(0,T.jsxs)(E,{...l,as:o,$lineClamp:r,ref:u.ref,onMouseEnter:e=>{s?.(e),u.onMouseEnter()},onMouseLeave:e=>{c?.(e),u.onMouseLeave()},children:[v(e),u.tooltip]})}var T,E;function D(){return(D=e((()=>{y(),r(),C(),T=n(),E=a.span`
  position: relative;
  ${({$lineClamp:e})=>e!==void 0&&i`
      -webkit-line-clamp: ${e};
    `}
`})))()}function O({as:e,text:t,fullText:n=t,id:r,className:i,titleLines:a=2,titleTooltipProps:o}){let{text:s=n,...c}=o??{},l=Number.isInteger(a)&&a>=1?a:2;return(0,A.jsx)(w,{as:e,id:r,className:i,text:t,tooltip:s,tooltipProps:{...c,maxWidth:`min(320px, calc(100vw - 24px))`},lineClamp:l})}function k({period:e,className:t}){return(0,A.jsx)(M,{className:t,children:(0,A.jsx)(w,{as:N,text:e})})}var A,j,M,N;function P(){return(P=e((()=>{p(),l(),s(),r(),D(),A=n(),j=i`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  overflow-wrap: break-word;
  white-space: normal;
`,M=a.span`
  ${c.textXS}
  box-sizing: border-box;
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 50%;
  height: ${f.x12};
  padding: 0 calc(${f.x4} + ${f.x1});
  border-radius: 999px;
  background: ${o.surfaceTransparentSecondary};
  color: ${o.textPrimary};
  letter-spacing: normal;
  white-space: nowrap;
`,N=a.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`})))()}export{w as a,b as c,P as i,k as n,D as o,j as r,C as s,O as t};