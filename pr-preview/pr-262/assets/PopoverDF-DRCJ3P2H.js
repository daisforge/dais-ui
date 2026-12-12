import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-CP4U3poo.js";import{C as o,b as s,w as c,y as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{dn as u,un as d}from"./@salutejs/sdds-finai-D-dERdoI.js";import{NV as f,Yg as p}from"./@salutejs/plasma-icons-BP_VGhwK.js";import{n as m}from"./icons-C3MAYLVt.js";import{f as h,o as g,u as _}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{n as v,t as y}from"./Box-BqAZ9lNN.js";import{n as ee,t as te}from"./Typography-DnlQtd-M.js";import{n as ne,t as re}from"./PopoverBeta-WjgD4HDb.js";var b,x,ie,S,C,w,T,E,D,O,ae,oe;function k(){return(k=e((()=>{v(),ne(),g(),c(),s(),i(),b={m:{titleDescriptionGap:h.x2,sectionInnerGap:h.x4,sectionGap:h.x6,contentPaddingY:h.x6,contentPaddingX:`14px`},s:{titleDescriptionGap:h.x1,sectionInnerGap:h.x4,sectionGap:h.x4,contentPaddingY:h.x4,contentPaddingX:`10px`}},x={bg:()=>o.surfaceSolidCard,radius:()=>_.l,titleColor:()=>o.textPrimary,descriptionColor:()=>o.textSecondary,shadow:()=>l.shadowDownHardS},ie=a(re)`
  &.popover-root {
    padding: 0;
    border-radius: 10px;
    box-shadow: ${x.shadow};
  }
`,S=a.div`
  display: flex;
  flex-direction: column;
  gap: ${({$size:e})=>b[e].sectionGap};
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  padding: ${({$size:e})=>`${b[e].contentPaddingY} ${b[e].contentPaddingX}`};
  background: ${x.bg};
  border-radius: ${x.radius};
  overflow: hidden;
`,C=a(y)`
  flex-shrink: 0;
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'content actions'
    'bottom bottom';
  align-items: start;
  column-gap: ${({$size:e})=>b[e].sectionInnerGap};
`,w=a.div`
  grid-area: content;
  min-width: 0;
`,T=a.div`
  color: ${x.titleColor};
  min-width: 0;
`,E=a.div`
  margin-top: ${({$size:e})=>b[e].titleDescriptionGap};
  color: ${x.descriptionColor};
  min-width: 0;
`,D=a.div`
  grid-area: actions;
  display: inline-flex;
  align-items: center;
  column-gap: ${({$size:e})=>b[e].sectionInnerGap};
`,O=a.div`
  grid-area: bottom;
  margin-top: ${({$size:e})=>b[e].sectionInnerGap};
`,ae=a(y)`
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  overflow: auto;
`,oe=a(y)`
  flex-shrink: 0;
  min-width: 0;
