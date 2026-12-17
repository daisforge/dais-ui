import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-Ld94tcEN.js";import{vi as o,yi as s}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{l$ as c}from"./@salutejs/plasma-icons-DoO0V_wL.js";import{n as l}from"./icons-CTBMd2U2.js";import{ai as u,di as d,ii as f,oi as p,si as m,ui as h}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./spacing-DWL0eP9v.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{A as g,Bt as _,f as v,g as y}from"./utils-_JiChZG3.js";import{n as b,t as x}from"./Box-DcxK8lxb.js";var S;function C(){return(C=e((()=>{S={icon:`left-panel__toggle-button`,leftBlockIsResizing:`left-panel__is-resizing`}})))()}var w;function T(){return(T=e((()=>{w=.2})))()}var E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{b(),s(),d(),m(),u(),r(),T(),E=a(x)`
  width: 100%;
  height: 100%;
  min-width: ${({minWidth:e})=>e}px;
  display: flex;
  background-color: ${()=>h.surfaceSolidCard};
  margin-right: ${({$isAdaptive1280:e})=>e?f.spacing8x:f.spacing12x};
  border-radius: ${f.spacing8x};
  box-shadow: ${()=>p.shadowDownSoftS};
  /* Во время активного ресайза transition ширины отключаем — иначе панель
     тянется за курсором с инерцией. В остальных случаях (кнопка/внешний
     контрол) всегда плавно анимируем max-width в обе стороны — раньше при
     заданном width анимировалась только opacity, из-за чего открытие было
     мгновенным, а закрытие плавным (асимметрия). */
  transition: ${e=>e.$resizing?`none`:`max-width ${w}s ease-in-out, opacity ${w}s ease-in-out`};
  max-width: ${e=>e.width===void 0?`${e.minWidth}px`:`${Math.min(e.width,e.maxWidth)}px`};
  position: relative;
  overflow: hidden;
  padding-right: ${({showResizeable:e})=>e?f.spacing6x:0};
`,D=a.div`
  flex: 1 1 auto;
  min-width: 0;
  height: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  overflow: hidden;
`,O=i`
  grid-area: 1 / 1;
  min-width: 0;
  min-height: 0;
  opacity: ${({$active:e})=>+!!e};
  visibility: ${({$active:e})=>e?`visible`:`hidden`};
  pointer-events: ${({$active:e})=>e?`auto`:`none`};
  transition:
    opacity ${w}s ease-in-out,
    visibility 0s ${({$active:e})=>e?`0s`:`${w}s`};
`,k=a.div`
  ${O};
  width: 100%;
  height: 100%;
  margin-top: 0;
  position: relative;
`,A=a.div`
  ${O};
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: ${({$isAdaptive1280:e,showResizeable:t})=>t?e?`6px`:`10px`:f.spacing8x};
  width: 100%;
`,j=a.div`
  gap: ${f.spacing8x};
  display: flex;
  flex-direction: column;
`,M=a(o)`
  z-index: 1;
  position: ${e=>e.isAbsolute?`absolute`:`static`};
  top: ${f.spacing8x};
  right: ${f.spacing8x};
  width: ${({$isAdaptive1280:e})=>e?32:40}px !important;
  height: ${({$isAdaptive1280:e})=>e?32:40}px !important;

  .left-panel__toggle-button {
    transform: ${e=>e.collapsed?`rotate(270deg)`:`rotate(90deg)`};
  }
`,N=a.div`
  position: absolute;
  top: 0;
  right: 0px;
  width: 12px;
  height: 100%;
  cursor: col-resize;
  z-index: 10;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 12px;
    height: 100%;
    background-color: ${()=>h.surfaceSolidSecondary};
  }

  &::after {
    content: '';
    position: absolute;
    top: ${`calc(50% - ${f.spacing16x} / 2)`};
    left: 50%;
    transform: translateX(-50%);
    border-radius: 95px;
    width: 4px;
    height: ${f.spacing16x};
    background-color: ${()=>h.outlineSolidSecondary};
  }

  &:hover {
    &::after {
      background-color: ${()=>h.outlineSolidSecondaryHover};
    }
  }
