import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Ao as i,Co as a,So as o,ko as ee}from"./vendor-D2qwZbwG.js";import{a as s,n as c,o as l}from"./styled-components-BBlIHyYd.js";import{C as u,E as te,T as d,_ as ne,v as re,w as ie}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{$t as ae,An as oe,Qt as se,dn as f,dr as ce,jn as le,un as p,ur as ue,vr as de,yr as fe}from"./@salutejs/sdds-finai-B3psDhW-.js";import{YB as pe,_P as me,hj as he,pj as ge,qQ as _e}from"./@salutejs/plasma-icons-Cfd541fI.js";import{n as m}from"./icons-DWX4duZ3.js";import{f as h,m as ve,o as g,u as ye}from"./constants-D3NXEKFV.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{n as be,t as _}from"./Box-PADS71Pe.js";import{n as xe,t as Se}from"./Container-pg8L1XTM.js";var v;function y(){return(y=e((()=>{v={cardWrapper:`modalDF_card-wrapper`,container:`modalDF_container`,root:`modalDF_root`,left:`modalDF_left`,main:`modalDF_main-container`,serviceButtons:`modalDF_service-buttons`,header:`modalDF_header`,headerTitlesContainer:`modalDF_header-title-container`,backIconButton:`modalDF_back-icon-button`,headerTitlesBox:`modalDF_header-titles-box`,headerTitle:`modalDF_header-title`,headerSubTitle:`modalDF_header-subTitle`,headerRightBlock:`modalDF_header-right-block`,footer:`modalDF_footer`,mainFooterLeft:`modalDF_footer-left`,mainFooterRight:`modalDF_footer-right`,content:`modalDF_content`}})))()}var b,x;function S(){return(S=e((()=>{f(),m(),n(),y(),b=r(),x=({iconSize:e,...t})=>(0,b.jsx)(p,{view:`secondary`,size:`xs`,pin:`circle-circle`,className:v.backIconButton,...t,children:(0,b.jsx)(_e,{size:`xs`,...t.size===`s`&&{size:t.size},...e&&{size:e}})})})))()}var Ce,C;function w(){return(w=e((()=>{ce(),g(),s(),Ce={spaceX4:()=>h.x4},C=l(ue).attrs({length:`16px`,orientation:`vertical`})`
  margin-inline: ${Ce.spaceX4};
`})))()}var T,E;function D(){return(D=e((()=>{le(),f(),m(),n(),T=r(),E=({dropdownProps:e,iconSize:t,...n})=>{let r=(0,T.jsx)(p,{view:`secondary`,size:`xs`,...n,children:(0,T.jsx)(me,{size:`xs`,...n.size===`s`&&{size:n.size},...t&&{size:t}})});return e?(0,T.jsx)(oe,{...e,children:r}):r}})))()}var O,we,k,A,j,Te,M,Ee;function N(){return(N=e((()=>{g(),xe(),te(),ie(),re(),s(),be(),y(),O={spaceX:()=>h.x8,spaceY:()=>h.x8,spaceX24:()=>h.x24,spaceX8:()=>h.x8,spaceX1:()=>h.x1,spaceX12:()=>h.x12,borderRadius:()=>ye.m,bg:()=>d.surfaceSolidCard},we=l(Se).attrs({className:v.root})`
  &,
  & * {
    box-sizing: border-box;
  }

  & {
    view-transition-name: ${v.root};
    display: grid; // для появления скролла у нужного компонента (Main)

    min-width: 400px;
    max-width: calc(${ve.xl-32}px - 32px);
    max-height: calc(100vh - 32px);

    position: relative;
    background: ${O.bg};
    box-shadow: ${()=>ne.shadowUpSoftL};
    border-radius: ${O.borderRadius};
    ${()=>u.bodyS}
    // для оберток компонента Container (для корректной высоты блока)
        & > div:not(.${v.left}):not(.${v.main}) {
      max-height: inherit;
    }

    &:not(:has(.${v.left})) {
      .${v.main} {
        margin-left: ${O.spaceX};
      }
    }

    ${({$fullScreened:e})=>e&&c`
        width: calc(100vw - 32px);
        height: calc(100vh - 32px);
      `}
  }
