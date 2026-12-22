import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,n as a,o}from"./styled-components-CMV6qvmi.js";import{C as s,g as c,h as l,w as u}from"./@sddsjs/sdds_finai-fVx-tUR3.js";import{Ii as d,Li as f,Mi as ee,Mr as te,Ni as ne,Nr as re,c as ie,di as ae,fi as oe,qr as se,s as ce,ui as le}from"./@salutejs/sdds-finai-DtjNvnZB.js";import{GO as ue,ZP as de,tF as fe}from"./@salutejs/plasma-icons-D48lM5xF.js";import{n as pe}from"./icons-BFePHojy.js";import{r as me,t as he}from"./IconButton-CbiwVysc.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{L as p,W as ge,p as m,qt as h}from"./utils-BVC6wK-E.js";import{o as _e,r as ve,s as ye,t as g}from"./Typography-C0aJXUe1.js";import{i as be,r as xe}from"./Tooltip-5WVuFt4k.js";import{n as Se,t as Ce}from"./Collapse-cuwbVSJ9.js";var _,v,y;function b(){return(b=e((()=>{_={l:{xl:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`512px`,padding:`12px`,borderRadius:`16px`},lg:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`512px`,padding:`12px`,borderRadius:`16px`},md:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`512px`,padding:`12px`,borderRadius:`16px`}},m:{xl:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`},lg:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`},md:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`}},s:{xl:{minWidth:`216px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`},lg:{minWidth:`216px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`},md:{minWidth:`216px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`}}},v={l:{topSlot:!0,middleSlot:!0},m:{topSlot:!0,middleSlot:!1},s:{topSlot:!0,middleSlot:!1}},y={root:`analytical-widget`,header:`analytical-widget__header`,popoverInfo:`analytical-widget__popover-info`,topSlot:`analytical-widget__top-slot`,middleSlot:`analytical-widget__middle-slot`,contentSlot:`analytical-widget__content`,headerActions:`analytical-widget__header-actions`,selfSpacedTopSlot:`analytical-widget__self-spaced-top-slot`,hasRightSlot:`analytical-widget--has-right-slot`}})))()}var x,S,C,w,T;function E(){return(E=e((()=>{le(),u(),m(),i(),b(),x=e=>{let t=_[e];return{xl:`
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
    `}},S=o.article`
  --analytical-widget-bg: ${s.surfaceSolidCard};

  display: flex;
  flex-direction: column;

  box-sizing: border-box;

  background: var(--analytical-widget-bg);

  &:hover {
    .${y.headerActions} {
      opacity: 1;
    }
  }

  ${({$size:e})=>{let t=x(e);return a`
      ${h.exact(0,1439)(t.md)} // 0-1439px
      ${h.exact(1440,1919)(t.lg)} // 1440-1919px
      ${h.exact(1920,1e5)(t.xl)} // 1920px+
    `}}
  ${({$css:e})=>e}
`,C=o(se)`
  overflow: hidden;
  margin-top: 8px;

  &:empty {
    margin-top: 0;
  }

  &:has(.${y.selfSpacedTopSlot}) {
    margin-top: 0;
  }
`,w=o.div`
  overflow: hidden;
  padding-top: 8px;
`,T=o.div`
  position: relative;
  flex: 1;
  min-height: 30px;
  margin-top: 8px;
  overflow-y: ${({scrollable:e})=>e?`auto`:`visible`};
`})))()}var D;function O(){return(O=e((()=>{i(),b(),D=o.div`
  position: absolute;
  top: ${({$offset:e})=>e}px;
  right: ${({$offset:e})=>e}px;

  // Если рядом (сиблинг, в т.ч. вложенный) виджет с заполненным rightSlot —
  // поднимаем top на 4px (12 -> 16). right не меняется. Работает при общем DOM.
  .${y.hasRightSlot} ~ &,
  &:has(~ .${y.hasRightSlot}),
  &:has(~ * .${y.hasRightSlot}) {
    top: ${({$offset:e})=>e+4}px;
  }
`})))()}var k,A,j;function M(){return(M=e((()=>{oe(),ie(),pe(),k=t(n(),1),O(),A=r(),j=(0,k.forwardRef)(({dropdownProps:e,iconSize:t,iconOrientation:n=`vertical`,view:r=`default`,size:i=`m`,absolute:a=!1,absoluteOffset:o=12,style:s,...c},l)=>{let u=n===`vertical`?de:fe,d=(0,A.jsx)(ce,{ref:l,view:r,size:i,style:s,...c,children:(0,A.jsx)(u,{size:t??`s`})}),f=e?(0,A.jsx)(ae,{...e,children:d}):d;return a?(0,A.jsx)(D,{$offset:o,children:f}):f}),j.displayName=`AnalyticalWidgetIconButtonDots`})))()}var we,N;function P(){return(P=e((()=>{f(),ne(),i(),we=o(d)`
  max-height: 20px;
  max-width: 180px;
  border-radius: 12px;
  padding-inline: 8px;
`,N=o(ee)`
  --analytical-widget-chips-gap: 4px;
  gap: var(--analytical-widget-chips-gap);
  padding-top: 8px;
