import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{a as n,n as r,o as i}from"./styled-components-fopW_kFC.js";import{C as a,g as o,h as s,w as c}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as l,o as u}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{a as d,i as f,n as p,r as m}from"./Typography-BT4wpBWN.js";import{p as h,u as g}from"./chartUtils-C3mC2GFU.js";function _(e,{lines:t,always:n,...r}={}){return d(e,{lines:t,always:n,tooltipProps:r})}function v(){return(v=e((()=>{f()})))()}function y({text:e,tooltip:t=e,lines:n=1,tooltipProps:r,alwaysTooltip:i=!1,as:a,onMouseEnter:o,onMouseLeave:s,...c}){let l=_(t,{...r,lines:n,always:i});return(0,b.jsxs)(x,{...c,as:a,ref:l.ref,onMouseEnter:e=>{o?.(e),l.onMouseEnter()},onMouseLeave:e=>{s?.(e),l.onMouseLeave()},children:[h(e),l.tooltip]})}var b,x;function S(){return(S=e((()=>{g(),n(),v(),b=t(),x=i.span`
  position: relative;
`})))()}function C({as:e,text:t,fullText:n=t,id:r,className:i,titleLines:a=2,titleTooltipProps:o}){let{text:s=n,...c}=o??{},l=Number.isInteger(a)&&a>=1?a:2;return(0,T.jsx)(p,{textComponent:e,variant:`BodyM`,id:r,className:i,tooltipText:s,tooltipProps:{...c,maxWidth:`min(320px, calc(100vw - 24px))`},lines:l,children:h(t)})}function w({period:e,className:t}){return(0,T.jsx)(D,{className:t,children:(0,T.jsx)(y,{as:O,text:e})})}var T,E,D,O;function k(){return(k=e((()=>{g(),m(),u(),c(),o(),n(),S(),T=t(),E=r`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
`,D=i.span`
  ${s.textXS}
  box-sizing: border-box;
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 50%;
  height: ${l.x12};
  padding: 0 calc(${l.x4} + ${l.x1});
  border-radius: 999px;
  background: ${a.surfaceTransparentSecondary};
  color: ${a.textPrimary};
  letter-spacing: normal;
  white-space: nowrap;
`,O=i.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`})))()}export{y as a,_ as c,k as i,w as n,S as o,E as r,v as s,C as t};