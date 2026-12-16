import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,n as a,o}from"./styled-components-BfWV8QfK.js";import{$r as s,Ci as c,En as l,Gi as u,Ki as d,Nn as f,Pn as ee,Qr as te,Si as ne,Tn as re,Wi as ie,ha as ae,ja as oe,qi as se}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{hP as ce,pO as le,yP as ue}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as p}from"./icons-Wyrb_c0k.js";import{r as de,t as fe}from"./IconButton-BcezcQUl.js";import{di as m,ni as pe,ri as me,ui as h}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{Gt as g,I as _,U as he,f as v}from"./utils-DkTLrY_M.js";import{c as ge,n as _e,s as ve,t as y}from"./Typography-gGuun9fQ.js";import{n as ye,t as be}from"./Collapse-C-Y5pflp.js";var b,x,S;function C(){return(C=e((()=>{b={l:{xl:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`512px`,padding:`12px`,borderRadius:`16px`},lg:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`512px`,padding:`12px`,borderRadius:`16px`},md:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`512px`,padding:`12px`,borderRadius:`16px`}},m:{xl:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`},lg:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`},md:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`}},s:{xl:{minWidth:`216px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`},lg:{minWidth:`216px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`},md:{minWidth:`216px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`}}},x={l:{topSlot:!0,middleSlot:!0},m:{topSlot:!0,middleSlot:!1},s:{topSlot:!0,middleSlot:!1}},S={root:`analytical-widget`,header:`analytical-widget__header`,popoverInfo:`analytical-widget__popover-info`,topSlot:`analytical-widget__top-slot`,middleSlot:`analytical-widget__middle-slot`,contentSlot:`analytical-widget__content`,headerActions:`analytical-widget__header-actions`,selfSpacedTopSlot:`analytical-widget__self-spaced-top-slot`,hasRightSlot:`analytical-widget--has-right-slot`}})))()}var w,T,E,D,O;function k(){return(k=e((()=>{oe(),m(),v(),i(),C(),w=e=>{let t=b[e];return{xl:`
      --analytical-widget-padding: ${t.xl.padding};
      --analytical-widget-br: ${t.xl.borderRadius};
      --analytical-widget-min-height: ${t.xl.minHeight};
      --analytical-widget-min-width: ${t.xl.minWidth||`unset`};
      --analytical-widget-max-width: ${t.xl.maxWidth||`unset`};

      width: ${t.xl.width};
      min-height: var(--analytical-widget-min-height);
      height: 100%;
      min-width: var(--analytical-widget-min-width);
      max-width: var(--analytical-widget-max-width);
      padding: var(--analytical-widget-padding);
      border-radius: var(--analytical-widget-br);
    `,lg:`
      --analytical-widget-padding: ${t.lg.padding};
      --analytical-widget-br: ${t.lg.borderRadius};
      --analytical-widget-min-height: ${t.lg.minHeight};
      --analytical-widget-min-width: ${t.lg.minWidth||`unset`};
      --analytical-widget-max-width: ${t.lg.maxWidth||`unset`};

      width: ${t.lg.width};
      min-height: var(--analytical-widget-min-height);
      height: 100%;
      min-width: var(--analytical-widget-min-width);
      max-width: var(--analytical-widget-max-width);
      padding: var(--analytical-widget-padding);
      border-radius: var(--analytical-widget-br);
    `,md:`
      --analytical-widget-padding: ${t.md.padding};
      --analytical-widget-br: ${t.md.borderRadius};
      --analytical-widget-min-height: ${t.md.minHeight};
      --analytical-widget-min-width: ${t.md.minWidth||`unset`};
      --analytical-widget-max-width: ${t.md.maxWidth||`unset`};

      width: ${t.md.width};
      min-height: var(--analytical-widget-min-height);
      height: 100%;
      min-width: var(--analytical-widget-min-width);
      max-width: var(--analytical-widget-max-width);
      padding: var(--analytical-widget-padding);
      border-radius: var(--analytical-widget-br);
    `}},T=o.article`
  --analytical-widget-bg: ${h.surfaceSolidCard};

  display: flex;
  flex-direction: column;

  box-sizing: border-box;

  background: var(--analytical-widget-bg);

  &:hover {
    .${S.headerActions} {
      opacity: 1;
    }
  }

  ${({$size:e})=>{let t=w(e);return a`
      ${g.exact(0,1439)(t.md)} // 0-1439px
      ${g.exact(1440,1919)(t.lg)} // 1440-1919px
      ${g.exact(1920,1e5)(t.xl)} // 1920px+
    `}}
  ${({$css:e})=>e}
`,E=o(ae)`
  overflow: hidden;
  margin-top: 8px;

  &:empty {
    margin-top: 0;
  }

  &:has(.${S.selfSpacedTopSlot}) {
    margin-top: 0;
  }
`,D=o.div`
  overflow: hidden;
  padding-top: 8px;
`,O=o.div`
  position: relative;
  flex: 1;
  min-height: 30px;
  margin-top: 8px;
  overflow-y: ${({scrollable:e})=>e?`auto`:`visible`};
`})))()}var A;function j(){return(j=e((()=>{i(),C(),A=o.div`
  position: absolute;
  top: ${({$offset:e})=>e}px;
  right: ${({$offset:e})=>e}px;

  // Если рядом (сиблинг, в т.ч. вложенный) виджет с заполненным rightSlot —
  // поднимаем top на 4px (12 -> 16). right не меняется. Работает при общем DOM.
  .${S.hasRightSlot} ~ &,
  &:has(~ .${S.hasRightSlot}),
  &:has(~ * .${S.hasRightSlot}) {
    top: ${({$offset:e})=>e+4}px;
  }
`})))()}var M,N,P;function F(){return(F=e((()=>{c(),l(),p(),M=t(n(),1),j(),N=r(),P=(0,M.forwardRef)(({dropdownProps:e,iconSize:t,iconOrientation:n=`vertical`,view:r=`default`,size:i=`m`,absolute:a=!1,absoluteOffset:o=12,style:s,...c},l)=>{let u=n===`vertical`?ce:ue,d=(0,N.jsx)(re,{ref:l,view:r,size:i,style:s,...c,children:(0,N.jsx)(u,{size:t??`s`})}),f=e?(0,N.jsx)(ne,{...e,children:d}):d;return a?(0,N.jsx)(A,{$offset:o,children:f}):f}),P.displayName=`AnalyticalWidgetIconButtonDots`})))()}var I,L;function R(){return(R=e((()=>{se(),u(),i(),I=o(d)`
  max-height: 20px;
  max-width: 180px;
  border-radius: 12px;
  padding-inline: 8px;
`,L=o(ie)`
  --analytical-widget-chips-gap: 4px;
  gap: var(--analytical-widget-chips-gap);
  padding-top: 8px;
`})))()}var xe,z,B;function V(){return(V=e((()=>{ye(),v(),xe=t(n(),1),C(),R(),z=r(),B=({chips:e,commonView:t=`default`,commonSize:n=`xs`,opened:r=!1,...i})=>{let a=he(r,300,!1),o=(0,xe.useRef)(e);e.length>0&&(o.current=e);let s=e.length>0?e:o.current;return(0,z.jsx)(`div`,{className:S.selfSpacedTopSlot,children:(0,z.jsx)(be,{isOpen:a,unMountOnClose:!0,children:(0,z.jsx)(L,{view:t,size:n,isCommonChipStyles:!1,...i,children:s.map(({key:e,view:t,...n},r)=>(0,z.jsx)(I,{size:`xs`,appearance:`transparent`,...n},e??`${n?.name}-${r}`))})})})}})))()}var H,U,W,G,K,Se,Ce,we,Te,Ee,q;function J(){return(J=e((()=>{s(),ge(),_e(),m(),me(),i(),C(),H=()=>a(pe.bodyMBold),U=()=>a(pe.bodyM),W=o.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  // Резерв под кнопку-троеточие (абсолютное позиционирование), ширина 24px
  padding-right: 24px;

  // Стили для popover возле иконки информации
  & .popover-wrapper:has(.${S.popoverInfo}) {
    display: flex;
    flex-shrink: 0;
    height: 100%;
    align-items: center;
    transition: none;
  }
`,G=o.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-width: 0;
  gap: 2px;
  min-height: 32px;
  // 16px до правой части (rightSlot: табы/селекты/кастом). Держим через margin,
  // чтобы зазор не схлопывался при длинном тайтле.
  margin-right: 16px;
`,K=o.div`
  margin: 0;
  display: flex;
  align-items: center;
  flex-shrink: 1;
  min-width: 0;
`,o.p`
  margin: 0;
  white-space: 'nowrap';
  overflow: 'hidden';
  text-overflow: 'ellipsis';
  ${()=>H()};
  color: ${()=>h.textPrimary};
`,Se=o(y)`
  display: flex;
  flex-shrink: 1;
  align-items: center;
  min-width: 0;
  margin-right: 4px;
`,Ce=o(y)`
  display: flex;
  flex-shrink: 1;
  align-items: center;
  min-width: 0;
  margin-right: 4px;
`,we=o.p`
  flex-shrink: 0;
  margin: 0;
  margin-right: 4px;
  white-space: 'nowrap';
  overflow: 'hidden';
  text-overflow: 'ellipsis';
  ${()=>U()}
  color: ${()=>h.textTertiary};
  text-transform: uppercase;
`,Te=o.div.attrs({className:S.headerActions})`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;

  opacity: 0;
  transition: opacity 0.3s ease;
`,o.p`
  ${()=>U()}
  flex-shrink: 1;
  margin: 0;
  min-width: 0;

  color: ${()=>h.textSecondary};
`,o(ve)`
  color: ${()=>h.textSecondary};
`,Ee=o(te)`
  display: flex;
  min-width: 0;
  flex-shrink: 1;
`,o(y)`
  flex-shrink: 1;
  margin: 0;
  min-width: 0;
`,q=o.div`
  align-self: start;
  flex-shrink: 0;
`})))()}var De,Y;function Oe(){return(Oe=e((()=>{m(),J(),De=r(),Y=({title:e,titleTooltipProps:t})=>typeof e==`string`?(0,De.jsx)(Se,{tooltipText:e,tooltipProps:{placement:`top`,...t},variant:`BodyM`,bold:!0,style:{color:h.textPrimary,wordBreak:`normal`},lines:1,children:e}):e??null})))()}var X,ke;function Ae(){return(Ae=e((()=>{ee(),p(),m(),v(),C(),J(),Oe(),X=r(),ke=({title:e,titleTooltipProps:t,badge:n,badgeStyles:r,subtitle:i,subtitleTooltipProps:a,infoTooltipText:o,infoTooltipProps:s,rightSlot:c,className:l,titleLinkProps:u})=>(0,X.jsxs)(W,{className:_(S.header,l),children:[(0,X.jsxs)(G,{children:[(0,X.jsxs)(K,{children:[e&&u?(0,X.jsx)(Ee,{underline:`none`,...u,children:(0,X.jsx)(Y,{title:e,titleTooltipProps:t})}):(0,X.jsx)(Y,{title:e,titleTooltipProps:t}),n&&(0,X.jsx)(we,{style:r,children:n}),o&&(0,X.jsx)(Te,{children:(0,X.jsx)(f,{trigger:`hover`,placement:`top`,text:o,target:(0,X.jsx)(le,{size:`xs`,style:{cursor:`pointer`,color:h.textSecondary}}),className:_(S.popoverInfo),...s})})]}),i&&(typeof i==`string`?(0,X.jsx)(Ce,{variant:`BodyXS`,tooltipText:i,style:{color:h.textSecondary,wordBreak:`normal`},tooltipProps:{placement:`top`,...a},lines:1,children:i}):i)]}),c&&(0,X.jsx)(q,{children:c})]})})))()}var je,Z,Q;function $(){return($=e((()=>{v(),je=n(),C(),k(),F(),de(),V(),Ae(),Z=r(),Q=({size:e=`l`,scrollable:t=!0,headerSlot:n,topSlot:r,middleSlot:i,contentSlot:a,classes:o,$css:s})=>{let c=x[e],l=(0,je.isValidElement)(n)&&!!n.props.rightSlot;return(0,Z.jsxs)(T,{$size:e,$css:s,className:_(S.root,l?S.hasRightSlot:void 0,o?.root),children:[(0,Z.jsx)(`div`,{style:{minHeight:`32px`},children:n}),c.topSlot&&r||c.middleSlot&&i?(0,Z.jsxs)(`div`,{children:[c.topSlot&&r&&(0,Z.jsx)(E,{className:_(S.topSlot,o?.topSlot),children:r}),c.middleSlot&&i&&(0,Z.jsx)(D,{className:_(S.middleSlot,o?.middleSlot),children:i})]}):null,(0,Z.jsx)(O,{scrollable:t,className:_(S.contentSlot,o?.contentSlot),children:a})]})},Q.Header=ke,Q.FilterIconButton=fe,Q.DotsIconButton=P,Q.Chips=B})))()}export{C as i,$ as n,S as r,Q as t};