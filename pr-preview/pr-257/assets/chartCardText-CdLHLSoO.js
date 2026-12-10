import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-cZG7fygt.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{at as u,ot as d}from"./@salutejs/sdds-finai-D7wVPMNx.js";import{f,o as p}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{a as m,i as h,o as g,r as _}from"./Typography-BETtJQLq.js";import{p as v,u as y}from"./chartUtils-C3mC2GFU.js";function b(e,{lines:t=1,always:n=!1}={}){let r=(0,x.useRef)(null),i=(0,x.useRef)(),[a,o]=(0,x.useState)(!1),{schedule:s,getContainerId:c,createContainer:l}=g();return(0,x.useEffect)(()=>l(),[l]),(0,x.useEffect)(()=>()=>{clearTimeout(i.current),s()},[s]),{ref:r,onMouseEnter:(0,x.useCallback)(()=>{let a=r.current;clearTimeout(i.current),a&&e&&(n||h(a,t))&&(i.current=setTimeout(()=>o(!0),C))},[n,t,e]),onMouseLeave:(0,x.useCallback)(()=>{clearTimeout(i.current),o(!1),s()},[s]),tooltip:a&&e?(0,S.jsx)(u,{opened:!0,text:e,target:r,frame:c()}):null}}var x,S,C;function w(){return(w=e((()=>{d(),m(),_(),x=t(),S=n(),C=500})))()}function T({text:e,tooltip:t=e,lines:n=1,alwaysTooltip:r=!1,as:i,onMouseEnter:a,onMouseLeave:o,...s}){let c=b(t,{lines:n,always:r});return(0,E.jsxs)(D,{...s,as:i,ref:c.ref,onMouseEnter:e=>{a?.(e),c.onMouseEnter()},onMouseLeave:e=>{o?.(e),c.onMouseLeave()},children:[v(e),c.tooltip]})}var E,D;function O(){return(O=e((()=>{y(),r(),w(),E=n(),D=a.span`
  position: relative;
`})))()}function k({as:e,text:t,fullText:n=t,id:r,className:i}){return(0,j.jsx)(T,{as:e,id:r,className:i,text:t,tooltip:n,lines:2})}function A({period:e,className:t}){return(0,j.jsx)(N,{className:t,children:(0,j.jsx)(T,{as:P,text:e})})}var j,M,N,P;function F(){return(F=e((()=>{p(),l(),s(),r(),O(),j=n(),M=i`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  flex: 1 1 0;
  min-width: min-content;
  margin: 0;
  overflow: hidden;
  overflow-wrap: break-word;
  white-space: normal;
`,N=a.span`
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
`,P=a.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`})))()}export{T as a,b as c,F as i,A as n,O as o,M as r,w as s,k as t};