`})))()}var F,I,L;function R(){return(R=e((()=>{Se(),m(),F=t(n(),1),b(),P(),I=r(),L=({chips:e,commonView:t=`default`,commonSize:n=`xs`,opened:r=!1,...i})=>{let a=ge(r,300,!1),o=(0,F.useRef)(e);e.length>0&&(o.current=e);let s=e.length>0?e:o.current;return(0,I.jsx)(`div`,{className:y.selfSpacedTopSlot,children:(0,I.jsx)(Ce,{isOpen:a,unMountOnClose:!0,children:(0,I.jsx)(N,{view:t,size:n,isCommonChipStyles:!1,...i,children:s.map(({key:e,view:t,...n},r)=>(0,I.jsx)(we,{size:`xs`,appearance:`transparent`,...n},e??`${n?.name}-${r}`))})})})}})))()}var z,B,V,H,U,W,G,K,Te,Ee,q;function J(){return(J=e((()=>{re(),ye(),ve(),u(),c(),i(),b(),z=()=>a(l.bodyMBold),B=()=>a(l.bodyM),V=o.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  // Резерв под кнопку-троеточие (абсолютное позиционирование), ширина 24px
  padding-right: 24px;

  // Стили для popover возле иконки информации
  & .popover-wrapper:has(.${y.popoverInfo}) {
    display: flex;
    flex-shrink: 0;
    height: 100%;
    align-items: center;
    transition: none;
  }
`,H=o.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-width: 0;
  gap: 2px;
  min-height: 32px;
  // 16px до правой части (rightSlot: табы/селекты/кастом). Держим через margin,
  // чтобы зазор не схлопывался при длинном тайтле.
  margin-right: 16px;
`,U=o.div`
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
  ${()=>z()};
  color: ${()=>s.textPrimary};
`,W=o(g)`
  display: flex;
  flex-shrink: 1;
  align-items: center;
  min-width: 0;
  margin-right: 4px;
`,G=o(g)`
  display: flex;
  flex-shrink: 1;
  align-items: center;
  min-width: 0;
  margin-right: 4px;
`,K=o.p`
  flex-shrink: 0;
  margin: 0;
  margin-right: 4px;
  white-space: 'nowrap';
  overflow: 'hidden';
  text-overflow: 'ellipsis';
  ${()=>B()}
  color: ${()=>s.textTertiary};
  text-transform: uppercase;
`,Te=o.div.attrs({className:y.headerActions})`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;

  opacity: 0;
  transition: opacity 0.3s ease;
`,o.p`
  ${()=>B()}
  flex-shrink: 1;
  margin: 0;
  min-width: 0;

  color: ${()=>s.textSecondary};
`,o(_e)`
  color: ${()=>s.textSecondary};
`,Ee=o(te)`
  display: flex;
  min-width: 0;
  flex-shrink: 1;
`,o(g)`
  flex-shrink: 1;
  margin: 0;
  min-width: 0;
`,q=o.div`
  align-self: start;
  flex-shrink: 0;
`})))()}var De,Y;function Oe(){return(Oe=e((()=>{u(),J(),De=r(),Y=({title:e,titleTooltipProps:t})=>typeof e==`string`?(0,De.jsx)(W,{tooltipText:e,tooltipProps:{placement:`top`,...t},variant:`BodyM`,bold:!0,style:{color:s.textPrimary,wordBreak:`normal`},lines:1,children:e}):e??null})))()}var X,ke;function Ae(){return(Ae=e((()=>{be(),pe(),u(),m(),b(),J(),Oe(),X=r(),ke=({title:e,titleTooltipProps:t,badge:n,badgeStyles:r,subtitle:i,subtitleTooltipProps:a,infoTooltipText:o,infoTooltipProps:c,rightSlot:l,className:u,titleLinkProps:d})=>(0,X.jsxs)(V,{className:p(y.header,u),children:[(0,X.jsxs)(H,{children:[(0,X.jsxs)(U,{children:[e&&d?(0,X.jsx)(Ee,{underline:`none`,...d,children:(0,X.jsx)(Y,{title:e,titleTooltipProps:t})}):(0,X.jsx)(Y,{title:e,titleTooltipProps:t}),n&&(0,X.jsx)(K,{style:r,children:n}),o&&(0,X.jsx)(Te,{children:(0,X.jsx)(xe,{trigger:`hover`,placement:`top`,text:o,target:(0,X.jsx)(ue,{size:`xs`,style:{cursor:`pointer`,color:s.textSecondary}}),className:p(y.popoverInfo),...c})})]}),i&&(typeof i==`string`?(0,X.jsx)(G,{variant:`BodyXS`,tooltipText:i,style:{color:s.textSecondary,wordBreak:`normal`},tooltipProps:{placement:`top`,...a},lines:1,children:i}):i)]}),l&&(0,X.jsx)(q,{children:l})]})})))()}var je,Z,Q;function $(){return($=e((()=>{m(),je=n(),b(),E(),M(),me(),R(),Ae(),Z=r(),Q=({size:e=`l`,scrollable:t=!0,headerSlot:n,topSlot:r,middleSlot:i,contentSlot:a,classes:o,$css:s})=>{let c=v[e],l=(0,je.isValidElement)(n)&&!!n.props.rightSlot;return(0,Z.jsxs)(S,{$size:e,$css:s,className:p(y.root,l?y.hasRightSlot:void 0,o?.root),children:[(0,Z.jsx)(`div`,{style:{minHeight:`32px`},children:n}),c.topSlot&&r||c.middleSlot&&i?(0,Z.jsxs)(`div`,{children:[c.topSlot&&r&&(0,Z.jsx)(C,{className:p(y.topSlot,o?.topSlot),children:r}),c.middleSlot&&i&&(0,Z.jsx)(w,{className:p(y.middleSlot,o?.middleSlot),children:i})]}):null,(0,Z.jsx)(T,{scrollable:t,className:p(y.contentSlot,o?.contentSlot),children:a})]})},Q.Header=ke,Q.FilterIconButton=he,Q.DotsIconButton=j,Q.Chips=L})))()}export{b as i,$ as n,y as r,Q as t};