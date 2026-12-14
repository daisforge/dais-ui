import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Gl as i,Ll as a,Rl as o,Wl as ee}from"./vendor-BW9MNfFy.js";import{a as s,n as c,o as l}from"./styled-components-Bjgjcwps.js";import{C as u,b as te,g as ne,h as d,w as re,y as ie}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Gr as f,La as ae,Or as oe,Ra as se,Wr as p,_a as ce,gi as le,hi as ue,kr as de,va as fe}from"./@salutejs/sdds-finai-kbLcfHy0.js";import{YB as pe,_P as me,hj as he,pj as ge,qQ as _e}from"./@salutejs/plasma-icons-CbvY0Td7.js";import{n as m}from"./icons-CgGdryk1.js";import{f as h,m as ve,o as g,u as ye}from"./constants-BE2HiUrz.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{n as be,t as _}from"./Box-eVwSWqfh.js";import{n as xe,t as Se}from"./Container-BCAVTlhZ.js";var v;function y(){return(y=e((()=>{v={cardWrapper:`modalDF_card-wrapper`,container:`modalDF_container`,root:`modalDF_root`,left:`modalDF_left`,main:`modalDF_main-container`,serviceButtons:`modalDF_service-buttons`,header:`modalDF_header`,headerTitlesContainer:`modalDF_header-title-container`,backIconButton:`modalDF_back-icon-button`,headerTitlesBox:`modalDF_header-titles-box`,headerTitle:`modalDF_header-title`,headerSubTitle:`modalDF_header-subTitle`,headerRightBlock:`modalDF_header-right-block`,footer:`modalDF_footer`,mainFooterLeft:`modalDF_footer-left`,mainFooterRight:`modalDF_footer-right`,content:`modalDF_content`}})))()}var b,x;function S(){return(S=e((()=>{f(),m(),n(),y(),b=r(),x=({iconSize:e,...t})=>(0,b.jsx)(p,{view:`secondary`,size:`xs`,pin:`circle-circle`,className:v.backIconButton,...t,children:(0,b.jsx)(_e,{size:`xs`,...t.size===`s`&&{size:t.size},...e&&{size:e}})})})))()}var Ce,C;function w(){return(w=e((()=>{fe(),g(),s(),Ce={spaceX4:()=>h.x4},C=l(ce).attrs({length:`16px`,orientation:`vertical`})`
  margin-inline: ${Ce.spaceX4};
