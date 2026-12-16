import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{cd as i,sd as a,vd as o,yd as s}from"./vendor-CD-QE7N3.js";import{a as c,n as l,o as u}from"./styled-components-BfWV8QfK.js";import{Ai as ee,Ci as te,Hr as ne,Ma as re,Na as ie,Si as ae,Ur as oe,fi as d,ki as se,pi as f}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{YB as ce,_P as le,hj as ue,pj as de,qQ as fe}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as p}from"./icons-Wyrb_c0k.js";import{f as m,m as pe,o as h,u as me}from"./constants-DhAaGV54.js";import{di as he,ni as g,oi as ge,ri as _e,si as ve,ui as _}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{n as ye,t as v}from"./Box-CCbzQfiA.js";import{n as be,t as xe}from"./Container-BqhEdwlL.js";var y;function b(){return(b=e((()=>{y={cardWrapper:`modalDF_card-wrapper`,container:`modalDF_container`,root:`modalDF_root`,left:`modalDF_left`,main:`modalDF_main-container`,serviceButtons:`modalDF_service-buttons`,header:`modalDF_header`,headerTitlesContainer:`modalDF_header-title-container`,backIconButton:`modalDF_back-icon-button`,headerTitlesBox:`modalDF_header-titles-box`,headerTitle:`modalDF_header-title`,headerSubTitle:`modalDF_header-subTitle`,headerRightBlock:`modalDF_header-right-block`,footer:`modalDF_footer`,mainFooterLeft:`modalDF_footer-left`,mainFooterRight:`modalDF_footer-right`,content:`modalDF_content`}})))()}var x,S;function C(){return(C=e((()=>{f(),p(),n(),b(),x=r(),S=({iconSize:e,...t})=>(0,x.jsx)(d,{view:`secondary`,size:`xs`,pin:`circle-circle`,className:y.backIconButton,...t,children:(0,x.jsx)(fe,{size:`xs`,...t.size===`s`&&{size:t.size},...e&&{size:e}})})})))()}var Se,w;function T(){return(T=e((()=>{ee(),h(),c(),Se={spaceX4:()=>m.x4},w=u(se).attrs({length:`16px`,orientation:`vertical`})`
  margin-inline: ${Se.spaceX4};
`})))()}var E,D;function O(){return(O=e((()=>{te(),f(),p(),n(),E=r(),D=({dropdownProps:e,iconSize:t,...n})=>{let r=(0,E.jsx)(d,{view:`secondary`,size:`xs`,...n,children:(0,E.jsx)(le,{size:`xs`,...n.size===`s`&&{size:n.size},...t&&{size:t}})});return e?(0,E.jsx)(ae,{...e,children:r}):r}})))()}var k,Ce,A,j,M,we,N,Te;function P(){return(P=e((()=>{h(),be(),he(),ve(),_e(),c(),ye(),b(),k={spaceX:()=>m.x8,spaceY:()=>m.x8,spaceX24:()=>m.x24,spaceX8:()=>m.x8,spaceX1:()=>m.x1,spaceX12:()=>m.x12,borderRadius:()=>me.m,bg:()=>_.surfaceSolidCard},Ce=u(xe).attrs({className:y.root})`
  &,
  & * {
    box-sizing: border-box;
  }

  & {
    view-transition-name: ${y.root};
    display: grid; // для появления скролла у нужного компонента (Main)

    min-width: 400px;
    max-width: calc(${pe.xl-32}px - 32px);
    max-height: calc(100vh - 32px);

    position: relative;
    background: ${k.bg};
    box-shadow: ${()=>ge.shadowUpSoftL};
    border-radius: ${k.borderRadius};
    ${()=>g.bodyS}
    // для оберток компонента Container (для корректной высоты блока)
        & > div:not(.${y.left}):not(.${y.main}) {
      max-height: inherit;
    }

    &:not(:has(.${y.left})) {
      .${y.main} {
        margin-left: ${k.spaceX};
      }
    }

    ${({$fullScreened:e})=>e&&l`
        width: calc(100vw - 32px);
        height: calc(100vh - 32px);
      `}
  }
`,A=l`
  overflow: hidden;

  margin-block: ${k.spaceY};

  // отступы модального окна сверху и снизу
  max-height: calc(100% - ${k.spaceY} - ${k.spaceY});

  &:not(:has(.${y.content})) {
    overflow-y: scroll;

    & .${y.header} {
      position: sticky;
      background-color: ${k.bg};
      top: 0px;
    }
  }
`,j=u(v).attrs({className:y.left})`
  &.${y.left} {
    margin-left: ${k.spaceX};
    ${A}

    display: flex; // для корректного появления скролла у контента блока (у контента flex-grow:1;)
    flex-direction: column;

    & .${y.header} {
      & .${y.serviceButtons} {
        display: none;
      }
    }

    & .${y.content} {
    }
  }
`,M=u(v).attrs({className:y.main})`
  &.${y.main} {
    margin-right: ${k.spaceX};
    ${A}

    height: 100%;
    /* border-radius: 0px ${k.borderRadius} ${k.borderRadius} 0px; */

    display: flex;
    flex-direction: column;
  }
`,we=u(v).attrs({className:y.header})`
  &.${y.header} {
    flex-shrink: 0;
    height: fit-content;
    min-height: ${k.spaceX24};

    padding-bottom: ${k.spaceY};

    display: flex;
    justify-content: space-between;
    align-items: center;
    column-gap: ${k.spaceX12};

    & .${y.headerTitlesContainer} {
      display: flex;
      gap: ${k.spaceX8};
      align-content: flex-start;
    }

    & .${y.headerTitlesBox} {
      display: flex;
      flex-direction: column;
      row-gap: ${k.spaceX1};
      & .${y.headerTitle} {
        padding: 0px;
        margin: 0px;
        color: ${()=>_.textPrimary};
        ${()=>g.h4Bold};
      }
      & .${y.headerSubTitle} {
        padding: 0px;
        margin: 0px;
        color: ${()=>_.textSecondary};
        ${()=>g.bodyS};
      }
    }

    & .${y.backIconButton} {
      flex-shrink: 0;
    }

    & .${y.headerRightBlock} {
      display: flex;
      height: fit-content;
      align-items: center;

      margin-bottom: auto;
    }
  }
`,N=u(v).attrs({className:y.content})`
  & {
    flex-grow: 1;
    overflow-y: auto;
    overflow-x: hidden;
  }
`,Te=u(v).attrs({className:y.footer})`
  &.${y.footer} {
    flex-shrink: 0;
    height: fit-content;

    padding-top: ${k.spaceX};

    display: flex;
    justify-content: space-between;
  }
`})))()}function Ee({leftBlock:e,rightBlock:t,...n}){return(0,F.jsxs)(Te,{...n,children:[(0,F.jsx)(`div`,{className:y.mainFooterLeft,children:e}),(0,F.jsx)(`div`,{className:y.mainFooterRight,children:t})]})}var F;function I(){return(I=e((()=>{b(),P(),F=r()})))()}var L,R,z,B,V,De;function H(){return(H=e((()=>{L=n(),R=r(),z=(0,L.createContext)(!1),B=(0,L.createContext)(null),V=(0,L.createContext)(null),De=({children:e,fullScreened:t,toggleFullScreen:n,onClose:r})=>(0,R.jsx)(V.Provider,{value:r??null,children:(0,R.jsx)(z.Provider,{value:t,children:(0,R.jsx)(B.Provider,{value:n,children:e})})})})))()}var U,W,Oe,G;function K(){return(K=e((()=>{ye(),f(),h(),p(),he(),U=t(n(),1),c(),b(),H(),W=r(),Oe=u(v).attrs({className:y.serviceButtons})`
  display: inline-flex;
  column-gap: ${m.x2};
  background-color: ${({hasBackground:e})=>e?_.surfaceSolidCard:`transparent`};
`,G=({hasBackground:e=!0,...t})=>{let n=(0,U.useContext)(z),r=(0,U.useContext)(B),i=(0,U.useContext)(V),a=n!==null,o=n?ue:de;return(0,W.jsxs)(Oe,{hasBackground:e,...t,children:[a&&(0,W.jsx)(d,{onClick:r??void 0,size:`xs`,view:`secondary`,pin:`circle-circle`,title:n?`Выйти из полноэкранного режима`:`На весь экран`,children:(0,W.jsx)(o,{size:`xs`})}),(0,W.jsx)(d,{onClick:i??void 0,size:`xs`,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,children:(0,W.jsx)(ce,{size:`xs`})})]})}})))()}function ke({title:e,badge:t,subTitle:n,rightBlock:r,onBackClick:i,showServiceButtons:a=!0,showBackButton:o=!1,...s}){return(0,q.jsxs)(we,{...s,children:[(0,q.jsxs)(`div`,{className:y.headerTitlesContainer,children:[o&&(0,q.jsx)(S,{onClick:i}),(0,q.jsxs)(`div`,{className:y.headerTitlesBox,children:[e&&(0,q.jsxs)(`h3`,{className:y.headerTitle,children:[e,t&&(0,q.jsxs)(q.Fragment,{children:[`\xA0\xA0`,(0,q.jsx)(Ae,{view:`light`,...t})]})]}),n&&(0,q.jsx)(`p`,{className:y.headerSubTitle,children:n})]})]}),(0,q.jsxs)(`div`,{className:y.headerRightBlock,children:[r,r&&(0,q.jsx)(w,{}),a&&(0,q.jsx)(G,{})]})]})}var q,Ae;function J(){return(J=e((()=>{ie(),h(),c(),b(),P(),C(),T(),K(),q=r(),Ae=u(re).attrs({view:`light`})`
  // margin-left: ${m.x8};
`})))()}var je,Me;function Ne(){return(Ne=e((()=>{i(),je=r(),Me=e=>{let t=e.closeOnOverlayClick??!0;return{closeOnOverlayClick:t,closeOnEsc:!0,overlay:(0,je.jsx)(a,{onOverlayClick:n=>{e?.onOverlayClick?e.onOverlayClick(n):t&&e?.onClose?.()},zIndex:e.zIndexOverlay??`9000`,backgroundColorProperty:`#060A0C47`}),hasBody:!1}}})))()}function Pe(e){let t=[y.left,y.main];return!!e&&Array.isArray(e)&&t.every(t=>e.some(e=>e?.type?.attrs?.[1].className?.includes(t)))}function Fe(){return(Fe=e((()=>{b()})))()}var Y,X,Ie;function Z(){return(Z=e((()=>{Y=n(),X=e=>e?typeof e==`object`?e.defaultEnabled??!1:!1:null,Ie=(e,t)=>{let[n,r]=(0,Y.useState)(()=>X(e)),i=e&&typeof e==`object`&&e.saveStateAfterClosing;return(0,Y.useEffect)(()=>{!t&&!i&&r(X(e))},[t]),{fullScreened:n,toggleFullScreen:(0,Y.useCallback)(()=>{if(!e)return;let t=()=>r(t=>(typeof e!=`boolean`&&(t?e?.onExitFullScreen?.():e?.onFullScreen?.()),!t));document.startViewTransition||t(),document.startViewTransition?.(t)},[])}}})))()}var Le,Q,Re,$;function ze(){return(ze=e((()=>{oe(),s(),Le=n(),b(),C(),T(),O(),I(),J(),K(),Ne(),H(),Fe(),Z(),P(),Q=r(),Re=(0,Le.forwardRef)((e,t)=>{let{fullScreen:n,contentContainerProps:r,children:i,...a}=e,{fullScreened:s,toggleFullScreen:c}=Ie(n,a.opened),l=Pe(i),u=l?{split:!0,view:`30/70`}:{stretch:!0},ee=l?i:(0,Q.jsx)(`div`,{children:i});return(0,Q.jsx)(o,{children:(0,Q.jsx)(De,{onClose:a.onClose,fullScreened:s,toggleFullScreen:c,children:(0,Q.jsx)(ne,{ref:t,...Me(e),...a,children:(0,Q.jsx)(Ce,{className:y.container,$fullScreened:!!s,roundedInner:!1,...u,...r,children:ee})})})})}),$=Object.assign(Re,{Left:j,Main:M,Header:ke,Footer:Ee,Content:N,Divider:w,ServiceButtons:G,DotsIconButton:D,BackIconButton:S}),$.displayName=`ModalDF`})))()}export{S as _,G as a,b,I as c,M as d,P as f,T as g,w as h,J as i,N as l,O as m,ze as n,K as o,D as p,ke as r,Ee as s,$ as t,j as u,C as v,y};