`})))()}function A({children:e,...t}){return(0,j.jsx)(ae,{...t,children:e})}var j;function M(){return(M=e((()=>{k(),j=r()})))()}function N({children:e,...t}){return(0,P.jsx)(oe,{...t,children:e})}var P;function F(){return(F=e((()=>{k(),P=r()})))()}var I,L,R;function z(){return(z=e((()=>{I=n(),L=(0,I.createContext)({onClose:null,size:`m`}),R=()=>(0,I.useContext)(L)})))()}function B({title:e,description:t,bottomBlock:n,showCloseButton:r=!0,onClose:i,...a}){let{onClose:o,size:s}=R(),c=i??o,l=r&&!!c,u=s===`s`?`BodyXS`:`BodyM`,p=s===`s`?`BodyXXS`:`BodyXS`,m=s===`s`?`xxs`:`xs`,h=typeof t==`string`||typeof t==`number`;return(0,V.jsxs)(C,{$size:s,...a,children:[(0,V.jsxs)(w,{children:[e&&(0,V.jsx)(T,{children:(0,V.jsx)(te,{variant:u,bold:!0,lines:2,tooltipText:typeof e==`string`?e:void 0,children:e})}),t&&(0,V.jsx)(E,{$size:s,children:h?(0,V.jsx)(te,{variant:p,lines:2,tooltipText:t,children:t}):t})]}),l&&(0,V.jsx)(D,{$size:s,children:(0,V.jsx)(d,{onClick:c,size:m,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,children:(0,V.jsx)(f,{size:`xs`})})}),n&&(0,V.jsx)(O,{$size:s,children:n})]})}var V;function H(){return(H=e((()=>{u(),ee(),m(),z(),k(),V=r()})))()}var U,W,G,K,q,J,Y,X,se,ce;function le(){return(le=e((()=>{m(),c(),U=r(),W=`s`,G=[`top-left`,`top-right`,`bottom-left`,`bottom-right`],K=e=>{switch(e){case`top-end`:return`top-left`;case`top`:case`top-start`:return`top-right`;case`bottom-end`:return`bottom-left`;case`bottom`:case`bottom-start`:case void 0:return`bottom-right`;case`left-end`:return`top-left`;case`left`:case`left-start`:return`bottom-left`;case`right-end`:return`top-right`;default:return`bottom-right`}},q=e=>[e],J=(e,t=W)=>{let n={};return e.includes(`left`)&&(n.transform=`scaleX(-1)`),e.includes(`top`)&&(n.transform=n.transform?`scale(-1, -1)`:`scaleY(-1)`),(0,U.jsx)(p,{color:o.textTertiary,size:t,style:n})},Y=(e,t)=>({topLeft:e?.topLeft||J(`top-left`,t),topRight:e?.topRight||J(`top-right`,t),bottomLeft:e?.bottomLeft||J(`bottom-left`,t),bottomRight:e?.bottomRight||J(`bottom-right`,t)}),X=e=>({directions:q(e),icons:Y(void 0,W),hiddenIcons:G.filter(t=>t!==e),minWidth:240,minHeight:120,iconSize:W}),se=(e,t)=>{if(!e)return e;if(e===!0)return X(t);let n=e,r=X(t),i=n.directions??r.directions??q(t),a=n.hiddenIcons??(n.directions?G.filter(e=>!i.includes(e)):r.hiddenIcons);return{...r,...n,directions:i,icons:Y(n.icons,n.iconSize),hiddenIcons:a,iconSize:n.iconSize??r.iconSize}},ce=(e,t)=>se(e,K(t))})))()}var Z,Q,ue,$;function de(){return(de=e((()=>{Z=t(n(),1),M(),F(),H(),z(),k(),le(),Q=r(),ue=(0,Z.forwardRef)(({children:e,opened:t,defaultOpened:n=!1,onToggle:r,size:i=`m`,placement:a,hasTail:o=!0,resizable:s,target:c,...l},u)=>{let[d,f]=(0,Z.useState)(n),p=t===void 0?d:t,m=(0,Z.useCallback)(e=>{t===void 0&&f(e),r?.(e)},[r,t]),h=(0,Z.useCallback)(()=>{m(!1)},[m]),g=a??`bottom`,_=(0,Z.useMemo)(()=>ce(s,g),[s,g]),v=t===void 0||r?h:null,y=(0,Z.useMemo)(()=>({onClose:v,size:i}),[v,i]),ee=(0,Q.jsx)(S,{$size:i,children:e});return(0,Q.jsx)(L.Provider,{value:y,children:(0,Q.jsx)(ie,{...l,ref:u,target:c,opened:p,onToggle:m,size:i,placement:g,resizable:_,hasTail:o,children:ee})})}),$=Object.assign(ue,{Header:B,Body:A,Footer:N}),$.displayName=`PopoverDF`})))()}export{N as a,M as c,H as i,de as n,F as o,B as r,A as s,$ as t};