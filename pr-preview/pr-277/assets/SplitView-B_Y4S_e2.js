import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,o as i}from"./styled-components-Ld94tcEN.js";import{n as a,t as o}from"./ModalDF-Bt-YIUId.js";import{c as s,m as c,n as l,t as u}from"./constants-k-vhEGuj.js";import{di as d,oi as f,si as p,ui as m}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{A as h,Bt as g,F as ee,Kt as _,N as te,f as v,g as y,vt as b}from"./utils-_JiChZG3.js";var x,S;function C(){return(C=e((()=>{a(),t(),x=n(),S=({children:e,isFullScreened:t,fullScreenedModalDFProps:n})=>{if(!t)return e;let r=typeof n?.fullScreen==`object`?n.fullScreen:void 0;return(0,x.jsx)(o,{opened:!0,closeOnOverlayClick:!1,...n,fullScreen:{...r,defaultEnabled:!0},children:e})}})))()}var w,T;function E(){return(E=e((()=>{w=t(),T=({sidebarIsClosed:e,isResizingRef:t,onTransitionEndExt:n})=>{let[r,i]=(0,w.useState)(()=>e);return(0,w.useEffect)(()=>{e&&i(!0)},[e]),{isClosingOrClosedOrOpening:r,onTransitionEnd:(0,w.useCallback)(a=>{n&&n(a),!e&&!t.current&&r&&i(!1)},[r,t,n,e])}}})))()}var D,O,k,A,j;function M(){return(M=e((()=>{D=`SplitView__`,O={container:`${D}container`,separator:`${D}separator`,separatorButton:`${D}separator-button`,mainBlock:`${D}main-block`,sidebarBlock:`${D}sidebar-block`,sidebarBlockIsResizing:`${D}sidebar-block-is-resizing`,sidebarIsClosingOrClosedOrOpening:`${D}sidebar-is-closing-closed-opening`,sidebarBlockFullScreenContentContainer:`${D}sidebar-block__full-screen-content-container`,sidebarBlockInModal:`${D}sidebar-block-in-modal`},k=32,A=12,j={mainWidthVar:`--main-width`,separatorWidthVar:`--separator-width`,sidebarWidthVar:`--sidebar-width`,sidebarWidthInPxVar:`--sidebar-width-in-px`,gapBetweenBlocksDefaultWidth:k,separatorButtonDefaultWidth:A,separatorDefaultWidth:44,sidebarWidths:{minWidthPx:600,adaptive1280MinWidthPx:440,maxWidthPercent:70,defaultWidthPercent:30}}})))()}var N,P;function F(){return(F=e((()=>{N=(e,t)=>e/100*t,P=(e,t)=>e/t*100})))()}var I,L;function R(){return(R=e((()=>{v(),I=t(),M(),F(),L=({setSizes:e,isResizingRef:t,containerRef:n,sidebarMinWidthPx:r,sidebarMaxWidthPercent:i,onResize:a})=>{let o=(0,I.useCallback)(()=>{document.body.style.cursor=`col-resize`,t.current=!0,n.current?.classList.toggle(O.sidebarBlockIsResizing,!0)},[n,t]);return(0,I.useEffect)(()=>{let o=()=>{document.body.style.cursor=`auto`,t.current=!1,n.current?.classList.toggle(O.sidebarBlockIsResizing,!1)},s=y(o=>{if(!t.current||!n.current)return;o.preventDefault();let s=o.clientX,c=n.current.getBoundingClientRect(),l=c.width-j.separatorDefaultWidth,u=(c.right-s-j.separatorButtonDefaultWidth/2)/l*100,d=P(r,l),f=h(d,u,i),p=100-f,m=f*l/100,g={main:p,mainPx:p*l/100,sidebar:f,sidebarPx:m};e(g),a?.(g)},150);return window.addEventListener(`mousemove`,s),window.addEventListener(`mouseup`,o),()=>{window.removeEventListener(`mousemove`,s),window.removeEventListener(`mouseup`,o)}},[n,t,a,e,i,r]),{startResizing:o}}})))()}var z,B;function V(){return(V=e((()=>{v(),z=t(),M(),F(),B=({setSizes:e,containerRef:t,sidebarMinWidthPx:n,sidebarMaxWidthPercent:r,onResize:i})=>{(0,z.useEffect)(()=>{let a=b(t=>{let a=t.contentRect.width-j.separatorDefaultWidth;e(e=>{let t=N(e.sidebar,a),o=N(r,a),s=h(n,t,o),c={...e,sidebarPx:s};return i?.(c),c})},1e3),o=new ResizeObserver(e=>{e.forEach(a)});return t.current&&o.observe(t.current),()=>{o.disconnect()}},[t,e,r,n])}})))()}var H,U,W,G;function K(){return(K=e((()=>{s(),l(),d(),p(),v(),r(),M(),H={spaceX4:()=>c.x4,spaceX16:()=>c.x16,surfaceSolidSecondary:()=>m.surfaceSolidSecondary},U=(e,t,n,r=j.sidebarWidths.minWidthPx)=>{let{main:i,sidebar:a,sidebarPx:o,separator:s}=t?{...e,main:100,separator:`${n??0}px`,sidebar:0}:{...e,separator:`${j.separatorDefaultWidth}px`};return{[j.mainWidthVar]:`${i}fr`,[j.sidebarWidthVar]:a===0?`minmax(0px, 0fr)`:`minmax(${r}px, ${a}fr)`,[j.separatorWidthVar]:s,...o!==void 0&&{[j.sidebarWidthInPxVar]:`${o}px`}}},W=`
      border-top-right-radius: ${H.spaceX4};
      border-bottom-right-radius: ${H.spaceX4};
      `,G=i.div.attrs({className:O.container})`
  * {
    box-sizing: border-box;
  }
  display: grid;
  position: relative;
  z-index: 0;
  grid-template-columns:
    var(${j.mainWidthVar}) var(${j.separatorWidthVar})
    var(${j.sidebarWidthVar});
  transition:
    grid-template-columns 0.2s ease-in-out,
    margin-right 0.2s ease-in-out;

  flex-grow: 1;

  & .${O.mainBlock} {
    overflow-x: hidden;
  }

  & .${O.separator}, & .${O.sidebarBlock} {
    /* Под шапкой может стоять PageAlert: его высоту прибавляем и к явной
       headerHeight — алерт не часть шапки. */
    --split-view-header-height: ${({$headerHeight:e})=>`calc(${e===void 0?`var(--global-header-height, 72px)`:`${e}px`} + var(${u}, 0px))`};
    --split-view-bottom-gap: var(--page-layout-padding-bottom, 32px);

    ${_.down(`l`)`
      --split-view-bottom-gap: var(--page-layout-padding-bottom, 24px);
    `}

    position: sticky;
    top: var(--split-view-header-height);
    height: calc(
      100vh - var(--split-view-header-height) - var(--split-view-bottom-gap)
    );
    overflow-x: hidden;
  }

  & .${O.separator} {
    align-self: start;
    z-index: 1;

    & .${O.separatorButton} {
      margin-left: ${j.gapBetweenBlocksDefaultWidth}px;
      position: relative;
      border: none;
      padding: 0;
      width: ${j.separatorDefaultWidth-j.gapBetweenBlocksDefaultWidth}px;
      height: 100%;
      background-color: ${()=>m.surfaceSolidSecondary};
      border-radius: ${H.spaceX4} 0 0 ${H.spaceX4};

      &::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;

        transform: translate(-50%, -50%);
        width: 4px;
        height: ${H.spaceX16};
        border-radius: 95px;
        background-color: ${()=>m.outlineSolidSecondary};
      }
      &:hover {
        &::before {
          background-color: ${()=>m.outlineSolidSecondaryHover};
        }
      }

      cursor: col-resize;

      // скрываем текст
      text-indent: 100%;
      white-space: nowrap;
      overflow: hidden;
    }
  }
  &.${O.sidebarBlockIsResizing} {
    & .${O.separatorButton}:before {
      background-color: ${()=>m.outlineSolidSecondaryHover};
    }
  }

  .${O.sidebarBlock} {
    z-index: 0;
    align-self: start;
    background-color: ${()=>m.surfaceSolidCard};
    box-shadow: ${()=>f.shadowDownSoftS};
    ${_.up(`xl`)(W)};
  }
  // для предотвращения сжатия внутр контента sidebar при открытии и закрытии
  .${O.sidebarIsClosingOrClosedOrOpening} > * {
    width: var(${j.sidebarWidthInPxVar});
  }

  ${({$insidePageLayout:e,$sidebarIsClosed:t})=>e&&(t?`margin-right: 0;`:`
    margin-right: calc(-1 * var(--page-layout-padding-inline, 32px));

    ${_.down(`l`)`
      margin-right: calc(-1 * var(--page-layout-padding-inline, 24px));
    `}
  `)}

  ${({$css:e})=>e}
`})))()}var q,J,Y;function X(){return(X=e((()=>{M(),q=e=>({avatarSize:e?`m`:`l`}),J=(e,t)=>t??(e?j.sidebarWidths.adaptive1280MinWidthPx:j.sidebarWidths.minWidthPx),Y=(e,t)=>typeof e==`function`?e(t):e})))()}var Z,Q,$;function ne(){return(ne=e((()=>{v(),Z=t(),C(),E(),R(),V(),M(),K(),X(),Q=n(),$=({mainContent:e,sidebar:t,style:n,refContainer:r,$css:i,onTransitionEnd:a,onResize:o,headerHeight:s,insidePageLayout:c=!1,disableMediaAdaptive:l=!1,...u})=>{let d=(0,Z.useRef)(!1),f=(0,Z.useRef)(null),{down:p}=g(),m=!l&&p(`xl`),{minWidthPx:_,maxWidthPercent:v=j.sidebarWidths.maxWidthPercent,defaultWidthPercent:y=j.sidebarWidths.defaultWidthPercent}=t??{},b=t?.content,x=J(m,_),C=(0,Z.useMemo)(()=>q(m),[m]),w=(0,Z.useMemo)(()=>Y(b,C),[b,C]),[E,D]=(0,Z.useState)(()=>{let e=h(0,y,Math.min(v,100));return{main:100-e,sidebar:e}}),k=!t?.isOpened,{startResizing:A}=L({setSizes:D,containerRef:f,isResizingRef:d,sidebarMaxWidthPercent:v,sidebarMinWidthPx:x,onResize:o});B({setSizes:D,containerRef:f,sidebarMaxWidthPercent:v,sidebarMinWidthPx:x,onResize:o});let{isClosingOrClosedOrOpening:M,onTransitionEnd:N}=T({sidebarIsClosed:k,isResizingRef:d,onTransitionEndExt:a});return(0,Q.jsxs)(G,{ref:te(f,r),style:{...U(E,k,t?.paddingLeftOnClosed,x),...n},$css:i,$headerHeight:s,$insidePageLayout:c,$sidebarIsClosed:k,onTransitionEnd:N,...u,children:[(0,Q.jsx)(`div`,{className:O.mainBlock,children:e}),(0,Q.jsx)(`div`,{className:O.separator,children:(0,Q.jsx)(`button`,{className:O.separatorButton,type:`button`,onMouseDown:A,children:`Разделитель`})}),(0,Q.jsx)(`div`,{className:ee(O.sidebarBlock,M&&O.sidebarIsClosingOrClosedOrOpening,t?.isFullScreened&&O.sidebarBlockInModal),children:(0,Q.jsx)(S,{isFullScreened:t?.isFullScreened,fullScreenedModalDFProps:t?.fullScreenedModalDFProps,children:w})})]})}})))()}export{j as a,O as i,ne as n,M as r,$ as t};