import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{il as i,rl as a}from"./vendor-B0eZlUT-.js";import{a as o,n as s,o as c}from"./styled-components-CP4U3poo.js";import{Rt as l,hn as u,kn as d,zt as f}from"./@salutejs/sdds-finai-D-dERdoI.js";import{f as p,o as m}from"./constants-CxkdQyal.js";import{Y as h,p as g}from"./utils-CW2Q-F-R.js";import{i as _,r as v}from"./TextField-DNKIWBjt.js";import{a as y,t as b}from"./react-hook-form-DiANGBbi.js";import{l as x,n as S,t as C,u as w}from"./FormUtils-DKnuf1Zq.js";var T;function E(){return(E=e((()=>{T={hiddenInput:`form-group-box-hidden-text-field`,groupBoxContainer:`form-group-box-container`}})))()}var D,O,k,A;function j(){return(j=e((()=>{f(),i(),_(),m(),o(),E(),D={spaceX8:()=>p.x8,spaceX12:()=>p.x12},O=c(a)`
  --form-group-box-container-gap: ${D.spaceX8};
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${D.spaceX8};

  & .${T.groupBoxContainer} {
    ${({$mode:e})=>e&&s`
        --form-group-box-container-gap: ${D.spaceX12};
      `}
    display: flex;
    flex-direction: ${({$mode:e})=>e??`column`};
    gap: var(--form-group-box-container-gap);
  }
`,k=c(l)`
  ${({$isError:e})=>e&&s`
      .radiobox-trigger {
        border: 1px solid red;
      }
    `}
`,A=c(v)`
  &&.${T.hiddenInput} {
    .input-wrapper,
    .input-wrapper * {
      pointer-events: none;
      max-height: 0;
      overflow: hidden;
      padding: 0;
      margin: 0;
    }
  }
  & > div {
    margin-bottom: 0;
  }
`})))()}var M,N;function P(){return(P=e((()=>{n(),j(),M=r(),N=({name:e,value:t,...n})=>(0,M.jsx)(k,{...n,name:e,value:t,"data-component":`FormRadiobox`}),N.displayName=`FormRadiobox`})))()}var F,I,L;function R(){return(R=e((()=>{d(),g(),F=t(n(),1),y(),w(),C(),E(),j(),I=r(),L=({name:e,children:t,options:n,onChange:r,label:i,hintText:a,hintHasArrow:o=!0,hintTrigger:s=`hover`,titleCaption:c,radioGroupMode:l,size:d=`s`,...f})=>{let p=S(n),{control:m,rules:g,remOptions:_}=p;return(0,I.jsx)(b,{control:m,name:e,rules:g,..._,render:({field:{onChange:m,value:g,..._},fieldState:{error:v}})=>(0,I.jsxs)(O,{..._,...f,$mode:l,children:[(i||c)&&(0,I.jsx)(A,{required:x(n),label:i,value:g,hintHasArrow:o,hintText:a??``,hintTrigger:s,className:T.hiddenInput,titleCaption:c,size:d}),(0,I.jsx)(`div`,{className:T.groupBoxContainer,children:F.Children.map(t,t=>{if(F.isValidElement(t)){if(t.props[`data-component`]?.toLowerCase()!==`formradiobox`&&t.type?.displayName?.toLowerCase()!==`formradiobox`&&t.type?.target?.displayName!==`formradiobox`)return t;let n=t.type;return(0,I.jsx)(n,{...t.props,name:e,checked:t.props.value===g,onChange:e=>{m(e.target.value),r?.(e.target.value,p)},$isError:!!v})}return null})}),(0,I.jsx)(u,{color:h(`negative`),children:v?.message})]})})}})))()}export{P as i,R as n,N as r,L as t};