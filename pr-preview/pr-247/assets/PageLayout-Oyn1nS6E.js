import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-DKGkZ5a8.js";import{Gt as o,Kt as s}from"./utils-CGVjvzDx.js";var c,l;function u(){return(u=e((()=>{o(),r(),c=e=>typeof e==`number`?`${e}px`:e,l=a.div`
  --page-layout-padding-top: ${({$paddingTop:e})=>e===void 0?`var(--global-header-height, 72px)`:c(e)};
  --page-layout-padding-inline: 24px;
  --page-layout-padding-bottom: ${({$paddingBottom:e})=>e===void 0?`24px`:c(e)};

  ${({$paddingBottom:e})=>e===void 0&&s.up(`l`)(`--page-layout-padding-bottom: 32px;`)}

  ${s.up(`l`)`
    --page-layout-padding-inline: 32px;
  `}

  display: flex;
  max-width: 1920px;
  margin-inline: auto;
  padding-top: var(--page-layout-padding-top);
  padding-inline: var(--page-layout-padding-inline);
  padding-bottom: var(--page-layout-padding-bottom);
  box-sizing: border-box;

  ${({$minHeight:e})=>{if(e!==void 0){let t=c(e);return t===`0px`||t===`0`||t===`auto`?``:i`
            min-height: ${t};
          `}return i`
      min-height: 100dvh;
    `}}
`})))()}var d,f;function p(){return(p=e((()=>{t(),u(),d=n(),f=({paddingTop:e,paddingBottom:t,minHeight:n,children:r,className:i})=>(0,d.jsx)(l,{$paddingTop:e,$paddingBottom:t,$minHeight:n,className:i,children:r})})))()}export{p as n,f as t};