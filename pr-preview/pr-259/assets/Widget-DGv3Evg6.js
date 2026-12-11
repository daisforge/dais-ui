import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-BR8uPNJ7.js";import{C as o,g as s,h as c,w as ee}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{dn as l,dr as u,un as d,ur as f,vr as p,yr as m}from"./@salutejs/sdds-finai-BZskZV40.js";import{YB as h,hj as g,pj as te,qQ as ne}from"./@salutejs/plasma-icons-CvSA_VLT.js";import{n as re}from"./icons-nOzPg8V5.js";import{a as ie,i as ae}from"./IconButton-CIRtHPRI.js";import{f as _,o as v,u as y}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{M as oe,c as b,j as se}from"./utils-BReUYWgz.js";import{n as x,t as S}from"./Box-C5IuNDp3.js";import{n as ce,t as le}from"./Typography-ByxxsRRz.js";var C,w;function T(){return(T=e((()=>{u(),v(),r(),C={spaceX2:()=>_.x2},w=a(f).attrs({length:`16px`,orientation:`vertical`})`
  margin-left: ${C.spaceX2};
  margin-right: calc(${C.spaceX2} + 1px);
`})))()}var E,D;function O(){return(O=e((()=>{E=`Widget__`,D={container:`${E}container`,serviceButtons:`${E}service-buttons`,header:`${E}header`,headerTitlesContainer:`${E}header-title-container`,backIconButton:`${E}back-icon-button`,headerTitlesBox:`${E}header-titles-box`,headerTitle:`${E}header-title`,headerSlotToTheLeftOfTitle:`${E}header-slot-to-the-left-of-title`,headerSubTitle:`${E}header-subTitle`,headerRightBlock:`${E}header-right-block`,headerBottomBlock:`${E}header-bottom-block`,headerBadge:`${E}header-badge`,footer:`${E}footer`,footerTopBlock:`${E}footer-top-block`,slotBlock:`${E}footer-slot`,footerLeft:`${E}footer-left`,footerRight:`${E}footer-right`,content:`${E}content`,containerTypeDefault:`${E}default`,containerTypeModal:`${E}modal`,containerTypeSplitView:`${E}split-view`}})))()}var k,ue,de,A,j,M;function N(){return(N=e((()=>{m(),v(),ee(),s(),r(),x(),O(),k={spaceY:()=>_.x8,spaceX:()=>_.x8,spaceX12:()=>_.x12,spaceX2:()=>_.x2,spaceX4:()=>_.x4,spaceX8:()=>_.x8,spaceX16:()=>_.x16,borderRadius:()=>y.l,bg:()=>o.surfaceSolidCard,textSecondary:()=>o.textSecondary,bodyS:()=>c.bodyS,textPrimary:()=>o.textPrimary,h4Bold:()=>c.h4Bold},ue=a.div.attrs({className:D.container})`
  height: 100%;

  display: flex;
  flex-direction: column;

  overflow: hidden;

  margin-block: ${k.spaceY};

  // C.spaceY - отступы сверху и снизу (margin-block)
  max-height: calc(100% - ${k.spaceY} - ${k.spaceY});

  &:not(:has(.${D.content})) {
    overflow-y: scroll;

    & .${D.header} {
      position: sticky;
      background-color: ${k.bg};
      top: 0px;
    }
  }

  &.${D.containerTypeSplitView} {
    & .${D.header}, & .${D.footer} {
      padding-right: ${k.spaceX16};
    }
    & .${D.content} {
      margin-right: ${k.spaceX16};
    }
  }
  ${({$css:e})=>e}