`})))()}var T,E;function D(){return(D=e((()=>{le(),f(),m(),n(),T=r(),E=({dropdownProps:e,iconSize:t,...n})=>{let r=(0,T.jsx)(p,{view:`secondary`,size:`xs`,...n,children:(0,T.jsx)(me,{size:`xs`,...n.size===`s`&&{size:n.size},...t&&{size:t}})});return e?(0,T.jsx)(ue,{...e,children:r}):r}})))()}var O,k,A,j,M,we,N,Te;function P(){return(P=e((()=>{g(),xe(),re(),te(),ne(),s(),be(),y(),O={spaceX:()=>h.x8,spaceY:()=>h.x8,spaceX24:()=>h.x24,spaceX8:()=>h.x8,spaceX1:()=>h.x1,spaceX12:()=>h.x12,borderRadius:()=>ye.m,bg:()=>u.surfaceSolidCard},k=l(Se).attrs({className:v.root})`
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
    box-shadow: ${()=>ie.shadowUpSoftL};
    border-radius: ${O.borderRadius};
    ${()=>d.bodyS}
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
`,A=c`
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
`,j=l(_).attrs({className:v.left})`
  &.${v.left} {
    margin-left: ${O.spaceX};
    ${A}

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
`,M=l(_).attrs({className:v.main})`
  &.${v.main} {
    margin-right: ${O.spaceX};
    ${A}

    height: 100%;
    /* border-radius: 0px ${O.borderRadius} ${O.borderRadius} 0px; */

    display: flex;
    flex-direction: column;
  }
`,we=l(_).attrs({className:v.header})`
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
        color: ${()=>u.textPrimary};
        ${()=>d.h4Bold};
      }
      & .${v.headerSubTitle} {
        padding: 0px;
        margin: 0px;
        color: ${()=>u.textSecondary};
        ${()=>d.bodyS};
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
`,N=l(_).attrs({className:v.content})`
  & {
    flex-grow: 1;
    overflow-y: auto;
    overflow-x: hidden;
  }
`,Te=l(_).attrs({className:v.footer})`
  &.${v.footer} {
    flex-shrink: 0;
    height: fit-content;

    padding-top: ${O.spaceX};

    display: flex;
    justify-content: space-between;
  }
`})))()}function Ee({leftBlock:e,rightBlock:t,...n}){return(0,F.jsxs)(Te,{...n,children:[(0,F.jsx)(`div`,{className:v.mainFooterLeft,children:e}),(0,F.jsx)(`div`,{className:v.mainFooterRight,children:t})]})}var F;function I(){return(I=e((()=>{y(),P(),F=r()})))()}var L,R,z,B,V,H;function U(){return(U=e((()=>{L=n(),R=r(),z=(0,L.createContext)(!1),B=(0,L.createContext)(null),V=(0,L.createContext)(null),H=({children:e,fullScreened:t,toggleFullScreen:n,onClose:r})=>(0,R.jsx)(V.Provider,{value:r??null,children:(0,R.jsx)(z.Provider,{value:t,children:(0,R.jsx)(B.Provider,{value:n,children:e})})})})))()}var W,G,De,K;function q(){return(q=e((()=>{be(),f(),g(),m(),re(),W=t(n(),1),s(),y(),U(),G=r(),De=l(_).attrs({className:v.serviceButtons})`
  display: inline-flex;
  column-gap: ${h.x2};
  background-color: ${({hasBackground:e})=>e?u.surfaceSolidCard:`transparent`};
`,K=({hasBackground:e=!0,...t})=>{let n=(0,W.useContext)(z),r=(0,W.useContext)(B),i=(0,W.useContext)(V),a=n!==null,o=n?he:ge;return(0,G.jsxs)(De,{hasBackground:e,...t,children:[a&&(0,G.jsx)(p,{onClick:r??void 0,size:`xs`,view:`secondary`,pin:`circle-circle`,title:n?`Выйти из полноэкранного режима`:`На весь экран`,children:(0,G.jsx)(o,{size:`xs`})}),(0,G.jsx)(p,{onClick:i??void 0,size:`xs`,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,children:(0,G.jsx)(pe,{size:`xs`})})]})}})))()}function Oe({title:e,badge:t,subTitle:n,rightBlock:r,onBackClick:i,showServiceButtons:a=!0,showBackButton:o=!1,...ee}){return(0,J.jsxs)(we,{...ee,children:[(0,J.jsxs)(`div`,{className:v.headerTitlesContainer,children:[o&&(0,J.jsx)(x,{onClick:i}),(0,J.jsxs)(`div`,{className:v.headerTitlesBox,children:[e&&(0,J.jsxs)(`h3`,{className:v.headerTitle,children:[e,t&&(0,J.jsxs)(J.Fragment,{children:[`\xA0\xA0`,(0,J.jsx)(ke,{view:`light`,...t})]})]}),n&&(0,J.jsx)(`p`,{className:v.headerSubTitle,children:n})]})]}),(0,J.jsxs)(`div`,{className:v.headerRightBlock,children:[r,r&&(0,J.jsx)(C,{}),a&&(0,J.jsx)(K,{})]})]})}var J,ke;function Y(){return(Y=e((()=>{se(),g(),s(),y(),P(),S(),w(),q(),J=r(),ke=l(ae).attrs({view:`light`})`
  // margin-left: ${h.x8};
`})))()}var Ae,je;function Me(){return(Me=e((()=>{o(),Ae=r(),je=e=>{let t=e.closeOnOverlayClick??!0;return{closeOnOverlayClick:t,closeOnEsc:!0,overlay:(0,Ae.jsx)(a,{onOverlayClick:n=>{e?.onOverlayClick?e.onOverlayClick(n):t&&e?.onClose?.()},zIndex:e.zIndexOverlay??`9000`,backgroundColorProperty:`#060A0C47`}),hasBody:!1}}})))()}function Ne(e){let t=[v.left,v.main];return!!e&&Array.isArray(e)&&t.every(t=>e.some(e=>e?.type?.attrs?.[1].className?.includes(t)))}function Pe(){return(Pe=e((()=>{y()})))()}var X,Z,Fe;function Ie(){return(Ie=e((()=>{X=n(),Z=e=>e?typeof e==`object`?e.defaultEnabled??!1:!1:null,Fe=(e,t)=>{let[n,r]=(0,X.useState)(()=>Z(e)),i=e&&typeof e==`object`&&e.saveStateAfterClosing;return(0,X.useEffect)(()=>{!t&&!i&&r(Z(e))},[t]),{fullScreened:n,toggleFullScreen:(0,X.useCallback)(()=>{if(!e)return;let t=()=>r(t=>(typeof e!=`boolean`&&(t?e?.onExitFullScreen?.():e?.onFullScreen?.()),!t));document.startViewTransition||t(),document.startViewTransition?.(t)},[])}}})))()}var Le,Q,Re,$;function ze(){return(ze=e((()=>{de(),i(),Le=n(),y(),S(),w(),D(),I(),Y(),q(),Me(),U(),Pe(),Ie(),P(),Q=r(),Re=(0,Le.forwardRef)((e,t)=>{let{fullScreen:n,contentContainerProps:r,children:i,...a}=e,{fullScreened:o,toggleFullScreen:s}=Fe(n,a.opened),c=Ne(i),l=c?{split:!0,view:`30/70`}:{stretch:!0},u=c?i:(0,Q.jsx)(`div`,{children:i});return(0,Q.jsx)(ee,{children:(0,Q.jsx)(H,{onClose:a.onClose,fullScreened:o,toggleFullScreen:s,children:(0,Q.jsx)(oe,{ref:t,...je(e),...a,children:(0,Q.jsx)(k,{className:v.container,$fullScreened:!!o,roundedInner:!1,...l,...r,children:u})})})})}),$=Object.assign(Re,{Left:j,Main:M,Header:Oe,Footer:Ee,Content:N,Divider:C,ServiceButtons:K,DotsIconButton:E,BackIconButton:x}),$.displayName=`ModalDF`})))()}export{x as _,K as a,y as b,I as c,M as d,P as f,w as g,C as h,Y as i,N as l,D as m,ze as n,q as o,E as p,Oe as r,Ee as s,$ as t,j as u,S as v,v as y};