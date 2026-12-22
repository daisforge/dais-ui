import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-CMV6qvmi.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-fVx-tUR3.js";import{Xt as u,Yt as d}from"./@salutejs/sdds-finai-DtjNvnZB.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";var f,p,m;function h(){return(h=e((()=>{u(),f=t(),p=n(),m=(0,f.forwardRef)(({closeOnScroll:e=!0,...t},n)=>(0,p.jsx)(d,{...t,ref:n,closeOnScroll:e})),m.displayName=`Tooltip`})))()}var g,_,v,y,b;function x(){return(x=e((()=>{l(),s(),t(),r(),h(),g=n(),_=a.div`
  color: ${()=>o.inverseTextPrimary};
  ${()=>i(c.bodyXS)};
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
`,v=({groupLabel:e,items:t})=>(0,g.jsxs)(_,{children:[(0,g.jsx)(`span`,{children:e}),(0,g.jsx)(`ul`,{children:t.map((e,t)=>(0,g.jsx)(`li`,{children:e},`${e}-${t}`))})]}),y=a.div`
  width: 100%;

  & .popover-target,
  & .popover-wrapper {
    width: 100%;
  }
`,b=({groupLabel:e,items:t,children:n,fullWidth:r,...i})=>{let a=t.length>0,o=(0,g.jsx)(m,{usePortal:!0,size:`s`,mouseEnterDelay:500,...i,trigger:a?i.trigger??`hover`:`none`,text:a?(0,g.jsx)(v,{groupLabel:e,items:t}):null,opened:a?i.opened:!1,children:n});return r?(0,g.jsx)(y,{children:o}):o}})))()}export{h as i,x as n,m as r,b as t};