`,de=a(S).attrs({className:D.header})`
  &.${D.header} {
    flex-shrink: 0;
    height: fit-content;
    padding-inline: ${k.spaceX};
    padding-bottom: ${k.spaceY};
    margin-bottom: ${k.spaceX4};

    ${({dividerBottom:e})=>e&&i`
        border-bottom: 1px solid ${o.outlineSolidPrimary};
      `};

    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-areas:
      '${D.headerTitlesContainer} ${D.headerRightBlock}'
      '${D.headerBottomBlock} ${D.headerBottomBlock}';
    column-gap: ${k.spaceX12};

    & .${D.headerTitlesContainer} {
      grid-area: ${D.headerTitlesContainer};
      display: flex;
      gap: ${k.spaceX8};
      align-content: flex-start;
    }

    & .${D.headerTitlesBox} {
      display: flex;
      flex-direction: column;
      row-gap: ${k.spaceX2};
      & .${D.headerTitle} {
        padding: 0px;
        margin: 0px;
        color: ${k.textPrimary};
        ${k.h4Bold};
        display: flex;
        align-items: center;
        gap: ${k.spaceX4};
      }
      & .${D.headerSubTitle} {
        padding: 0px;
        margin: 0px;
        color: ${k.textSecondary};
        ${k.bodyS};
      }
    }

    & .${D.backIconButton} {
      flex-shrink: 0;
    }

    & .${D.headerRightBlock} {
      grid-area: ${D.headerRightBlock};
      display: flex;
      height: fit-content;
      align-items: center;

      margin-bottom: auto;
    }

    & .${D.headerBottomBlock} {
      grid-area: ${D.headerBottomBlock};
      margin-top: ${k.spaceX};
    }
  }
`,A=a(S).attrs({className:D.content})`
  & {
    flex-grow: 1;
    overflow-y: auto;
    overflow-x: hidden;
    border-radius: ${y.xs};

    padding-left: ${k.spaceX};
    margin-right: ${k.spaceX};

    &:last-child {
      padding-bottom: 0;
    }
  }
`,j=a(S).attrs({className:D.footer})`
  &.${D.footer} {
    flex-shrink: 0;
    height: fit-content;
    ${({dividerTop:e})=>e&&i`
        border-top: 1px solid ${o.outlineSolidPrimary};
      `};
    padding-inline: ${k.spaceX};
    padding-top: ${k.spaceY};
    margin-top: ${k.spaceX4};

    display: grid;
    grid-template-columns: auto auto;

    grid-template-areas:
      '${D.footerTopBlock} ${D.footerTopBlock}'
      '${D.footerLeft} ${D.footerRight}';
    column-gap: ${k.spaceX12};

    .${D.slotBlock} {
      grid-area: ${D.footerTopBlock};
    }
    .${D.footerTopBlock} {
      grid-area: ${D.footerTopBlock};
      margin-bottom: ${k.spaceX};
    }
    .${D.footerLeft} {
      justify-self: start;
      align-self: center;
      grid-area: ${D.footerLeft};
    }
    .${D.footerRight} {
      justify-self: end;
      grid-area: ${D.footerRight};
    }
  }
`,M=a(p).attrs({view:`default`})`
  align-self: flex-start;
  margin-top: ${e=>e.$badgeMarginTop?`${e.$badgeMarginTop}px`:`0`};
`})))()}function P({leftBlock:e,rightBlock:t,topBlock:n,children:r,...i}){return(0,F.jsx)(j,{...i,children:r?(0,F.jsx)(`div`,{className:D.slotBlock,children:r}):(0,F.jsxs)(F.Fragment,{children:[!!n&&(0,F.jsx)(`div`,{className:D.footerTopBlock,children:n}),!!e&&(0,F.jsx)(`div`,{className:D.footerLeft,children:e}),!!t&&(0,F.jsx)(`div`,{className:D.footerRight,children:t})]})})}var F;function I(){return(I=e((()=>{O(),N(),F=n()})))()}var L,R;function z(){return(z=e((()=>{l(),re(),t(),O(),L=n(),R=({iconSize:e,...t})=>(0,L.jsx)(d,{view:`secondary`,size:`s`,pin:`circle-circle`,className:D.backIconButton,...t,children:(0,L.jsx)(ne,{size:e??`s`,...e&&{size:e}})})})))()}var B,V,H;function U(){return(U=e((()=>{B=t(),V=(0,B.createContext)(`default`),H=()=>{let e=(0,B.useContext)(V);if(!e)throw Error(`useContextMenu used outside Provider`);return e}})))()}var W,G,K;function q(){return(q=e((()=>{x(),l(),v(),re(),t(),r(),O(),U(),W=n(),G=a(S).attrs({className:D.serviceButtons})`
  display: inline-flex;
  column-gap: ${()=>_.x2};
