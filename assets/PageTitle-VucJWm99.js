import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-DZk6paOQ.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{dn as c,fr as l,pr as u,un as d}from"./@salutejs/sdds-finai-B2M8t0QP.js";import{_V as f}from"./@salutejs/plasma-icons-CJWi_6Z_.js";import{n as p}from"./icons-CbHCuGm3.js";import{f as m,o as h}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import{Nt as g,Rt as _,c as v,j as y,zt as b}from"./utils-BoC8GWp3.js";import{n as x,t as S}from"./Typography-45Y1-hBY.js";var C,w;function T(){return(T=e((()=>{C=`PageTitle__`,w={root:`${C}root`,breadcrumbs:`${C}breadcrumbs`,content:`${C}content`,leftBlock:`${C}left-block`,titleBlock:`${C}title-block`,titleRow:`${C}title-row`,title:`${C}title`,subtitle:`${C}subtitle`,titleSlot:`${C}title-slot`,rightBlock:`${C}right-block`,backIconButton:`${C}back-icon-block`}})))()}var E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{h(),_(),r(),T(),E=a.div.attrs({className:w.root})`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${()=>m.x8};
`,D=a.div.attrs({className:w.breadcrumbs})``,O=a.div.attrs({className:w.content})`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${()=>m.x12};
`,k=a.div.attrs({className:w.leftBlock})`
  display: flex;
  align-items: flex-start;
  gap: ${()=>m.x8};
  flex: 1;
  min-width: 0;
`,A=a.div.attrs({className:w.titleBlock})`
  display: flex;
  flex-direction: column;
  gap: ${()=>m.x2};
  flex-shrink: 1;
  min-width: 0;
`,j=a.div.attrs({className:w.backIconButton})`
  margin-top: 4px;
  ${({$isAdaptive1280:e})=>e&&i`
      ${b.exact(960,1280)`
        margin-top: 2px;
      `}
      ${b.exact(0,959)`
        margin-top: 0;
      `}
    `}
`,M=a.div.attrs({className:w.titleRow})`
  display: flex;
  align-items: center;
  gap: ${()=>m.x8};
  min-width: 0;
`,N=a.div.attrs({className:w.title})`
  min-width: 0;
`,P=a.div.attrs({className:w.subtitle})``,F=a.div.attrs({className:w.titleSlot})`
  display: flex;
  flex-shrink: 0;
`,I=a.div.attrs({className:w.rightBlock})`
  display: flex;
  align-items: flex-end;
  flex-shrink: 0;
  align-self: flex-end;
`})))()}var R,z;function B(){return(B=e((()=>{R=e=>({buttonSize:e?`xs`:`s`}),z=(e,t)=>typeof e==`function`?e(t):e})))()}var V,H,U,W,G,K,q;function J(){return(J=e((()=>{u(),c(),x(),p(),s(),v(),V=t(),T(),L(),B(),H=n(),U=({isAdaptive1280:e,...t})=>(0,H.jsx)(j,{$isAdaptive1280:e,children:(0,H.jsx)(d,{size:`xs`,view:`secondary`,className:w.backIconButton,pin:`circle-circle`,...t,children:(0,H.jsx)(f,{size:`xs`,color:`inherit`})})}),W=({breadcrumbs:e})=>{if(!e)return null;let t={size:`m`,...e};return(0,H.jsx)(D,{children:(0,H.jsx)(l,{...t})})},G=({title:e,titleTypographyProps:t})=>e?(0,H.jsx)(N,{children:(0,H.jsx)(S,{variant:`H2`,bold:!0,tooltipText:(t&&`tooltipText`in t?t.tooltipText:void 0)??e,...t,children:e})}):null,K=({subtitle:e,subtitleTypographyProps:t})=>e?(0,H.jsx)(P,{children:(0,H.jsx)(S,{variant:`BodyS`,color:o.textSecondary,tooltipText:(t&&`tooltipText`in t?t.tooltipText:void 0)??e,...t,children:e})}):null,q=(0,V.forwardRef)(({title:e,titleTypographyProps:t,subtitle:n,subtitleTypographyProps:r,titleSlot:i,rightSlot:a,disableMediaAdaptive:o=!1,breadcrumbs:s,$css:c,className:l,showBackButton:u,onBackClick:d,...f},p)=>{let{down:m}=g(),h=!o&&m(`xl`),_=R(h),v=z(i,_),b=z(a,_);return(0,H.jsxs)(E,{ref:p,$css:c,className:y(w.root,l),...f,children:[s&&(0,H.jsx)(W,{breadcrumbs:s}),(0,H.jsxs)(O,{children:[(0,H.jsxs)(k,{children:[u&&(0,H.jsx)(U,{isAdaptive1280:h,onClick:d}),(e||n||v)&&(0,H.jsxs)(A,{children:[(e||v)&&(0,H.jsxs)(M,{children:[(0,H.jsx)(G,{title:e,titleTypographyProps:t}),v&&(0,H.jsx)(F,{children:v})]}),(0,H.jsx)(K,{subtitle:n,subtitleTypographyProps:r})]})]}),b&&(0,H.jsx)(I,{children:b})]})]})}),q.displayName=`PageTitle`})))()}export{w as i,J as n,T as r,q as t};