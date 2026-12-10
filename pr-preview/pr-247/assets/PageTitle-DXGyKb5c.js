import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-DKGkZ5a8.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{dn as c,fr as l,pr as u,un as d}from"./@salutejs/sdds-finai-OgonjryJ.js";import{_V as f}from"./@salutejs/plasma-icons-BIC8r9jc.js";import{n as p}from"./icons-Dtx8oAa2.js";import{f as m,o as h}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import{Bt as g,Ft as _,Vt as v,c as y,j as b}from"./utils-BDH33QEg.js";import{n as x,t as S}from"./Typography-BiR_1qyW.js";import{n as C,t as w}from"./UsefulKnowledgeButton-CEU6LP5_.js";var T,E;function D(){return(D=e((()=>{T=`PageTitle__`,E={root:`${T}root`,breadcrumbs:`${T}breadcrumbs`,content:`${T}content`,leftBlock:`${T}left-block`,titleBlock:`${T}title-block`,titleRow:`${T}title-row`,title:`${T}title`,subtitle:`${T}subtitle`,titleSlot:`${T}title-slot`,rightBlock:`${T}right-block`,backIconButton:`${T}back-icon-block`}})))()}var O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{h(),g(),r(),D(),O=a.div.attrs({className:E.root})`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${()=>m.x8};
`,k=a.div.attrs({className:E.breadcrumbs})``,A=a.div.attrs({className:E.content})`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${()=>m.x12};
`,j=a.div.attrs({className:E.leftBlock})`
  display: flex;
  align-items: flex-start;
  gap: ${()=>m.x8};
  flex: 1;
  min-width: 0;
`,M=a.div.attrs({className:E.titleBlock})`
  display: flex;
  flex-direction: column;
  gap: ${()=>m.x2};
  flex-shrink: 1;
  min-width: 0;
`,N=a.div.attrs({className:E.backIconButton})`
  margin-top: 4px;
  ${({$isAdaptive1280:e})=>e&&i`
      ${v.exact(960,1280)`
        margin-top: 2px;
      `}
      ${v.exact(0,959)`
        margin-top: 0;
      `}
    `}
`,P=a.div.attrs({className:E.titleRow})`
  display: flex;
  align-items: center;
  gap: ${()=>m.x8};
  min-width: 0;
`,F=a.div.attrs({className:E.title})`
  min-width: 0;
`,I=a.div.attrs({className:E.subtitle})``,L=a.div.attrs({className:E.titleSlot})`
  display: flex;
  flex-shrink: 0;
`,R=a.div.attrs({className:E.rightBlock})`
  display: flex;
  align-items: flex-end;
  flex-shrink: 0;
  align-self: flex-end;
`})))()}var B,V;function H(){return(H=e((()=>{B=e=>({buttonSize:e?`xs`:`s`}),V=(e,t)=>typeof e==`function`?e(t):e})))()}var U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{u(),c(),x(),C(),p(),s(),y(),U=t(),D(),z(),H(),W=n(),G=({isAdaptive1280:e,...t})=>(0,W.jsx)(N,{$isAdaptive1280:e,children:(0,W.jsx)(d,{size:`xs`,view:`secondary`,className:E.backIconButton,pin:`circle-circle`,...t,children:(0,W.jsx)(f,{size:`xs`,color:`inherit`})})}),K=({breadcrumbs:e})=>{if(!e)return null;let t={size:`m`,...e};return(0,W.jsx)(k,{children:(0,W.jsx)(l,{...t})})},q=({title:e,titleTypographyProps:t})=>e?(0,W.jsx)(F,{children:(0,W.jsx)(S,{variant:`H2`,bold:!0,tooltipText:(t&&`tooltipText`in t?t.tooltipText:void 0)??e,...t,children:e})}):null,J=({subtitle:e,subtitleTypographyProps:t})=>e?(0,W.jsx)(I,{children:(0,W.jsx)(S,{variant:`BodyS`,color:o.textSecondary,tooltipText:(t&&`tooltipText`in t?t.tooltipText:void 0)??e,...t,children:e})}):null,Y=(0,U.forwardRef)(({title:e,titleTypographyProps:t,subtitle:n,subtitleTypographyProps:r,titleSlot:i,rightSlot:a,disableMediaAdaptive:o=!1,breadcrumbs:s,$css:c,className:l,showBackButton:u,onBackClick:d,...f},p)=>{let{down:m}=_(),h=!o&&m(`xl`),g=B(h),v=V(i,g),y=V(a,g);return(0,W.jsxs)(O,{ref:p,$css:c,className:b(E.root,l),...f,children:[s&&(0,W.jsx)(K,{breadcrumbs:s}),(0,W.jsxs)(A,{children:[(0,W.jsxs)(j,{children:[u&&(0,W.jsx)(G,{isAdaptive1280:h,onClick:d}),(e||n||v)&&(0,W.jsxs)(M,{children:[(e||v)&&(0,W.jsxs)(P,{children:[(0,W.jsx)(q,{title:e,titleTypographyProps:t}),v&&(0,W.jsx)(L,{children:v})]}),(0,W.jsx)(J,{subtitle:n,subtitleTypographyProps:r})]})]}),y&&(0,W.jsx)(R,{children:y})]})]})}),Y.displayName=`PageTitle`,X=Object.assign(Y,{UsefulKnowledgeButton:w})})))()}export{E as i,Z as n,D as r,X as t};