`,K=({fullScreened:e,toggleFullScreened:t,onClose:n,iconButtonsPin:r,...i})=>{let a=typeof e==`boolean`,o=H(),s=r??(o===`splitView`?`square-square`:`circle-circle`),c=e?g:te;return(0,W.jsxs)(G,{...i,children:[a&&(0,W.jsx)(d,{onClick:t??void 0,size:`xs`,view:`secondary`,pin:s,title:e?`Выйти из полноэкранного режима`:`На весь экран`,children:(0,W.jsx)(c,{size:`xs`})}),n&&(0,W.jsx)(d,{onClick:n,size:`xs`,view:`secondary`,pin:s,title:`Закрыть`,children:(0,W.jsx)(h,{size:`xs`})})]})}})))()}function J({title:e,titleSize:t,titleLeftSlot:n,titleRightSlot:r,badge:i,badgeMarginTop:a,subTitle:o,rightBlock:s,bottomBlock:c,onBackClick:ee,showBackButton:l=!1,fullScreened:u,toggleFullScreened:d,onClose:f,iconButtonsPin:p,titleTooltipProps:m,...h}){let g=a??(t?void 0:2);return(0,Y.jsxs)(de,{...h,children:[(0,Y.jsxs)(`div`,{className:D.headerTitlesContainer,children:[l&&(0,Y.jsx)(R,{onClick:ee}),n&&(0,Y.jsx)(`div`,{className:D.headerSlotToTheLeftOfTitle,children:n}),(0,Y.jsxs)(`div`,{className:D.headerTitlesBox,children:[e&&(0,Y.jsxs)(`div`,{className:D.headerTitle,children:[(0,Y.jsx)(le,{variant:t??`H4`,bold:!0,lines:2,tooltipText:typeof e==`string`?e:void 0,...m,children:e}),r===void 0&&i&&(0,Y.jsx)(M,{$badgeMarginTop:g,view:`default`,...i,className:oe(D.headerBadge,i.className)}),r]}),o&&(0,Y.jsx)(`p`,{className:D.headerSubTitle,children:o})]})]}),(0,Y.jsxs)(`div`,{className:D.headerRightBlock,children:[s,s&&(f||typeof u==`boolean`)&&(0,Y.jsx)(w,{}),(0,Y.jsx)(K,{onClose:f,fullScreened:u,toggleFullScreened:d,iconButtonsPin:p})]}),c&&(0,Y.jsx)(`div`,{className:D.headerBottomBlock,children:c})]})}var Y;function X(){return(X=e((()=>{ce(),b(),O(),N(),T(),z(),q(),Y=n()})))()}var Z;function Q(){return(Q=e((()=>{ie(),Z=ae})))()}var fe,$,pe,me,he;function ge(){return(ge=e((()=>{b(),fe=t(),T(),I(),X(),z(),Q(),q(),O(),U(),N(),$=n(),pe={splitView:D.containerTypeSplitView,modal:D.containerTypeModal,default:D.containerTypeDefault},me=(0,fe.forwardRef)(({children:e,containerType:t=`default`,className:n,...r},i)=>(0,$.jsx)(V.Provider,{value:t,children:(0,$.jsx)(ue,{ref:i,className:se(pe[t],n),...r,children:e})})),he=Object.assign(me,{Header:J,Footer:P,Content:A,Divider:w,ServiceButtons:K,IconButtonDots:Z,IconButtonBack:R})})))()}export{w as _,J as a,q as c,P as d,I as f,D as g,O as h,Q as i,R as l,N as m,ge as n,X as o,A as p,Z as r,K as s,he as t,z as u,T as v};