`,k=c`
  overflow: hidden;

  margin-block: ${O.spaceY};

  // отступы модального окна сверху и снизу
  max-height: calc(100% - ${O.spaceY} - ${O.spaceY});

  &:not(:has(.${v.content})) {
    overflow-y: scroll;

    & .${v.header} {
      position: sticky;
      background-color: ${O.bg};
      top: 0px;
    }
  }
`,A=l(_).attrs({className:v.left})`
  &.${v.left} {
    margin-left: ${O.spaceX};
    ${k}

    display: flex; // для корректного появления скролла у контента блока (у контента flex-grow:1;)
    flex-direction: column;

    & .${v.header} {
      & .${v.serviceButtons} {
        display: none;
      }
    }

    & .${v.content} {
    }
  }
`,j=l(_).attrs({className:v.main})`
  &.${v.main} {
    margin-right: ${O.spaceX};
    ${k}

    height: 100%;
    /* border-radius: 0px ${O.borderRadius} ${O.borderRadius} 0px; */

    display: flex;
    flex-direction: column;
  }
`,Te=l(_).attrs({className:v.header})`
  &.${v.header} {
    flex-shrink: 0;
    height: fit-content;
    min-height: ${O.spaceX24};

    padding-bottom: ${O.spaceY};

    display: flex;
    justify-content: space-between;
    align-items: center;
    column-gap: ${O.spaceX12};

    & .${v.headerTitlesContainer} {
      display: flex;
      gap: ${O.spaceX8};
      align-content: flex-start;
    }

    & .${v.headerTitlesBox} {
      display: flex;
      flex-direction: column;
      row-gap: ${O.spaceX1};
      & .${v.headerTitle} {
        padding: 0px;
        margin: 0px;
        color: ${()=>d.textPrimary};
        ${()=>u.h4Bold};
      }
      & .${v.headerSubTitle} {
        padding: 0px;
        margin: 0px;
        color: ${()=>d.textSecondary};
        ${()=>u.bodyS};
      }
    }

    & .${v.backIconButton} {
      flex-shrink: 0;
    }

    & .${v.headerRightBlock} {
      display: flex;
      height: fit-content;
      align-items: center;

      margin-bottom: auto;
    }
  }
`,M=l(_).attrs({className:v.content})`
  & {
    flex-grow: 1;
    overflow-y: auto;
    overflow-x: hidden;
  }
`,Ee=l(_).attrs({className:v.footer})`
  &.${v.footer} {
    flex-shrink: 0;
    height: fit-content;

    padding-top: ${O.spaceX};

    display: flex;
    justify-content: space-between;
  }
`})))()}function De({leftBlock:e,rightBlock:t,...n}){return(0,P.jsxs)(Ee,{...n,children:[(0,P.jsx)(`div`,{className:v.mainFooterLeft,children:e}),(0,P.jsx)(`div`,{className:v.mainFooterRight,children:t})]})}var P;function F(){return(F=e((()=>{y(),N(),P=r()})))()}var I,L,R,z,B,Oe;function V(){return(V=e((()=>{I=n(),L=r(),R=(0,I.createContext)(!1),z=(0,I.createContext)(null),B=(0,I.createContext)(null),Oe=({children:e,fullScreened:t,toggleFullScreen:n,onClose:r})=>(0,L.jsx)(B.Provider,{value:r??null,children:(0,L.jsx)(R.Provider,{value:t,children:(0,L.jsx)(z.Provider,{value:n,children:e})})})})))()}var H,U,ke,W;function G(){return(G=e((()=>{be(),f(),g(),m(),te(),H=t(n(),1),s(),y(),V(),U=r(),ke=l(_).attrs({className:v.serviceButtons})`
  display: inline-flex;
  column-gap: ${h.x2};
  background-color: ${({hasBackground:e})=>e?d.surfaceSolidCard:`transparent`};
