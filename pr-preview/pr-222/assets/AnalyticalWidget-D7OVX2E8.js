import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,n as a,o}from"./styled-components-BBlIHyYd.js";import{C as s,E as c,T as l,w as u}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{An as d,Hn as f,Un as p,Vn as ee,Wn as te,a as ne,an as re,at as ie,in as ae,jn as oe,kn as se,o as ce,ot as le,pn as ue}from"./@salutejs/sdds-finai-B3psDhW-.js";import{hP as de,pO as fe,yP as pe}from"./@salutejs/plasma-icons-Cfd541fI.js";import{n as me}from"./icons-DWX4duZ3.js";import{r as he,t as ge}from"./IconButton-BMx3efhl.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{M as m,c as h,z as _e,zt as g}from"./utils-B78rGgkx.js";import{i as ve,n as ye,r as be,t as _}from"./Typography-BvlA_Qv2.js";import{n as xe,t as Se}from"./Collapse-CblmB0JV.js";var v,y,b;function x(){return(x=e((()=>{v={l:{xl:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`512px`,padding:`12px`,borderRadius:`16px`},lg:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`512px`,padding:`12px`,borderRadius:`16px`},md:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`512px`,padding:`12px`,borderRadius:`16px`}},m:{xl:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`},lg:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`},md:{minWidth:`448px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`}},s:{xl:{minWidth:`216px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`},lg:{minWidth:`216px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`},md:{minWidth:`216px`,maxWidth:`unset`,width:`100%`,minHeight:`248px`,padding:`12px`,borderRadius:`16px`}}},y={l:{topSlot:!0,middleSlot:!0},m:{topSlot:!0,middleSlot:!1},s:{topSlot:!0,middleSlot:!1}},b={root:`analytical-widget`,header:`analytical-widget__header`,popoverInfo:`analytical-widget__popover-info`,topSlot:`analytical-widget__top-slot`,middleSlot:`analytical-widget__middle-slot`,contentSlot:`analytical-widget__content`,headerActions:`analytical-widget__header-actions`,selfSpacedTopSlot:`analytical-widget__self-spaced-top-slot`,hasRightSlot:`analytical-widget--has-right-slot`}})))()}var S,C,w,T,E;function D(){return(D=e((()=>{se(),c(),h(),i(),x(),S=e=>{let t=v[e];return{xl:`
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
    `}},C=o.article`
  --analytical-widget-bg: ${l.surfaceSolidCard};

  display: flex;
  flex-direction: column;

  box-sizing: border-box;

  background: var(--analytical-widget-bg);

  &:hover {
    .${b.headerActions} {
      opacity: 1;
    }
  }

  ${({$size:e})=>{let t=S(e);return a`
      ${g.exact(0,1439)(t.md)} // 0-1439px
      ${g.exact(1440,1919)(t.lg)} // 1440-1919px
      ${g.exact(1920,1e5)(t.xl)} // 1920px+
    `}}
  ${({$css:e})=>e}
`,w=o(ue)`
  overflow: hidden;
  margin-top: 8px;

  &:empty {
    margin-top: 0;
  }

  &:has(.${b.selfSpacedTopSlot}) {
    margin-top: 0;
  }
`,T=o.div`
  overflow: hidden;
  padding-top: 8px;
`,E=o.div`
  position: relative;
  flex: 1;
  min-height: 30px;
  margin-top: 8px;
  overflow-y: ${({scrollable:e})=>e?`auto`:`visible`};
`})))()}var O;function k(){return(k=e((()=>{i(),x(),O=o.div`
  position: absolute;
  top: ${({$offset:e})=>e}px;
  right: ${({$offset:e})=>e}px;

  // Если рядом (сиблинг, в т.ч. вложенный) виджет с заполненным rightSlot —
  // поднимаем top на 4px (12 -> 16). right не меняется. Работает при общем DOM.
  .${b.hasRightSlot} ~ &,
  &:has(~ .${b.hasRightSlot}),
  &:has(~ * .${b.hasRightSlot}) {
    top: ${({$offset:e})=>e+4}px;
  }
`})))()}var A,j,M;function N(){return(N=e((()=>{oe(),ce(),me(),A=t(n(),1),k(),j=r(),M=(0,A.forwardRef)(({dropdownProps:e,iconSize:t,iconOrientation:n=`vertical`,view:r=`default`,size:i=`m`,absolute:a=!1,absoluteOffset:o=12,style:s,...c},l)=>{let u=n===`vertical`?de:pe,f=(0,j.jsx)(ne,{ref:l,view:r,size:i,style:s,...c,children:(0,j.jsx)(u,{size:t??`s`})}),p=e?(0,j.jsx)(d,{...e,children:f}):f;return a?(0,j.jsx)(O,{$offset:o,children:p}):p}),M.displayName=`AnalyticalWidgetIconButtonDots`})))()}var P,F;function I(){return(I=e((()=>{te(),f(),i(),P=o(p)`
  max-height: 20px;
  max-width: 180px;
  border-radius: 12px;
  padding-inline: 8px;
`,F=o(ee)`
  --analytical-widget-chips-gap: 4px;
  gap: var(--analytical-widget-chips-gap);
  padding-top: 8px;