`})))()}var F,I;function L(){return(L=e((()=>{l(),C(),P(),F=n(),I=({onClick:e,collapsed:t=!1,isAbsolute:n=!1,isAdaptive1280:r=!1,...i})=>(0,F.jsx)(M,{onClick:e,$isAdaptive1280:r,collapsed:t,isAbsolute:n,view:`secondary`,size:r?`s`:`l`,...i,children:(0,F.jsx)(c,{className:S.icon})})})))()}var R,z;function B(){return(B=e((()=>{v(),R=t(),T(),C(),z=({setWidth:e,isResizingRef:t,setIsResizing:n,panelRef:r,minWidth:i,maxWidth:a,parentRef:o,isCollapsed:s,onResize:c})=>{let l=(0,R.useCallback)(()=>{document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`,t.current=!0,n(!0),r.current?.classList.add(S.leftBlockIsResizing)},[r,t,n]);return(0,R.useEffect)(()=>{let l=()=>{document.body.style.cursor=`auto`,document.body.style.userSelect=``,t.current=!1,n(!1),r.current?.classList.remove(S.leftBlockIsResizing);let a=r.current?.clientWidth??0;a>i&&a<240&&e(i)},u=y(n=>{if(!t.current||!r.current||!o.current)return;n.preventDefault();let l=o.current.getBoundingClientRect(),u=n.clientX-l.left,d=g(i,u,a);e(d),!s&&c&&c(d)},16);return window.addEventListener(`mousemove`,u),window.addEventListener(`mouseup`,l),()=>{window.removeEventListener(`mousemove`,u),window.removeEventListener(`mouseup`,l)}},[e,t,n,r,i,a,o,s,c]),{startResizing:l}}})))()}var V,H,U;function W(){return(W=e((()=>{T(),V=e=>({buttonSize:e?`xs`:`s`}),H=(e,t)=>t??(e?56:72),U=(e,t)=>typeof e==`function`?e(t):e})))()}var G,K,q;function J(){return(J=e((()=>{v(),G=t(),L(),T(),B(),P(),W(),K=n(),q=({widthState:e,minWidth:t,maxWidth:n=540,disableMediaAdaptive:r=!1,collapseState:i,containerProps:a,contentProps:o,collapsedContentProps:s,expandedContent:c,collapsedContent:l,collapsedFooterContent:u,showToggleButton:d=!0,showResizeable:f=!0,onResize:p,onToggleCollapse:m})=>{let{down:h}=_(),g=!r&&h(`xl`),v=H(g,t),y=(0,G.useMemo)(()=>V(g),[g]),b=(0,G.useMemo)(()=>U(c,y),[c,y]),x=(0,G.useMemo)(()=>U(l,y),[l,y]),S=(0,G.useMemo)(()=>U(u,y),[u,y]),C=(0,G.useState)(!1),[w,T]=i??C,O=(0,G.useState)(Number(w?v:n)),[M,P]=e??O,F=(0,G.useRef)(null),L=(0,G.useRef)(null),R=(0,G.useRef)(!1),[B,W]=(0,G.useState)(!1),{startResizing:q}=z({setWidth:P,isResizingRef:R,setIsResizing:W,panelRef:F,minWidth:v,maxWidth:n,parentRef:L,isCollapsed:w,onResize:p});(0,G.useEffect)(()=>{if(M!==void 0){let e=M<240;e!==w&&(T(e),m&&!R.current&&m(e))}},[M,w,m,T]),(0,G.useEffect)(()=>{!R.current&&w&&M!==v&&P(v)},[w,v,P,M]);let J=(0,G.useCallback)(()=>{T(e=>{let t=!e;return m&&m(t),P(t?v:n),t})},[m,T,P,v,n]);return(0,K.jsxs)(E,{ref:F,collapsed:w,maxWidth:n,minWidth:v,width:M,$resizing:B,$isAdaptive1280:g,showResizeable:f,...a,children:[(0,K.jsxs)(D,{children:[(0,K.jsxs)(k,{$active:!w,"aria-hidden":w,...o,children:[d&&(0,K.jsx)(I,{onClick:J,collapsed:w,isAdaptive1280:g,isAbsolute:!0}),b]}),(0,K.jsxs)(A,{$active:w,"aria-hidden":!w,$isAdaptive1280:g,showResizeable:f,...s,children:[(0,K.jsxs)(j,{children:[d&&(0,K.jsx)(I,{onClick:J,collapsed:w,isAdaptive1280:g}),x]}),S]})]}),f&&(0,K.jsx)(N,{onMouseDown:e=>{e.preventDefault(),F.current?.parentElement&&(L.current=F.current.parentElement),q()}})]})},q.LeftPanelToggleButton=I})))()}export{C as a,L as i,J as n,S as o,I as r,q as t};