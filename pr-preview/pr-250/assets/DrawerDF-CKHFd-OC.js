import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Bs as i,Ns as a,Ps as o,Vs as s}from"./vendor-ByV3uNCx.js";import{a as c,n as l,o as u}from"./styled-components-BwcBhU0M.js";import{C as d,E as ee,T as f,w as p}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{An as te,Cn as m,ar as h,dn as g,jn as ne,kn as re,lr as ie,mn as ae,un as _,vr as oe,yr as v}from"./@salutejs/sdds-finai-VcG-K-xy.js";import{YB as y,_V as b,yP as x}from"./@salutejs/plasma-icons-B_3osNH7.js";import{n as S}from"./icons-Bnjzb0X9.js";import{f as C,o as w,p as se}from"./constants-CxkdQyal.js";import"./border-C4YDvKZV.js";import"./color-C4YDvKZV.js";import{n as ce,t as T}from"./Box-Cd7YUy3q.js";var E;function D(){return(D=e((()=>{E={drawerPanelRoot:`panel-root`,drawerCloseBox:`drawer-close-box`,drawerHeaderContainer:`drawer-header-container`,drawerHeader:`drawer-header`,drawerHeaderTop:`drawer-header-top`,drawerHeaderTitleBlock:`drawer-header__title-block`,drawerHeaderRightBlock:`drawer-header__right-block`,drawerHeaderFooterBlock:`drawer-header__footer-block`,drawerHeaderBadge:`drawer-header__badge`,drawerHeaderTitle:`drawer-header__title`,drawerHeaderTitleContainer:`drawer-header__title-container`,drawerHeaderSubtitle:`drawer-header__subtitle`,drawerFooter:`drawer-footer`,drawerContentContainer:`drawer-content-container`,drawerContent:`drawer-content`,drawerContentInner:`drawer-content-inner`,drawerBackIconButton:`drawer__back-icon`}})))()}var O,k;function A(){return(A=e((()=>{g(),S(),n(),D(),O=r(),k=({...e})=>(0,O.jsx)(_,{size:`s`,view:`clear`,className:E.drawerBackIconButton,...e,children:(0,O.jsx)(b,{color:`inherit`})})})))()}var j,M;function N(){return(N=e((()=>{g(),S(),n(),j=r(),M=({onClose:e})=>(0,j.jsx)(_,{title:`Закрыть`,onClick:()=>{e?.()},size:`s`,view:`clear`,children:(0,j.jsx)(y,{color:`inherit`})})})))()}var P,F;function I(){return(I=e((()=>{ne(),g(),S(),n(),P=r(),F=({dropdownProps:e,iconSize:t,...n})=>{let r=(0,P.jsx)(_,{view:`secondary`,size:`xs`,...n,children:(0,P.jsx)(x,{size:`xs`,...n.size===`s`&&{size:n.size},...t&&{size:t}})});return e?(0,P.jsx)(te,{...e,children:r}):r}})))()}var L,R,z;function B(){return(B=e((()=>{ie(),w(),ee(),p(),c(),D(),L={drawerPadding:16,drawerOffset:16,gap:8,unknownDelta:32,brXS:()=>f.borderRadiusXs,brS:()=>f.borderRadiusS,brM:()=>f.borderRadiusM,brL:()=>f.borderRadiusL,brXL:()=>f.borderRadiusXl,spaceX2:()=>C.x2,spaceX4:()=>C.x4,spaceX8:()=>C.x8,spaceX6:()=>C.x6,brContent:({$header:e,$footer:t})=>`${e?`0px`:L.brM()} ${e?`0px`:L.brM()} ${t?`0px`:L.brM()} ${t?`0px`:L.brM()}`},R={multiply:`-64px`,default:`-52px`},z=u(h)`
  & .${E.drawerPanelRoot} {
    --drawer-padding-root: ${L.spaceX8};
    --drawer-padding-block-multiply-mode: ${L.spaceX4};
    --drawer-close-button-left: ${R.default};
    --drawer-margin-bottom-header-top: ${L.spaceX4};
    min-width: 576px;
    position: relative;
    padding: 0;
    background-color: ${()=>d.surfaceSolidCard};
    border-radius: ${L.brM};

    & > div {
      max-height: calc(100vh - 32px);
      height: calc(100vh - 32px);
    }

    &
      .${E.drawerCloseBox},
      .${E.drawerHeader},
      .${E.drawerContent},
      .${E.drawerFooter} {
      background-color: ${()=>d.surfaceSolidCard};
    }
    & .${E.drawerCloseBox} {
      position: absolute;
      top: 0px;
      left: var(--drawer-close-button-left);

      height: 40px;
      aspect-ratio: 1;
      border-radius: 50%;
    }

    & .${E.drawerHeaderContainer} {
      display: flex;
      flex-direction: column;
      padding-bottom: 16px;
    }

    & .${E.drawerHeaderTop} {
      margin-bottom: var(--drawer-margin-bottom-header-top);
    }

    & .${E.drawerHeaderTitleBlock} {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: ${L.spaceX4};
    }

    & .${E.drawerHeaderTitleContainer} {
      display: flex;
      gap: ${L.spaceX6};
      align-items: center;
    }

    & .${E.drawerHeader} {
      flex-shrink: 0;
      padding-inline: var(--drawer-padding-root);
      padding-top: var(--drawer-padding-root);
      border-radius: ${L.brM} ${L.brM} 0px 0px;
    }
    & .${E.drawerContentContainer} {
      flex-grow: 1;
      display: flex;
      overflow-y: auto;
      & .${E.drawerContent} {
        padding-inline: var(--drawer-padding-root);
        border-radius: ${L.brContent};
        overflow-y: hidden;
        padding-top: ${({$header:e})=>e?`0`:`16px`};
        padding-bottom: ${({$footer:e})=>e?`0px`:`16px`};
      }

      & .${E.drawerContentInner} {
        overflow-y: auto;
        height: 100%;
        /* border-radius: ${L.brXS}; */
        padding-right: ${L.spaceX2};
      }
    }

    & .${E.drawerFooter} {
      flex-shrink: 0;
      padding-inline: var(--drawer-padding-root);
      padding-bottom: var(--drawer-padding-root);
      padding-top: 16px;
      border-radius: 0px 0px ${L.brM} ${L.brM};
    }

    ${({$multipleContents:e})=>e&&l`
        & {
          --drawer-padding-root: ${L.spaceX8};
          min-width: 576px;
          padding: ${L.drawerPadding}px;
          background-color: ${()=>d.surfaceTransparentSecondary};
          border-radius: ${L.brXL};

          & > div {
            gap: ${L.gap}px;
            /* max-height: calc(100vh - 32px - 24px); */
            /*height: calc(100vh - 32px - 24px); */
            height: 100%;
          }
          & .${E.drawerCloseBox} {
            --drawer-close-button-left: ${R.multiply};
            top: -16px;
          }

          & .${E.drawerHeader},.${E.drawerFooter} {
            border-radius: ${L.brXS};

            height: fit-content;
          }

          & .${E.drawerHeaderContainer} {
            padding-bottom: 0;
          }

          & .${E.drawerHeader} {
            // Стили применяются когда в заголовке есть хотя бы один из элементов:
            // - подзаголовок (drawerHeaderSubtitle)
            // - непустой контейнер заголовка (drawerHeaderTitleContainer)
            // - правый блок (drawerHeaderRightBlock)
            &:has(
              :is(
                .${E.drawerHeaderSubtitle},
                  .${E.drawerHeaderTitleContainer}:not(:empty),
                .${E.drawerHeaderRightBlock}
              )
            ) {
              // Устанавливаем вертикальные отступы:
              // - 16px сверху (x8)
              // - 0px снизу
              --drawer-padding-block-multiply-mode: ${L.spaceX8} 0px;
            }

            // Стили применяются когда:
            // - НЕТ подзаголовка
            // - НЕТ правого блока
            // - ЕСТЬ пустой контейнер заголовка
            &:not(:has(.${E.drawerHeaderSubtitle})):not(
                :has(.${E.drawerHeaderRightBlock})
              ):has(.${E.drawerHeaderTitleContainer}:empty) {
              :is(.${E.drawerHeader}) {
                // Убираем все отступы и margins так как заголовок пустой
                --drawer-padding-block-multiply-mode: 0;
                --drawer-margin-bottom-header-top: 0;
              }
            }

            // Стили применяются когда:
            // - НЕТ подзаголовка
            // - НЕТ правого блока
            // - ЕСТЬ НЕпустой контейнер заголовка
            &:not(:has(.${E.drawerHeaderSubtitle})):not(
                :has(.${E.drawerHeaderRightBlock})
              ):has(.${E.drawerHeaderTitleContainer}:not(:empty)) {
              // Устанавливаем вертикальные отступы по 8px сверху и снизу
              --drawer-padding-block-multiply-mode: ${L.spaceX4} ${L.spaceX4};
              // Убираем margin снизу
              --drawer-margin-bottom-header-top: 0;
            }

            padding-inline: var(--drawer-padding-root);
            padding-block: var(--drawer-padding-block-multiply-mode);
          }
          & .${E.drawerContentContainer} {
            flex-grow: 1;
            display: flex;
            gap: ${L.gap}px;

            & .${E.drawerContent} {
              flex-grow: 1;
              overflow-y: hidden;
              padding: 16px;
              border-radius: ${L.brXS};
            }
          }
          & .${E.drawerFooter} {
            border-top: 0px;
          }
        }
      `};
  }
`})))()}var V,H;function U(){return(U=e((()=>{o(),n(),B(),V=r(),H=({children:e,onOverlayClick:t,className:n,...r})=>{let i=r.closeOnOverlayClick??!0;return(0,V.jsx)(z,{className:`${n??``}`,placement:`right`,overlay:(0,V.jsx)(a,{onOverlayClick:e=>{i&&r.onClose?.(),t?.(e)},zIndex:`9000`,backgroundColorProperty:`#060A0C47`}),offset:[`${L.drawerOffset}px`,`0px`],asModal:!0,height:`calc(100dvh - 32px)`,closeOnEsc:!0,closeOnOverlayClick:i,width:`576px`,...r,children:e})}})))()}var W,G,K,q;function J(){return(J=e((()=>{v(),re(),w(),p(),n(),ce(),D(),W=r(),G=({className:e,children:t,refEl:n,fixedWidth:r,style:i,title:a,subTitle:o,badge:s,rightBlock:c,footerBlock:l,...u})=>t?(0,W.jsx)(T,{display:!0,ref:n,className:E.drawerHeader,$css:{paddingTop:se.x12,...i},...u,children:t}):(0,W.jsx)(T,{display:!0,ref:n,className:E.drawerHeader,...u,$css:{...i},children:(0,W.jsxs)(`div`,{className:E.drawerHeaderContainer,children:[(0,W.jsxs)(`div`,{className:E.drawerHeaderTop,children:[(0,W.jsxs)(`div`,{className:E.drawerHeaderTitleBlock,children:[(0,W.jsxs)(`div`,{className:E.drawerHeaderTitleContainer,children:[a&&(0,W.jsx)(m,{className:E.drawerHeaderTitle,children:a}),s&&(()=>{let{text:e,clear:t,pilled:n,transparent:r,...i}=s;return(0,W.jsx)(oe,{view:`default`,transparent:!0,clear:void 0,pilled:void 0,...i,className:`${E.drawerHeaderBadge} ${s.className||``}`,children:e})})()]}),c&&(0,W.jsx)(`div`,{className:E.drawerHeaderRightBlock,children:c})]}),o&&(0,W.jsx)(ae,{color:d.textSecondary,className:E.drawerHeaderSubtitle,children:o})]}),l&&(0,W.jsx)(`div`,{className:E.drawerHeaderFooterBlock,children:l})]})}),K=({className:e,children:t,refEl:n,fixedWidth:r,style:i,...a})=>(0,W.jsx)(T,{style:{...r&&{flexGrow:0,flexShrink:0,flexBasis:r}},ref:n,className:E.drawerContent,width:`100%`,children:(0,W.jsx)(T,{className:E.drawerContentInner,style:i,...a,children:t})}),q=({className:e,children:t,refEl:n,...r})=>(0,W.jsx)(T,{ref:n,className:E.drawerFooter,...r,children:t})})))()}var Y,X,Z,Q;function $(){return($=e((()=>{s(),Y=t(n(),1),D(),A(),N(),I(),U(),B(),J(),X=r(),Z=16,Q=({main:e,header:t,footer:n,showBackButton:r,onBackClick:a,...o})=>{let s=Array.isArray(e)?e:[e],c={header:!!t,footer:!!n},l=s.length>1,u=(0,Y.useMemo)(()=>({maxWidth:`calc(100vw + calc(${l?R.multiply:R.default}) - ${l?Z:32}px)`}),[l]);return(0,X.jsx)(i,{children:(0,X.jsxs)(H,{$multipleContents:l,$header:c.header,$footer:c.footer,style:u,...o,children:[(0,X.jsx)(`div`,{className:E.drawerCloseBox,children:r?(0,X.jsx)(k,{onClick:a}):(0,X.jsx)(M,{onClose:o.onClose})}),t,(0,X.jsx)(`div`,{className:E.drawerContentContainer,children:s}),!l&&n]})})},Q.Content=K,Q.Header=G,Q.DotsIconButton=F,Q.Footer=q})))()}export{G as a,D as c,q as i,$ as n,J as o,K as r,E as s,Q as t};