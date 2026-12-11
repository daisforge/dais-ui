import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Us as r,Ws as i}from"./vendor-DzpQI87D.js";import{a,o}from"./styled-components-DZk6paOQ.js";import{C as s,b as c,w as l,y as u}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{Jt as d,Yt as f,dn as p,un as m}from"./@salutejs/sdds-finai-B2M8t0QP.js";import{YB as h,_V as g}from"./@salutejs/plasma-icons-CJWi_6Z_.js";import{n as _}from"./icons-CbHCuGm3.js";import{f as v,o as y,u as ee}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{n as te,t as b}from"./Box-BCra8Kay.js";import{n as ne,t as x}from"./Typography-BkN7-tAD.js";import{n as re,t as ie}from"./sharedUtilsResizable-By6WGH03.js";var S,C,w,ae,oe,se,ce,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{te(),f(),i(),y(),l(),c(),a(),S={l:{titleDescriptionGap:v.x1,sectionInnerGap:v.x4,sectionGap:`16px`,contentPadding:`16px`,subHeaderBottomGap:`0`,rightBlockGap:v.x8,rightBlockToCloseGap:v.x6,rightBlockMaxHeight:`32px`},m:{titleDescriptionGap:v.x1,sectionInnerGap:v.x4,sectionGap:`16px`,contentPadding:`16px`,subHeaderBottomGap:`0`,rightBlockGap:v.x8,rightBlockToCloseGap:v.x6,rightBlockMaxHeight:`32px`},s:{titleDescriptionGap:v.x1,sectionInnerGap:v.x4,sectionGap:`12px`,contentPadding:`12px`,subHeaderBottomGap:`0`,rightBlockGap:v.x8,rightBlockToCloseGap:v.x4,rightBlockMaxHeight:`24px`}},C={bg:()=>s.surfaceSolidCard,radius:()=>ee.m,shadow:()=>u.shadowDownHardS,titleColor:()=>s.textPrimary,descriptionColor:()=>s.textSecondary},w=o(d)`
  && .${r.root} {
    padding: 0;
  }
`,ae=o.div`
  display: flex;
  flex-direction: column;
  gap: ${({$size:e})=>S[e].sectionGap};
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  padding: ${({$size:e})=>S[e].contentPadding};
  background: ${C.bg};
  border-radius: ${C.radius};
  box-shadow: ${C.shadow};
  overflow: hidden;
`,oe=o(b)`
  flex-shrink: 0;
  min-width: 0;
`,se=o.div`
  display: flex;
  align-items: ${({$alignTitleToClose:e})=>e?`center`:`flex-start`};
  min-width: 0;
`,ce=o.div`
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: ${({$alignTitleToClose:e})=>e?`center`:`flex-start`};
`,T=o.div`
  color: ${C.titleColor};
  min-width: 0;
`,E=o.div`
  margin-top: ${({$size:e})=>S[e].titleDescriptionGap};
  color: ${C.descriptionColor};
  min-width: 0;
`,D=o.div`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  // Есть rightBlock — зазор до крестика 12/8 по размеру; нет rightBlock —
  // базовый отступ как раньше (s.x4), для ранней обрезки длинного title.
  margin-left: ${({$size:e,$hasRightBlock:t})=>t?S[e].rightBlockToCloseGap:S[e].sectionInnerGap};
  column-gap: ${({$size:e})=>S[e].sectionInnerGap};
`,O=o.div`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  margin-left: ${({$size:e})=>S[e].rightBlockGap};
  max-height: ${({$size:e})=>S[e].rightBlockMaxHeight};
  overflow: hidden;
`,k=o.div`
  margin-top: 8px;
  margin-bottom: ${({$size:e})=>S[e].subHeaderBottomGap};
  min-width: 0;
`,A=o.div`
  flex-shrink: 0;
  margin-right: 12px;
`,j=o(b)`
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
`,M=o(b)`
  flex-shrink: 0;
  min-width: 0;
`})))()}function P({children:e,...t}){return(0,F.jsx)(j,{...t,children:e})}var F;function I(){return(I=e((()=>{N(),F=n()})))()}function L({children:e,...t}){return(0,R.jsx)(M,{...t,children:e})}var R;function z(){return(z=e((()=>{N(),R=n()})))()}var B,V,H;function U(){return(U=e((()=>{B=t(),V=(0,B.createContext)({onClose:null,size:`m`}),H=()=>(0,B.useContext)(V)})))()}function W({title:e,description:t,subHeader:n,rightBlock:r,showCloseButton:i=!0,onBackButtonClick:a,onClose:o,...s}){let{onClose:c,size:l}=H(),u=o??c,d=i&&!!u,f={s:`BodyXS`,m:`BodyM`,l:`H4`}[l],p=l===`l`?`BodyS`:`BodyXS`,_=l===`s`?`xxs`:`xs`,v=typeof t==`string`||typeof t==`number`,y=!t&&d;return(0,G.jsxs)(oe,{$size:l,...s,children:[(0,G.jsxs)(se,{$size:l,$alignTitleToClose:y,children:[a&&(0,G.jsx)(A,{children:(0,G.jsx)(m,{onClick:a,size:_,view:`secondary`,pin:`circle-circle`,title:`Назад`,children:(0,G.jsx)(g,{size:`xs`})})}),(0,G.jsxs)(ce,{$alignTitleToClose:y,children:[e&&(0,G.jsx)(T,{children:(0,G.jsx)(x,{variant:f,bold:!0,lines:2,tooltipText:typeof e==`string`?e:void 0,children:e})}),t&&(0,G.jsx)(E,{$size:l,children:v?(0,G.jsx)(x,{variant:p,lines:2,tooltipText:t,children:t}):t})]}),r&&(0,G.jsx)(O,{$size:l,children:r}),d&&(0,G.jsx)(D,{$size:l,$hasRightBlock:!!r,children:(0,G.jsx)(m,{onClick:u,size:_,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,children:(0,G.jsx)(h,{size:`xs`})})})]}),n&&(0,G.jsx)(k,{$size:l,children:n})]})}var G;function K(){return(K=e((()=>{p(),ne(),_(),U(),N(),G=n()})))()}var q,J;function Y(){return(Y=e((()=>{re(),q=e=>{switch(e){case`top-left`:case`top`:case`left`:return`bottom-right`;case`top-right`:case`right`:return`bottom-left`;case`bottom-left`:case`bottom`:return`top-right`;case`bottom-right`:return`top-left`;case`center`:case void 0:default:return`bottom-right`}},J=(e,t)=>ie(e,{corner:q(t),minWidth:240,minHeight:120})})))()}var X,Z,le,Q;function $(){return($=e((()=>{X=t(),I(),z(),K(),U(),N(),Y(),Z=n(),le=(0,X.forwardRef)(({children:e,opened:t,defaultOpened:n=!1,onToggle:r,size:i=`m`,placement:a=`center`,resizable:o,...s},c)=>{let[l,u]=(0,X.useState)(n),d=t===void 0?l:t,f=(0,X.useCallback)(e=>{t===void 0&&u(e),r?.(e)},[r,t]),p=(0,X.useCallback)(()=>{f(!1)},[f]),m=(0,X.useMemo)(()=>J(o,a),[a,o]),h=t===void 0||r?p:null,g=(0,X.useMemo)(()=>({onClose:h,size:i}),[h,i]);return(0,Z.jsx)(V.Provider,{value:g,children:(0,Z.jsx)(w,{...s,ref:c,isOpen:!1,opened:d,placement:a,resizable:m,children:(0,Z.jsx)(ae,{$size:i,children:e})})})}),Q=Object.assign(le,{Header:W,Body:P,Footer:L}),Q.displayName=`PopupDF`})))()}export{L as a,I as c,K as i,$ as n,z as o,W as r,P as s,Q as t};