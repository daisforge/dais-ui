import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{el as i,nl as a,tl as o}from"./vendor-oMduCzsR.js";import{a as s,o as c}from"./styled-components-CMV6qvmi.js";import{Kn as l,Wn as u,Yr as d,qn as f,ui as p}from"./@salutejs/sdds-finai-DtjNvnZB.js";import{Y as m,p as h}from"./utils-BVC6wK-E.js";import{i as g,r as _}from"./TextField-D4i5TnAr.js";import{t as v}from"./lodash.isequal-D84wxlL-.js";import{a as y,t as b}from"./react-hook-form-DiANGBbi.js";import{l as x,n as S,t as C,u as w}from"./FormUtils-DKnuf1Zq.js";var T,E,D;function O(){return(O=e((()=>{g(),s(),T={hiddenInput:`form-segment__hidden-input`},E=c.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,D=c(_)`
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
`})))()}function k(e,t){return e==null||e===``?[]:Array.isArray(e)?e.map(String):[String(e)]}function A(e,t){return t?e:e.length>0?[e[0]??``]:[]}function j(e){let t={};return e.forEach(e=>{t[e]=(t[e]||0)+1}),e.filter(e=>t[e]<=1)}function M(e){return e==null||e===``?[]:Array.isArray(e)?e.map(String):[String(e)]}function N({value:e,onRHFChange:t,onUserChange:n,selectionMode:r=`single`,label:i,titleCaption:o,hintText:s,hintTrigger:c=`hover`,hintHasArrow:f=!0,optionsRequired:p,groupProps:h,errorMessage:g,items:_,singleSelectedRequired:v,showError:y=!0}){let b=r===`multiple`,{selectedSegmentItems:S}=a();(0,F.useEffect)(()=>{let r=k(e,b);if(!(0,P.default)([...r].sort(),[...S].sort())){let e=A(v?S:j(S),b);t(e),n?.(e)}},[S,v]);let{$mode:C,className:w,style:O,ref:M,name:N,disabled:L,onBlur:R,...z}=h,B=Array.isArray(e)?e.join(`, `):String(e??``),V=z.size??`s`;return(0,I.jsxs)(E,{$mode:C,className:w,style:O,children:[(i||o)&&(0,I.jsx)(D,{required:x(p),label:i,value:B,hintHasArrow:f,hintText:s??``,hintTrigger:c,className:T.hiddenInput,titleCaption:o,size:V}),(0,I.jsx)(`input`,{type:`hidden`,name:N,value:String(e),ref:M,disabled:L,onBlur:R}),(0,I.jsx)(u,{...z,selectionMode:r,children:_.map(e=>{let{value:t,...n}=e,r=String(t);return(0,I.jsx)(l,{value:r,type:`button`,...n},r)})}),y&&g&&(0,I.jsx)(d,{color:m(`negative`),children:g})]})}var P,F,I;function L(){return(L=e((()=>{f(),o(),p(),w(),h(),P=t(v(),1),F=t(n(),1),O(),I=r()})))()}var R,z;function B(){return(B=e((()=>{o(),C(),n(),y(),L(),R=r(),z=e=>{let{name:t,options:n,onChange:r,singleSelectedRequired:a,selectionMode:o=`single`,view:s,size:c=`s`,pilled:l,hasBackground:u,stretch:d,orientation:f,className:p,style:m,items:h,label:g,titleCaption:_,hintText:v,hintTrigger:y,hintHasArrow:x,showError:C=!0}=e,w=S(n),{control:T,rules:E,remOptions:D}=w;return(0,R.jsx)(b,{control:T,name:t,rules:E,...D,render:({field:{onChange:e,value:b,ref:S,onBlur:T,disabled:E,name:D,...O},fieldState:{error:k}})=>{let A={...O,name:t,className:p,style:m,disabled:E,size:c,view:s,pilled:l,hasBackground:u,stretch:d,orientation:f===`vertical`?`vertical`:void 0,$mode:f===`vertical`?`column`:`row`,ref:S,onBlur:T},j=M(b);return(0,R.jsx)(i,{defaultSelected:j,singleSelectedRequired:a,...O,children:(0,R.jsx)(N,{value:b,onRHFChange:t=>e(t),onUserChange:e=>{r?.(e,w)},label:g,titleCaption:_,hintText:v,hintTrigger:y,hintHasArrow:x,optionsRequired:n,errorMessage:k?.message,groupProps:A,selectionMode:o,items:h,singleSelectedRequired:a,showError:C})},`segment-${t}-${j.join(`|`)}`)}})},z.displayName=`FormSegmentGroup`})))()}export{B as n,z as t};