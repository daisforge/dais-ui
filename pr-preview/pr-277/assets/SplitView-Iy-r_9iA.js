import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,o as i}from"./styled-components-BfWV8QfK.js";import{n as a,t as o}from"./ModalDF-BzOqvIXT.js";import{f as s,o as c}from"./constants-DhAaGV54.js";import{di as l,oi as u,si as d,ui as f}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{Bt as p,I as m,Kt as h,P as ee,_ as g,j as _,p as v,yt as y}from"./utils-Ez0d3SQ8.js";var b,x;function S(){return(S=e((()=>{a(),t(),b=n(),x=({children:e,isFullScreened:t,fullScreenedModalDFProps:n})=>{if(!t)return e;let r=typeof n?.fullScreen==`object`?n.fullScreen:void 0;return(0,b.jsx)(o,{opened:!0,closeOnOverlayClick:!1,...n,fullScreen:{...r,defaultEnabled:!0},children:e})}})))()}var C,w;function T(){return(T=e((()=>{C=t(),w=({sidebarIsClosed:e,isResizingRef:t,onTransitionEndExt:n})=>{let[r,i]=(0,C.useState)(()=>e);return(0,C.useEffect)(()=>{e&&i(!0)},[e]),{isClosingOrClosedOrOpening:r,onTransitionEnd:(0,C.useCallback)(a=>{n&&n(a),!e&&!t.current&&r&&i(!1)},[r,t,n,e])}}})))()}var E,D,O,k,A;function j(){return(j=e((()=>{E=`SplitView__`,D={container:`${E}container`,separator:`${E}separator`,separatorButton:`${E}separator-button`,mainBlock:`${E}main-block`,sidebarBlock:`${E}sidebar-block`,sidebarBlockIsResizing:`${E}sidebar-block-is-resizing`,sidebarIsClosingOrClosedOrOpening:`${E}sidebar-is-closing-closed-opening`,sidebarBlockFullScreenContentContainer:`${E}sidebar-block__full-screen-content-container`,sidebarBlockInModal:`${E}sidebar-block-in-modal`},O=32,k=12,A={mainWidthVar:`--main-width`,separatorWidthVar:`--separator-width`,sidebarWidthVar:`--sidebar-width`,sidebarWidthInPxVar:`--sidebar-width-in-px`,gapBetweenBlocksDefaultWidth:O,separatorButtonDefaultWidth:k,separatorDefaultWidth:44,sidebarWidths:{minWidthPx:600,adaptive1280MinWidthPx:440,maxWidthPercent:70,defaultWidthPercent:30}}})))()}var M,N;function P(){return(P=e((()=>{M=(e,t)=>e/100*t,N=(e,t)=>e/t*100})))()}var F,I;function L(){return(L=e((()=>{v(),F=t(),j(),P(),I=({setSizes:e,isResizingRef:t,containerRef:n,sidebarMinWidthPx:r,sidebarMaxWidthPercent:i,onResize:a})=>{let o=(0,F.useCallback)(()=>{document.body.style.cursor=`col-resize`,t.current=!0,n.current?.classList.toggle(D.sidebarBlockIsResizing,!0)},[n,t]);return(0,F.useEffect)(()=>{let o=()=>{document.body.style.cursor=`auto`,t.current=!1,n.current?.classList.toggle(D.sidebarBlockIsResizing,!1)},s=g(o=>{if(!t.current||!n.current)return;o.preventDefault();let s=o.clientX,c=n.current.getBoundingClientRect(),l=c.width-A.separatorDefaultWidth,u=(c.right-s-A.separatorButtonDefaultWidth/2)/l*100,d=N(r,l),f=_(d,u,i),p=100-f,m=f*l/100,h={main:p,mainPx:p*l/100,sidebar:f,sidebarPx:m};e(h),a?.(h)},150);return window.addEventListener(`mousemove`,s),window.addEventListener(`mouseup`,o),()=>{window.removeEventListener(`mousemove`,s),window.removeEventListener(`mouseup`,o)}},[n,t,a,e,i,r]),{startResizing:o}}})))()}var R,z;function B(){return(B=e((()=>{v(),R=t(),j(),P(),z=({setSizes:e,containerRef:t,sidebarMinWidthPx:n,sidebarMaxWidthPercent:r,onResize:i})=>{(0,R.useEffect)(()=>{let a=y(t=>{let a=t.contentRect.width-A.separatorDefaultWidth;e(e=>{let t=M(e.sidebar,a),o=M(r,a),s=_(n,t,o),c={...e,sidebarPx:s};return i?.(c),c})},1e3),o=new ResizeObserver(e=>{e.forEach(a)});return t.current&&o.observe(t.current),()=>{o.disconnect()}},[t,e,r,n])}})))()}var V,H,U,W;function G(){return(G=e((()=>{c(),l(),d(),v(),r(),j(),V={spaceX4:()=>s.x4,spaceX16:()=>s.x16,surfaceSolidSecondary:()=>f.surfaceSolidSecondary},H=(e,t,n,r=A.sidebarWidths.minWidthPx)=>{let{main:i,sidebar:a,sidebarPx:o,separator:s}=t?{...e,main:100,separator:`${n??0}px`,sidebar:0}:{...e,separator:`${A.separatorDefaultWidth}px`};return{[A.mainWidthVar]:`${i}fr`,[A.sidebarWidthVar]:a===0?`minmax(0px, 0fr)`:`minmax(${r}px, ${a}fr)`,[A.separatorWidthVar]:s,...o!==void 0&&{[A.sidebarWidthInPxVar]:`${o}px`}}},U=`
      border-top-right-radius: ${V.spaceX4};
      border-bottom-right-radius: ${V.spaceX4};
      `,W=i.div.attrs({className:D.container})`
  * {
    box-sizing: border-box;
  }
  display: grid;
  position: relative;
  z-index: 0;
  grid-template-columns:
    var(${A.mainWidthVar}) var(${A.separatorWidthVar})
    var(${A.sidebarWidthVar});
  transition:
    grid-template-columns 0.2s ease-in-out,
    margin-right 0.2s ease-in-out;

  flex-grow: 1;

  & .${D.mainBlock} {
    overflow-x: hidden;
  }

  & .${D.separator}, & .${D.sidebarBlock} {
    --split-view-header-height: ${({$headerHeight:e})=>e===void 0?`var(--global-header-height, 72px)`:`${e}px`};
    --split-view-bottom-gap: var(--page-layout-padding-bottom, 32px);

    ${h.down(`l`)`
      --split-view-bottom-gap: var(--page-layout-padding-bottom, 24px);
    `}

    position: sticky;
    top: var(--split-view-header-height);
    height: calc(
      100vh - var(--split-view-header-height) - var(--split-view-bottom-gap)
    );
    overflow-x: hidden;
  }

  & .${D.separator} {
    align-self: start;
    z-index: 1;

    & .${D.separatorButton} {
      margin-left: ${A.gapBetweenBlocksDefaultWidth}px;
      position: relative;
      border: none;
      padding: 0;
      width: ${A.separatorDefaultWidth-A.gapBetweenBlocksDefaultWidth}px;
      height: 100%;
      background-color: ${()=>f.surfaceSolidSecondary};
      border-radius: ${V.spaceX4} 0 0 ${V.spaceX4};

      &::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;

        transform: translate(-50%, -50%);
        width: 4px;
        height: ${V.spaceX16};
        border-radius: 95px;
        background-color: ${()=>f.outlineSolidSecondary};
      }
      &:hover {
        &::before {
          background-color: ${()=>f.outlineSolidSecondaryHover};
        }
      }

      cursor: col-resize;

      // скрываем текст
      text-indent: 100%;
      white-space: nowrap;
      overflow: hidden;
    }
  }
  &.${D.sidebarBlockIsResizing} {
    & .${D.separatorButton}:before {
      background-color: ${()=>f.outlineSolidSecondaryHover};
    }
  }

  .${D.sidebarBlock} {
    z-index: 0;
    align-self: start;
    background-color: ${()=>f.surfaceSolidCard};
    box-shadow: ${()=>u.shadowDownSoftS};
    ${h.up(`xl`)(U)};
  }
  // для предотвращения сжатия внутр контента sidebar при открытии и закрытии
  .${D.sidebarIsClosingOrClosedOrOpening} > * {
    width: var(${A.sidebarWidthInPxVar});
  }

  ${({$insidePageLayout:e,$sidebarIsClosed:t})=>e&&(t?`margin-right: 0;`:`
    margin-right: calc(-1 * var(--page-layout-padding-inline, 32px));

    ${h.down(`l`)`
      margin-right: calc(-1 * var(--page-layout-padding-inline, 24px));
    `}
  `)}

  ${({$css:e})=>e}
`})))()}var K,q,J;function Y(){return(Y=e((()=>{j(),K=e=>({avatarSize:e?`m`:`l`}),q=(e,t)=>t??(e?A.sidebarWidths.adaptive1280MinWidthPx:A.sidebarWidths.minWidthPx),J=(e,t)=>typeof e==`function`?e(t):e})))()}var X,Z,Q;function $(){return($=e((()=>{v(),X=t(),S(),T(),L(),B(),j(),G(),Y(),Z=n(),Q=({mainContent:e,sidebar:t,style:n,refContainer:r,$css:i,onTransitionEnd:a,onResize:o,headerHeight:s,insidePageLayout:c=!1,disableMediaAdaptive:l=!1,...u})=>{let d=(0,X.useRef)(!1),f=(0,X.useRef)(null),{down:h}=p(),g=!l&&h(`xl`),{minWidthPx:v,maxWidthPercent:y=A.sidebarWidths.maxWidthPercent,defaultWidthPercent:b=A.sidebarWidths.defaultWidthPercent}=t??{},S=t?.content,C=q(g,v),T=(0,X.useMemo)(()=>K(g),[g]),E=(0,X.useMemo)(()=>J(S,T),[S,T]),[O,k]=(0,X.useState)(()=>{let e=_(0,b,Math.min(y,100));return{main:100-e,sidebar:e}}),j=!t?.isOpened,{startResizing:M}=I({setSizes:k,containerRef:f,isResizingRef:d,sidebarMaxWidthPercent:y,sidebarMinWidthPx:C,onResize:o});z({setSizes:k,containerRef:f,sidebarMaxWidthPercent:y,sidebarMinWidthPx:C,onResize:o});let{isClosingOrClosedOrOpening:N,onTransitionEnd:P}=w({sidebarIsClosed:j,isResizingRef:d,onTransitionEndExt:a});return(0,Z.jsxs)(W,{ref:ee(f,r),style:{...H(O,j,t?.paddingLeftOnClosed,C),...n},$css:i,$headerHeight:s,$insidePageLayout:c,$sidebarIsClosed:j,onTransitionEnd:P,...u,children:[(0,Z.jsx)(`div`,{className:D.mainBlock,children:e}),(0,Z.jsx)(`div`,{className:D.separator,children:(0,Z.jsx)(`button`,{className:D.separatorButton,type:`button`,onMouseDown:M,children:`Разделитель`})}),(0,Z.jsx)(`div`,{className:m(D.sidebarBlock,N&&D.sidebarIsClosingOrClosedOrOpening,t?.isFullScreened&&D.sidebarBlockInModal),children:(0,Z.jsx)(x,{isFullScreened:t?.isFullScreened,fullScreenedModalDFProps:t?.fullScreenedModalDFProps,children:E})})]})}})))()}export{A as a,D as i,$ as n,j as r,Q as t};