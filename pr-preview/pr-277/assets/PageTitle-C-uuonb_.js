import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-BfWV8QfK.js";import{fa as o,fi as s,pa as c,pi as l}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{_V as u}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as d}from"./icons-Wyrb_c0k.js";import{f,o as p}from"./constants-hzZtYMlZ.js";import{di as m,ui as h}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{Bt as g,Gt as _,I as v,Kt as y,p as b}from"./utils-BUb_WAUn.js";import{n as x,t as S}from"./Typography-D8heNIt1.js";import{n as C,t as w}from"./UsefulKnowledgeButton-Dj517gm6.js";var T,E;function D(){return(D=e((()=>{T=`PageTitle__`,E={root:`${T}root`,breadcrumbs:`${T}breadcrumbs`,content:`${T}content`,leftBlock:`${T}left-block`,titleBlock:`${T}title-block`,titleRow:`${T}title-row`,title:`${T}title`,subtitle:`${T}subtitle`,titleSlot:`${T}title-slot`,rightBlock:`${T}right-block`,backIconButton:`${T}back-icon-block`}})))()}var O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{p(),_(),r(),D(),O=a.div.attrs({className:E.root})`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${()=>f.x8};
`,k=a.div.attrs({className:E.breadcrumbs})``,A=a.div.attrs({className:E.content})`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${()=>f.x12};
`,j=a.div.attrs({className:E.leftBlock})`
  display: flex;
  align-items: flex-start;
  gap: ${()=>f.x8};
  flex: 1;
  min-width: 0;
`,M=a.div.attrs({className:E.titleBlock})`
  display: flex;
  flex-direction: column;
  gap: ${()=>f.x2};
  flex-shrink: 1;
  min-width: 0;
`,N=a.div.attrs({className:E.backIconButton})`
  margin-top: 4px;
  ${({$isAdaptive1280:e})=>e&&i`
      ${y.exact(960,1280)`
        margin-top: 2px;
      `}
      ${y.exact(0,959)`
        margin-top: 0;
      `}
    `}
`,P=a.div.attrs({className:E.titleRow})`
  display: flex;
  align-items: center;
  gap: ${()=>f.x8};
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
`})))()}var B,V;function H(){return(H=e((()=>{B=e=>({buttonSize:e?`xs`:`s`}),V=(e,t)=>typeof e==`function`?e(t):e})))()}var U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{c(),l(),x(),C(),d(),m(),b(),U=t(),D(),z(),H(),W=n(),G=({isAdaptive1280:e,...t})=>(0,W.jsx)(N,{$isAdaptive1280:e,children:(0,W.jsx)(s,{size:`xs`,view:`secondary`,className:E.backIconButton,pin:`circle-circle`,...t,children:(0,W.jsx)(u,{size:`xs`,color:`inherit`})})}),K=({breadcrumbs:e})=>{if(!e)return null;let t={size:`m`,...e};return(0,W.jsx)(k,{children:(0,W.jsx)(o,{...t})})},q=({title:e,titleTypographyProps:t})=>e?(0,W.jsx)(F,{children:(0,W.jsx)(S,{variant:`H2`,bold:!0,tooltipText:(t&&`tooltipText`in t?t.tooltipText:void 0)??e,...t,children:e})}):null,J=({subtitle:e,subtitleTypographyProps:t})=>e?(0,W.jsx)(I,{children:(0,W.jsx)(S,{variant:`BodyS`,color:h.textSecondary,tooltipText:(t&&`tooltipText`in t?t.tooltipText:void 0)??e,...t,children:e})}):null,Y=(0,U.forwardRef)(({title:e,titleTypographyProps:t,subtitle:n,subtitleTypographyProps:r,titleSlot:i,rightSlot:a,disableMediaAdaptive:o=!1,breadcrumbs:s,$css:c,className:l,showBackButton:u,onBackClick:d,...f},p)=>{let{down:m}=g(),h=!o&&m(`xl`),_=B(h),y=V(i,_),b=V(a,_);return(0,W.jsxs)(O,{ref:p,$css:c,className:v(E.root,l),...f,children:[s&&(0,W.jsx)(K,{breadcrumbs:s}),(0,W.jsxs)(A,{children:[(0,W.jsxs)(j,{children:[u&&(0,W.jsx)(G,{isAdaptive1280:h,onClick:d}),(e||n||y)&&(0,W.jsxs)(M,{children:[(e||y)&&(0,W.jsxs)(P,{children:[(0,W.jsx)(q,{title:e,titleTypographyProps:t}),y&&(0,W.jsx)(L,{children:y})]}),(0,W.jsx)(J,{subtitle:n,subtitleTypographyProps:r})]})]}),b&&(0,W.jsx)(R,{children:b})]})]})}),Y.displayName=`PageTitle`,X=Object.assign(Y,{UsefulKnowledgeButton:w})})))()}export{E as i,Z as n,D as r,X as t};