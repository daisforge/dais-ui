import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{_d as r,vd as i}from"./vendor-BkL9tTI9.js";import{a,o}from"./styled-components-Ld94tcEN.js";import{Dr as s,Or as c,fi as l,pi as u}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{YB as d,_V as f}from"./@salutejs/plasma-icons-DoO0V_wL.js";import{n as p}from"./icons-CTBMd2U2.js";import{c as m,f as h,m as g}from"./constants-k-vhEGuj.js";import{di as _,oi as v,si as y,ui as b}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{n as ee,t as x}from"./Box-DcxK8lxb.js";import{r as te,t as S}from"./Typography-Dr_zPwpR.js";import{n as ne,t as re}from"./sharedUtilsResizable-Cur12zQh.js";var C,w,T,ie,ae,oe,se,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{ee(),c(),i(),m(),_(),y(),a(),C={l:{titleDescriptionGap:g.x1,sectionInnerGap:g.x4,sectionGap:`16px`,contentPadding:`16px`,subHeaderBottomGap:`0`,rightBlockGap:g.x8,rightBlockToCloseGap:g.x6,rightBlockMaxHeight:`32px`},m:{titleDescriptionGap:g.x1,sectionInnerGap:g.x4,sectionGap:`16px`,contentPadding:`16px`,subHeaderBottomGap:`0`,rightBlockGap:g.x8,rightBlockToCloseGap:g.x6,rightBlockMaxHeight:`32px`},s:{titleDescriptionGap:g.x1,sectionInnerGap:g.x4,sectionGap:`12px`,contentPadding:`12px`,subHeaderBottomGap:`0`,rightBlockGap:g.x8,rightBlockToCloseGap:g.x4,rightBlockMaxHeight:`24px`}},w={bg:()=>b.surfaceSolidCard,radius:()=>h.m,shadow:()=>v.shadowDownHardS,titleColor:()=>b.textPrimary,descriptionColor:()=>b.textSecondary},T=o(s)`
  && .${r.root} {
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
`})))()}function F({children:e,...t}){return(0,I.jsx)(M,{...t,children:e})}var I;function L(){return(L=e((()=>{P(),I=n()})))()}function R({children:e,...t}){return(0,z.jsx)(N,{...t,children:e})}var z;function B(){return(B=e((()=>{P(),z=n()})))()}var V,H,U;function W(){return(W=e((()=>{V=t(),H=(0,V.createContext)({onClose:null,size:`m`}),U=()=>(0,V.useContext)(H)})))()}function G({title:e,description:t,subHeader:n,rightBlock:r,showCloseButton:i=!0,onBackButtonClick:a,onClose:o,...s}){let{onClose:c,size:u}=U(),p=o??c,m=i&&!!p,h={s:`BodyXS`,m:`BodyM`,l:`H4`}[u],g=u===`l`?`BodyS`:`BodyXS`,_=u===`s`?`xxs`:`xs`,v=typeof t==`string`||typeof t==`number`,y=!t&&m;return(0,K.jsxs)(ae,{$size:u,...s,children:[(0,K.jsxs)(oe,{$size:u,$alignTitleToClose:y,children:[a&&(0,K.jsx)(j,{children:(0,K.jsx)(l,{onClick:a,size:_,view:`secondary`,pin:`circle-circle`,title:`Назад`,children:(0,K.jsx)(f,{size:`xs`})})}),(0,K.jsxs)(se,{$alignTitleToClose:y,children:[e&&(0,K.jsx)(E,{children:(0,K.jsx)(S,{variant:h,bold:!0,lines:2,tooltipText:typeof e==`string`?e:void 0,children:e})}),t&&(0,K.jsx)(D,{$size:u,children:v?(0,K.jsx)(S,{variant:g,lines:2,tooltipText:t,children:t}):t})]}),r&&(0,K.jsx)(k,{$size:u,children:r}),m&&(0,K.jsx)(O,{$size:u,$hasRightBlock:!!r,children:(0,K.jsx)(l,{onClick:p,size:_,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,children:(0,K.jsx)(d,{size:`xs`})})})]}),n&&(0,K.jsx)(A,{$size:u,children:n})]})}var K;function q(){return(q=e((()=>{u(),te(),p(),W(),P(),K=n()})))()}var J,Y;function ce(){return(ce=e((()=>{ne(),J=e=>{switch(e){case`top-left`:case`top`:case`left`:return`bottom-right`;case`top-right`:case`right`:return`bottom-left`;case`bottom-left`:case`bottom`:return`top-right`;case`bottom-right`:return`top-left`;case`center`:case void 0:default:return`bottom-right`}},Y=(e,t)=>re(e,{corner:J(t),minWidth:240,minHeight:120})})))()}var X,Z,le,Q;function $(){return($=e((()=>{X=t(),L(),B(),q(),W(),P(),ce(),Z=n(),le=(0,X.forwardRef)(({children:e,opened:t,defaultOpened:n=!1,onToggle:r,size:i=`m`,placement:a=`center`,resizable:o,...s},c)=>{let[l,u]=(0,X.useState)(n),d=t===void 0?l:t,f=(0,X.useCallback)(e=>{t===void 0&&u(e),r?.(e)},[r,t]),p=(0,X.useCallback)(()=>{f(!1)},[f]),m=(0,X.useMemo)(()=>Y(o,a),[a,o]),h=t===void 0||r?p:null,g=(0,X.useMemo)(()=>({onClose:h,size:i}),[h,i]);return(0,Z.jsx)(H.Provider,{value:g,children:(0,Z.jsx)(T,{...s,ref:c,isOpen:!1,opened:d,placement:a,resizable:m,children:(0,Z.jsx)(ie,{$size:i,children:e})})})}),Q=Object.assign(le,{Header:G,Body:F,Footer:R}),Q.displayName=`PopupDF`})))()}export{R as a,L as c,q as i,$ as n,B as o,G as r,F as s,Q as t};