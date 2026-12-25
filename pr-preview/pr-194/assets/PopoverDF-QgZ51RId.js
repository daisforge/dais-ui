import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-aPHh65Rk.js";import{C as o,b as s,w as c,y as l}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Br as u,Vr as d,a as f,o as p}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{YB as m,kg as h}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as g}from"./icons-D_w98XEK.js";import{c as _,f as v,m as y}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{n as ee,t as b}from"./Box-C7PSUUbF.js";import{r as te,t as ne}from"./Typography-BzTdHSXy.js";var x,S,C,w,T,E,D,O,k,A,re,ie;function j(){return(j=e((()=>{ee(),p(),_(),c(),s(),i(),x={m:{titleDescriptionGap:y.x2,sectionInnerGap:y.x4,sectionGap:y.x6,contentPaddingY:y.x6,contentPaddingX:`14px`},s:{titleDescriptionGap:y.x1,sectionInnerGap:y.x4,sectionGap:y.x4,contentPaddingY:y.x4,contentPaddingX:`10px`}},S={bg:()=>o.surfaceSolidCard,radius:()=>v.l,titleColor:()=>o.textPrimary,descriptionColor:()=>o.textSecondary,shadow:()=>l.shadowDownHardS},C=a(f)`
  &.popover-root {
    padding: 0;
    border-radius: 10px;
    box-shadow: ${S.shadow};
  }
`,w=a.div`
  display: flex;
  flex-direction: column;
  gap: ${({$size:e})=>x[e].sectionGap};
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  padding: ${({$size:e})=>`${x[e].contentPaddingY} ${x[e].contentPaddingX}`};
  background: ${S.bg};
  border-radius: ${S.radius};
  overflow: hidden;
`,T=a(b)`
  flex-shrink: 0;
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'content actions'
    'bottom bottom';
  align-items: start;
  column-gap: ${({$size:e})=>x[e].sectionInnerGap};
`,E=a.div`
  grid-area: content;
  min-width: 0;
`,D=a.div`
  color: ${S.titleColor};
  min-width: 0;
`,O=a.div`
  margin-top: ${({$size:e})=>x[e].titleDescriptionGap};
  color: ${S.descriptionColor};
  min-width: 0;
`,k=a.div`
  grid-area: actions;
  display: inline-flex;
  align-items: center;
  column-gap: ${({$size:e})=>x[e].sectionInnerGap};
`,A=a.div`
  grid-area: bottom;
  margin-top: ${({$size:e})=>x[e].sectionInnerGap};
`,re=a(b)`
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  overflow: auto;
`,ie=a(b)`
  flex-shrink: 0;
  min-width: 0;
`})))()}function ae({children:e,...t}){return(0,oe.jsx)(re,{...t,children:e})}var oe;function M(){return(M=e((()=>{j(),oe=r()})))()}function N({children:e,...t}){return(0,P.jsx)(ie,{...t,children:e})}var P;function F(){return(F=e((()=>{j(),P=r()})))()}var I,L,R;function z(){return(z=e((()=>{I=n(),L=(0,I.createContext)({onClose:null,size:`m`}),R=()=>(0,I.useContext)(L)})))()}function B({title:e,description:t,bottomBlock:n,showCloseButton:r=!0,onClose:i,...a}){let{onClose:o,size:s}=R(),c=i??o,l=r&&!!c,d=s===`s`?`BodyXS`:`BodyM`,f=s===`s`?`BodyXXS`:`BodyXS`,p=s===`s`?`xxs`:`xs`,h=typeof t==`string`||typeof t==`number`;return(0,V.jsxs)(T,{$size:s,...a,children:[(0,V.jsxs)(E,{children:[e&&(0,V.jsx)(D,{children:(0,V.jsx)(ne,{variant:d,bold:!0,lines:2,tooltipText:typeof e==`string`?e:void 0,children:e})}),t&&(0,V.jsx)(O,{$size:s,children:h?(0,V.jsx)(ne,{variant:f,lines:2,tooltipText:t,children:t}):t})]}),l&&(0,V.jsx)(k,{$size:s,children:(0,V.jsx)(u,{onClick:c,size:p,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,children:(0,V.jsx)(m,{size:`xs`})})}),n&&(0,V.jsx)(A,{$size:s,children:n})]})}var V;function H(){return(H=e((()=>{d(),te(),g(),z(),j(),V=r()})))()}var U,W,G,K,q,J,Y,X,se,ce;function le(){return(le=e((()=>{g(),c(),U=r(),W=`s`,G=[`top-left`,`top-right`,`bottom-left`,`bottom-right`],K=e=>{switch(e){case`top-end`:return`top-left`;case`top`:case`top-start`:return`top-right`;case`bottom-end`:return`bottom-left`;case`bottom`:case`bottom-start`:case void 0:return`bottom-right`;case`left-end`:return`top-left`;case`left`:case`left-start`:return`bottom-left`;case`right-end`:return`top-right`;default:return`bottom-right`}},q=e=>[e],J=(e,t=W)=>{let n={};return e.includes(`left`)&&(n.transform=`scaleX(-1)`),e.includes(`top`)&&(n.transform=n.transform?`scale(-1, -1)`:`scaleY(-1)`),(0,U.jsx)(h,{color:o.textTertiary,size:t,style:n})},Y=(e,t)=>({topLeft:e?.topLeft||J(`top-left`,t),topRight:e?.topRight||J(`top-right`,t),bottomLeft:e?.bottomLeft||J(`bottom-left`,t),bottomRight:e?.bottomRight||J(`bottom-right`,t)}),X=e=>({directions:q(e),icons:Y(void 0,W),hiddenIcons:G.filter(t=>t!==e),minWidth:240,minHeight:120,iconSize:W}),se=(e,t)=>{if(!e)return e;if(e===!0)return X(t);let n=e,r=X(t),i=n.directions??r.directions??q(t),a=n.hiddenIcons??(n.directions?G.filter(e=>!i.includes(e)):r.hiddenIcons);return{...r,...n,directions:i,icons:Y(n.icons,n.iconSize),hiddenIcons:a,iconSize:n.iconSize??r.iconSize}},ce=(e,t)=>se(e,K(t))})))()}var Z,Q,ue,$;function de(){return(de=e((()=>{Z=t(n(),1),M(),F(),H(),z(),j(),le(),Q=r(),ue=(0,Z.forwardRef)(({children:e,opened:t,defaultOpened:n=!1,onToggle:r,size:i=`m`,placement:a,hasTail:o=!0,resizable:s,target:c,...l},u)=>{let[d,f]=(0,Z.useState)(n),p=t===void 0?d:t,m=(0,Z.useCallback)(e=>{t===void 0&&f(e),r?.(e)},[r,t]),h=(0,Z.useCallback)(()=>{m(!1)},[m]),g=a??`bottom`,_=(0,Z.useMemo)(()=>ce(s,g),[s,g]),v=t===void 0||r?h:null,y=(0,Z.useMemo)(()=>({onClose:v,size:i}),[v,i]),ee=(0,Q.jsx)(w,{$size:i,children:e});return(0,Q.jsx)(L.Provider,{value:y,children:(0,Q.jsx)(C,{...l,ref:u,target:c,opened:p,onToggle:m,size:i,placement:g,resizable:_,hasTail:o,children:ee})})}),$=Object.assign(ue,{Header:B,Body:ae,Footer:N}),$.displayName=`PopoverDF`})))()}export{N as a,M as c,H as i,de as n,F as o,B as r,ae as s,$ as t};