`})))()}var L,R,Ce;function z(){return(z=e((()=>{xe(),h(),L=t(n(),1),x(),I(),R=r(),Ce=({chips:e,commonView:t=`default`,commonSize:n=`xs`,opened:r=!1,...i})=>{let a=_e(r,300,!1),o=(0,L.useRef)(e);e.length>0&&(o.current=e);let s=e.length>0?e:o.current;return(0,R.jsx)(`div`,{className:b.selfSpacedTopSlot,children:(0,R.jsx)(Se,{isOpen:a,unMountOnClose:!0,children:(0,R.jsx)(F,{view:t,size:n,isCommonChipStyles:!1,...i,children:s.map(({key:e,view:t,...n},r)=>(0,L.createElement)(P,{size:`xs`,appearance:`transparent`,...n,key:e??`${n?.name}-${r}`}))})})})}})))()}var B,V,H,U,W,G,K,we,Te,Ee,q;function J(){return(J=e((()=>{re(),ve(),ye(),c(),u(),i(),x(),B=()=>a(s.bodyMBold),V=()=>a(s.bodyM),H=o.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  // Резерв под кнопку-троеточие (абсолютное позиционирование), ширина 24px
  padding-right: 24px;

  // Стили для popover возле иконки информации
  & .popover-wrapper:has(.${b.popoverInfo}) {
    display: flex;
    flex-shrink: 0;
    height: 100%;
    align-items: center;
    transition: none;
  }
`,U=o.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-width: 0;
  gap: 2px;
  min-height: 32px;
  // 16px до правой части (rightSlot: табы/селекты/кастом). Держим через margin,
  // чтобы зазор не схлопывался при длинном тайтле.
  margin-right: 16px;
`,W=o.div`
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
  ${()=>B()};
  color: ${()=>l.textPrimary};
`,G=o(_)`
  display: flex;
  flex-shrink: 1;
  align-items: center;
  min-width: 0;
  margin-right: 4px;
`,K=o(_)`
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
  ${()=>V()}
  color: ${()=>l.textTertiary};
  text-transform: uppercase;
`,Te=o.div.attrs({className:b.headerActions})`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;

  opacity: 0;
  transition: opacity 0.3s ease;
`,o.p`
  ${()=>V()}
  flex-shrink: 1;
  margin: 0;
  min-width: 0;

  color: ${()=>l.textSecondary};
`,o(be)`
  color: ${()=>l.textSecondary};
`,Ee=o(ae)`
  display: flex;
  min-width: 0;
  flex-shrink: 1;
`,o(_)`
  flex-shrink: 1;
  margin: 0;
  min-width: 0;
`,q=o.div`
  align-self: start;
  flex-shrink: 0;
`})))()}var De,Y;function Oe(){return(Oe=e((()=>{c(),J(),De=r(),Y=({title:e,titleTooltipProps:t})=>typeof e==`string`?(0,De.jsx)(G,{tooltipText:e,tooltipProps:{placement:`top`,...t},variant:`BodyM`,bold:!0,style:{color:l.textPrimary,wordBreak:`normal`},lines:1,children:e}):e??null})))()}var X,ke;function Ae(){return(Ae=e((()=>{le(),me(),c(),h(),x(),J(),Oe(),X=r(),ke=({title:e,titleTooltipProps:t,badge:n,badgeStyles:r,subtitle:i,subtitleTooltipProps:a,infoTooltipText:o,infoTooltipProps:s,rightSlot:c,className:u,titleLinkProps:d})=>(0,X.jsxs)(H,{className:m(b.header,u),children:[(0,X.jsxs)(U,{children:[(0,X.jsxs)(W,{children:[e&&d?(0,X.jsx)(Ee,{underline:`none`,...d,children:(0,X.jsx)(Y,{title:e,titleTooltipProps:t})}):(0,X.jsx)(Y,{title:e,titleTooltipProps:t}),n&&(0,X.jsx)(we,{style:r,children:n}),o&&(0,X.jsx)(Te,{children:(0,X.jsx)(ie,{trigger:`hover`,placement:`top`,text:o,target:(0,X.jsx)(fe,{size:`xs`,style:{cursor:`pointer`,color:l.textSecondary}}),className:m(b.popoverInfo),...s})})]}),i&&(typeof i==`string`?(0,X.jsx)(K,{variant:`BodyXS`,tooltipText:i,style:{color:l.textSecondary,wordBreak:`normal`},tooltipProps:{placement:`top`,...a},lines:1,children:i}):i)]}),c&&(0,X.jsx)(q,{children:c})]})})))()}var je,Z,Q;function $(){return($=e((()=>{h(),je=n(),x(),D(),N(),he(),z(),Ae(),Z=r(),Q=({size:e=`l`,scrollable:t=!0,headerSlot:n,topSlot:r,middleSlot:i,contentSlot:a,classes:o,$css:s})=>{let c=y[e],l=(0,je.isValidElement)(n)&&!!n.props.rightSlot;return(0,Z.jsxs)(C,{$size:e,$css:s,className:m(b.root,l?b.hasRightSlot:void 0,o?.root),children:[(0,Z.jsx)(`div`,{style:{minHeight:`32px`},children:n}),c.topSlot&&r||c.middleSlot&&i?(0,Z.jsxs)(`div`,{children:[c.topSlot&&r&&(0,Z.jsx)(w,{className:m(b.topSlot,o?.topSlot),children:r}),c.middleSlot&&i&&(0,Z.jsx)(T,{className:m(b.middleSlot,o?.middleSlot),children:i})]}):null,(0,Z.jsx)(E,{scrollable:t,className:m(b.contentSlot,o?.contentSlot),children:a})]})},Q.Header=ke,Q.FilterIconButton=ge,Q.DotsIconButton=M,Q.Chips=Ce})))()}export{x as i,$ as n,b as r,Q as t};