import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-BfWV8QfK.js";import{Nn as o,Pn as s}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{di as c,ni as l,ri as u,ui as d}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";var f,p,m,h,g;function _(){return(_=e((()=>{s(),c(),u(),t(),r(),f=n(),p=a.div`
  color: ${()=>d.inverseTextPrimary};
  ${()=>i(l.bodyXS)};
  max-height: 130px;
  overflow-y: auto;
  padding-block: 2px;
  padding-right: 2px;

  & > ul {
    padding-top: 1px;
    display: flex;
    flex-direction: column;
    gap: 1px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  & li {
    padding-left: 12px;
    position: relative;

    &::before {
      content: '•';
      position: absolute;
      left: 2px;
    }
  }
`,m=({groupLabel:e,items:t})=>(0,f.jsxs)(p,{children:[(0,f.jsx)(`span`,{children:e}),(0,f.jsx)(`ul`,{children:t.map((e,t)=>(0,f.jsx)(`li`,{children:e},`${e}-${t}`))})]}),h=a.div`
  width: 100%;

  & .popover-target,
  & .popover-wrapper {
    width: 100%;
  }
`,g=({groupLabel:e,items:t,children:n,fullWidth:r,...i})=>{let a=t.length>0,s=(0,f.jsx)(o,{usePortal:!0,size:`s`,mouseEnterDelay:500,...i,trigger:a?i.trigger??`hover`:`none`,text:a?(0,f.jsx)(m,{groupLabel:e,items:t}):null,opened:a?i.opened:!1,children:n});return r?(0,f.jsx)(h,{children:s}):s}})))()}export{_ as n,g as t};