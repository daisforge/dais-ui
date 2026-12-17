import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Hl as r,Vl as i}from"./vendor-BCPNEE5S.js";import{a,o}from"./styled-components-DSPMFXKs.js";import{C as s,b as c,w as l,y as u}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Br as d,Vr as f,vr as p,yr as m}from"./@salutejs/sdds-finai-DPyjS4Kg.js";import{YB as h,_V as g}from"./@salutejs/plasma-icons-D9gcGlNt.js";import{n as _}from"./icons-CcVjaMv8.js";import{c as v,f as y,m as b}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{n as ee,t as x}from"./Box-Df1vEh8m.js";import{r as te,t as S}from"./Typography-BffGHzKk.js";import{n as ne,t as re}from"./sharedUtilsResizable-DhDHP2Gf.js";var C,w,T,ie,ae,oe,se,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{ee(),m(),r(),v(),l(),c(),a(),C={l:{titleDescriptionGap:b.x1,sectionInnerGap:b.x4,sectionGap:`16px`,contentPadding:`16px`,subHeaderBottomGap:`0`,rightBlockGap:b.x8,rightBlockToCloseGap:b.x6,rightBlockMaxHeight:`32px`},m:{titleDescriptionGap:b.x1,sectionInnerGap:b.x4,sectionGap:`16px`,contentPadding:`16px`,subHeaderBottomGap:`0`,rightBlockGap:b.x8,rightBlockToCloseGap:b.x6,rightBlockMaxHeight:`32px`},s:{titleDescriptionGap:b.x1,sectionInnerGap:b.x4,sectionGap:`12px`,contentPadding:`12px`,subHeaderBottomGap:`0`,rightBlockGap:b.x8,rightBlockToCloseGap:b.x4,rightBlockMaxHeight:`24px`}},w={bg:()=>s.surfaceSolidCard,radius:()=>y.m,shadow:()=>u.shadowDownHardS,titleColor:()=>s.textPrimary,descriptionColor:()=>s.textSecondary},T=o(p)`
  && .${i.root} {
    padding: 0;
  }
`,ie=o.div`
  display: flex;
  flex-direction: column;
  gap: ${({$size:e})=>C[e].sectionGap};
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  padding: ${({$size:e})=>C[e].contentPadding};
  background: ${w.bg};
  border-radius: ${w.radius};
  box-shadow: ${w.shadow};
  overflow: hidden;
`,ae=o(x)`
  flex-shrink: 0;
  min-width: 0;
`,oe=o.div`
  display: flex;
  align-items: ${({$alignTitleToClose:e})=>e?`center`:`flex-start`};
  min-width: 0;
`,se=o.div`
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: ${({$alignTitleToClose:e})=>e?`center`:`flex-start`};
`,E=o.div`
  color: ${w.titleColor};
  min-width: 0;
`,D=o.div`
  margin-top: ${({$size:e})=>C[e].titleDescriptionGap};
  color: ${w.descriptionColor};
  min-width: 0;
`,O=o.div`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  // Есть rightBlock — зазор до крестика 12/8 по размеру; нет rightBlock —
  // базовый отступ как раньше (s.x4), для ранней обрезки длинного title.
  margin-left: ${({$size:e,$hasRightBlock:t})=>t?C[e].rightBlockToCloseGap:C[e].sectionInnerGap};
  column-gap: ${({$size:e})=>C[e].sectionInnerGap};
`,k=o.div`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  margin-left: ${({$size:e})=>C[e].rightBlockGap};
  max-height: ${({$size:e})=>C[e].rightBlockMaxHeight};
  overflow: hidden;
`,A=o.div`
  margin-top: 8px;
  margin-bottom: ${({$size:e})=>C[e].subHeaderBottomGap};
  min-width: 0;
`,j=o.div`
  flex-shrink: 0;
  margin-right: 12px;
`,M=o(x)`
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
`,N=o(x)`
  flex-shrink: 0;
  min-width: 0;
`})))()}function F({children:e,...t}){return(0,I.jsx)(M,{...t,children:e})}var I;function L(){return(L=e((()=>{P(),I=n()})))()}function R({children:e,...t}){return(0,z.jsx)(N,{...t,children:e})}var z;function B(){return(B=e((()=>{P(),z=n()})))()}var V,H,U;function W(){return(W=e((()=>{V=t(),H=(0,V.createContext)({onClose:null,size:`m`}),U=()=>(0,V.useContext)(H)})))()}function G({title:e,description:t,subHeader:n,rightBlock:r,showCloseButton:i=!0,onBackButtonClick:a,onClose:o,...s}){let{onClose:c,size:l}=U(),u=o??c,f=i&&!!u,p={s:`BodyXS`,m:`BodyM`,l:`H4`}[l],m=l===`l`?`BodyS`:`BodyXS`,_=l===`s`?`xxs`:`xs`,v=typeof t==`string`||typeof t==`number`,y=!t&&f;return(0,K.jsxs)(ae,{$size:l,...s,children:[(0,K.jsxs)(oe,{$size:l,$alignTitleToClose:y,children:[a&&(0,K.jsx)(j,{children:(0,K.jsx)(d,{onClick:a,size:_,view:`secondary`,pin:`circle-circle`,title:`Назад`,children:(0,K.jsx)(g,{size:`xs`})})}),(0,K.jsxs)(se,{$alignTitleToClose:y,children:[e&&(0,K.jsx)(E,{children:(0,K.jsx)(S,{variant:p,bold:!0,lines:2,tooltipText:typeof e==`string`?e:void 0,children:e})}),t&&(0,K.jsx)(D,{$size:l,children:v?(0,K.jsx)(S,{variant:m,lines:2,tooltipText:t,children:t}):t})]}),r&&(0,K.jsx)(k,{$size:l,children:r}),f&&(0,K.jsx)(O,{$size:l,$hasRightBlock:!!r,children:(0,K.jsx)(d,{onClick:u,size:_,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,children:(0,K.jsx)(h,{size:`xs`})})})]}),n&&(0,K.jsx)(A,{$size:l,children:n})]})}var K;function q(){return(q=e((()=>{f(),te(),_(),W(),P(),K=n()})))()}var J,Y;function ce(){return(ce=e((()=>{ne(),J=e=>{switch(e){case`top-left`:case`top`:case`left`:return`bottom-right`;case`top-right`:case`right`:return`bottom-left`;case`bottom-left`:case`bottom`:return`top-right`;case`bottom-right`:return`top-left`;case`center`:case void 0:default:return`bottom-right`}},Y=(e,t)=>re(e,{corner:J(t),minWidth:240,minHeight:120})})))()}var X,Z,le,Q;function $(){return($=e((()=>{X=t(),L(),B(),q(),W(),P(),ce(),Z=n(),le=(0,X.forwardRef)(({children:e,opened:t,defaultOpened:n=!1,onToggle:r,size:i=`m`,placement:a=`center`,resizable:o,...s},c)=>{let[l,u]=(0,X.useState)(n),d=t===void 0?l:t,f=(0,X.useCallback)(e=>{t===void 0&&u(e),r?.(e)},[r,t]),p=(0,X.useCallback)(()=>{f(!1)},[f]),m=(0,X.useMemo)(()=>Y(o,a),[a,o]),h=t===void 0||r?p:null,g=(0,X.useMemo)(()=>({onClose:h,size:i}),[h,i]);return(0,Z.jsx)(H.Provider,{value:g,children:(0,Z.jsx)(T,{...s,ref:c,isOpen:!1,opened:d,placement:a,resizable:m,children:(0,Z.jsx)(ie,{$size:i,children:e})})})}),Q=Object.assign(le,{Header:G,Body:F,Footer:R}),Q.displayName=`PopupDF`})))()}export{R as a,L as c,q as i,$ as n,B as o,G as r,F as s,Q as t};