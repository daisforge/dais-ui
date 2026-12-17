import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-Ld94tcEN.js";import{n as o,t as s}from"./constants-k-vhEGuj.js";import{Gt as c,Kt as l}from"./utils-_JiChZG3.js";var u,d;function f(){return(f=e((()=>{o(),c(),r(),u=e=>typeof e==`number`?`${e}px`:e,d=a.div`
  --page-layout-padding-top: ${({$paddingTop:e})=>e===void 0?`calc(var(--global-header-height, 72px) + var(${s}, 0px))`:u(e)};
  --page-layout-padding-inline: 24px;
  --page-layout-padding-bottom: ${({$paddingBottom:e})=>e===void 0?`24px`:u(e)};

  ${({$paddingBottom:e})=>e===void 0&&l.up(`l`)(`--page-layout-padding-bottom: 32px;`)}

  ${l.up(`l`)`
    --page-layout-padding-inline: 32px;
  `}

  display: flex;
  max-width: 1920px;
  margin-inline: auto;
  padding-top: var(--page-layout-padding-top);
  padding-inline: var(--page-layout-padding-inline);
  padding-bottom: var(--page-layout-padding-bottom);
  box-sizing: border-box;

  ${({$minHeight:e})=>{if(e!==void 0){let t=u(e);return t===`0px`||t===`0`||t===`auto`?``:i`
            min-height: ${t};
          `}return i`
      min-height: 100dvh;
    `}}
`})))()}var p,m;function h(){return(h=e((()=>{t(),f(),p=n(),m=({paddingTop:e,paddingBottom:t,minHeight:n,children:r,className:i})=>(0,p.jsx)(d,{$paddingTop:e,$paddingBottom:t,$minHeight:n,className:i,children:r})})))()}export{h as n,m as t};