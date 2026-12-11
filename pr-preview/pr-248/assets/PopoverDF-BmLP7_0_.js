import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-BcKN8iPj.js";import{C as o,b as s,w as c,y as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{dn as u,i as d,r as f,un as p}from"./@salutejs/sdds-finai-CNQtZtgO.js";import{YB as m,kg as h}from"./@salutejs/plasma-icons-BrcGOupI.js";import{n as g}from"./icons-sKgehcBg.js";import{f as _,o as v,u as ee}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{n as te,t as y}from"./Box-D-zV6s5y.js";import{n as ne,t as re}from"./Typography-CbyczT1h.js";var b,x,S,C,w,T,E,D,O,k,A,ie;function j(){return(j=e((()=>{te(),d(),v(),c(),s(),i(),b={m:{titleDescriptionGap:_.x2,sectionInnerGap:_.x4,sectionGap:_.x6,contentPaddingY:_.x6,contentPaddingX:`14px`},s:{titleDescriptionGap:_.x1,sectionInnerGap:_.x4,sectionGap:_.x4,contentPaddingY:_.x4,contentPaddingX:`10px`}},x={bg:()=>o.surfaceSolidCard,radius:()=>ee.l,titleColor:()=>o.textPrimary,descriptionColor:()=>o.textSecondary,shadow:()=>l.shadowDownHardS},S=a(f)`
  &.popover-root {
    padding: 0;
    border-radius: 10px;
    box-shadow: ${x.shadow};
  }
`,C=a.div`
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
`,w=a(y)`
  flex-shrink: 0;
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'content actions'
    'bottom bottom';
  align-items: start;
  column-gap: ${({$size:e})=>b[e].sectionInnerGap};
`,T=a.div`
  grid-area: content;
  min-width: 0;
`,E=a.div`
  color: ${x.titleColor};
  min-width: 0;
`,D=a.div`
  margin-top: ${({$size:e})=>b[e].titleDescriptionGap};
  color: ${x.descriptionColor};
  min-width: 0;
`,O=a.div`
  grid-area: actions;
  display: inline-flex;
  align-items: center;
  column-gap: ${({$size:e})=>b[e].sectionInnerGap};
`,k=a.div`
  grid-area: bottom;
  margin-top: ${({$size:e})=>b[e].sectionInnerGap};
`,A=a(y)`
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  overflow: auto;
`,ie=a(y)`
  flex-shrink: 0;
  min-width: 0;
`})))()}function ae({children:e,...t}){return(0,oe.jsx)(A,{...t,children:e})}var oe;function M(){return(M=e((()=>{j(),oe=r()})))()}function N({children:e,...t}){return(0,P.jsx)(ie,{...t,children:e})}var P;function F(){return(F=e((()=>{j(),P=r()})))()}var I,L,R;function z(){return(z=e((()=>{I=n(),L=(0,I.createContext)({onClose:null,size:`m`}),R=()=>(0,I.useContext)(L)})))()}function B({title:e,description:t,bottomBlock:n,showCloseButton:r=!0,onClose:i,...a}){let{onClose:o,size:s}=R(),c=i??o,l=r&&!!c,u=s===`s`?`BodyXS`:`BodyM`,d=s===`s`?`BodyXXS`:`BodyXS`,f=s===`s`?`xxs`:`xs`,h=typeof t==`string`||typeof t==`number`;return(0,V.jsxs)(w,{$size:s,...a,children:[(0,V.jsxs)(T,{children:[e&&(0,V.jsx)(E,{children:(0,V.jsx)(re,{variant:u,bold:!0,lines:2,tooltipText:typeof e==`string`?e:void 0,children:e})}),t&&(0,V.jsx)(D,{$size:s,children:h?(0,V.jsx)(re,{variant:d,lines:2,tooltipText:t,children:t}):t})]}),l&&(0,V.jsx)(O,{$size:s,children:(0,V.jsx)(p,{onClick:c,size:f,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,children:(0,V.jsx)(m,{size:`xs`})})}),n&&(0,V.jsx)(k,{$size:s,children:n})]})}var V;function H(){return(H=e((()=>{u(),ne(),g(),z(),j(),V=r()})))()}var U,W,G,K,q,J,Y,X,se,ce;function le(){return(le=e((()=>{g(),c(),U=r(),W=`s`,G=[`top-left`,`top-right`,`bottom-left`,`bottom-right`],K=e=>{switch(e){case`top-end`:return`top-left`;case`top`:case`top-start`:return`top-right`;case`bottom-end`:return`bottom-left`;case`bottom`:case`bottom-start`:case void 0:return`bottom-right`;case`left-end`:return`top-left`;case`left`:case`left-start`:return`bottom-left`;case`right-end`:return`top-right`;default:return`bottom-right`}},q=e=>[e],J=(e,t=W)=>{let n={};return e.includes(`left`)&&(n.transform=`scaleX(-1)`),e.includes(`top`)&&(n.transform=n.transform?`scale(-1, -1)`:`scaleY(-1)`),(0,U.jsx)(h,{color:o.textTertiary,size:t,style:n})},Y=(e,t)=>({topLeft:e?.topLeft||J(`top-left`,t),topRight:e?.topRight||J(`top-right`,t),bottomLeft:e?.bottomLeft||J(`bottom-left`,t),bottomRight:e?.bottomRight||J(`bottom-right`,t)}),X=e=>({directions:q(e),icons:Y(void 0,W),hiddenIcons:G.filter(t=>t!==e),minWidth:240,minHeight:120,iconSize:W}),se=(e,t)=>{if(!e)return e;if(e===!0)return X(t);let n=e,r=X(t),i=n.directions??r.directions??q(t),a=n.hiddenIcons??(n.directions?G.filter(e=>!i.includes(e)):r.hiddenIcons);return{...r,...n,directions:i,icons:Y(n.icons,n.iconSize),hiddenIcons:a,iconSize:n.iconSize??r.iconSize}},ce=(e,t)=>se(e,K(t))})))()}var Z,Q,ue,$;function de(){return(de=e((()=>{Z=t(n(),1),M(),F(),H(),z(),j(),le(),Q=r(),ue=(0,Z.forwardRef)(({children:e,opened:t,defaultOpened:n=!1,onToggle:r,size:i=`m`,placement:a,hasTail:o=!0,resizable:s,target:c,...l},u)=>{let[d,f]=(0,Z.useState)(n),p=t===void 0?d:t,m=(0,Z.useCallback)(e=>{t===void 0&&f(e),r?.(e)},[r,t]),h=(0,Z.useCallback)(()=>{m(!1)},[m]),g=a??`bottom`,_=(0,Z.useMemo)(()=>ce(s,g),[s,g]),v=t===void 0||r?h:null,ee=(0,Z.useMemo)(()=>({onClose:v,size:i}),[v,i]),te=(0,Q.jsx)(C,{$size:i,children:e});return(0,Q.jsx)(L.Provider,{value:ee,children:(0,Q.jsx)(S,{...l,ref:u,target:c,opened:p,onToggle:m,size:i,placement:g,resizable:_,hasTail:o,children:te})})}),$=Object.assign(ue,{Header:B,Body:ae,Footer:N}),$.displayName=`PopoverDF`})))()}export{N as a,M as c,H as i,de as n,F as o,B as r,ae as s,$ as t};