`,W=({hasBackground:e=!0,...t})=>{let n=(0,H.useContext)(R),r=(0,H.useContext)(z),i=(0,H.useContext)(B),a=n!==null,o=n?he:ge;return(0,U.jsxs)(ke,{hasBackground:e,...t,children:[a&&(0,U.jsx)(p,{onClick:r??void 0,size:`xs`,view:`secondary`,pin:`circle-circle`,title:n?`Выйти из полноэкранного режима`:`На весь экран`,children:(0,U.jsx)(o,{size:`xs`})}),(0,U.jsx)(p,{onClick:i??void 0,size:`xs`,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,children:(0,U.jsx)(pe,{size:`xs`})})]})}})))()}function Ae({title:e,badge:t,subTitle:n,rightBlock:r,onBackClick:i,showServiceButtons:a=!0,showBackButton:o=!1,...ee}){return(0,K.jsxs)(Te,{...ee,children:[(0,K.jsxs)(`div`,{className:v.headerTitlesContainer,children:[o&&(0,K.jsx)(x,{onClick:i}),(0,K.jsxs)(`div`,{className:v.headerTitlesBox,children:[e&&(0,K.jsxs)(`h3`,{className:v.headerTitle,children:[e,t&&(0,K.jsxs)(K.Fragment,{children:[`\xA0\xA0`,(0,K.jsx)(je,{view:`light`,...t})]})]}),n&&(0,K.jsx)(`p`,{className:v.headerSubTitle,children:n})]})]}),(0,K.jsxs)(`div`,{className:v.headerRightBlock,children:[r,r&&(0,K.jsx)(C,{}),a&&(0,K.jsx)(W,{})]})]})}var K,je;function q(){return(q=e((()=>{fe(),g(),s(),y(),N(),S(),w(),G(),K=r(),je=l(de).attrs({view:`light`})`
  // margin-left: ${h.x8};
`})))()}var Me,Ne;function Pe(){return(Pe=e((()=>{a(),Me=r(),Ne=e=>{let t=e.closeOnOverlayClick??!0;return{closeOnOverlayClick:t,closeOnEsc:!0,overlay:(0,Me.jsx)(o,{onOverlayClick:n=>{e?.onOverlayClick?e.onOverlayClick(n):t&&e?.onClose?.()},zIndex:e.zIndexOverlay??`9000`,backgroundColorProperty:`#060A0C47`}),hasBody:!1}}})))()}function Fe(e){let t=[v.left,v.main];return!!e&&Array.isArray(e)&&t.every(t=>e.some(e=>e?.type?.attrs?.[1].className?.includes(t)))}function Ie(){return(Ie=e((()=>{y()})))()}var J,Y,Le;function Re(){return(Re=e((()=>{J=n(),Y=e=>e?typeof e==`object`?e.defaultEnabled??!1:!1:null,Le=(e,t)=>{let[n,r]=(0,J.useState)(()=>Y(e)),i=e&&typeof e==`object`&&e.saveStateAfterClosing;return(0,J.useEffect)(()=>{!t&&!i&&r(Y(e))},[t]),{fullScreened:n,toggleFullScreen:(0,J.useCallback)(()=>{if(!e)return;let t=()=>r(t=>(typeof e!=`boolean`&&(t?e?.onExitFullScreen?.():e?.onFullScreen?.()),!t));document.startViewTransition||t(),document.startViewTransition?.(t)},[])}}})))()}var X,Z,ze,Q;function $(){return($=e((()=>{ae(),i(),X=n(),y(),S(),w(),D(),F(),q(),G(),Pe(),V(),Ie(),Re(),N(),Z=r(),ze=(0,X.forwardRef)((e,t)=>{let{fullScreen:n,contentContainerProps:r,children:i,...a}=e,{fullScreened:o,toggleFullScreen:s}=Le(n,a.opened),c=Fe(i),l=c?{split:!0,view:`30/70`}:{stretch:!0},u=c?i:(0,Z.jsx)(`div`,{children:i});return(0,Z.jsx)(ee,{children:(0,Z.jsx)(Oe,{onClose:a.onClose,fullScreened:o,toggleFullScreen:s,children:(0,Z.jsx)(se,{ref:t,...Ne(e),...a,children:(0,Z.jsx)(we,{className:v.container,$fullScreened:!!o,roundedInner:!1,...l,...r,children:u})})})})}),Q=Object.assign(ze,{Left:A,Main:j,Header:Ae,Footer:De,Content:M,Divider:C,ServiceButtons:W,DotsIconButton:E,BackIconButton:x}),Q.displayName=`ModalDF`})))()}export{x as _,W as a,y as b,F as c,j as d,N as f,w as g,C as h,q as i,M as l,D as m,$ as n,G as o,E as p,Ae as r,De as s,Q as t,A as u,S as v,v as y};