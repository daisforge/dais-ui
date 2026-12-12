import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./preload-helper-ZSoA5nI7.js";import{n as a,t as o}from"./react-Gwvb4P4p.js";import{Au as s,Fo as c,Po as l}from"./vendor-B0eZlUT-.js";import{a as u,i as d,n as f,o as p}from"./styled-components-CP4U3poo.js";import{C as m,E as h,T as g,_,b as v,g as y,h as b,v as x,w as S,y as C}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{An as w,At as T,Dn as E,Gn as D,Ht as O,Kn as k,N as ee,P as A,Ut as j,_ as te,_r as ne,at as re,bt as ie,cn as ae,dn as M,dr as oe,gr as N,hn as se,ir as ce,jn as P,jt as le,kn as ue,ln as de,mn as fe,ot as pe,rr as me,un as he,ur as ge,v as _e,vt as ve,xt as ye,yt as be}from"./@salutejs/sdds-finai-D-dERdoI.js";import{$I as xe,$P as Se,$V as Ce,Cb as we,Dd as Te,Gj as Ee,Ln as De,NV as Oe,Nn as ke,R6 as Ae,TO as je,UP as Me,YP as Ne,_b as Pe,aP as Fe,ac as Ie,ag as Le,j$ as Re,jd as ze,kD as Be,kF as Ve,lR as He,lg as Ue,qj as We,rL as Ge,rg as Ke,sH as qe,sL as Je,sf as Ye,tF as Xe,yH as Ze,yb as Qe,z$ as $e,zP as et}from"./@salutejs/plasma-icons-BP_VGhwK.js";import{n as F}from"./icons-C3MAYLVt.js";import{f as tt,i as nt,n as rt,o as it,r as at,t as ot}from"./constants-CxkdQyal.js";import"./border-C4YDvKZV.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import"./spacing-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{Bt as st,J as ct,L as lt,Lt as ut,P as dt,W as ft,Z as pt,_ as mt,_t as ht,d as gt,f as _t,gt as vt,i as yt,p as bt,r as xt,tt as St,vt as Ct,xt as wt,y as Tt,z as Et}from"./utils-CW2Q-F-R.js";import{n as I,t as L}from"./Box-BqAZ9lNN.js";import{d as Dt,f as Ot,n as kt,t as At}from"./MassActions-DsHXoyX8.js";import{n as jt,t as Mt}from"./Combobox-CBv5TGlm.js";import{a as Nt,i as Pt,o as Ft,s as It}from"./TableTabs-Clq923iK.js";import{c as Lt,n as Rt,s as zt,t as Bt}from"./Typography-DnlQtd-M.js";import{n as Vt,r as Ht}from"./TableStateColors-nPSJ7Kz8.js";import{n as Ut,t as Wt}from"./Collapse-xWSr-S0r.js";import{n as Gt,t as Kt}from"./sharedUiAnimatedCounter-BOCeQlQq.js";import{i as qt,n as Jt,r as Yt,t as Xt}from"./TextField-DNKIWBjt.js";import{n as Zt,t as Qt}from"./NumberFormat-IkLFfJ6k.js";import{n as $t,t as en}from"./EmptyState-DgMt9Z2d.js";import{t as tn}from"./sharedUtilsDebug-3zcnAZOg.js";import{i as nn,r as rn}from"./ListOfFilters-CcrhUgSg.js";import{f as an,u as on}from"./FiltersActions-Cc7GGFwu.js";import{n as sn,t as cn}from"./PopoverBeta-WjgD4HDb.js";import{n as ln,t as un}from"./Switch-R07Qvg26.js";import{n as dn,t as fn}from"./react-data-grid-v_G2Iqf7.js";import{a as pn,i as mn,n as hn,r as gn,t as _n}from"./sharedUiSearch-B9NtCrpM.js";import{n as vn,t as yn}from"./Autocomplete-DOkZIAkD.js";import{t as bn}from"./lodash.isequal-D84wxlL-.js";var xn,Sn,Cn,wn,Tn,En;function Dn(){return(Dn=e((()=>{bt(),xn=t(a(),1),Sn=o(),Cn=(0,xn.createContext)(null),wn=e=>{let t=(0,xn.useContext)(Cn);if(!t)throw Error(`useTableResizeObserver must be used within TableResizeObserverProvider`);let n=(0,xn.useRef)(e);n.current=e,(0,xn.useEffect)(()=>t.subscribe(e=>{n.current(e)}),[t])},Tn=({children:e,element:t})=>{let n=(0,xn.useRef)(null),r=(0,xn.useRef)(new Set),i=(0,xn.useRef)(null),a=(0,xn.useRef)(null);(0,xn.useEffect)(()=>{if(n.current&&a.current!==t&&(n.current.disconnect(),n.current=null),!t){a.current=null;return}a.current=t,n.current=wt(e=>{let t=e[0];t&&(i.current=t.contentRect.width,r.current.forEach(t=>{try{t(e)}catch(e){console.error(`Error in resize observer callback:`,e)}}))}),n.current.observe(t);let e=t.getBoundingClientRect().width;if(e>0){i.current=e;let t=[{contentRect:{width:e,height:0}}];r.current.forEach(e=>{try{e(t)}catch(e){console.error(`Error in initial resize observer callback:`,e)}})}return()=>{n.current&&=(n.current.disconnect(),null),a.current=null}},[t]);let o=(0,xn.useCallback)(e=>(r.current.add(e),()=>{r.current.delete(e)}),[]),s=(0,xn.useCallback)(()=>i.current,[]),c=(0,xn.useMemo)(()=>({subscribe:o,getCurrentWidth:s}),[o,s]);return(0,Sn.jsx)(Cn.Provider,{value:c,children:e})},En=({children:e,refTableContainer:t})=>{let[n,r]=xn.useState(t?.current??null);return xn.useLayoutEffect(()=>{t?.current&&r(t.current)},[t]),(0,Sn.jsx)(Tn,{element:n,children:e})}})))()}var R,On,kn,An,jn,Mn,Nn,Pn,Fn,In,Ln,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn,Kn,qn,Jn,Yn,Xn;function z(){return(z=e((()=>{R=t(a(),1),Ot(),On=o(),Dn(),kn=(0,R.createContext)({rowSize:`big`}),An=()=>{let e=(0,R.useContext)(kn);if(!e)throw Error(`useRowContext must be used within a Provider`);return e},jn=(0,R.createContext)(null),Mn=(0,R.createContext)(null),Nn=()=>{let e=(0,R.useContext)(jn),t=(0,R.useContext)(Mn);if(e===void 0||t===void 0)throw Error(`useExpandedRowsContext must be used within a Provider`);return{expandedRowsIds:e,setExpandedRowsIds:t}},Pn=(0,R.createContext)({}),Fn=()=>{let e=(0,R.useContext)(Pn);if(!e)throw Error(`useHeaderContext must be used within a Provider`);return e},In=(0,R.createContext)(null),Ln=()=>{let e=(0,R.useContext)(In);if(!e)throw Error(`useContextMenu used outside Provider`);return e},Rn=(0,R.createContext)(null),zn=()=>{let e=(0,R.useContext)(Rn);if(!e)throw Error(`useSearchContext must be used within a Provider`);return e},Bn=(0,R.createContext)(null),Vn=()=>{let e=(0,R.useContext)(Bn);if(!e)throw Error(`useSidebar used outside Provider`);return e},Hn=(0,R.createContext)(null),Un=()=>{let e=(0,R.useContext)(Hn);if(!e)throw Error(`useTableCollapse used outside Provider`);return e},Wn=({children:e,headerCtxV:t,rowCtxV:n,expandedRowCtxV:r,searchCtxV:i,contextMenuCtxV:a,sideBarCtxV:o,tableCollapseCtxV:s,massActionsDropdown:c})=>(0,On.jsx)(Pn.Provider,{value:t,children:(0,On.jsx)(kn.Provider,{value:n,children:(0,On.jsx)(jn.Provider,{value:r[0],children:(0,On.jsx)(Mn.Provider,{value:r[1],children:(0,On.jsx)(Rn.Provider,{value:i,children:(0,On.jsx)(In.Provider,{value:a,children:(0,On.jsx)(Bn.Provider,{value:o,children:(0,On.jsx)(Hn.Provider,{value:s,children:(0,On.jsx)(Dt.Provider,{value:c,children:e})})})})})})})})}),Gn=(0,R.createContext)(null),Kn=()=>{let e=(0,R.useContext)(Gn);if(e===void 0)throw Error(`вне провайдера контекст - refTableContext`);return e},qn=(0,R.createContext)(null),Jn=()=>{let e=(0,R.useContext)(qn);if(e===void 0)throw Error(`вне провайдера контекст - refTableContext`);return e??void 0},Yn=(0,R.createContext)(null),Xn=()=>{let e=(0,R.useContext)(Yn);if(e===void 0)throw Error(`вне провайдера контекст - refTableContext`);return e??void 0}})))()}var Zn,Qn,$n,er,tr,nr;function rr(){return(rr=e((()=>{Zn={level:`level`,parent:`parent`},Qn={levels:1,changeableDisabledRow:!0,changeableOfRowWithoutCheckbox:!0},$n=`checkbox-row`,er=`checkbox-column-custom`,tr=`checbox-header-column-custom`,nr=`checbox-summary-column-custom`})))()}var B,ir,ar,or,sr,cr,lr,ur,dr,fr,pr;function mr(){return(mr=e((()=>{B={IS_HAVE:`SERVICE_IS_HAVE_DETAIL`,IS_HAVE_EXPANDED:`SERVICE_IS_HAVE_EXPANDED`,IS_DETAIL_PANEL_ROW:`SERVICE_IS_DETAIL_PANEL_ROW`,ROW_DATA:`SERVICE_ROW_DATA`,ROW_DETAIL_RENDER:`SERVICE_ROW_DETAIL_RENDER`,ROW_DETAIL_RENDER_EDITING:`SERVICE_ROW_DETAIL_RENDER_EDITING`,EXPAND_ICON_BUTTON_PROPS:`SERVICE_EXPAND_ICON_BUTTON_PROPS`,EXPAND_ICON_CLOSED:`SERVICE_EXPAND_ICON_CLOSED`,EXPAND_ICON_OPENED:`SERVICE_EXPAND_ICON_OPENED`,ROW_DETAIL_IS_EDITABLE:`SERVICE_ROW_DETAIL_IS_EDITABLE`},{IS_DETAIL_PANEL_ROW:ir,ROW_DATA:ar,ROW_DETAIL_RENDER:or}=B,sr={IS_DETAIL_PANEL_ROW:ir,ROW_DATA:ar,ROW_DETAIL_RENDER:or},{EXPAND_ICON_BUTTON_PROPS:cr,EXPAND_ICON_CLOSED:lr,EXPAND_ICON_OPENED:ur,IS_HAVE:dr,IS_HAVE_EXPANDED:fr}=B,pr={EXPAND_ICON_BUTTON_PROPS:cr,EXPAND_ICON_CLOSED:lr,EXPAND_ICON_OPENED:ur,IS_HAVE:dr,IS_HAVE_EXPANDED:fr}})))()}var hr,gr,_r,vr,yr,br,xr,Sr,Cr,wr,Tr,Er;function Dr(){return(Dr=e((()=>{rr(),mr(),hr=e=>!!e?.[B.IS_HAVE],gr=e=>!!e?.[B.IS_HAVE_EXPANDED],_r=e=>!!e?.[B.IS_DETAIL_PANEL_ROW],vr=(e,t,n)=>_r(e)&&!(n===`checkbox-row`?t===1:t===0)?{isEmptyCell:!0}:{isEmtpyCell:!1},yr=e=>e?.[B.ROW_DATA],br=e=>e?.[B.ROW_DETAIL_RENDER],xr=({indexZeroColKey:e,currIndex:t,arrOfCols:n})=>{let r=e===`checkbox-row`?t===1:t===0,i=e===`checkbox-row`?n.length-1:n.length;return r?i:0},Sr=(e,t)=>t?typeof t.detailHeight==`function`?t.detailHeight(e):t.detailHeight:200,Cr=e=>{Object.values(B).forEach(t=>{delete e[t]})},wr=({indexZeroColKey:e,currIndex:t,arr:n,columnColSpan:r})=>i=>i.type===`ROW`&&_r(i.row)?xr({indexZeroColKey:e,currIndex:t,arrOfCols:n}):r?.(i),Tr=(e,t)=>e?.[t===`closed`?B.EXPAND_ICON_CLOSED:B.EXPAND_ICON_OPENED],Er=e=>e?.[B.EXPAND_ICON_BUTTON_PROPS]})))()}var Or,kr,Ar;function jr(){return(jr=e((()=>{Or=`treeId`,kr=`subRows`,Ar={level:`level`,parent:`parent`,customProps:`customProps`}})))()}function Mr(e){return e?e.split(`.${kr}.`).length-1:0}function Nr(e){let t=e?.[Or];return{treeId:t,lvl:Mr(t)}}function Pr(e,t){return e?typeof e==`boolean`?e:e({keyText:t}):!1}var Fr,Ir,Lr,Rr;function zr(){return(zr=e((()=>{jr(),Fr=e=>e?.[Ar.level]!==void 0||e?.[Ar.customProps]!==void 0,Ir=e=>[Or].some(t=>e?.[t]!==void 0),Lr=e=>{[Or].forEach(t=>{delete e[t]})},Rr=e=>{Object.values(Ar).forEach(t=>{delete e[t]})}})))()}function Br(e){if(_r(e))return{...e.SERVICE_ROW_DATA};let t={...e};return Fr(t)&&Rr(t),Ir(t)&&Lr(t),hr(t)&&Cr(t),t}function Vr(){return(Vr=e((()=>{Dr(),zr()})))()}var Hr;function Ur(){return(Ur=e((()=>{Hr=(e,t)=>e===void 0?t:typeof e==`boolean`?[e,null]:e})))()}var Wr;function Gr(){return(Gr=e((()=>{Wr={tableSidebarFilterSearchBlock:`rdg-table-sidebar-filter-search`,tableSidebarFilterItem:`rdg-table-sidebar-filter-item`,tableSidebarFilterLabel:`rdg-table-sidebar-filter-label`,tableSidebarFilterControl:`rdg-table-sidebar-filter-control`}})))()}var Kr;function qr(){return(qr=e((()=>{Kr={TOGGLE_GROUP:`toggle-group`,RESET_GROUPS:`reset-groups`,CUSTOM_ITEM_SELECT:`custom-item-select`,CHANGE_ROW_SIZE:`change-row-size`,TOGGLE_SIDEBAR_TAB:`toggle-sidebar-tab`,CLOSE_SIDEBAR:`close-sidebar`,PIN_COLUMN:`pin-column`,UNPIN_COLUMN:`unpin-column`,HIDE_COLUMN:`hide-column`,SHOW_COLUMN:`show-column`}})))()}var Jr,Yr;function Xr(){return(Xr=e((()=>{Ht(),Jr={headerColor:{light:`#ECF6FC`,dark:`#071A26`,highContrastLight:`#CFE5F2`,betaCoreLight:`#EFF8FF`,highContrastDark:`#071A26`,betaCoreDark:Vt.bgHeader.betaCoreDark},editableCellColor:{light:`#FFF6E5`,dark:`#211807`,highContrastLight:`#F1DDB8`,betaCoreLight:`#FFF6E5`,highContrastDark:`#211807`,betaCoreDark:Vt.bgEditableCell.betaCoreDark},editableCellHoverColor:{light:`#FFF4E0`,dark:`#2A1F09`,highContrastLight:`#E8D4AD`,betaCoreLight:`#FFF4E0`,highContrastDark:`#2A1F09`,betaCoreDark:Vt.bgEditableCellHovered.betaCoreDark},editedSuccessfullyCellColor:{light:`#EDF8FF`,dark:`#0A1924`,highContrastLight:`#DAE8F1`,betaCoreLight:`#EDF8FF`,highContrastDark:`#0A1924`,betaCoreDark:Vt.editedSuccessfullyCellColor.betaCoreDark},editedSuccessfullyCellHoverColor:{light:`#E6F5FF`,dark:`#0C1E2C`,highContrastLight:`#D0E0ED`,betaCoreLight:`#E6F5FF`,highContrastDark:`#0C1E2C`,betaCoreDark:Vt.editedSuccessfullyCellHoverColor.betaCoreDark}},Yr=()=>{let e=Object.fromEntries(Object.keys(Jr).map(e=>[e,`--${e}`])),t=Object.keys(e).map(t=>[t,`var(${e[t]})`]);return{customColorTokensKeys:e,customColorTokens:Object.fromEntries(t),customColorGlobalVars:n=>t.map(([t])=>{let r=t;return`${e[r]}: ${Jr[r][n]};`}).join(`
`)}}})))()}var V,Zr,Qr,$r,ei,ti,H,ni,ri,ii,ai,oi,si,ci;function U(){return(U=e((()=>{S(),y(),Xr(),V={small:{rowHeight:41,cell:{"padding-block":`8px`,"padding-inline":`16px`},editorCell:{"padding-block":`0px`,"padding-inline":`0px`},input:`xs`,icon:`xs`,combobox:`xs`,checkboxOfCombobox:`s`,switch:`s`,font:()=>b.bodyS},medium:{rowHeight:49,cell:{"padding-block":`12px`,"padding-inline":`16px`},editorCell:{"padding-block":`0px`,"padding-inline":`0px`},input:`s`,icon:`s`,combobox:`s`,checkboxOfCombobox:`m`,switch:`s`,font:()=>b.bodyM},big:{rowHeight:57,cell:{"padding-block":`16px`,"padding-inline":`16px`},editorCell:{"padding-block":`0px`,"padding-inline":`0px`},input:`s`,icon:`m`,combobox:`s`,checkboxOfCombobox:`l`,switch:`l`,font:()=>b.bodyL}},{customColorTokensKeys:Zr,customColorTokens:Qr,customColorGlobalVars:$r}=Yr(),ei={...Zr,zIndexCell:`--zIndexCell`},ti={...Qr,zIndexCell:`var(${ei.zIndexCell})`},H={headerColor:ti.headerColor,rowHoverColor:m.surfaceSolidPrimary,textColor:m.textPrimary,headerTextColor:m.textSecondary,selectCellColor:m.textAccent,editableCellColor:ti.editableCellColor,editableCellHoverColor:ti.editableCellHoverColor,editedSuccessfullyCellColor:ti.editedSuccessfullyCellColor,editedSuccessfullyCellHoverColor:ti.editedSuccessfullyCellHoverColor,white:m.surfaceSolidCard,border:m.outlineSolidPrimary,red:m.outlineNegative},ni=.5,ri=`lvl-1-row`,ii=`detail-panel-row`,ai=`row-idx-`,oi=`${ai}0`,si={small:`200px`,medium:`240px`,big:`320px`},ci={small:`192px`,medium:`232px`,big:`232px`}})))()}var li;function ui(){return(ui=e((()=>{U(),li=ni})))()}var di;function fi(){return(fi=e((()=>{di={tableSidebarLayout:`rdg-table-sidebar-layout`,tableSidebarTableContainer:`rdg-table-sidebar-layout-table-container`,tableSidebarToggleIcon:`rdg-table-sidebar-layout__toggle-icon`,tableSidebarInner:`rdg-table-sidebar-layout__sidebar-inner`,tableSidebarContent:`rdg-table-sidebar-layout__sidebar-content`,tableSidebarToggleButton:`rdg-table-sidebar-layout__toggle-button`,tableSidebarCloseButton:`rdg-table-sidebar-layout__close-button`}})))()}var pi,mi,hi,gi,_i,vi,yi,bi,xi,Si,Ci,wi;function Ti(){return(Ti=e((()=>{I(),be(),ye(),S(),x(),u(),U(),ui(),fi(),pi=`all ${li}s ease`,mi=d`
  from {  opacity: 0; }
  to {  opacity: 1; }
`,hi=(e,t)=>f`
    border-radius: 0px ${e?8:0}px ${t?8:0}px 0px;
  `,gi=p(L)({height:`32px`,display:`flex`,alignItems:`center`,fontSize:`18px`,fontWeight:`600`,lineHeight:`28px`,letterSpacing:`0px`,gap:`16px`,minWidth:`0px`,marginRight:`16px`}),_i=p(L)`
  --table-sidebar-toggle-panel-width: 44px;
  display: flex;
  flex-direction: row-reverse;
  border: 1px solid ${()=>m.outlineSolidPrimary};
  border-left: none;
  box-sizing: border-box;

  overflow-x: hidden;
  transition: ${pi};
  will-change: width, min-width;
  background-color: ${()=>m.surfaceSolidCard};
  max-width: calc(
    ${({$contentWidth:e})=>e}px +
      var(--table-sidebar-toggle-panel-width)
  );

  & .${di.tableSidebarCloseButton} {
    width: 32px;
    aspect-ratio: 1 / 1;
    margin-left: auto;
  }

  ${({isOpen:e,$contentWidth:t})=>e?f`
          flex-grow: 1;
          width: calc(
            ${t}px + var(--table-sidebar-toggle-panel-width)
          );
          min-width: calc(
            ${t}px + var(--table-sidebar-toggle-panel-width)
          );
        `:f`
          width: var(--table-sidebar-toggle-panel-width);
          min-width: var(--table-sidebar-toggle-panel-width);
        `}
  ${({$borderRightTopRadiusRounded:e,$borderRightBottomRadiusRounded:t})=>hi(e,t)}
`,vi=p(L)`
  width: var(--table-sidebar-toggle-panel-width);
  min-width: var(--table-sidebar-toggle-panel-width);
  display: flex;
  flex-direction: column;
  align-items: center;
  border: none;
  border-left: 1px solid ${m.outlineSolidPrimary};

  background-color: ${m.surfaceSolidCard};
  padding: 0;
  margin-bottom: ${_.spacing8x};
  /* margin-top: ${_.spacing6x}; */
  margin-top: ${_.spacing8x};
  gap: ${_.spacing4x};

  & .${di.tableSidebarToggleButton} {
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: center;

    & .${di.tableSidebarToggleIcon} {
      transition: ${pi};
      transform: ${({isOpen:e})=>e?`scaleX(-1)`:``};
    }
  }
`,yi=p(L)`
  min-width: ${({isOpen:e,$contentWidth:t})=>e?`${t}px`:`0`};
  padding: ${_.spacing8x};
  flex-grow: 1;

  transition: ${pi};
  /* ширину схлопываем только после анимации закрытия, чтобы контент не дёргался */
  transition-delay: ${({isOpen:e})=>e?`0s`:`${li}s`};
  overflow-y: auto;

  & .${di.tableSidebarContent} {
    overflow: hidden;
    height: 100%;
    opacity: 0;
    ${({isOpen:e})=>e?f`
            visibility: visible;
            animation: ${mi};
            animation-delay: 0.1s;
            animation-duration: 0.3s;
            animation-fill-mode: forwards;
          `:f`
            /* контент прячем только ПОСЛЕ анимации закрытия,
               иначе он исчезает раньше, чем сайдбар схлопнется */
            opacity: 1;
            visibility: hidden;
            animation: none;
            transition: visibility 0s linear ${li}s;
          `}
  }

  ${({isOpen:e})=>e?`
        pointer-events: auto;
      `:`
        pointer-events: none;
      `}
`,bi=p.div`
  --table-sidebar-layout-header: 32px;
  --table-sidebar-layout-header-margin-bottom: 16px;
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
`,xi=p.div`
  height: var(--table-sidebar-layout-header);
  display: flex;
  align-items: center;
  margin-bottom: var(--table-sidebar-layout-header-margin-bottom);
`,Si=p.div`
  height: calc(
    100% - var(--table-sidebar-layout-header) - var(
        --table-sidebar-layout-header-margin-bottom
      )
  );
  display: flex;
  flex-direction: column;
`,Ci=p(ve)`
  width: var(--table-sidebar-toggle-panel-width, 44px);
  height: 40px;
  &&::after {
    left: -1px;
  }
`,wi=p(ie)`
  width: 100%;
  flex-direction: column;
  & > button {
    display: none;
  }
  & .tabs-clip-show-all {
    padding: 0;
  }
  &::after {
    width: 0;
  }
`})))()}var Ei,Di;function Oi(){return(Oi=e((()=>{M(),Rt(),F(),a(),z(),qr(),Ti(),fi(),Ei=o(),Di=({title:e,titleRightSlot:t,domMetadata:n,children:r})=>{let{toggle:i}=Vn();return(0,Ei.jsxs)(bi,{children:[(0,Ei.jsxs)(xi,{children:[(0,Ei.jsxs)(gi,{children:[(0,Ei.jsx)(Bt,{variant:`H4`,bold:!0,lines:1,tooltipText:e,tooltipProps:{placement:`top`},children:e}),t]}),(0,Ei.jsx)(`div`,{className:di.tableSidebarCloseButton,children:(0,Ei.jsx)(he,{onClick:e=>{i(),n?.onClick?.(e,{action:Kr.CLOSE_SIDEBAR})},size:`xs`,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,children:(0,Ei.jsx)(Oe,{size:`xs`})})})]}),(0,Ei.jsx)(Si,{children:r})]})}})))()}var ki;function Ai(){return(Ai=e((()=>{ki={recalculateWidth:`Table::recalculateWidth`}})))()}var ji,Mi;function Ni(){return(Ni=e((()=>{pe(),Ai(),z(),ji=o(),Mi=({children:e,...t})=>{let n=Xn();return(0,ji.jsx)(re,{trigger:`hover`,usePortal:!0,hasArrow:!0,frame:n,mouseEnterDelay:750,...t,children:e})}})))()}var Pi,Fi,Ii;function Li(){return(Li=e((()=>{Pi=t(a(),1),Ni(),Ai(),qr(),Ti(),Fi=o(),Ii=({tabs:e,activeTabId:t,onTabChange:n})=>(0,Fi.jsx)(wi,{view:`divider`,orientation:`vertical`,size:`xs`,children:e.filter(e=>e.showInSidebar).map(e=>(0,Fi.jsx)(Mi,{text:e.label,placement:`left`,trigger:`hover`,hasArrow:!0,mouseEnterDelay:750,children:(0,Fi.jsx)(Ci,{view:`divider`,orientation:`vertical`,size:`xs`,selected:e.id===t,tabIndex:0,contentLeft:(0,Pi.isValidElement)(e.icon)&&e.icon,onClick:t=>{n(e.id),e.domMetadata?.onClick?.(t,{action:Kr.TOGGLE_SIDEBAR_TAB,tabId:e.id})},style:{justifyContent:`center`},className:e.domMetadata?.className,...e.domMetadata?.dataAttributes},e.id)},`tooltip-${e.id}`))})})))()}var Ri,zi,Bi;function Vi(){return(Vi=e((()=>{Ri=t(a(),1),z(),Oi(),Li(),Ti(),fi(),zi=o(),Bi=({activeTabId:e,sidebarTabs:t,children:n,defaultActiveTabId:r,activeTabState:i,onActiveTabChange:a,$borderRightBottomRadiusRounded:o,$borderRightTopRadiusRounded:s})=>{let{isOpen:c,toggle:l,width:u}=Vn(),d=r&&t.some(e=>e.id===r&&e.showInSidebar)?r:null,[f,p]=(0,Ri.useState)(d??(c?e:null)),m=i?.[1],h=i?i[0]:f,g=e=>{m?m(e):p(e),a?.(e,e?t.find(t=>t.id===e):void 0)},_=e=>{g(e),c&&h!==e||l()};(0,Ri.useEffect)(()=>{let e=null;return!c&&h!==null&&(e=setTimeout(()=>{g(null)},300)),()=>{e&&clearTimeout(e)}},[c]),(0,Ri.useEffect)(()=>{!c&&h!==null&&g(null)},[]);let v=h?t.find(e=>e.id===h):null;return(0,zi.jsxs)(_i,{isOpen:c,$contentWidth:u,$borderRightTopRadiusRounded:s,$borderRightBottomRadiusRounded:o,children:[(0,zi.jsx)(vi,{isOpen:c,as:`div`,"aria-label":c?`Скрыть сайдбар`:`Показать сайдбар`,children:(0,zi.jsx)(Ii,{tabs:t,activeTabId:h,onTabChange:_})}),(0,zi.jsx)(yi,{isOpen:c,$contentWidth:u,children:(0,zi.jsx)(`div`,{className:di.tableSidebarContent,children:(0,zi.jsx)(Di,{title:v?.title??v?.label??``,titleRightSlot:v?.titleRightSlot,domMetadata:v?.domMetadata,children:v?.content||n})})},h)]})}})))()}var Hi;function Ui(){return(Ui=e((()=>{Hi={rootControlBlock:`rdg-control-block-container`,rightControlBlock:`rdg-control-block-right`,searchControlBlock:`rdg-control-block-search`,leftControlBlock:`rdg-control-block-left`}})))()}var W;function Wi(){return(Wi=e((()=>{Ft(),Gr(),fi(),Ui(),W={tableContainer:`rdg-container-all`,tableContainerFullScreened:`rdg-container-all__full-screened`,table:`rdg`,tableCardsViewContainer:`rdg-cards-view-container`,tableRowsViewContainer:`rdg-rows-view-container`,cell:`rdg-cell`,cellPinnedLeft:`rdg-cell-frozen`,row:`rdg-row`,editingCell:`rdg-editor-container`,editableCell:`rdg-editable-cell`,editedSuccessfullyCell:`rdg-edited-successfully-cell`,editedWithErrorCell:`rdg-edited-with-error-cell`,summaryRow:`rdg-summary-row`,bottomSummaryRow:`rdg-bottom-summary-row`,topSummaryRow:`rdg-top-summary-row`,headerRow:`rdg-header-row`,headerCellFilterSorting:`rdg-header-cell__filter-sorting`,headerCellLeftIcons:`rdg-header-cell__left-icons`,headerCellTextContent:`rdg-header-cell__text-content`,headerCellRightIcons:`rdg-header-cell__right-icons`,headerCellFilterIsActive:`rdg-header-cell__filter-sorting--is-filter-active`,headerCellFilterIsAvailable:`rdg-header-cell__filter-sorting--is-filter-available`,headerCellSortingIsActive:`rdg-header-cell__filter-sorting--is-sorting-active`,headerCellSortingIsAvailable:`rdg-header-cell__filter-sorting--is-sorting-available`,headerCellContainer:`rdg-header-cell__container`,...It,...Hi,...di,...Wr}})))()}var Gi;function Ki(){return(Ki=e((()=>{Gi=`pinned-right-col`})))()}var qi,Ji,Yi,Xi,Zi;function Qi(){return(Qi=e((()=>{qi=8,Ji=16,Yi=`calc(100dvh - 32px)`,Xi=`calc(100dvh - 48px)`,Zi={TOP:`${Ji}px`,LEFT:`${Ji}px`,MARGIN:`${Ji}px`,BOX_SHADOW:`64px`,PADDING:qi,HEIGHT_TABLE_CONTAINER:Yi,HEIGHT_TABLE:Xi,WIDTH_TABLE_CONTAINER:`calc(100vw - 32px)`}})))()}var $i,ea,ta,na,ra,ia,aa;function oa(){return(oa=e((()=>{$i={xs:4,s:4},ea={xs:32,s:40},ta={textQuickJump:`Перейти к`,textPerPage:`Показывать по`},na={xs:33,s:41},ra={xs:670,s:800},ia={xs:[{minWidth:ra.xs-$i.xs*2,slots:9,hasQuickJump:!0},{minWidth:ra.xs-na.xs-$i.xs*2,slots:8,hasQuickJump:!0},{minWidth:ra.xs-na.xs*2-$i.xs*2,slots:7,hasQuickJump:!0},{minWidth:ra.xs-na.xs*3-$i.xs*2,slots:1,hasQuickJump:!0},{minWidth:ra.xs-na.xs*6-$i.xs*2,slots:1,hasQuickJump:!0},{minWidth:ra.xs-na.xs*7-$i.xs*2,slots:1,hasQuickJump:!1},{minWidth:0,slots:1}],s:[{minWidth:ra.s-$i.s*2,slots:7,hasQuickJump:!0},{minWidth:ra.s-na.s-$i.s*2,slots:8,hasQuickJump:!0},{minWidth:ra.s-na.s*2-$i.s*2,slots:7,hasQuickJump:!0},{minWidth:ra.s-na.s*3-$i.s*2,slots:1,hasQuickJump:!0},{minWidth:ra.s-na.s*6-$i.s*2,slots:1,hasQuickJump:!0},{minWidth:ra.s-na.s*7-$i.s*2,slots:1,hasQuickJump:!1},{minWidth:0,slots:1,hasQuickJump:!1}]},aa=(e,t)=>{let n=ia[e];if(!n)return[void 0,!0];let r=n.find(e=>t>=e.minWidth);return[r?.slots,r?.hasQuickJump??!0]}})))()}var sa;function ca(){return(ca=e((()=>{oa(),sa=(e,t)=>e?ea[t??`s`]+$i[t??`s`]*2:0})))()}var la,ua,da,fa,pa;function ma(){return(ma=e((()=>{la=`row-instruments-column-key`,ua=`row-instruments-column-cellclass`,da=`row-instruments-column-header-cellclass`,fa=`row-instruments-column-summary-cellclass`,pa=`row-instruments-active`})))()}var ha,ga,_a,va;function ya(){return(ya=e((()=>{ha={childGroups:`childGroups`,groupKey:`groupKey`,groupByKey:`groupByKey`,groupParents:`groupParents`,childRows:`childRows`,column:`column`,tabIndex:`tabIndex`},ga=`_group-col`,_a=`groupingRows`,va=`GROUPING_ROWS_TRIGGER`})))()}var G;function ba(){return(ba=e((()=>{G={cellContent:`cell-content`,expandDetailButton:`expand-detail`,expandTreeButton:`expand-tree`,selectArrowContainer:`cell-select-arrow-container`,selectArrow:`cell-select-arrow`,subRowCell:`cell-subrow`,editableCellWithExpandButton:`cell-edit-with-expand-button`,cellWithExpandButton:`cell-with-expand-button`}})))()}function xa(e){let t=e;return!!(t.childGroups&&t.childRows&&t.groupKey)}function Sa(e){return!xa(e)}function Ca(){return(Ca=e((()=>{})))()}var wa,Ta,Ea;function Da(){return(Da=e((()=>{a(),ba(),ya(),wa=o(),Ta=({text:e})=>(0,wa.jsx)(`span`,{className:G.cellContent,title:e,children:e}),Ea=({rowsGrouping:e,renderCellProps:t,groupByArr:n,groupedColRenderers:r,col:i})=>{let{row:a,column:o,tabIndex:s}=t;if(i.key===`_group-col`){if(xa(a)){let{groupKey:e}=a;if(r?.rowsGrouping?.renderGroupCell){let e=a;return r?.rowsGrouping?.renderGroupCell({...e,column:o,tabIndex:s})}return e===void 0?null:(0,wa.jsx)(Ta,{text:e})}let e=a[n[n.length-1]??0];return r?.renderCell?r.renderCell({...t,parentGroupKey:e,groupByArr:n}):e===void 0?null:(0,wa.jsx)(Ta,{text:e})}if(xa(a)){if(!e)return null;let t=a;return e.renderGroupCell?e.renderGroupCell({...t,column:o,tabIndex:s}):null}return i.renderCell?i.renderCell(t):a[i.key]}})))()}function Oa({rowsGroupingIsActiveInConfig:e,groupByArr:t,columnConfig:n,tableConfigGroupedColumnProps:r,pinnedCols:i}){if(!e||!t||t.length===0)return n;let{renderCell:a,rowsGrouping:o,...s}=r??{},c={renderCell:a,rowsGrouping:o},l={key:ga,name:`Группировка`,frozen:i.length>0,dragable:!1,...s};return[l,...n].filter(e=>!t.some(t=>t===e.key)).map(e=>{let{rowsGrouping:n,renderCell:r,...i}=e;return{...i,renderCell:r=>(0,ka.jsx)(Ea,{renderCellProps:r,rowsGrouping:n,col:e,groupByArr:t,groupedColRenderers:c}),subRow:{isColumnWithArrow:e.key===l.key,renderSubRowCell:r=>(0,ka.jsx)(Ea,{renderCellProps:r,rowsGrouping:n,col:e,groupByArr:t,groupedColRenderers:c})}}})}var ka;function Aa(){return(Aa=e((()=>{a(),ya(),Da(),ka=o()})))()}function ja(e,t){let n=e?.[ha.groupKey];if(!n)return t.rowKeyGetter(e);let r=e?.[ha.groupParents]??``;return r?`${r}-$$$-${n}`:n}function Ma(e){return{getSubRows:e=>e?.[ha.childGroups],rowKeyGetter:t=>ja(t,e)}}function Na(){return(Na=e((()=>{ya()})))()}var Pa,Fa,Ia,La,Ra,za,Ba;function Va(){return(Va=e((()=>{k(),F(),S(),Pa=t(a(),1),u(),Gt(),qr(),ya(),Fa=o(),Ia=()=>({"& .reset-groups-btn > div > div":{justifyContent:`center`,"& > div":{maxWidth:`fit-content`,"& *":{fontWeight:600}}}}),La=({checked:e})=>(0,Fa.jsx)(D,{size:`m`,style:{pointerEvents:`none`},checked:e,onChange:()=>{}}),Ra=({text:e})=>(0,Fa.jsx)(Kt,{className:`counter`,count:Number(e),size:`xs`,view:`accent`},e),za=p.span({color:m.textSecondary,marginLeft:`0.25rem`,overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`}),Ba=({isActivatedRowsGrouping:e,columnConfig:t,groupedCols:n,setGroupedCols:r,tableConfig:i})=>{let{getGroupedCount:a,onItemSelect:o,defaultCustomItems:s}=i?.rowsGrouping?.groupButton??{},c=i?.rowsGrouping?.domMetadata;return(0,Pa.useMemo)(()=>{if(!e||!n)return{rowsGroupingButtonProps:{}};let i={visible:[],hidden:[]},l=t.filter(e=>{let t=e.rowsGrouping?e.rowsGrouping.groupByColumn??!0:!1;return i[t?`visible`:`hidden`].push(e.key),t}).map(e=>{let t=n?.findIndex(t=>t===e.key)??-1,r=t>-1,i=e.rowsGrouping?.columnGroupLabel??e.key;return{value:e.key,label:i,contentLeft:(0,Fa.jsx)(La,{checked:r}),...r&&{contentRight:(0,Fa.jsx)(Ra,{text:t+1})}}}),u=(s??[]).map(e=>{i.visible.push(e.value.toString());let t=n?.findIndex(t=>t===e.value)??-1,r=t>-1;return{contentLeft:(0,Fa.jsx)(La,{checked:r}),...r&&{contentRight:(0,Fa.jsx)(Ra,{text:t+1})},...e}});l.push(...u),l.push({label:`Сбросить все`,value:`reset`,className:`reset-groups-btn`,contentLeft:(0,Fa.jsx)(Oe,{color:`inherit`})});let d=a?a({currCount:n.length,groupedCols:n,columns:i}):n.length;return{rowsGroupingButtonProps:{text:`Группировать`,contentLeft:(0,Fa.jsx)(He,{color:`inherit`}),view:`default`,contentRight:d>0&&(0,Fa.jsx)(za,{children:d.toString()}),dropdown:{onItemSelect(e){if(r){if(o){o({item:e,setGroupedCols:r,columns:i}),c?.onClick?.(void 0,{action:Kr.CUSTOM_ITEM_SELECT,columnKey:e.value});return}if(e.value===`reset`){r([]),c?.onClick?.(void 0,{action:Kr.RESET_GROUPS});return}if(e.value===`GROUPING_ROWS_TRIGGER`)return;r(t=>{let n=[...t],r=n.findIndex(t=>t===e.value),i=r===-1;return r>-1?n.splice(r,1):n.push(`${e.value}`),c?.onClick?.(void 0,{action:Kr.TOGGLE_GROUP,columnKey:e.value,enabled:i}),n})}},items:l,closeOnSelect:!1,$css:Ia()},itemID:_a,className:c?.className,...c?.dataAttributes}}},[t,n,e,r])}})))()}function Ha(e,t){return e.reduce((e,n)=>{let r=t(n);return e[r]===void 0?e[r]=[n]:e[r].push(n),e},{})}function Ua(e,t,n){return Object.entries(e).map(([e,r])=>{let i={[n?.labelKey??`groupLabel`]:e,[n?.itemsKey??`childGroups`]:r,...n?.additionalPropertiesForGroup?.(e,r)};return t?t(i):i})}function Wa(e,t){return Ha(e,e=>e[t])}function Ga({tableConfig:e={},rows:t}){let{rowsGrouping:n}=e,r=!!n,[i,a]=(0,Ka.useState)(!0),[o,s]=(0,Ka.useState)(!0),[c,l]=n?.groupByState??[],[u]=(0,Ka.useMemo)(()=>{if(!r||!c||c.length===0)return[t,t.length];let e=(t,[r,...i],a,o)=>{if(r===void 0)return[t,t.length];let s=0,c={},l={},u=Object.entries(Wa(t,r));for(let[t,n]of u){let[r,u]=i.length===0?[n,n.length]:e(n,i,a+s+1,`${o?`${o}-$$$-`:``}${t}`);c[t]=r,l[t]=n,s+=u+1}return[Ua(c,n.groupRowReplaceTo,{additionalPropertiesForGroup:e=>({groupKey:e,groupByKey:r,childRows:l?.[e],groupParents:o})}),s]};return e(t,c,0,``)},[c,t,r]);return{groupedRows:u,groupedCols:c,setGroupedCols:l,rowsGroupingIsActiveInConfig:r,isRowsGroupingLabelVisible:i,setIsRowsGroupingLabelVisible:a,isRowsGroupingCounterVisible:o,setIsRowsGroupingCounterVisible:s}}var Ka;function qa(){return(qa=e((()=>{Ka=a()})))()}var Ja,Ya,Xa;function Za(){return(Za=e((()=>{rr(),Ja=(e,t,n,r,i,a,o)=>Array.prototype.concat.apply(e?.reduce((e,t)=>{let n=r||1,s=i||null;if(o&&!o(n,t,s))return e;let c={...t,[Zn.level]:n,[Zn.parent]:s,customProps:a?.(n,t,s)??{}};return e.push(c),e},[]),e?.map(e=>Ja(t(e)||[],t,n,(r||1)+1,n(e),a,o))),Ya=(e,t,n)=>{let r=new Map;if(!e)return{allParents:r};let i=e=>{let a=n(e),o=t.find(e=>n(e)===a)?.parent;if(!o)return;let s=n(o);r.set(s,o),i(o)};return i(e),{allParents:r}},Xa=e=>({...e,levels:e?.levels??Qn.levels})})))()}function Qa(){let e=(0,$a.useContext)(to);if(e===void 0)throw Error(`useSelectingRowContext must be used within DataGrid cells`);return e}var $a,eo,to,no,ro,io,ao,oo;function so(){return(so=e((()=>{$a=t(a(),1),Vr(),Dr(),jr(),rr(),Za(),eo=o(),to=(0,$a.createContext)(void 0),no=({children:e,...t})=>(0,eo.jsx)(to.Provider,{value:t,children:e}),ro=(0,$a.createContext)(void 0),io=(e,t)=>typeof t==`number`?e===t:t===`all`?!0:typeof t==`function`?t(e):t.some(t=>t===e),ao=({children:e,...t})=>{let{flattenedRowsArrAndMap:n,selectingRowConfig:r,selectedRows:i,setSelectedRows:a,rowKeyGetter:o,rowsGroupingIsActive:s}=Qa(),{flattenedRows:c,flattenedRowsMap:l}=n??{},u=!!c&&!!l,{row:d}=t,{selectingRowsIsActive:f,selectingRules:p,rowCheckboxDisabled:m,rowShowCheckbox:h}=r,{levels:g}=Xa(p),{isRowSelected:_,isIndeterminate:v,isRowSelectionDisabled:y,isHaveCheckbox:b,onChange:x}=(()=>{if(!f||!o||!u||_r(d)||!i||!a)return{isRowSelected:!1,isIndeterminate:!1,isRowSelectionDisabled:!1,isHaveCheckbox:!1,onChange:null};if(s&&xa(d)){let e=d.childRows.reduce((e,t)=>e+ +!!i?.has(o(Br(t))),0),t=!!d.childRows.length&&e===d.childRows.length,n=!t&&e>0,a=r.groupedRow?.getStates?.({checkedCalculated:t,indeterminateCalculated:n,row:d,selectedRows:i,selectedChildCount:e,childCount:d.childRows.length});return{isHaveCheckbox:a?.showCheckbox??!0,isRowSelected:a?.checked??t,isIndeterminate:a?.indeterminate??n,isRowSelectionDisabled:a?.checkboxDisabled??!1,onChange:null}}let e=l.get(o(d)),t=e?.[Zn.level]??1,n=e?.[Zn.parent]??null,c=io(t,g),p=Br(d),_=!!i?.has(o(p)),v=()=>{let e={all:[],disabled:[],notDisabled:[],notDisabledAndNotHidden:[],notDisabledAndNotHiddenAreSelected:!1,hidden:[],notHidden:[],selected:[],notSelected:[],someChildrenIsSelected:!1};return c&&(Ja([d],e=>e?.[kr],e=>e,void 0,void 0,(e,t)=>({rowKey:o(t)}),(t,n,r)=>{if(t===1)return!1;let a=o(n),s=l.get(a)?.level??1;if(!io(s,g))return!1;e.all.push(n);let c=i.has(a);e[i.has(a)?`selected`:`notSelected`].push(a);let u=h?.(n,s,r)??!0;e[u?`notHidden`:`hidden`].push(a);let d=m?.(n,s,r)??!1;return e[d?`disabled`:`notDisabled`].push(a),u&&!d&&(e.notDisabledAndNotHidden.push(a),e.notDisabledAndNotHidden.length===1&&c&&(e.notDisabledAndNotHiddenAreSelected=!0),c||(e.notDisabledAndNotHiddenAreSelected=!1)),!0}),e.selected.length&&(e.someChildrenIsSelected=!0)),e},y=e=>{let t=e??v().all;return!!t.length&&t.some(e=>!!i?.has(o(e)))},b=()=>!_&&y(),x=r?.rowCheckboxDisabled?r?.rowCheckboxDisabled?.(d,t,n):!1,S=r.rowShowCheckbox?c&&r.rowShowCheckbox(d,t,n):io(t,g),C=b(),w=r?.rowGetStates?.({isHaveCheckboxCalculated:S,isRowSelectedCalculated:_,isIndeterminateCalculated:C,isRowSelectionDisabled:x,row:d,rowKeyGetter:o,flattenedRowsMap:l,selectedRows:i,level:t,parent:n,getRowChildrenInfo:v,rowShowCheckbox:h,rowCheckboxDisabled:m,setSelectedRows:a});return{isHaveCheckbox:w?.showCheckbox??S,isRowSelected:w?.checked??_,isIndeterminate:w?.indeterminate??C,isRowSelectionDisabled:w?.checkboxDisabled??x,onChange:w?.onChange??null}})(),S=(0,$a.useCallback)(()=>{if(!f||!i||!l||!a||!o||!u)return;if(s&&xa(d)){let e=()=>a(e=>{let t=new Set(e);return d.childRows.forEach(e=>t[_?`delete`:`add`](o(Br(e)))),t});if(r.groupedRow?.onChange){r.groupedRow.onChange({row:d,setSelectedRows:a,checked:_,indeterminate:v,checkboxDisabled:y,showCheckbox:b,defaultSetter:e});return}e();return}let e=l.get(o(d)),t=g===1,{allParents:n}=t?{allParents:new Map}:Ya(e,c,o),p=()=>{let e=Array.from(n);return{all:e.map(([e,t])=>t),getShouldBeSelectedInfo:t=>e.reduce((e,[n,r])=>{let i=o(r),a=l.get(i)?.[Zn.level]??1,s=io(a,g);return(r?.subRows).every(e=>t?.has(o(e)))&&s?(e.shouldBeSelected.push(n),e):(e.shouldNotBeSelected.push(n),e)},{shouldBeSelected:[],shouldNotBeSelected:[]})}},m=t?[d]:Ja([d],e=>e?.[kr],e=>e),h=e=>{let t=o(e),n=l.get(t)?.[Zn.level]??1;return io(n,g)},S=()=>a(e=>{let t=!!e?.has(o(d)),n=new Set([...e]);m.forEach(e=>{let r=o(e);t?n.delete(r):h(e)&&n.add(o(e))});let{getShouldBeSelectedInfo:r}=p(),{shouldBeSelected:i,shouldNotBeSelected:a}=r(n);return i.forEach(e=>n.add(e)),a.forEach(e=>n.delete(e)),n});x?x({allParentsMap:n,isRowInLevels:h,defaultSetter:S,getRowParentsInfo:p}):S()},[f,i,l,a,o,u,s,d,g,c,x,r.groupedRow,_,v,y,b]),C=(0,$a.useMemo)(()=>({isRowSelected:_,isIndeterminate:v,isRowSelectionDisabled:y,isHaveCheckbox:b,onChange:S}),[b,_,v,y,S]);return(0,eo.jsx)(ro.Provider,{value:C,children:e})},oo=()=>{let e=(0,$a.useContext)(ro);if(e===void 0)throw Error(`useSelectingCheckBoxCellContext must be used within DataGrid cells`);return e}})))()}var co,lo;function uo(){return(uo=e((()=>{I(),k(),Ut(),oe(),Lt(),bt(),Gt(),so(),co=o(),lo=({isHaveRightDivider:e,hideCheckbox:t=!1,renderOnlyCheckbox:n=!1,onChangeHandlerRef:r})=>{let{down:i}=st(),a=i(`xl`)?`BodyXS`:`BodyS`,{rows:o,flattenedRowsArrAndMap:s,selectingRowConfig:c,selectedRows:l,setSelectedRows:u,rowKeyGetter:d,isSelectingRowLabelVisible:f,isSelectingRowCounterVisible:p,controlBlock:m}=Qa(),{selectingRowsIsActive:h,selectingRules:g,summaryChecked:_,summaryCheckedUncontrolled:v,rowCheckboxDisabled:y,rowShowCheckbox:b,disableSummaryCheckboxInHeader:x,hideSummaryCheckboxInHeader:S,summaryCounterMaxCount:C}=c,w=v?.onChange;if(!h||!d||!l||n&&S||!n&&c?.hideSummaryCheckbox)return null;let{levels:T=1}=g??{},{flattenedRows:E}=s??{},{allRowsOnLevel:O,checkedAll:k}=(()=>{let e=[];return!E||!l?{checkedAll:!1,allRowsOnLevel:e}:T===1?(e=o,{checkedAll:e.length>0&&l.size===e.length,allRowsOnLevel:e}):T===`all`?(e=E,{checkedAll:e.length>0&&l.size===e.length,allRowsOnLevel:e}):(e=E.filter(e=>{if(typeof T==`number`){let t=T;return(e.level??1)===(t??1)}return typeof T==`function`?T(e.level??1):T.some(t=>t===(e.level??1))}),{checkedAll:e.length>0&&e.length===l.size,allRowsOnLevel:e})})(),ee=()=>{let e={all:O,disabled:[],notDisabled:[],notDisabledAndNotHidden:[],notDisabledAndNotHiddenAreSelected:!1,hidden:[],notHidden:[],selected:[],notSelected:[],someChildrenIsSelected:!1};return O.forEach(({level:t,parent:n,...r})=>{let i=d(r),a=l.has(i);e[a?`selected`:`notSelected`].push(i);let o=b?.(r,t,n)??!0;e[o?`notHidden`:`hidden`].push(i);let s=y?.(r,t,n)??!1;e[s?`disabled`:`notDisabled`].push(i),o&&!s&&(e.notDisabledAndNotHidden.push(i),e.notDisabledAndNotHidden.length===1&&a&&(e.notDisabledAndNotHiddenAreSelected=!0),a||(e.notDisabledAndNotHiddenAreSelected=!1))}),e.selected.length&&(e.someChildrenIsSelected=!0),e},A=()=>({rows:o,flattenedRows:E??[],selectedRowsIds:l??new Set,setSelectedRowsIds:u??(()=>{}),rowKeyGetter:d,rowCheckboxDisabled:y,rowShowCheckbox:b,allRowsInLevels:O,getAllRowsInfo:ee}),j=(()=>{if(_!==void 0){let e;return e=typeof _.checked==`boolean`?_.checked:_.checked(A()),e}return k})(),te=_?typeof _.indeterminate==`boolean`?_.indeterminate:_.indeterminate({checkedAll:j,...A()}):l&&l.size!==0&&!j,{isHaveCounter:ne,count:re}=(()=>{if(_){let e=_.getCountOfChecked(A());return{isHaveCounter:e>0,count:e}}let e=l&&typeof l.size==`number`&&l.size||0;return{isHaveCounter:e>0,count:e}})(),ie=typeof C==`number`&&re>C?`${C}+`:`${re}`,ae=(()=>{if(!l||l.size===0)return`0px`;let e=ie.length;return`${Math.max(16,7.1+e*6.1)+4}px`})(),M=e=>{_?_.onChange({...A(),checkedAll:j,setSelectedRowsIds:u??(()=>{}),...e}):u&&d&&(j||e?.clearButtonClicked?u(new Set):u(new Set(O.map(e=>d(e)))))};r?.current&&(r.current=M);let oe=(0,co.jsx)(D,{checked:j,indeterminate:te,disabled:n&&x,onChange:e=>{w?.(e),M()},label:!n&&f&&`Выбрано`});return n?oe:(0,co.jsxs)(L,{$css:{display:`flex`,alignItems:`center`,"& .divider":{paddingLeft:`1px`,marginLeft:`16px`}},className:m?.domMetadata?.className,...m?.domMetadata?.dataAttributes,children:[!t&&oe,t&&f&&(0,co.jsx)(zt,{variant:a,children:`Выбрано`}),(0,co.jsx)(Wt,{duration:.3,orientation:`horizontal`,isOpen:ne&&p,sizeOnOpen:ae,unMountOnClose:!0,extContainerCss:{overflow:`visible`,display:`flex`,justifyContent:`flex-end`},intContainerCss:{always:{opacity:`0`,transition:`.3s ease`},onOpen:{opacity:1}},children:ne&&p&&(0,co.jsx)(Kt,{className:`counter`,view:`accent`,size:`xs`,count:re,maxCount:C,style:{marginBottom:`3px`}},re)}),e&&(0,co.jsx)(ge,{className:`divider`,orientation:`vertical`,length:`16px`})]})}})))()}function fo(e){return(0,po.jsx)(lo,{isHaveRightDivider:!1,renderOnlyCheckbox:!0})}var po;function mo(){return(mo=e((()=>{a(),uo(),po=o()})))()}function ho(e){let{isHaveCheckbox:t,isRowSelected:n,isIndeterminate:r,isRowSelectionDisabled:i,onChange:a}=oo();return t?(0,go.jsx)(D,{className:`select-row-checkbox`,indeterminate:r,checked:n,disabled:i,onChange:a}):null}var go,_o;function vo(){return(vo=e((()=>{a(),k(),mo(),rr(),so(),go=o(),_o={key:$n,name:``,width:56,minWidth:56,maxWidth:56,cellClass:er,headerCellClass:`${er} ${tr}`,summaryCellClass:`${er} ${nr}`,resizable:!1,sortable:!1,frozen:!0,renderCell(e){return(0,go.jsx)(ho,{...e})},renderHeaderCell(e){return(0,go.jsx)(fo,{...e})}}})))()}var yo,bo,xo,So,Co;function wo(){return(wo=e((()=>{S(),u(),Wi(),U(),yo=(e,t)=>f`
  &::before {
    content: '';
    display: block;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    ${()=>`border${t?`-${t}`:``}: 1px solid ${e??H.selectCellColor};`}
    z-index: 1;
    pointer-events: none;
  }
`,bo=f`
  &[aria-selected='true'] {
    ${yo()}
  }
`,xo=f`
  &.${W.editableCell}:not(.${W.editingCell}) {
    background-color: ${H.editableCellColor};
  }

  &:hover.${W.editableCell}:not(.${W.editingCell}) {
    background-color: ${H.editableCellHoverColor};
  }
`,So=f`
  &.${W.editedWithErrorCell}:not(.${W.editingCell}):not(
      [aria-selected='true']
    ) {
    ${()=>yo(m.outlineNegative)}
  }
`,Co=f`
  &.${W.editedSuccessfullyCell}:not(.${W.editingCell}):not(
      [aria-selected='true']
    ) {
    background-color: ${H.editedSuccessfullyCellColor};

    &:hover {
      background-color: ${H.editedSuccessfullyCellHoverColor};
    }
  }
`})))()}var To,Eo;function Do(){return(Do=e((()=>{u(),U(),To=f`
  content: '';
  position: absolute;
  right: 0px;
  width: 1px;
  background-color: ${H.border};
`,Eo=e=>e?f`
        & .rdg-cell {
          border-right: 1px solid ${H.border};
        }
      `:f`
        & .rdg-cell:not(:last-of-type):not(:only-of-type)::after {
          ${To}
          top: 50%;
          transform: translate(0, -50%);
          height: calc(100% - 15px);
          border-radius: 2px;
        }
      `})))()}var Oo,ko,Ao,jo,Mo,No,Po;function Fo(){return(Fo=e((()=>{u(),Wi(),at(),U(),Oo=`.${W.headerCellRightIcons}`,ko=`.${W.headerCellFilterIsActive}`,Ao=`.${W.headerCellFilterIsAvailable}`,jo=`.${W.headerCellSortingIsActive}`,Mo=`.${W.headerCellSortingIsAvailable}`,No=f`
  ${Oo} {
    flex-shrink: 0;
    display: flex;
    opacity: 0;
    width: 0;
    transition: ${ot};
    margin-left: auto;
    gap: 4px;
    background-color: ${H.headerColor};
    min-width: 0;

    /* Активная сортировка или активная фильтрация */
    &:has(${ko}, ${jo}) {
      opacity: 1;

      /* Обе фичи доступны */
      &:has(${Ao}):has(${Mo}) {
        width: 36px;
        & ${ko}, & ${jo} {
          opacity: 1;
          width: 16px;
        }
      }

      /* Только фильтр активен */
      &:has(${ko}):not(:has(${jo})) {
        width: 16px;
        gap: 0;
        & ${Mo} {
          opacity: 0;
          width: 0;
        }
      }

      /* Только сортировка активна */
      &:has(${jo}):not(:has(${ko})) {
        width: 16px;
        gap: 0;
        transition: none;
        & ${Ao} {
          transition: none;
          opacity: 0;
          width: 0;
        }
      }
    }
  }
`,Po=f`
  &:hover,
  &[aria-selected='true'] {
    ${Oo} {
      opacity: 1;

      /* Обе иконки доступны */
      &:has(${Ao}):has(${Mo}) {
        width: 36px;
        gap: 4px;
        & ${Ao}, & ${Mo} {
          opacity: 1;
          width: 16px;
        }
      }

      /* Только сортировка доступна */
      &:has(${Mo}):not(:has(${Ao})) {
        width: 16px;
        gap: 0;
      }

      /* Только фильтр доступен */
      &:has(${Ao}):not(:has(${Mo})) {
        width: 16px;
        gap: 0;
      }
    }
  }
`})))()}var Io,Lo,Ro,zo,Bo,Vo,Ho,Uo,Wo;function Go(){return(Go=e((()=>{u(),wo(),Wi(),U(),Io=`:has(.${W.cell}[aria-selected='true'])`,Lo=`.${W.row}:not(.${W.headerRow}):not(.${W.summaryRow})`,Ro=`.${W.topSummaryRow}${Io}`,zo=`${Ro}:nth-child(1 of .${W.topSummaryRow})`,Bo=`.${W.topSummaryRow}:has(+ .${W.topSummaryRow} > .${W.cell}[aria-selected='true'])`,Vo=`.${W.bottomSummaryRow}${Io}`,Ho=`${Vo} + .${W.bottomSummaryRow}`,Uo=`${Vo}:nth-last-child(1 of .${W.bottomSummaryRow})`,Wo=f`
  ${Lo}${Io} {
    &.${oi} {
      .${W.cell} {
        ${()=>yo(void 0,`top`)};
      }
    }
    &:not(.${oi}) {
      .${W.cell} {
        border-top: 1px solid ${H.selectCellColor};
      }
    }
    & + ${Lo} {
      .${W.cell} {
        border-top: 1px solid ${H.selectCellColor};
      }
    }
    &:nth-last-child(1 of ${Lo}) {
      .${W.cell} {
        border-block-end: 1px solid ${H.selectCellColor};
      }
    }
    & {
      .${W.cell} {
        &:first-of-type {
          ${()=>yo(void 0,`left`)};
        }
        &:last-of-type {
          ${()=>yo(void 0,`right`)};
        }
      }
    }
  }
  .${W.headerRow} {
    .${W.cell} {
      ${bo}
    }
  }

  ${Bo}, ${Ro} {
    .${W.cell} {
      border-block-end-color: ${H.selectCellColor};
    }
  }

  ${zo} {
    .${W.cell} {
      ${()=>yo(void 0,`top`)};
    }
  }

  ${Vo}, ${Ho} {
    .${W.cell} {
      border-block-start-color: ${H.selectCellColor};
    }
  }
  ${Uo} {
    .${W.cell} {
      ${()=>yo(void 0,`bottom`)};
    }
  }

  .${W.summaryRow}${Io} {
    .${W.cell} {
      &:first-of-type {
        ${()=>yo(void 0,`left`)};
      }
      &:last-of-type {
        ${()=>yo(void 0,`right`)};
      }
    }
  }
`})))()}var Ko,qo,Jo;function Yo(){return(Yo=e((()=>{u(),Ki(),Wi(),U(),Ko=f`
  /* var */
  ${ei.zIndexCell}: 0;

  z-index: ${ti.zIndexCell};

  &.${W.cellPinnedLeft}, &.${Gi} {
    z-index: calc(${ti.zIndexCell} + 1);
  }
`,qo=f`
  ${ei.zIndexCell}: 1;
`,Jo=f`
  --digit-max: 50;
  --digit-1: 0;
  --digit-2: 0;
  --current-z-index: calc(var(--digit-max) - (var(--digit-1) + var(--digit-2)));

  z-index: var(--current-z-index);

  /* Get element order */
  &:nth-of-type(10n + 0) {
    --digit-1: 0;
  }
  &:nth-of-type(10n + 1) {
    --digit-1: 1;
  }
  &:nth-of-type(10n + 2) {
    --digit-1: 2;
  }
  &:nth-of-type(10n + 3) {
    --digit-1: 3;
  }
  &:nth-of-type(10n + 4) {
    --digit-1: 4;
  }
  &:nth-of-type(10n + 5) {
    --digit-1: 5;
  }
  &:nth-of-type(10n + 6) {
    --digit-1: 6;
  }
  &:nth-of-type(10n + 7) {
    --digit-1: 7;
  }
  &:nth-of-type(10n + 8) {
    --digit-1: 8;
  }
  &:nth-of-type(10n + 9) {
    --digit-1: 9;
  }

  &:nth-of-type(-n + 10) {
    --digit-2: 0;
  }
  &:nth-of-type(n + 10):nth-of-type(-n + 20) {
    --digit-2: 10;
  }
  &:nth-of-type(n + 20):nth-of-type(-n + 30) {
    --digit-2: 20;
  }
  &:nth-of-type(n + 30):nth-of-type(-n + 40) {
    --digit-2: 30;
  }
  &:nth-of-type(n + 40):nth-of-type(-n + 50) {
    --digit-2: 40;
  }
  &:nth-of-type(n + 50):nth-of-type(-n + 60) {
    --digit-2: 50;
  }
  &:nth-of-type(n + 60):nth-of-type(-n + 70) {
    --digit-2: 60;
  }
  &:nth-of-type(n + 70):nth-of-type(-n + 80) {
    --digit-2: 70;
  }
  &:nth-of-type(n + 80):nth-of-type(-n + 90) {
    --digit-2: 80;
  }
  &:nth-of-type(n + 90):nth-of-type(-n + 100) {
    --digit-2: 90;
  }
  &:nth-of-type(n + 100):nth-of-type(-n + 110) {
    --digit-2: 100;
  }
`})))()}var Xo,Zo,Qo,$o,es,ts,ns,rs,is,as,os,ss,cs,ls,us,ds;function fs(){return(fs=e((()=>{S(),y(),u(),Ki(),Qi(),ca(),ma(),rr(),ba(),wo(),Wi(),Do(),Fo(),Go(),U(),Yo(),Xo=(e=`right`)=>`${e===`left`?`-`:``}48px 24px 48px -8px rgba(0, 0, 0, 0.04)`,Zo=e=>f(V[e].font()),Qo=({maxHeight:e}={})=>f`
  transition:
    grid-template-rows ${ni}s ease,
    max-height ${e??.5}s linear,
    border-radius ${ni+.2}s ease,
    border-color ${ni+.2}s ease;
`,$o=(e,t,n,r)=>f`
    border-radius: ${e?8:0}px ${t?8:0}px ${r?8:0}px
      ${n?8:0}px;
  `,es=()=>f(b.bodyXS),ts=f`
  > .rdg-header-row,
  > .rdg-row {
    transition:
      line-height 0.5s ease,
      font-size 0.5s ease,
      line-height 0.5s ease,
      padding 0.5s ease;
  }

  > .rdg-header-row {
    .rdg-cell * {
    }
  }
`,ns=f`
  // Tooltips
  && .popover-root > * {
    --plasma-tooltip-background-color: ${()=>m.inverseSurfaceSolidCard};
    --plasma-popover-arrow-background: ${()=>m.inverseSurfaceSolidCard};
    --plasma-tooltip-color: ${()=>m.inverseSurfaceSolidDefault};
  }
`,rs=e=>f`
  /* custom tokens */
  ${()=>f`
    ${$r(e)}
  `}

  /* data-grid tokens */
  --rdg-color: ${H.textColor};
  --rdg-border-color: ${H.border};
  --rdg-summary-border-color: ${H.border};
  --rdg-background-color: ${H.white};

  --rdg-selection-color: transparent; // задаем через :before element, так как нужен border-radius, поэтому здесь зануляем

  --rdg-header-background-color: ${H.headerColor};
  --rdg-header-draggable-background-color: ${H.headerColor};

  --rdg-row-hover-background-color: ${H.rowHoverColor};
  --rdg-row-selected-background-color: ${H.white};
  --rdg-row-selected-hover-background-color: ${H.headerColor};

  --rdg-checkbox-color: hsl(207deg 100% 29%);
  --rdg-checkbox-focus-color: hsl(207deg 100% 69%);
  --rdg-checkbox-disabled-border-color: #ccc;
  --rdg-checkbox-disabled-background-color: #ddd;

  --rdg-cell-frozen-box-shadow: ${Xo()};
`,is=f`
  &::-webkit-scrollbar {
    width: 16px;
    height: 16px;
    background-color: ${H.white};
    &:vertical {
      border-top-right-radius: inherit;
      border-bottom-right-radius: inherit;
    }
    &:horizontal {
      border-bottom-left-radius: inherit;
      border-bottom-right-radius: inherit;
    }

    &-track {
      margin: 0px;
      &:hover {
        margin: 0px;
      }
      &:vertical {
        border-top-left-radius: 0px;
        border-bottom-left-radius: 0px;
        border-top-right-radius: inherit;
        border-bottom-right-radius: inherit;
        border-left: 1px solid ${H.border};
      }
      &:horizontal {
        border-top-right-radius: 0px;
        border-top-left-radius: 0px;
        border-bottom-left-radius: inherit;
        border-bottom-right-radius: inherit;
        border-top: 1px solid ${H.border};
      }
    }

    &-thumb {
      background-color: ${()=>m.textTertiary};
      background-clip: content-box;
      cursor: pointer;
      &:hover {
        background-color: ${()=>m.textSecondary};
      }

      &:vertical {
        border-left: 4px solid transparent;
        border-right: 3px solid transparent;

        border-top-left-radius: 7px; // 10
        border-bottom-left-radius: 7px; // 10

        border-top-right-radius: 6.25px; //9.25
        border-bottom-right-radius: 6.25px; //9.25
      }
      &:horizontal {
        border-top: 4px solid transparent;
        border-bottom: 3px solid transparent;

        border-top-left-radius: 7px; // 10
        border-top-right-radius: 7px; // 10

        border-bottom-left-radius: 6.25px; //9.25
        border-bottom-right-radius: 6.25px; //9.25
      }
    }

    &-corner {
      border-left: 1px solid ${H.border};
      border-bottom-right-radius: 50px;
    }
  }
`,as=f`
  &
    .${er},
    &
    .rdg-header-row
    .${er},
    .rdg-row
    .${er},
    &
    .rdg-summary-row
    .${er} {
    display: flex;
    justify-content: center;
    align-items: center;

    border-inline-end: 1px solid ${H.border};
  }

  /* Убираем границу справа у чекбокса, если активна колонка row instruments */
  &
    .${er}.${pa},
    &
    .rdg-header-row
    .${er}.${pa},
    .rdg-row
    .${er}.${pa},
    &
    .rdg-summary-row
    .${er}.${pa} {
    border-inline-end: 0px;
  }

  & .rdg-header-row .${tr} {
    &::after {
      display: none;
    }
  }
`,os=f`
  & .${da} {
    border-inline-end: 0px solid ${H.border} !important;
  }
  &
    .${ua},
    &
    .rdg-header-row
    .${ua},
    .rdg-row
    .${ua},
    &
    .rdg-summary-row
    .${ua} {
    display: flex;
    justify-content: center;
    align-items: center;

    border-inline-end: 1px solid ${H.border};
  }

  // отключаем divider  у колонки перед rowInstruments column
  & .rdg-header-row .rdg-cell:has(+ .${da}) {
    &::after {
      display: none;
    }
  }
`,ss={allRows:f`
    &.${Gi} {
      position: sticky;
      right: 0;

      &:nth-child(1 of &) {
        box-shadow: ${Xo(`left`)};
      }
    }
  `,header:f`
    &.${Gi} {
      background-color: ${H.headerColor};

      z-index: calc(var(--current-z-index) + 100);
    }
  `},cs=f`
  position: fixed;
  z-index: 9000; // как у модальных окон sdds
  top: 0;
  left: 0;
  margin: ${Zi.MARGIN};
  width: ${Zi.WIDTH_TABLE_CONTAINER};
  max-width: ${Zi.WIDTH_TABLE_CONTAINER};
  min-width: ${Zi.WIDTH_TABLE_CONTAINER};
  height: ${Zi.HEIGHT_TABLE_CONTAINER};
  max-height: ${Zi.HEIGHT_TABLE_CONTAINER};
  min-height: ${Zi.HEIGHT_TABLE_CONTAINER};
  padding: 8px;
  background-color: ${H.white};
  border-radius: 16px;

  box-shadow: 0px 0px 0px ${Zi.BOX_SHADOW} ${()=>m.onDarkOverlayBlur};

  // ::before - используется как overlay
  &::before {
    content: '';
    position: absolute;
    z-index: -1;

    top: -${Zi.MARGIN};
    left: -${Zi.MARGIN};
    width: 100dvw;
    height: 100dvh;
  }

  & > .rdg {
    ${()=>Qo({maxHeight:0})};
  }
`,ls=p.div`
  // Collapsing таблицы
  // Для collapse таблицы плавное изменений высот
  ${({$isEnabledCollapse:e})=>e&&f`
      transition:
        height 0.5s ease,
        max-height 0.5s ease;
    `}
  // Для свернутой таблицы активируем overflow: hidden (чтобы блоки пагинации и др. не было видно)
  ${({$isCollapsed:e})=>f`
    overflow: ${e?`hidden`:`unset`};
  `}

  // RightSidebar
  & .${W.tableSidebarLayout} {
    position: relative;

    // Collapsing (если есть RightSidebar)
    // Для collapse таблицы плавное изменений высот
    ${({$isEnabledCollapse:e})=>e&&f`
        transition:
          height 0.5s ease,
          max-height 0.5s ease,
          opacity 0.5s ease;
      `}
    display: flex;

    & .${W.tableSidebarTableContainer} {
      ${()=>Qo()}
      flex-grow: 1;
      min-width: 0;
    }
  }

  & {
    box-sizing: border-box;
    position: relative;
  }

  ${({$activeView:e,$isHaveRowHeightAnimation:t,$columnsGroupingIsActive:n,$borderLeftTopRadiusRounded:r,$borderRightTopRadiusRounded:i,$borderLeftBottomRadiusRounded:a,$borderRightBottomRadiusRounded:o,$rowHeight:s,$highlightActiveType:c,$activeTheme:l,$css:u})=>e===`cards`?f`
        ${is}
        & .${W.tableCardsViewContainer} {
          transition:
            opacity 2s ease,
            max-height 0.3s ease;
          border: 1px solid transparent;
        }
      `:f`
      // Tooltips
      ${ns}
      // Будет необходимо возможно для тултипов в controlBlock
      /* & {
        z-index: 1;
        overflow: visible;
      } */
      
      & .rdg {
        border: 1px solid var(--rdg-border-color);
        ${is}
        ${rs(l)}
        ${()=>Qo()}
    
            ${t&&ts}
    
            // --------------------------- styles ---------------------------
            ${$o(r,i,a,o)}
    

    
            
        & .rdg-cell {
          align-content: center;

          ${Ko}

          &:not(.${er}) {
            border-inline-end: 0px;
          }

          ${Zo(s)}

          padding-block: ${V[s].cell[`padding-block`]};
          padding-inline: ${V[s].cell[`padding-inline`]};

          border-block-end: 0px;

          // В режиме редактирования padding для элементов редактирования
          &.rdg-editor-container.rdg-editable-cell {
            & .input-wrapper {
              padding-block: ${V[s].cell[`padding-block`]};
              padding-inline: ${V[s].cell[`padding-inline`]};
            }
          }

          & .${G.editableCellWithExpandButton} {
            padding-right: ${V[s].cell[`padding-inline`]};
          }

          & .${G.cellWithExpandButton} .${G.selectArrowContainer} {
            padding-right: ${V[s].cell[`padding-inline`]};
          }

          &.rdg-editable-cell {
            // Стили иконки селекта скопированные из компонента селект атомарной либы
            & .${G.selectArrow} {
              margin-left: 12px;
              margin-right: -2px;
              margin-block: -1px;
            }
          }

          &.expanded-row-cell {
          }
          ${ss.allRows}

          ${xo}
          ${Co}
          ${So}
          ${c===`cell`&&bo}
        }

        & .rdg-editor-container {
          padding-block: ${V[s].editorCell[`padding-block`]};
          padding-inline: ${V[s].editorCell[`padding-inline`]};
        }

        // fullheight for rowDetailPanel
        & .rdg-row.${ii} .rdg-cell > * {
          height: 100%;
        }

        & .rdg-header-row {
          z-index: 5;
          & .rdg-cell {
            contain: strict; // Важно! Анимация показа иконок (фильтр/сортировка) может влиять на родителя, в частности, когда pined колонка сжата в минимум. Свойство используется для предотвращения этого. внутренний flex контейнер НИКАК не может повлиять на ширину своего родителя.
            display: flex;
            width: 100%;
            min-width: 0;
            overflow: hidden;

            .${W.headerCellLeftIcons} {
              flex-shrink: 0;
              margin-right: 6px;
              display: inline-flex;
              gap: 4px;
              color: ${()=>m.textTertiary};
            }

            .${W.headerCellContainer} {
              display: flex;
              max-height: 16px;
              position: relative;
              width: 100%;
              min-width: 0;
            }

            .${W.headerCellTextContent} {
              display: flex;
              align-items: center;
              flex-shrink: 1;
              min-width: 0; // разрешаем сжатие
              margin-right: 6px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              transition: flex 0.2s ease; // анимация сжатия
            }

            ${No}

            ${Po}

            color: ${H.headerTextColor};
            border-block-end: 1px solid ${H.border};

            align-content: start;
            ${()=>es()}
            ${Jo}
                        ${ss.header}
    
                        overflow: hidden;

            padding-block: 8px !important;
            padding-inline: 16px;

            border-inline-end: 0px;

            &.rdg-cell-draggable {
              cursor: -webkit-grab;
              cursor: -moz-grab;
              cursor: -o-grab;
              cursor: -ms-grab;
              cursor: grab;

              &:active {
                cursor: -webkit-grabbing;
                cursor: -moz-grabbing;
                cursor: -o-grabbing;
                cursor: -ms-grabbing;
                cursor: grabbing;
              }
            }
          }
          ${()=>Eo(n)}

          // для строк шапки не последнего уровня и которые занимают более 1 строки - align-content: center;
                    &:not(:last-of-type):not(:only-of-type) {
            & .rdg-cell:not(.rdg-cell[aria-rowspan='1']) {
              align-content: center;
            }
          }
        }

        // ------------------------------- ↓ border for rows -------------------------------
        /* у последней строки (не summaryRow) добавляем border-bottom с помощью box-shadow 
        - чтобы был отступ снизу и никак не влиял на родителя - на расчет наличия scroll в таблице)
        - чтобы при обычных сценариях он не был виден. Был виден только,
        когда от посл строки до итоговой строки (или конца таблицы) еще много пустого свободного места)
        */

        & :nth-last-child(1 of .rdg-row:not(.rdg-bottom-summary-row)) {
          .rdg-cell {
            box-shadow: 0 1px 0px 0px ${H.border};
          }
        }

        // у всех строк 1 уровня вложенности кроме первой ставим border-top
        & .rdg-row.${ri}:not(.${oi}) {
          & .rdg-cell {
            border-block-start: 1px solid ${H.border};
          }
        }

        ${c===`row`&&Wo}

        // ↓ detail panel row borders
        & .rdg-row {
          // border-top - для всех detail-panel-row
          &.${ii}
            .rdg-cell:not(.${er}) {
            border-block-start: 1px solid ${H.border};
          }

          // border-top - для всех строк, которые после detail-panel-row
          &.${ii} + .rdg-row {
            .rdg-cell:not(.${er}) {
              border-block-start: 1px solid ${H.border};
            }
          }
        }

        // ------------------------------- ↑ border for rows -------------------------------
        // delete hover for detailPanelRow
        & .rdg-row.${ii}:hover {
          background-color: inherit;
        }

        & .rdg-summary-row {
          background-color: ${H.headerColor};
          & .rdg-cell {
            ${qo}
          }

          &.rdg-top-summary-row {
            & .rdg-cell {
              border-block-start: 0px;
              border-block-end: 1px solid var(--rdg-summary-border-color);
            }
          }
          &.rdg-bottom-summary-row {
            & .rdg-cell {
              border-block-start: 1px solid var(--rdg-summary-border-color);
              border-block-end: 0px;
            }
          }
        }
        ${as}
        ${os}

                // style for pre-header
            & .rdg-header-row:has(+ .rdg-header-row) {
          & .rdg-cell {
            text-align: center;
          }
        }
        ${u}
      }
    `}
  & {
    ${({$containerCss:e})=>e}
    ${({$fullScreened:e})=>e&&cs}
  }
`,us=(e,t,n,r,i,a,o,s,c=`inside`)=>{if(s)return`0px`;let l=e??350,u=typeof l==`number`&&l<316?316:l;if(typeof u==`number`||typeof u==`string`){let e=typeof u==`number`?`${u}px`:u,s=t?41:0,l=c===`above`?41:0,d=n?33:0,f=i===0?sa(r,a):i;return`max(316px, calc(${e} - ${(o?s*2:s)+l+d+f}px))`}},ds=(e,t,n,r,i,a,o,s,c,l,u=`inside`)=>{if(i){let e=us(Zi.HEIGHT_TABLE,n,r,a,o,s,c,l,u);return{height:e,maxHeight:e}}let d=e=>us(e,n,r,a,o,s,c,l,u),f=d(e);return{height:f,maxHeight:t===void 0?f:d(t)}}})))()}function ps({row:e,column:t,columnConfig:n,onRowChange:r}){let i=An(),a=t?.editingCell?.selectProps,o=n.editingCell,s=e[t.key],c=typeof o.component==`function`||o.component===`inputNumber`||o.component===`inputString`?[]:o?.options.type===`constant`?o?.options.options:i?.[o?.options.optionsKeyInRowContext]??[],l=c.find(e=>e.value===s)?.value?.toString?.()??``,u=(0,ms.useRef)(null),d=Jn();(0,ms.useEffect)(()=>{let e=setTimeout(()=>{u.current?.click?.()},0);return()=>clearTimeout(e)},[]);let f=[...c.map(e=>({value:e.value.toString(),label:e.text.toString()}))];return(0,hs.jsx)(Mt,{ref:u,portal:d,value:l,size:V[i.rowSize].combobox,onChange:n=>{typeof n==`string`&&r({...e,[t.key]:n},!0)},view:`clear`,items:f,...a})}var ms,hs;function gs(){return(gs=e((()=>{jt(),ms=t(a(),1),z(),U(),hs=o()})))()}var _s;function vs(){return(vs=e((()=>{Zt(),u(),_s=p(Qt)`
  ${({$align:e})=>e&&f`
      & input {
        text-align: ${e};
      }
    `}
`})))()}function ys(e){e?.focus(),e?.select()}function bs({row:e,column:t,onRowChange:n,onClose:r}){let{rowSize:i}=An(),a=t?.editingCell?.inputProps;return(0,Ss.jsx)(Yt,{size:V[i].input,view:`clear`,ref:ys,value:e[t.key],onChange:r=>n({...e,[t.key]:r.target.value}),onBlur:()=>r(!0,!1),...a})}function xs({row:e,column:t,onRowChange:n,onClose:r,formatOptions:i}){let{rowSize:a}=An(),o=t?.editingCell?.inputProps,{decimalSeparator:s,thousandSeparator:c,minimumFractionDigits:l,maximumFractionDigits:u,alignContent:d}=(()=>{let e={type:`number`,decimalSeparator:`,`,thousandSeparator:` `,minimumFractionDigits:0,maximumFractionDigits:0,alignContent:`left`};return!i||i===`number`?e:`type`in i&&i.type===`number`?{...e,...i}:e})();return(0,Ss.jsx)(_s,{ref:ys,size:V[a].input,value:e[t.key],onChange:(r,i)=>{i&&n({...e,[t.key]:i.floatValue??i.formattedValue})},decimalSeparator:s,thousandSeparator:c,decimalScale:u,fixedDecimalScale:l!==void 0,allowNegative:!0,onBlur:()=>r(!0,!1),$align:d,view:`clear`,...o})}var Ss;function Cs(){return(Cs=e((()=>{qt(),a(),z(),U(),vs(),Ss=o()})))()}var ws,Ts;function Es(){return(Es=e((()=>{ws=e=>{let t=e;return typeof t?.editable==`boolean`&&!!t.editable},Ts=(e,t,n)=>e?e.editable===void 0?!n||n(t):typeof e.editable==`boolean`?e.editable:e.editable(t):!1})))()}var Ds,Os,ks,As,js;function Ms(){return(Ms=e((()=>{Ds=a(),Os=`[filter-focus]`,ks=tn(`TABLE_CANVAS_FILTER`),As=e=>{if(!e)return null;let t=e;return{tag:e.tagName,role:e.getAttribute(`role`),id:t.id||null,tabindex:e.getAttribute(`tabindex`),floatingFocusable:e.hasAttribute(`data-floating-ui-focusable`)}},js=()=>{let e=(0,Ds.useRef)(null);return(0,Ds.useEffect)(()=>{ks(Os,`mount`,{refInput:As(e.current),active:As(document.activeElement)});let t=!0,n=n=>{if(!t)return;let r=e.current,i=n.target;r&&i&&i!==r&&i===r.closest(`[data-floating-ui-focusable]`)&&(ks(Os,`focusin-redirect`,{from:As(i)}),r.focus(),t=!1)};document.addEventListener(`focusin`,n,!0);let r=0,i=requestAnimationFrame(()=>{r=requestAnimationFrame(()=>{e.current?.focus(),ks(Os,`raf-focus`,{active:As(document.activeElement)})})}),a=setTimeout(()=>{t=!1},300),o=[50,150,300].map(t=>setTimeout(()=>{ks(Os,`t+${t}`,{active:As(document.activeElement),focusedOurInput:document.activeElement===e.current})},t));return()=>{document.removeEventListener(`focusin`,n,!0),cancelAnimationFrame(i),cancelAnimationFrame(r),clearTimeout(a),o.forEach(clearTimeout)}},[]),e}})))()}function Ns(e){[`ArrowLeft`,`ArrowRight`].includes(e.key)&&e.stopPropagation()}function Ps(e){return Object.entries(e)}function Fs(e){if(e)return e.filtersInfo?Ps(e.filtersInfo).reduce((e,[t,n])=>(e[t]=n.clearedValue,e),{}):e.clearedValue}var Is;function Ls(){return(Ls=e((()=>{Is=e=>{let{tableConfig:t,columnConfig:n}=e,r=n.some(e=>!!e.filtering),i=t.filtering?.sidebarConfig?.items&&Object.values(t.filtering.sidebarConfig.items).some(e=>!!e?.customRenderFn);return(r||i)??!1}})))()}var Rs,zs,Bs,Vs,Hs;function Us(){return(Us=e((()=>{I(),Jt(),S(),y(),u(),U(),Rs=p(L)`
  background-color: ${H.white};
  /* закомментировано, пока beforeList не sticky
  position: sticky;
  top: 0;
  z-index: 1; */
  position: relative;
  ${({$listIsNonEmpty:e})=>e&&f`
      padding-bottom: 6px;
      &::after {
        content: '';
        position: absolute;
        bottom: 3px;
        left: 0;

        width: 100%;

        border-bottom: 1px solid ${H.border};
      }
    `}
  ${({$beforeList:e})=>e&&f`
      padding-top: 6px;
      &::before {
        content: '';
        position: absolute;
        top: 3px;
        left: 0;

        width: 100%;

        border-bottom: 1px solid ${H.border};
      }
    `}
`,zs={small:()=>({...b.bodyXS,padding:`10px 12px`,borderRadius:`6px`}),medium:()=>({...b.bodyS,padding:`10px 12px`,borderRadius:`8px`}),big:()=>({...b.bodyM,padding:`10px 12px`,borderRadius:`10px`})},Bs=p.ul`
  * {
    box-sizing: border-box;
  }
  padding: 0px;
  margin: 0px;
  max-height: ${({$maxHeight:e})=>e||`360px`};
  overflow-y: auto;
  overflow-x: hidden;
`,Vs=p.li`
  cursor: pointer;
  display: flex;
  align-items: center;
  min-width: 0;
  overflow-wrap: anywhere;

  ${({$size:e=`medium`,$selected:t})=>f({...zs[e](),...t&&{backgroundColor:H.headerColor},...!t&&{"&:hover":{backgroundColor:m.surfaceTransparentSecondaryHover}}})}
  ${({$css:e})=>e}
`,Hs=p(Xt)`
  && .input-wrapper {
    border-radius: 8px;
  }
`})))()}function Ws(e,t){return e===`single`}var Gs,Ks,qs,Js,Ys;function Xs(){return(Xs=e((()=>{I(),k(),$t(),F(),S(),Gs=a(),U(),Ms(),Ls(),Us(),Ks=o(),qs={xs:`16px`,s:`24px`,m:`24px`},Js=(e,t,n)=>Ws(t,n)?e.value===n:n.some(t=>t===e.value),Ys=({value:e,onChange:t,mode:n=`single`,options:r,tabIndex:i,beforeList:a,afterList:o,size:s=`medium`,listMaxHeight:c=`360px`,width:l})=>{let[u,d]=(0,Gs.useState)(r.find(t=>t.value===e)?.text??``),f=js(),p=(0,Gs.useMemo)(()=>new Map(r.map(e=>[e.value,e.text])),[r]),h=(0,Gs.useMemo)(()=>Ws(n,e)?u===``||p.get(e)===u?r:r.filter(e=>e.text.toLowerCase().includes(u.toLowerCase())):u===``?r:r.filter(e=>e.text.toLowerCase().includes(u.toLowerCase())),[u,n,r,p,e]),g={indeterminate:e?.length!==0&&e?.length!==r.length,checked:e?.length!==0&&e?.length===r.length,onChange:()=>{}},_=s===`big`?`m`:`s`,v=s===`small`?`xs`:`s`,y=qs[v];return(0,Ks.jsxs)(L,{$css:{width:l??`unset`},children:[(0,Ks.jsx)(Hs,{ref:f,size:V[s].input,autoComplete:`off`,tabIndex:i,value:u,onChange:e=>{d(e.target.value)},onClick:e=>{e.stopPropagation()},onKeyDown:Ns}),(0,Ks.jsxs)(Bs,{$maxHeight:c,children:[a,!Ws(n,t)&&h.length>1&&(0,Ks.jsx)(Rs,{$listIsNonEmpty:!!h.length,$beforeList:!!a,children:(0,Ks.jsxs)(Vs,{$size:s,$selected:g.checked,onClick:()=>{d(``),g.checked?t([]):t(r.map(e=>e.value))},children:[(0,Ks.jsx)(D,{...g,size:_,style:{pointerEvents:`none`,marginRight:`8px`}}),`Выбрать всё`]})}),h.length===0?(0,Ks.jsx)(en,{size:`s`,variant:`not-result`,title:`Ничего не найдено`}):h.map(r=>{let i=Js(r,n,e);return(0,Ks.jsxs)(Vs,{$size:s,$selected:i,onClick:()=>{if(Ws(n,t))t(r.value),d(r.text);else if(!Ws(n,e)){let n=new Set(e);n[n.has(r.value)?`delete`:`add`](r.value),t([...n])}},children:[n===`single`&&(0,Ks.jsx)(`span`,{style:{width:y,minWidth:y,display:`inline-flex`,justifyContent:`center`,alignItems:`center`,marginRight:`8px`,visibility:i?`visible`:`hidden`},children:(0,Ks.jsx)(Ve,{size:v,color:m.textAccent})}),n===`multiple`&&(0,Ks.jsx)(D,{checked:i,onChange:()=>{},size:_,style:{pointerEvents:`none`,marginRight:`8px`}}),r.text]},r.value)}),o]})]})}})))()}var Zs,Qs;function $s(){return($s=e((()=>{Zs=a(),Qs=(e,t,n)=>(0,Zs.useMemo)(()=>{let r=new Set;return e.forEach(e=>{e.filtering&&r.add(e.filtering.keyInFilterState)}),Object.keys(t??{}).forEach(e=>r.add(e)),Array.from(r).reduce((e,t)=>(e[t]={label:n?.filtering?.filtersInfo?.[t]?.label??t,clearedValue:n?.filtering?.filtersInfo?.[t]?.clearedValue??n.filtering?.clearedValue?.[t]??void 0},e),{})},[e,t,n.filtering?.clearedValue,n.filtering?.filtersInfo])})))()}var ec,tc;function nc(){return(nc=e((()=>{ec=a(),tc=(e,t)=>(0,ec.useMemo)(()=>{let n={};return e.forEach(e=>{if(e.filtering?.component===`select`){let r=e.filtering.keyInFilterState,i=[];if(e.filtering.selectOptions.type===`constant`)i=e.filtering.selectOptions.options?.map(e=>({label:e.text?.toString()??e.value.toString(),value:e.value}))??[];else if(t){let n=t[e.filtering.selectOptions.optionsKeyInHeaderContext];i=((Array.isArray(n)?n:void 0)?.filter(e=>e&&e.value!==void 0)??[]).map(e=>({label:e.text?.toString()??e.value.toString(),value:e.value}))??[]}i.length>0&&(n[r]=i)}}),n},[e,t])})))()}var rc,ic;function ac(){return(ac=e((()=>{rc=a(),$s(),nc(),ic=({columnConfig:e,filters:t,tableConfig:n,headerContextValue:r})=>({options:tc(e,r),filtersInfo:Qs(e,t,n),filtersOrder:(0,rc.useMemo)(()=>{let t=n.filtering?.sidebarConfig?.order||[],r=[],i=[];e.forEach(e=>{e.filtering&&i.push(e.filtering.keyInFilterState||e.key)}),n.filtering?.sidebarConfig?.items&&Object.keys(n.filtering.sidebarConfig.items).forEach(e=>{i.includes(e)||r.push(e)});let a=[],o=[...r],s=[...i];return t.forEach(e=>{let t=o.indexOf(e);if(t>=0){a.push(e),o.splice(t,1);return}let n=s.indexOf(e);n>=0&&(a.push(e),s.splice(n,1))}),a.push(...o),a.push(...s),a},[e,n.filtering?.sidebarConfig])})})))()}var oc,sc,cc,lc,uc,dc;function fc(){return(fc=e((()=>{rn(),an(),a(),U(),fs(),ac(),oc=o(),sc=1,cc=8,lc=`${sc}px solid ${H.border}`,uc={},dc=({isOpened:e,activeView:t,columnConfig:n,tableConfig:r,headerContextValue:i,$borderLeftTopRadiusRounded:a,$borderRightTopRadiusRounded:o})=>{let[s,c]=r.filtering?.state??[void 0,void 0],{options:l,filtersInfo:u,filtersOrder:d}=ic({columnConfig:n,filters:s,tableConfig:r,headerContextValue:i}),{filterList:f,clearAll:p}=nn({filters:s??uc,options:l,updateFilters:(e,t)=>{c&&c(n=>({...n??uc,[e]:t}))},updateAllFilters:e=>{c?.(e)},filtersInfo:u,order:d});return r.filtering?(0,oc.jsx)(on,{clearAll:p,opened:e,items:f,chipPresentation:`legacy`,ellipsisLabel:!0,sizeOnOpen:33,paddingTop:0,paddingInline:cc,maxHeight:33,extraCss:{marginTop:0,borderInline:lc,borderTop:lc,borderTopLeftRadius:a?8:void 0,borderTopRightRadius:o?8:void 0,backgroundColor:H.white,transition:`all ${ni}s ease`,...t===`cards`&&{backgroundColor:`transparent`,borderColor:`transparent`}},chipStyle:r.filtering.chipStyle,renderGroupLabel:r.filtering.renderGroupLabel,renderChipLabel:r.filtering.renderChipLabel}):null}})))()}var pc,mc,hc;function gc(){return(gc=e((()=>{I(),sn(),a(),u(),pc=o(),mc=p(cn)`
  &.popover-root {
    padding: 0;
  }
`,hc=({opened:e,setIsOpen:t,children:n,popoverInnerCss:r,...i})=>(0,pc.jsx)(mc,{opened:e,onToggle:t,id:`popover`,flip:!0,shift:!0,offset:6,hasArrow:!1,...i,children:(0,pc.jsx)(L,{$css:r,children:n})})})))()}var _c,vc;function yc(){return(yc=e((()=>{_c=o(),vc=({render:e})=>(0,_c.jsx)(_c.Fragment,{children:e()})})))()}var bc,xc,Sc;function Cc(){return(Cc=e((()=>{a(),U(),Xs(),Us(),yc(),Ls(),bc=o(),xc=()=>null,Sc=e=>{let{columnConfig:t,popoverIsOpen:n,setPopoverIsOpen:r,tabIndex:i,headerContextState:a}=e,{filters:o,setFilters:s,rowSize:c}=a,l=t.filtering;if(!l||!n)return null;if(l.component===`custom`)return(0,bc.jsx)(vc,{render:()=>l.customRender(e)});if(l.component===`input`){let e=l.keyInFilterState?l.keyInFilterState:t.key;return(0,bc.jsx)(Hs,{size:V[c].input,autoComplete:`off`,autoFocus:!0,tabIndex:i,value:o?.[e],onChange:t=>{s?.(n=>({...n,[e]:t.target.value}))},onClick:e=>{e.stopPropagation()},onKeyDown:Ns,width:ci[c]})}let u=l.keyInFilterState,d=o?.[u],f=l.filter.typeOfValue,{value:p,onChange:m}=f===`single`?{value:d,onChange:e=>{s?.(t=>({...t,[u]:e})),r(!1)}}:{value:d,onChange:e=>{s?.(t=>({...t,[u]:e}))}},h=(()=>{if(l.selectOptions.type===`constant`)return l.selectOptions.options;let e=l.selectOptions.optionsKeyInHeaderContext;return e in a?a?.[e]??[]:[]})(),g=l?.beforeList??xc,_=l?.afterList??xc;return(0,bc.jsx)(Ys,{tabIndex:i,size:c,mode:f,value:p,onChange:m,options:h,beforeList:(0,bc.jsx)(g,{...e}),afterList:(0,bc.jsx)(_,{...e}),listMaxHeight:l.listMaxHeight??`360px`,width:ci[c]})}})))()}var wc;function Tc(){return(Tc=e((()=>{M(),u(),wc=p(he)`
  &:hover {
    background-color: transparent;
  }
`})))()}var Ec,Dc,Oc;function kc(){return(kc=e((()=>{I(),F(),S(),Ec=t(a(),1),U(),at(),Tc(),Dc=o(),Oc=(0,Ec.forwardRef)(({redSquare:e,...t},n)=>(0,Dc.jsxs)(wc,{ref:n,size:`s`,view:`clear`,style:{width:16,height:16,position:`relative`},...t,children:[(0,Dc.jsx)(L,{$css:{position:`absolute`,top:-3,right:-3,width:`6px`,aspectRatio:`1`,borderRadius:`50%`,transition:ot,backgroundColor:`transparent`,transform:`scale(0)`,...e&&{backgroundColor:H.red,transform:`scale(1)`}}}),(0,Dc.jsx)(ze,{size:`xs`,color:m.textSecondary})]}))})))()}var Ac,jc,Mc;function Nc(){return(Nc=e((()=>{v(),Ac=t(a(),1),Ni(),z(),U(),Wi(),gc(),Cc(),kc(),jc=o(),Mc=({columnConfig:e,tabIndex:t})=>{let n=Fn(),{filters:r,clearedFiltersValue:i}=n,a=(()=>{let t=e.filtering?.keyInFilterState;if(!t)return!1;let n=r?.[t],a=i?.[t];if(e.filtering?.component===`custom`){let t=e.filtering;return t.compareWithClearedValue?t.compareWithClearedValue(a,n):JSON.stringify(n)===JSON.stringify(a)}let o=e.filtering?.component===`input`||e.filtering?.component===`select`?e.filtering.filter:void 0;return typeof o==`object`&&o.typeOfValue===`multiple`?Array.isArray(a)?n.length===a.length&&n.sort().join()===a.sort().join():!1:n===a})(),[o,s]=(0,Ac.useState)(!1);return(0,jc.jsx)(`div`,{className:` ${a?``:W.headerCellFilterIsActive} ${W.headerCellFilterIsAvailable}`,children:(0,jc.jsx)(Mi,{text:`Отфильтровать по данной колонке`,placement:`top`,animated:!0,target:(0,jc.jsx)(hc,{placement:`bottom-start`,hasTail:!1,opened:o,setIsOpen:s,target:(0,jc.jsx)(Oc,{redSquare:!a}),popoverInnerCss:`
            padding: 4px;
            background-color: ${H.white};
            border-radius: 8px;
            box-shadow: ${C.shadowDownSoftS};
            `,zIndex:`9001`,children:(0,jc.jsx)(Sc,{columnConfig:e,popoverIsOpen:o,setPopoverIsOpen:s,tabIndex:t,headerContextState:n,filterSource:`header`})})})})}})))()}function Pc({event:{currentTarget:e,target:t},scrollThreshold:n=100}){let r=t;return r.scrollTop+n>=r.scrollHeight-r.clientHeight}var Fc,Ic,Lc,Rc,zc,Bc;function Vc(){return(Vc=e((()=>{Fc=`skeletonXXXXXXXXX`,Ic=`SKELETON_CELLS_XXXXXXXXX`,Lc={[Fc]:!0},Rc=(e,t)=>{let n=e?.[Ic];return n?(n.add(t),{...e,[Ic]:n}):{...e,[Ic]:new Set([t])}},zc=e=>({...e,[Fc]:!0}),Bc=e=>{let t={...e};return delete t?.[Fc],t}})))()}var Hc,Uc;function Wc(){return(Wc=e((()=>{mr(),Hc=e=>!!e?.[sr.IS_DETAIL_PANEL_ROW],Uc=e=>!!e?.[pr.IS_HAVE]})))()}var Gc,Kc,qc,Jc,Yc;function Xc(){return(Xc=e((()=>{P(),Gc=t(a(),1),u(),z(),U(),Kc=o(),qc=p(w)(({$css:e})=>e),Jc=e=>{let t=Jn(),{rowSize:n}=Fn();return(0,Kc.jsx)(qc,{portal:t,listWidth:si[n],size:V[n].input,...e})},Yc=({onClose:e,isOpen:t,portal:n,...r})=>{let i=Jn(),{rowSize:a}=Fn();return(0,Gc.useEffect)(()=>{if(!t)return;let r=t=>{let r=null;typeof n==`string`?r=document.getElementById(n):n&&`current`in n?r=n.current:i?.current&&(r=i.current),r&&!r.contains(t.target)&&e&&e()},a=t=>{t.key===`Escape`&&e&&e()};return document.addEventListener(`mousedown`,r),document.addEventListener(`keydown`,a),()=>{document.removeEventListener(`mousedown`,r),document.removeEventListener(`keydown`,a)}},[t,e,n,i]),(0,Kc.jsx)(qc,{listWidth:si[a],size:V[a].input,closeOnOverlayClick:!1,...r})}})))()}var Zc,Qc,$c,el,tl;function nl(){return(nl=e((()=>{Zc=t(a(),1),Qc=o(),$c=(0,Zc.createContext)(null),el=()=>{let e=(0,Zc.useContext)($c);if(e===void 0)throw Error(`useRowInstrumentsCtx должен вызываться внутри контекста`);return e},tl=({children:e,value:t})=>(0,Qc.jsx)($c.Provider,{value:t,children:e})})))()}var rl;function il(){return(il=e((()=>{ma(),rl=e=>e===la})))()}function al({row:e,rowIdx:t,onRowChange:n}){let r=el(),i=Fn();if(!r)return null;let{items:a,dropdownProps:o}=r({row:Br(e),rowIdx:t,onRowChange:e=>{n(Br(e))},additional:i});if(a.length===0)return null;if(o?.useItemContentAsButtonContent&&a.length===1&&a[0]){let e=a[0],t=e.contentLeft??e.contentRight;if(t)return(0,ol.jsx)(ll,{title:e.label,onClick:t=>{o?.onItemSelect?o.onItemSelect(e,t):e.onItemSelect&&e.onItemSelect(e,t)},children:t})}return(0,ol.jsx)(Jc,{onItemSelect:(e,t)=>{e.onItemSelect&&e.onItemSelect(e,t)},items:a,...o,children:(0,ol.jsx)(ll,{...cl})})}var ol,sl,cl,ll,ul;function dl(){return(dl=e((()=>{M(),F(),a(),u(),Xc(),z(),Vr(),ma(),nl(),ol=o(),sl=p(he)({flexShrink:0}),cl={title:`Инструменты строки`,children:(0,ol.jsx)(Se,{size:`xs`,color:`inherit`})},ll=({children:e,...t})=>(0,ol.jsx)(sl,{view:`secondary`,size:`xs`,...t,children:e}),ul={key:la,name:``,width:56,minWidth:56,maxWidth:56,cellClass:`${ua}`,headerCellClass:`${ua} ${da}`,summaryCellClass:`${ua} ${fa}`,frozen:!0,resizable:!1,sortable:!1,renderCell(e){return(0,ol.jsx)(al,{...e})}}})))()}var fl,pl,ml;function hl(){return(hl=e((()=>{fl={key:{value:`key`,label:`Ключ`},text:{value:`text`,label:`Текст`},keyText:{value:`keyText`,label:`Ключ и текст`},textKey:{value:`textKey`,label:`Текст и ключ`}},pl=`SERVICE_KEY_TEXT_PARENT`,fl.keyText.value,ml=Object.values(fl)})))()}var gl,_l,vl,yl,bl,xl;function Sl(){return(Sl=e((()=>{I(),F(),S(),a(),U(),hl(),gl=o(),_l=e=>e?typeof e==`boolean`?e:e.showInControl??!0:!1,vl=(e,t)=>typeof e==`function`?e({keyText:t}):e,yl=({keyText:e,key:t,text:n})=>{let r=[];switch(e){case`key`:r.push(t);break;case`keyText`:r.push(t,n);break;case`textKey`:r.push(n,t);break;default:r.push(n)}return r},bl=(e,t)=>e.reduce((e,n)=>{if(!n.keyText)return e.push(n),e;let r={...vl(n.keyText,t),[pl]:n.key},i={...n,keyText:r},a=yl({keyText:t,key:r,text:i});return e.push(...a),e},[]),xl=({keyText:e,onItemSelect:t,rowSize:n})=>ml.map(r=>({...r,contentLeft:(0,gl.jsx)(L,{$css:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,visibility:e===r.value?`visible`:`hidden`},children:(0,gl.jsx)(Ve,{size:n?V[n].icon:`s`,color:m.textInfo})}),...t&&{onItemSelect:()=>t(r.value)}}))})))()}var Cl,wl;function Tl(){return(Tl=e((()=>{_e(),F(),a(),Xc(),Ni(),z(),Sl(),Cl=o(),wl=({keyText:e,setKeyText:t,className:n,...r})=>{let{rowSize:i}=Fn();return(0,Cl.jsx)(Jc,{onItemSelect:e=>{t(e.value)},items:xl({keyText:e,rowSize:i}),children:(0,Cl.jsx)(Mi,{text:`Ключ текст`,animated:!0,target:(0,Cl.jsx)(te,{size:`m`,className:n,style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},...r,children:(0,Cl.jsx)(je,{color:`inherit`})})})})}})))()}var El,Dl;function Ol(){return(Ol=e((()=>{El=a(),Sl(),Dl=({tableConfigKeyTextBoolean:e,columnConfig:t,keyText:n})=>(0,El.useMemo)(()=>e?t.reduce((e,t)=>{if(t.keyText){let r={keyKey:vl(t.keyText,n).key,textKey:t.key};e.set(r.keyKey,r),e.set(r.textKey,r)}return e},new Map):new Map,[t,n,e])})))()}var kl,Al,jl;function Ml(){return(Ml=e((()=>{kl=a(),Al=e=>{let t=`text`;return!e||typeof e==`boolean`?t:e.defaultActiveOption??t},jl=e=>{let[t,n]=(0,kl.useState)(()=>Al(e));return{keyText:t,setKeyText:n}}})))()}function Nl(e,t){let n=0;for(;n<e.length;)t(e[n])?e.splice(n,1):n+=1;return e}function Pl(e,t,n){let r=0;for(;r<e.length;)t(e[r])?e.splice(r,1,...n):r+=1;return e}function Fl(e,t,n){let r=e[t],i=e[n];r&&i&&(e[n]=r,e[t]=i)}function Il({colsWithKeyTextMap:e,sourceKey:t,targetKey:n,orderArrayForChanging:r,keyText:i,sourceColumnOrderIndex:a,targetColumnOrderIndex:o}){let s=e.get(t),c=e.get(n);if(s||c){if(s&&!c){let{keyKey:e,textKey:n}=s,a=t===e?n:e;Nl(r,e=>e===a);let o=r.findIndex(e=>e===t);if(o===-1)return;let c=yl({keyText:i,key:e,text:n});r.splice(o,1,...c)}else if(!s&&c){let{keyKey:e,textKey:s}=c,l=a<o,u=yl({keyText:i,key:e,text:s});if(u.length<=1)return;let d=n===u[0],f=r.findIndex(e=>e===t);if(l){if(d){Fl(r,f,f-1);return}return}if(!l){if(d)return;d||Fl(r,f,f+1);return}}else if(s&&c){let{keyKey:e,textKey:l}=s,{keyKey:u,textKey:d}=c;if(e===u){r[a]=t,r[o]=n;return}if(i===`key`||i===`text`)return;let f=t===e?l:e;Nl(r,e=>e===f);let p=r.findIndex(e=>e===t);if(p===-1)return;let m=yl({keyText:i,key:e,text:l}),h=yl({keyText:i,key:u,text:d}),g=a<o,_=n===h[0];if(g){if(_){Fl(r,p,p-1),r.splice(p-1,1,...m);return}_||r.splice(p,1,...m);return}if(!g){if(_){r.splice(p,1,...m);return}_||(Fl(r,p,p+1),r.splice(p+1,1,...m))}}}}function Ll({colsWithKeyTextMap:e,keyText:t,currentId:n,borderPlacement:r,tableConfigKeyTextBoolean:i}){if(!i)return null;let a=e.get(n);if(!a||t===`key`||t===`text`)return null;let o=r===`bottom`,{keyKey:s,textKey:c}=a,l=yl({keyText:t,key:s,text:c});return o?n===l[0]?`top`:null:n===l[1]?`bottom`:null}function Rl({colsWithKeyTextMap:e,draggingId:t,currentIsDraggingOver:n,currentId:r,tableConfigKeyTextBoolean:i}){if(!i||!n)return null;let a=e.get(t),o=e.get(r);if(!o||!a)return null;let{keyKey:s}=o,{keyKey:c}=a;return s!==c&&null}var zl,Bl,Vl,Hl;function Ul(){return(Ul=e((()=>{Sl(),il(),ma(),ya(),rr(),zl=({orderArrayForChanging:e})=>{let t=new Set(e),n=new Set;return[$n,la,ga].forEach(e=>{t.has(e)&&(t.delete(e),n.add(e))}),t.forEach(e=>{n.add(e)}),Array.from(n)},Bl=({prevOrder:e,defaultOrder:t})=>{let n=[...e],r=new Set(n),i;return t.forEach(e=>{if(!r.has(e)){let t=i===void 0?0:n.indexOf(i)+1;n.splice(t,0,e),r.add(e)}i=e}),n},Vl=({keyText:e,orderArrayForChanging:t,colsWithKeyTextMap:n})=>{let r=new Map(t.map((e,t)=>[e,t])),i={},a={},o={},s={};t.forEach(c=>{let l=n.get(c);if(!l)return;let{keyKey:u,textKey:d}=l,f=`${u}${d}`;if(i[f]||a[f]||o[f]||s[f])return;let p=r.get(u),m=r.get(d);if(typeof p!=`number`||typeof m!=`number`){let n=p??m;if(n===void 0)return;let r=t[n],a=yl({keyText:e,key:u,text:d});i[f]=e=>{let t=e.findIndex(e=>e===r);e.splice(t,1,...a)};return}let h=yl({keyText:e,key:u,text:d});if(e===`key`||e===`text`){let t=e===`key`?d:u,n=e===`key`?u:d;a[f]=e=>{Nl(e,e=>e===n),Pl(e,e=>e===t,[n])};return}let g=Math.min(p,m),_=Math.max(p,m),v=[t[g],t[_]],y=h.every((e,t)=>e===v[t]);if(_-g<=1){if(y)return;let e=t[g],n=t[_];o[f]=t=>{t[g]=n,t[_]=e};return}let b=t[_],x=t[g];s[f]=e=>{let t=e.findIndex(e=>e===b),n=e.findIndex(e=>e===x);t!==void 0&&n!==void 0&&(y?e.splice(n+1,0,e.splice(t,1)[0]):e.splice(n,0,e.splice(t,1)[0]))}}),Object.values(i).forEach(e=>{e(t)}),Object.values(a).forEach(e=>{e(t)}),Object.values(o).forEach(e=>{e(t)}),Object.values(s).forEach(e=>{e(t)})},Hl=({columnConfig:e,tableConfigDefaultOrder:t,selectingRowsIsActive:n,rowsGroupingIsActive:r,showRowInstruments:i,colsWithKeyTextMap:a,keyText:o})=>{let s=[];return n&&s.push($n),i&&s.push(la),r&&s.push(ga),t&&t.forEach(t=>{t===`checkbox-row`||rl(t)||t===`_group-col`||(e.find(e=>e.key===t)||a.has(t))&&s.push(t)}),e.forEach(e=>{s.findIndex(t=>t===e.key)>=0||s.push(e.key)}),Vl({keyText:o,orderArrayForChanging:s,colsWithKeyTextMap:a}),zl({orderArrayForChanging:s})}})))()}var Wl,Gl;function Kl(){return(Kl=e((()=>{il(),Ul(),Wl=(e,t,n)=>{let r=[...e];return r.splice(t,n),r},Gl=({sourceKey:e,targetKey:t,reorderIsActive:n,setColumnsOrder:r,onReorderingHeader:i,tableConfigKeyTextBoolean:a,keyText:o,colsWithKeyTextMap:s})=>{n&&(rl(e)||rl(t)||r(n=>{let r=n.findIndex(t=>t===e),c=n.findIndex(e=>e===t),l=Wl(n,r,1);return l.splice(c,0,e),a&&Il({keyText:o,sourceKey:e,targetKey:t,colsWithKeyTextMap:s,sourceColumnOrderIndex:r,targetColumnOrderIndex:c,orderArrayForChanging:l}),i&&i({newOrder:l,sourceKey:e,targetKey:t}),l}))}})))()}var ql;function Jl(){return(Jl=e((()=>{I(),M(),qt(),S(),u(),p(L)({height:`40px`,display:`flex`,alignItems:`center`,paddingInline:`8px`,marginBottom:`12px`}),ql=p(L)({height:`112px`,marginInline:`-16px`,paddingInline:`16px`,marginBottom:`14px`,display:`flex`,alignItems:`center`,flexWrap:`wrap`,gap:`8px`}),p(Yt)`
  && .input-wrapper {
    height: 100%;
    max-height: 40px;
    padding-block: 12px;
    padding-inline: 10px;
    border-radius: 8px;
    background: ${()=>m.surfaceTransparentPrimary};
  }
`,p(he)`
  background-color: transparent;
  height: 100%;
  width: 24px !important;
  color: ${()=>m.textSecondary};
  &:hover {
    background-color: transparent;
    color: ${()=>m.textSecondary};
  }
`})))()}var Yl,Xl;function Zl(){return(Zl=e((()=>{I(),ne(),ln(),F(),S(),a(),Jl(),Yl=o(),Xl=({clearLocalPinned:e,disabledClearPinnedButton:t,resetToDefaultOrder:n,disableResetToDefaultOrderButton:r,allColumnsIsVisible:i,allColumnsVisibilityChanger:a,columnsControlConfig:o})=>(0,Yl.jsxs)(ql,{children:[o.pinning&&(0,Yl.jsx)(N,{view:`secondary`,size:`xs`,contentLeft:(0,Yl.jsx)(Pe,{color:`inherit`,size:`xs`}),onClick:e,disabled:t,children:`Открепить все`}),(o.reorderingAside||o.reorderingHeader)&&(0,Yl.jsx)(N,{view:`secondary`,size:`xs`,contentLeft:(0,Yl.jsx)(Be,{color:`inherit`,size:`xs`}),onClick:n,disabled:r,children:`Сбросить порядок`}),o.hiding&&(0,Yl.jsx)(L,{$css:{width:`100%`,padding:`10px 12px`,backgroundColor:m.surfaceTransparentPrimary,borderRadius:`8px`},children:(0,Yl.jsx)(un,{label:`Включить все столбцы`,checked:i,onChange:a,size:`s`,toggleSize:`s`})})]})})))()}var Ql,$l;function eu(){return(eu=e((()=>{I(),F(),S(),a(),Ql=o(),$l=({onMouseEnter:e,onMouseLeave:t,itemIsDragging:n,itemIsHovered:r})=>(0,Ql.jsx)(L,{className:`drag-button`,onMouseEnter:e,onMouseLeave:t,$css:{mr:`8px`,display:`inline`,height:`24px`,...n?{color:m.textSecondary,pointerEvents:`none`}:{color:m.textTertiary,...r&&{color:m.textSecondary}}},children:(0,Ql.jsx)(et,{color:`inherit`})})})))()}var tu,nu;function ru(){return(ru=e((()=>{I(),S(),u(),at(),tu=p(L)(e=>({overflowY:`auto`,marginBottom:`16px`,paddingRight:e.$hasScroll?`8px`:`0`,flexGrow:1,minHeight:`40px`,"& .drag-button":{cursor:`grabbing`},".drag-item":{marginTop:`8px`,"&:first-of-type":{marginTop:`0px`}},"&, & *":{transition:`margin ${rt} ease-in-out`},...e.$isEmptySearch?{display:`flex`,flexDirection:`column`,justifyContent:`center`}:{}})),nu=p(L)(({$isOvered:e,$borderPlacement:t,draggable:n})=>({display:`flex`,alignItems:`center`,paddingInline:`12px`,paddingBlock:`8px`,height:`40px`,borderRadius:`8px`,backgroundColor:m.surfaceTransparentPrimary,...n&&{cursor:`grab`,"&:active":{cursor:`grabbing`},position:`relative`,"&&":{...e&&{...t===`top`?{marginTop:`10px !important`,"&::after":{content:`''`,position:`absolute`,top:`-6px`,left:`0px`,width:`100%`,backgroundColor:m.outlineAccent,height:`2px`,borderRadius:`12px 12px 2px 2px`}}:{marginBottom:`6px`,"&::after":{content:`''`,position:`absolute`,bottom:`-4px`,left:`0px`,width:`100%`,backgroundColor:m.outlineAccent,height:`2px`,borderRadius:`12px 12px 2px 2px`}}}}}}))})))()}var iu,au;function ou(){return(ou=e((()=>{iu=a(),au=({columnsOrder:e,onColumnsReorder:t,setDroppedAsHovered:n})=>{let[r,i]=(0,iu.useState)(``),[a,o]=(0,iu.useState)(``),[s,c]=(0,iu.useState)(`bottom`),l=e=>i(e);return{draggingId:r,draggingOverId:a,borderPlacement:s,handleDragStart:e=>{e.dataTransfer.dropEffect=`move`,o(``),l(e.target?.id??``)},handleDragEnd:()=>l(``),handleDragOver:t=>{t.preventDefault(),t.dataTransfer.dropEffect=`move`;let{id:n}=t.target;if(n&&n!==a&&o(n??``),r&&a){let t=new Map(e.map((e,t)=>[e,t])),n=(t.get(r)??0)<(t.get(a)??0)?`bottom`:`top`;n&&n!==s&&c(n)}},handleDrop:e=>{e.preventDefault(),r&&a&&r!==a&&t(r,a),n(r),l(``),o(``)}}}})))()}var su,cu,lu;function uu(){return(uu=e((()=>{su=a(),cu=`$$dropped:1:`,lu=()=>{let[e,t]=(0,su.useState)(``),n=e=>{t(t=>t.startsWith(cu)?t.split(`:`)[2]??``:e)};return{hoveredId:e,setDroppedAsHovered:n=>{e&&t(`${cu}${n}`)},onDragIconHoverStart:(t,r)=>{!r&&t!==e&&n(t)},onDragIconHoverEnd:(t,r)=>{!r&&e&&n(``)}}}})))()}var du,fu;function pu(){return(pu=e((()=>{Sl(),du=({columnsControlConfig:e,key:t,isHiddenColumn:n,isPinnedColumn:r,columnsConfigMap:i,isKeyText:a,keyText:o,tableConfigKeyTextBoolean:s})=>{let c=e?.columnsLabel?.[t];if(c)return typeof c==`function`?c(n,r):c;let l=i.get(t);if(s&&a){let{keyKey:e,textKey:n}=a;if(t===e){let e=n,t=i.get(e)?.keyText;t&&(l=vl(t,o))}}let u=l?.name,d=l?.nameAsString;return typeof u==`string`&&u||typeof d==`string`&&d||t},fu=(e,{currentKey:t,colsWithKeyTextMap:n,tableConfigKeyTextBoolean:r})=>{if(!r)return null;let i=n.get(t);if(!i)return null;let{keyKey:a,textKey:o}=i;return e.has(a)||e.has(o)?!0:null}})))()}var mu,hu,gu;function _u(){return(_u=e((()=>{I(),M(),ln(),Rt(),F(),pn(),S(),xt(),mu=t(a(),1),Ul(),il(),ya(),rr(),qr(),eu(),ru(),ou(),uu(),pu(),hu=o(),gu=({searchQuery:e=``,columnsOrder:t,onColumnsReorder:n,setPinnedCols:r,setHiddenCols:i,columnConfig:a,columnsControlConfig:o,colsWithKeyTextMap:s,keyText:c,tableConfigKeyTextBoolean:l,disablePinningSet:u,disableHidingSet:d,pinnedColsSet:f,hiddenColsSet:p})=>{let h=(0,mu.useRef)(null),g=(0,mu.useMemo)(()=>t.filter(e=>e!==`checkbox-row`&&e!==`_group-col`&&!rl(e)),[t]),{hoveredId:_,setDroppedAsHovered:v,onDragIconHoverStart:y,onDragIconHoverEnd:b}=lu(),{draggingId:x,draggingOverId:S,borderPlacement:C,handleDragStart:w,handleDragEnd:T,handleDragOver:E,handleDrop:D}=au({columnsOrder:g,onColumnsReorder:n,setDroppedAsHovered:v}),O=(0,mu.useMemo)(()=>new Map(a.map(e=>[e.key,e])),[a]),k=yt(h,`vertical`),ee=typeof k==`boolean`?k:k.vertical,A=!!o.reorderingAside,j=!!o.pinning,te=!!o.hiding,ne=(0,mu.useMemo)(()=>e?g.filter(t=>{let n=s.get(t),r=du({columnsControlConfig:o,columnsConfigMap:O,isHiddenColumn:p.has(t),isPinnedColumn:f.has(t),key:t,isKeyText:n,keyText:c,tableConfigKeyTextBoolean:l});return String(r).toLowerCase().includes(e.toLowerCase())}):g,[g,e,s,o,O,p,f,c,l]),re=!!(ne.length===0&&e);return(0,hu.jsxs)(tu,{onDrop:D,onDragOver:E,ref:h,$hasScroll:ee,$isEmptySearch:re,children:[re&&(0,hu.jsx)(mn,{icon:(0,hu.jsx)(Qe,{size:`m`})}),ne.map(e=>{let t=p.has(e),n=f.has(e),a=d.has(e),h=u.has(e),g=s.get(e),v=du({columnsControlConfig:o,columnsConfigMap:O,isHiddenColumn:t,isPinnedColumn:n,key:e,isKeyText:g,keyText:c,tableConfigKeyTextBoolean:l}),E=()=>{j&&r(n?t=>t.filter(t=>g?t!==g.keyKey&&t!==g.textKey:t!==e):t=>g?[...t,g.keyKey,g.textKey]:[...t,e])},D=()=>{te&&i(t?t=>t.filter(t=>g?t!==g.keyKey&&t!==g.textKey:t!==e):t=>g?[...t,g.keyKey,g.textKey]:[...t,e])},k=Ll({keyText:c,colsWithKeyTextMap:s,currentId:e,borderPlacement:C,tableConfigKeyTextBoolean:l}),ee=S===e,ne=Rl({colsWithKeyTextMap:s,draggingId:x,currentId:e,currentIsDraggingOver:ee,tableConfigKeyTextBoolean:l}),re=fu(d,{colsWithKeyTextMap:s,currentKey:e,tableConfigKeyTextBoolean:l}),ie=fu(u,{colsWithKeyTextMap:s,currentKey:e,tableConfigKeyTextBoolean:l});return(0,hu.jsxs)(nu,{className:`drag-item`,id:e,...A&&{draggable:!0,onDragStart:w,onDragEnd:T,$isOvered:ne??ee,$borderPlacement:k??C,title:`Перетащить колонку`},children:[A&&(0,hu.jsx)($l,{itemIsDragging:x===e,itemIsHovered:_===e,onMouseEnter:()=>y(e,x),onMouseLeave:()=>b(e,x)}),j&&(0,hu.jsx)(he,{disabled:ie??h,id:`pin-column-btn`,title:n?`Открепить`:`Закрепить`,size:`s`,view:`clear`,style:{flexShrink:0},onClick:t=>{E(),o?.pinDomMetadata?.onClick?.(t,{action:n?Kr.UNPIN_COLUMN:Kr.PIN_COLUMN,columnKey:e,enabled:!n})},className:o?.pinDomMetadata?.className,...o?.pinDomMetadata?.dataAttributes,children:n?(0,hu.jsx)(we,{color:m.textSecondary}):(0,hu.jsx)(Pe,{color:m.textSecondary})}),(0,hu.jsx)(L,{$css:{flex:1,minWidth:0},children:(0,hu.jsx)(Bt,{variant:`BodyS`,tooltipText:v,children:v})}),te&&(0,hu.jsx)(L,{title:t?`Показать`:`Скрыть`,$css:{marginLeft:`auto`,flexShrink:0},className:o?.switchDomMetadata?.className,...o?.switchDomMetadata?.dataAttributes,children:(0,hu.jsx)(un,{checked:!t,disabled:re??a,onChange:n=>{D(),o?.switchDomMetadata?.onClick?.(n,{action:t?Kr.SHOW_COLUMN:Kr.HIDE_COLUMN,columnKey:e,enabled:t})},toggleSize:`s`})})]},e)})]})}})))()}var vu,yu;function bu(){return(bu=e((()=>{vu=(e,t)=>[...e].sort().join()===[...t].sort().join(),yu=(e,t)=>({...!vu(e.pinned,t.pinned)&&{pinned:`pinned`},...e.order.join()!==t.order.join()&&{order:`order`},...!vu(e.hidden,t.hidden)&&{hidden:`hidden`}})})))()}var xu,Su;function Cu(){return(Cu=e((()=>{I(),ne(),a(),xu=o(),Su=({confirmAllLocalChanging:e,resetAllLocalChanging:t})=>(0,xu.jsxs)(L,{$css:{height:`32px`,marginTop:`auto`,display:`flex`,justifyContent:`end`,gap:`8px`},children:[(0,xu.jsx)(N,{size:`xs`,view:`secondary`,onClick:t,children:`Отменить`}),(0,xu.jsx)(N,{size:`xs`,view:`accent`,onClick:e,children:`Применить`})]})})))()}var K,wu,Tu,Eu,Du;function Ou(){return(Ou=e((()=>{I(),F(),gn(),K=t(a(),1),Kl(),ma(),ya(),rr(),Zl(),_u(),pu(),bu(),Cu(),wu=o(),Tu=new Set([la,$n,ga]),Eu=e=>e.filter(e=>!Tu.has(e)),Du=({onClose:e,columnsOrder:t,getDefaultColumnsOrder:n,setColumnsOrder:r,pinnedCols:i,setPinnedCols:a,hiddenCols:o,setHiddenCols:s,columnConfig:c,columnsControlConfig:l,colsWithKeyTextMap:u,keyText:d,tableConfigKeyTextBoolean:f})=>{let p=l.applyMode===`instant`,[m,h]=(0,K.useState)(t),[g,_]=(0,K.useState)(i),[v,y]=(0,K.useState)(o),[b,x]=(0,K.useState)(``),S=(0,K.useRef)(!1),C=(0,K.useCallback)(e=>t=>{S.current=!0,e(t)},[]),w=p?t:m,T=p?i:g,E=p?o:v,D=(0,K.useMemo)(()=>p?C(r):h,[p,C,r]),O=(0,K.useMemo)(()=>p?C(a):_,[p,C,a]),k=(0,K.useMemo)(()=>p?C(s):y,[p,C,s]),ee=(0,K.useRef)({order:t,pinned:i,hidden:o});(0,K.useEffect)(()=>{let e=ee.current,n={order:t,pinned:i,hidden:o};if(ee.current=n,!p||!S.current)return;S.current=!1;let c=yu(e,n);Object.keys(c).length!==0&&l.onConfirm?.({order:Eu(n.order),pinned:Eu(n.pinned),hidden:Eu(n.hidden),changed:c},{setColumnsOrder:r,setHiddenCols:s,setPinnedCols:a})},[t,i,o,p]);let A=Object.keys(c).length>=10,j=(0,K.useCallback)(e=>{x(e.target.value.toLowerCase())},[]),te=(0,K.useCallback)(()=>{x(``)},[]),ne=(0,K.useMemo)(()=>{let e=Tu;return n().filter(t=>!e.has(t)).join()===w.filter(t=>!e.has(t)).join()},[w]),re=(0,K.useCallback)((e,t)=>Gl({sourceKey:e,targetKey:t,reorderIsActive:!0,setColumnsOrder:D,keyText:d,tableConfigKeyTextBoolean:f,colsWithKeyTextMap:u}),[u,d,f,D]),ie={confirmAllLocalChanging(){if(r(w),a(T),s(E),l?.onConfirm){let e=yu({order:t,pinned:i,hidden:o},{order:w,pinned:T,hidden:E});l.onConfirm({order:Eu(w),pinned:Eu(T),hidden:Eu(E),changed:e},{setColumnsOrder:r,setHiddenCols:s,setPinnedCols:a})}e()},resetAllLocalChanging(){D(t),O(i),k(o),e()}},ae=(0,K.useMemo)(()=>new Set(E),[E]),M=new Set(l.disableHiding??[]),oe=w.filter(e=>!Tu.has(e)&&!(fu(M,{colsWithKeyTextMap:u,currentKey:e,tableConfigKeyTextBoolean:f})??M.has(e))),N=oe.every(e=>!ae.has(e)),se={allColumnsIsVisible:N,allColumnsVisibilityChanger:()=>{k(e=>{if(N){let t=[...e,...oe];return Array.from(new Set(t))}let t=new Set(oe);return e.filter(e=>!t.has(e))})}},ce=(0,K.useMemo)(()=>new Set(T),[T]),P=new Set(l.disablePinning??[]),le=new Set(l.disablePinning??[]),ue=w.filter(e=>{let t=le.has(e),n=P.has(e);return t&&n}),de=T.length===ue.length;return(0,K.useEffect)(()=>{h(t)},[t]),(0,K.useEffect)(()=>{_(i)},[i]),(0,K.useEffect)(()=>{y(o)},[o]),(0,wu.jsxs)(wu.Fragment,{children:[A&&(0,wu.jsx)(L,{$css:{marginBottom:`12px`},children:(0,wu.jsx)(hn,{placeholder:`Поиск`,value:b,onChange:j,contentLeft:(0,wu.jsx)(`span`,{style:{marginRight:`2px`},children:(0,wu.jsx)(Ye,{})}),contentRight:b?(0,wu.jsx)(_n,{onClick:te,"aria-label":`Очистить поиск`,children:(0,wu.jsx)(Oe,{})}):void 0,clear:!0})}),(0,wu.jsx)(Xl,{disabledClearPinnedButton:de,columnsControlConfig:l,clearLocalPinned:()=>O(e=>e.filter(e=>fu(P,{colsWithKeyTextMap:u,currentKey:e,tableConfigKeyTextBoolean:f})??P.has(e))),resetToDefaultOrder:()=>D(n()),disableResetToDefaultOrderButton:ne,...se}),(0,wu.jsx)(gu,{searchQuery:b,columnsOrder:w,onColumnsReorder:re,setPinnedCols:O,setHiddenCols:k,columnConfig:c,columnsControlConfig:l,colsWithKeyTextMap:u,keyText:d,tableConfigKeyTextBoolean:f,disableHidingSet:M,disablePinningSet:P,pinnedColsSet:ce,hiddenColsSet:ae}),!p&&(0,wu.jsx)(Su,{...ie})]})}})))()}var ku,Au;function ju(){return(ju=e((()=>{I(),a(),Ou(),ku=o(),Au=({opened:e,onClose:t,...n})=>(0,ku.jsx)(L,{$css:{display:`flex`,flexDirection:`column`,height:`100%`,overflow:`hidden`},children:(0,ku.jsx)(Du,{...n,onClose:t,opened:e})})})))()}var Mu,Nu;function Pu(){return(Pu=e((()=>{Mu=a(),Nu=({tableConfigColumnsControl:e,tableConfigKeyTextBoolean:t,colsWithKeyTextMap:n,columnsGroupingIsActive:r})=>{let i=!!e?.enable,a={enable:i,reorderingAside:i,reorderingHeader:i,pinning:i&&!r,hiding:i,...e},o=i&&(a.hiding||a.pinning||a.reorderingAside),s=i&&!!a.reorderingHeader,c=i&&!!(a.reorderingHeader||a.reorderingAside),[l,u]=(0,Mu.useState)(()=>(a.pinning&&e?.pinnedDefault||[]).reduce((e,r)=>{if(t){let t=n.get(r);if(t)return e.push(...Object.values(t)),e}return e.push(r),e},[])),[d,f]=(0,Mu.useState)(()=>(a.hiding&&e?.hiddenDefault||[]).reduce((e,r)=>{if(t){let t=n.get(r);if(t)return e.push(...Object.values(t)),e}return e.push(r),e},[])),[p,m]=(0,Mu.useState)(!1);return{columnsControlEnable:i,columnsControlConfig:a,columnsControlInControlBlockBoolean:o,reorderInHeaderIsActive:s,reorderIsActive:c,pinnedCols:l,setPinnedCols:u,hiddenCols:d,setHiddenCols:f,openControlModal:p,setOpenControlModal:m,colsWithKeyTextMap:n}}})))()}function Fu(e){return e.children===void 0}function Iu(e){if(!e.length)return e;let t=[];return e.forEach(e=>{Lu(e,t)}),t}var Lu,Ru;function zu(){return(zu=e((()=>{Lu=(e,t)=>{Fu(e)?t.push({...e}):e.children.forEach(e=>{Lu(e,t)})},Ru=(e,t,n,r,i)=>Array.prototype.concat.apply(e?.map(e=>{let t=r||1,n=i||null;return{...e,level:t,parent:n}}),e?.map(e=>Ru(t(e)||[],t,n,(r||1)+1,n(e)??null)))})))()}var Bu,Vu;function Hu(){return(Hu=e((()=>{il(),ya(),rr(),zu(),Bu=(e,t,n)=>{if(rl(e.key)||e.key===`checkbox-row`||e.key===`_group-col`)return e;let r=t.get(e.key);if(!r)return e;let i=null,a=e=>{let r=Fu(e)?n.get(e.key)??e:e;if(i=i?{...e,children:[i]}:r,!e.parent)return;let{parent:o}=e,s=t.get(o.key);s&&a(s)};return a(r),i},Vu=e=>{e.forEach((e,t,n)=>{if(t>=n.length-1)return;let r=t+1;for(;;){let e=n[t],i=n[r],a=e.key===i?.key;if(r>n.length-1||!a)return;let o={...e,...i,children:[...e?.children??[],...i?.children??[]]};o.children.length>0&&Vu(o.children),n[t]=o,n.splice(r,1)}})}})))()}var Uu,Wu;function Gu(){return(Gu=e((()=>{Uu=a(),Sl(),Hu(),zu(),Wu=(e,t,n)=>(0,Uu.useMemo)(()=>{if(!n)return{columnsWithParentGroups:e};let r=new Map(t.reduce((e,t)=>{if(e.push([t.key,t]),Fu(t)&&t.keyText){let n=vl(t.keyText,`key`),r={...n,...t.parent&&{parent:t.parent}};e.push([n.key,r])}return e},[])),i=new Map(e.map(e=>[e.key,e])),a=e.map(e=>Bu(e,r,i));return Vu(a),{columnsWithParentGroups:a}},[t,n,e])})))()}var Ku,qu;function Ju(){return(Ju=e((()=>{Ku=a(),zu(),qu=e=>(0,Ku.useMemo)(()=>{let t=Iu(e),n=Ru(e,e=>e?.children,e=>e);return{columnConfig:t,allColsFlattened:n,columnsGroupingIsActive:t.length>0&&t.length!==n.length}},[e])})))()}var Yu,Xu,Zu;function Qu(){return(Qu=e((()=>{Yu=a(),Xu=e=>typeof e!=`boolean`&&e?.state!==void 0,Zu=e=>{let t=typeof e!=`boolean`,n=(0,Yu.useState)((t&&e?.defaultOpened)??!1),r=t?e?.portal??document.body:document.body;return{state:Xu(e)?e.state:n,fullScreenPortal:r}}})))()}var $u,ed;function td(){return(td=e((()=>{$u=a(),Vc(),ed=({tableConfig:e,rows:t})=>{let{infinityScroll:n}=e,r=!!n,{onTrigger:i,hasMore:a=!0,scrollThreshold:o=100,isLoading:s=!1}=n??{},c=r&&a&&!!i;return{infinityScrollHandler:(0,$u.useCallback)(e=>{c&&Pc({event:e,scrollThreshold:o})&&!s&&i(t)},[c,s,i,t,o]),infinityScrollActiveInConfig:r,isHaveActiveInfinityScroll:c,infinityScrollHasMore:a}}})))()}var nd,rd;function id(){return(id=e((()=>{I(),M(),F(),a(),Dr(),nd=o(),rd=({handleExpandRowDetail:e,row:t,className:n})=>{let r=Tr(t,`closed`),i=Tr(t,`opened`),{onClick:a,...o}=Er(t)??{};return(0,nd.jsx)(L,{className:n,$css:{display:`inline-block`,paddingLeft:`8px`},children:(0,nd.jsx)(he,{size:`s`,view:`clear`,onClick:n=>{e?.(t),a&&a(n)},...o,children:gr(t)?i??(0,nd.jsx)(qe,{color:`inherit`}):r??(0,nd.jsx)(Ze,{color:`inherit`})})})}})))()}var ad,od;function sd(){return(sd=e((()=>{ad=a(),mr(),od=({rows:e,tableConfigRowDetail:t})=>{let[n,r]=(0,ad.useState)(()=>new Set),i=!!t;return{rowDetailContextValue:(0,ad.useMemo)(()=>({handleExpandRowDetail:e=>{if(!i)return;let{rowKeyGetter:n}=t,a=n(e);r(e=>{let t=new Set(e);return t.has(a)?t.delete(a):t.add(a),t})},expandButtonColumnKey:t?.expandButtonColumnKey}),[i]),rowsWithExpDetails:(0,ad.useMemo)(()=>{if(!i)return e;let{rowKeyGetter:r,isRowWithDetail:a,renderRowDetail:o,icons:s}=t;return e.reduce((e,t)=>{let i=a(t),c=r(t),l=i&&n.has(c);return e.push({...t,...i&&{[B.IS_HAVE]:i,[B.IS_HAVE_EXPANDED]:l,...!!s?.closed&&{[B.EXPAND_ICON_CLOSED]:s.closed},...!!s?.opened&&{[B.EXPAND_ICON_OPENED]:s.opened},...!!s?.iconButtonProps&&{[B.EXPAND_ICON_BUTTON_PROPS]:s.iconButtonProps}}}),l&&e.push({[B.IS_DETAIL_PANEL_ROW]:!0,[B.ROW_DATA]:t,[B.ROW_DETAIL_RENDER]:o}),e},[])},[e,i,n]),rowDetailIsActiveInConfig:i}}})))()}var cd,ld,ud,dd,fd;function pd(){return(pd=e((()=>{cd=t(a(),1),ld=o(),ud=(0,cd.createContext)(null),dd=({children:e,value:t})=>(0,ld.jsx)(ud.Provider,{value:t,children:e}),fd=()=>{let e=(0,cd.useContext)(ud);if(!e)throw Error(`useSelectingCheckBoxCellContext must be used within DataGrid cells`);return e}})))()}var md,hd,gd,_d,vd,yd,bd;function xd(){return(xd=e((()=>{F(),U(),md=Object.keys(V),hd=e=>!e||!e.showInControl?!1:!e?.available||e?.available?.length>1,gd=e=>{let t=e?.default,n=e?.available,r=n?.[0],i=!!r;return!t&&!n?`big`:t&&!n?t:!t&&n?i?n.find(e=>e===`big`)??r:`big`:t&&n&&!i?t:t&&n&&i?n.some(e=>e===t)?t:n.find(e=>e===`big`)??r:`big`},_d=(e,t)=>{let n=t?.available??md,r=n?.[0];if(r){let t=n.findIndex(t=>t===e);return t===n.length-1?r:n[t+1]??r}return e},vd={small:{icon:Le,tooltip:`Размер строки - минимальный`},medium:{icon:Ke,tooltip:`Размер строки - средний`},big:{icon:Ue,tooltip:`Размер строки - максимальный`}},yd=e=>vd[e].icon,bd=e=>vd[e].tooltip})))()}function Sd({tableConfig:e={},rows:t}){let n=e.selecting?.showState,r=(0,Cd.useState)(!!e.selecting&&(e.selecting?.showDefault??!0)),[i,a]=n??r,[o,s]=(0,Cd.useState)(!0),[c,l]=(0,Cd.useState)(!0),[u,d]=e.selecting?.state??[];return{selectingRowsIsActive:i,setSelectingRowsIsActive:a,selectedRows:u,setSelectedRows:d,selectingRowConfig:(0,Cd.useMemo)(()=>{let{state:t,selectingRules:n,...r}=e.selecting??{};return{selectingRules:Xa(n),selectingRowsIsActive:i,...r}},[i,e.selecting]),flattenedRowsArrAndMap:(0,Cd.useMemo)(()=>{let n=e.selecting?.rowKeyGetter;if(!i||!e.selecting||!n)return null;let r=Ja(t,e=>e?.[kr],e=>e);return{flattenedRows:r,flattenedRowsMap:new Map(r.map(e=>[n(e),e]))}},[t,i]),isSelectingRowLabelVisible:o,setIsSelectingRowLabelVisible:s,isSelectingRowCounterVisible:c,setIsSelectingRowCounterVisible:l,controlBlock:{domMetadata:{className:e.selecting?.controlBlock?.domMetadata?.className,dataAttributes:e.selecting?.controlBlock?.domMetadata?.dataAttributes}},sidebar:{domMetadata:{className:e.selecting?.sidebar?.domMetadata?.className,dataAttributes:e.selecting?.sidebar?.domMetadata?.dataAttributes}}}}var Cd;function wd(){return(wd=e((()=>{Cd=a(),jr(),Za()})))()}var Td;function Ed(){return(Ed=e((()=>{M(),u(),Td=p(he)`
  &:hover {
    background-color: transparent;
  }
`})))()}var Dd,Od;function kd(){return(kd=e((()=>{F(),S(),a(),Ni(),Ed(),Dd=o(),Od=({columnKey:e,columnSorted:t,setSortState:n})=>{let r=t?.direction===`ASC`&&Re||t?.direction===`DESC`&&$e||Ie;return(0,Dd.jsx)(Mi,{text:`Отсортировать по данной колонке`,placement:`top`,animated:!0,target:(0,Dd.jsx)(Td,{size:`s`,view:`clear`,style:{width:16,height:16},onClick:()=>{let r=t?.direction===void 0&&`ASC`||t?.direction===`ASC`&&`DESC`||void 0;n?.(r?[{columnKey:e,direction:r}]:[])},children:(0,Dd.jsx)(r,{color:m.textSecondary,size:`xs`})})})}})))()}var Ad,jd,Md,Nd,Pd,Fd,Id;function Ld(){return(Ld=e((()=>{Ad=`ru`,jd={numeric:!0,sensitivity:`base`},Md=e=>String(e??``).trim()===``,Nd=e=>String(e??``).trim(),Pd=e=>{let t=String(e??``).trim();if(!t)return null;let n=t.replace(/\s/g,``).replace(`,`,`.`),r=Number(n);return Number.isFinite(r)?r:null},Fd=e=>(t,n)=>{let r=Nd(t[e]),i=Nd(n[e]);return!r&&!i?0:r?i?r.localeCompare(i,Ad,jd):-1:1},Id=e=>(t,n)=>{let r=Pd(t[e]),i=Pd(n[e]);return r===null&&i===null?0:r===null?1:i===null?-1:r-i}})))()}var Rd,zd;function Bd(){return(Bd=e((()=>{Rd=a(),Ld(),zd=({rows:e,columns:t,tableConfig:n,infinityScrollActiveInConfig:r,paginationActiveInConfig:i})=>{let[a,o]=n.sorting?.state??[],[s,c]=(0,Rd.useState)(!1),l=!!n.sorting,u=!!n.sorting?.manualSorting;return{sortColumns:a,setSortColumns:o,sortedRows:(0,Rd.useMemo)(()=>{if(!l||u||r||i||!a||a.length===0)return e;let n=t.filter(e=>!!e.sortingType);return n.length===0?e:[...e].sort((e,t)=>{for(let r of a){let i=n.find(e=>e.key===r.columnKey);if(!i||!i.sortingType)return 0;let a=(i.sortingType===`stringSort`?Fd(r.columnKey):i.sortingType===`numberSort`?Id(r.columnKey):i.sortingType)(e,t);if(a!==0){let n=i.sortingType===`stringSort`||i.sortingType===`numberSort`,o=Md(e[r.columnKey])||Md(t[r.columnKey]);return n&&o||r.direction===`ASC`?a:-a}}return 0})},[t,e,a,u,r,i,l]),sortIsVisible:s,setSortIsVisible:c}}})))()}var Vd,Hd;function Ud(){return(Ud=e((()=>{Vd=a(),Hd=(e,t={})=>{let{scrollThreshold:n=5}=t,r=(0,Vd.useRef)(null);return(0,Vd.useEffect)(()=>{e.isOpen&&(r.current=null)},[e.isOpen]),(0,Vd.useCallback)(t=>{if(!e.isOpen)return;let{scrollTop:i}=t.currentTarget;r.current===null||Math.abs(r.current-i)>n&&e.close(),r.current=i},[e,n])}})))()}var Wd,Gd;function Kd(){return(Kd=e((()=>{Wd=a(),Ul(),Kl(),Gd=({columns:e,reorderIsActive:t,tableConfigColumnsControl:n,columnConfig:r,selectingRowsIsActive:i,rowsGroupingIsActive:a,showRowInstruments:o,tableConfigKeyTextBoolean:s,keyText:c,colsWithKeyTextMap:l})=>{let u=n?.orderDefault,[d,f]=(0,Wd.useState)(()=>t?Hl({columnConfig:r,tableConfigDefaultOrder:u,selectingRowsIsActive:i,colsWithKeyTextMap:l,keyText:c,rowsGroupingIsActive:a,showRowInstruments:o}):[]),p=()=>Hl({columnConfig:r,tableConfigDefaultOrder:u,selectingRowsIsActive:i,rowsGroupingIsActive:a,colsWithKeyTextMap:l,keyText:c,showRowInstruments:o});return(0,Wd.useEffect)(()=>{f(e=>{let t=p(),n=new Set(t),r=e.filter(e=>n.has(e)),i=Bl({prevOrder:r,defaultOrder:t});return Vl({keyText:c,orderArrayForChanging:i,colsWithKeyTextMap:l}),zl({orderArrayForChanging:i})})},[e]),{reorderedColumns:(0,Wd.useMemo)(()=>{if(!t)return e;let n=new Map(e.map(e=>[e.key,e]));return d.reduce((e,t)=>{let r=n.get(t);return r&&e.push(r),e},[])},[d,t]),colsWithKeyTextMap:l,columnsOrder:d,setColumnsOrder:f,onColumnsReorder:(0,Wd.useCallback)((e,r)=>{Gl({sourceKey:e,targetKey:r,reorderIsActive:t,setColumnsOrder:f,onReorderingHeader:n?.onReorderingHeader,tableConfigKeyTextBoolean:s,keyText:c,colsWithKeyTextMap:l})},[l,c,t,n?.onReorderingHeader,s]),getDefaultColumnsOrder:p}}})))()}function qd({tabIndex:e,expanded:t,onCellExpand:n,className:r}){return(0,Jd.jsx)(Yd,{className:r,onClick:n,onKeyDown:e=>{(e.key===` `||e.key===`Enter`)&&(e.preventDefault(),n())},children:(0,Jd.jsx)(he,{tabIndex:e,view:`clear`,stretching:`auto`,children:t?(0,Jd.jsx)(Je,{color:`inherit`}):(0,Jd.jsx)(xe,{color:`inherit`})})})}var Jd,Yd;function Xd(){return(Xd=e((()=>{M(),F(),a(),u(),Jd=o(),Yd=p.div`
  display: inline-flex;
  align-items: center;
  margin-right: 8px;
  > button {
    //     width: 24px !important;
    height: 24px !important;
  }
`})))()}function Zd({tabIndex:e,tableConfigSubRows:t,row:n,className:r}){let{expandedRowsIds:i,setExpandedRowsIds:a}=Nn(),o=t?.rowKeyGetter?.(n)??`trololo`,s=!!i?.has(o);return(0,Qd.jsx)(qd,{className:r,tabIndex:e,expanded:!!s,onCellExpand:()=>{a?.(e=>{let t=new Set(e);return s?t.delete(o):t.add(o),t})}})}var Qd;function $d(){return($d=e((()=>{a(),z(),Xd(),Qd=o()})))()}var ef,tf;function nf(){return(nf=e((()=>{M(),F(),S(),a(),Ni(),z(),ef=o(),tf=()=>{let{isExpandedAllRows:e,toggleExpandAllButton:t}=Fn();return(0,ef.jsx)(`div`,{style:{display:`inline-block`},children:(0,ef.jsx)(Mi,{text:`${e?`Скрыть`:`Раскрыть`} все дочерние строки`,animated:!0,placement:`top`,target:(0,ef.jsx)(he,{size:`s`,view:`clear`,style:{width:16,height:16},onClick:t,children:e?(0,ef.jsx)(Me,{size:`xs`,color:m.textSecondary}):(0,ef.jsx)(Ne,{size:`xs`,color:m.textSecondary})})})})}})))()}function rf(e){return e==null?``:typeof e==`string`?e:typeof e==`number`||typeof e==`boolean`?e.toString():JSON.stringify(e)}function af(e,t={}){if(e==null)return``;let n=Number(e);if(Number.isNaN(n))return rf(e);let r=new Intl.NumberFormat(t.locales??`ru-RU`,{minimumFractionDigits:t.minimumFractionDigits??0,maximumFractionDigits:t.maximumFractionDigits??2,useGrouping:t.useGrouping??!0});return!t.thousandSeparator&&!t.decimalSeparator?r.format(n):r.formatToParts(n).map(e=>e.type===`group`&&t.thousandSeparator?{...e,value:t.thousandSeparator}:e.type===`decimal`&&t.decimalSeparator?{...e,value:t.decimalSeparator}:e).map(e=>e.value).join(``)}var of;function sf(){return(sf=e((()=>{of=(e,t)=>t===void 0?rf(e):typeof t==`object`&&`customFormat`in t?typeof t.customFormat==`function`?t.customFormat(rf(e)):rf(e):t===`number`?af(e,{locales:`ru-RU`,thousandSeparator:` `,decimalSeparator:`,`}):typeof t==`object`&&`type`in t&&t.type===`number`?af(e,{decimalSeparator:t.decimalSeparator,thousandSeparator:t.thousandSeparator,locales:t.locales,minimumFractionDigits:t.minimumFractionDigits,maximumFractionDigits:t.maximumFractionDigits,useGrouping:t.useGrouping}):rf(e)})))()}var cf;function lf(){return(lf=e((()=>{u(),cf=p.span`
  width: 100%;
  display: inline-block;
  text-align: ${({alignContent:e=`left`})=>e};
`})))()}var uf;function df(){return(df=e((()=>{uf=e=>typeof e==`object`&&e.alignContent?e.alignContent:e===`number`||typeof e==`object`&&`type`in e&&e.type===`number`?`right`:`left`})))()}var ff,pf,mf;function hf(){return(hf=e((()=>{ff=t(a(),1),ba(),lf(),sf(),df(),pf=o(),mf=(e,t)=>{if(ff.isValidElement(e))return e;let n=of(e,t),r=typeof n==`string`?n:void 0,i=uf(t);return(0,pf.jsx)(cf,{className:G.cellContent,title:r,alignContent:i,children:n})}})))()}function gf(e){let{isHaveFiltering:t,isHaveSorting:n,columnIsPinned:r,subRowIsActiveAndColumnWithArrow:i,reorderForColIsActive:a=!1,customMinWidth:o}=e,s=[i,a,r].filter(Boolean).length,c=s*16+Math.max(0,s-1)*4+6,l=[t,n].filter(Boolean).length,u=l*16+Math.max(0,l-1)*4+6,d=32+c+36+u;return o??d}var _f;function vf(){return(vf=e((()=>{_f=e=>{let t={};return e&&Object.entries(e).forEach(([e,n])=>{e.startsWith(`data-`)&&typeof n==`string`&&(t[e]=n)}),t}})))()}var yf;function bf(){return(bf=e((()=>{yf=e=>{let t=Object.entries(e).filter(e=>e[1]!==void 0);return t.length?Object.fromEntries(t):{}}})))()}var xf,Sf,Cf,wf,Tf,Ef,Df,Of,kf;function Af(){return(Af=e((()=>{bt(),xf=e=>/^\w*$/.test(e),Sf=e=>e instanceof Date,Cf=e=>typeof e==`object`,wf=e=>e==null,Tf=e=>!wf(e)&&!Array.isArray(e)&&Cf(e)&&!Sf(e),Ef=e=>Array.isArray(e)?e.filter(Boolean):[],Df=e=>Ef(e.replace(/["|']|\]/g,``).split(/\.|\[/)),Of=(e,t,n)=>{let r=-1,i=xf(t)?[t]:Df(t),{length:a}=i,o=a-1;for(;++r<a;){let t=i[r],a=n;if(r!==o){let n=e[t];a=Tf(n)||Array.isArray(n)?n:Number.isNaN?.(+i[r+1])?{}:[]}if(t===`__proto__`)return;e[t]=a,e=e[t]}return e},kf=pt})))()}var jf,Mf,Nf,Pf,Ff,If,Lf,Rf,zf;function Bf(){return(Bf=e((()=>{I(),u(),U(),at(),ba(),jf=f`
  height: 100%;
  max-width: 100%;
  display: flex;
  align-items: center;
`,Mf=f({...nt,flexGrow:1,flexShrink:1,minWidth:0,whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`,display:`inline-block`}),Nf=f`
  margin-left: auto;
  flex-shrink: 0;
`,Pf=24,Ff=8,If=({$lvl:e,$hasChildren:t})=>Pf*e+(t?0:Ff),Lf=({$editingMode:e})=>{if(!e)return`0px`;let{$rowSize:t,$columnHasArrow:n}=e;return n?V?.[t]?.cell?.[`padding-inline`]:`0px`},Rf=p.div`
  ${jf}
  padding-left: calc(${If}px + ${Lf});
  & span.${G.cellContent} {
    ${Mf}
  }

  & .${G.cellContent}.${G.subRowCell} {
    display: inline-flex;
  }

  & .${G.expandDetailButton} {
    ${Nf}
  }
`,zf=p(L)`
  ${jf}
  justify-content: space-between;

  & span.${G.cellContent} {
    ${Mf}
  }

  & .${G.cellContent}.${G.subRowCell} {
    display: inline-flex;
  }

  & .${G.expandDetailButton} {
    ${Nf}
  }
`})))()}var Vf,Hf,Uf;function Wf(){return(Wf=e((()=>{F(),u(),ba(),Vf=o(),Hf=p.div({display:`flex`,flexGrow:1,height:`100%`,alignItems:`center`,minWidth:0}),Uf=(e,t,n)=>t?(0,Vf.jsxs)(Hf,{className:G.selectArrowContainer,children:[e,n?(0,Vf.jsx)(Je,{size:`s`,className:G.selectArrow}):null]}):e})))()}var Gf,Kf;function qf(){return(qf=e((()=>{c(),bt(),a(),Vc(),id(),pd(),Dr(),ma(),rr(),$d(),zr(),ba(),hf(),Bf(),Wf(),Gf=o(),Kf=({renderCellProps:e,column:t,tableConfigSubRows:n,currIndex:r,indexZeroColKey:i,tableConfigRowDetailPanel:a,keyText:o,editModeEnabled:s})=>{let{row:c,tabIndex:u,onRowChange:d,column:{idx:f},rowIdx:p}=e,{handleExpandRowDetail:m,expandButtonColumnKey:h}=fd(),g=t?.editingCell?.component===`select`;if(c?.skeletonXXXXXXXXX)return(0,Gf.jsx)(l,{roundness:8,width:`100%`,height:`100%`,lighter:!0});let _=c?.[Ic];if(_&&_.has(t.key))return(0,Gf.jsx)(l,{roundness:8,width:`100%`,height:`100%`,lighter:!0});if(_r(c)){let{isEmptyCell:t}=vr(e.row,r,i);if(t)return null;let n=yr(c),a=br(c);return(0,Gf.jsx)(a,{row:n,tabIndex:u,onRowChange:d,rowIdx:p,colIdx:f})}let v=t.renderCell?t.renderCell(e):mf(c?.[t.key],t.contentFormat),y=!!n,b=!!a;if(!y&&!b)return Uf(v,g,s);let x=()=>hr(c)&&t.key===h;if(!y&&b)return x()?(0,Gf.jsxs)(zf,{className:G.cellWithExpandButton,children:[Uf(v,g,s),(0,Gf.jsx)(rd,{className:G.expandDetailButton,row:c,handleExpandRowDetail:m})]}):Uf(v,g,s);let{lvl:S}=Nr(c),C=S===0?g:t?.subRow?.editingCell?.component===`select`,w=Pr(t.subRow?.isColumnWithArrow,o),T=x();if(S===0){if(!w&&!T)return Uf(v,g,s);let e=n?.getSubRows?.(c),t=y&&!!e?.length,r=w&&t,i=b&&x();return!w&&!i?Uf(v,g,s):!w&&i?(0,Gf.jsxs)(zf,{className:G.cellWithExpandButton,children:[Uf(v,g,s),(0,Gf.jsx)(rd,{className:G.expandDetailButton,row:c,handleExpandRowDetail:m})]}):(0,Gf.jsxs)(Rf,{$lvl:S,$hasChildren:r,$editingMode:!1,className:G.cellWithExpandButton,children:[r&&(0,Gf.jsx)(Zd,{className:G.expandTreeButton,tabIndex:u,row:c,tableConfigSubRows:n}),Uf(v,g,s),i&&(0,Gf.jsx)(rd,{className:G.expandDetailButton,row:c,handleExpandRowDetail:m})]})}let E=(()=>{if(t.key===`checkbox-row`&&t.renderCell||t.key===`row-instruments-column-key`&&t.renderCell)return t.renderCell(e);if(t.subRow?.renderSubRowCell)return t.subRow.renderSubRowCell(e,S);let n=()=>t.subRow?.contentFormat??t.contentFormat;if(t.subRow?.parentKeyAsDefault)return mf(c?.[t.key],n());if(t.subRow?.keyOfColumnInSubRow){let e=typeof t.subRow.keyOfColumnInSubRow==`function`?t.subRow.keyOfColumnInSubRow(S):t.subRow.keyOfColumnInSubRow;return mf(c?.[e],n())}return null})(),D=n?.getSubRows?.(c),O=y&&!!D?.length,k=w&&O;return!w&&!T?Uf(E,C,s):!w&&T?(0,Gf.jsxs)(zf,{className:G.cellWithExpandButton,children:[Uf(E,C,s),(0,Gf.jsx)(rd,{className:G.expandDetailButton,row:c,handleExpandRowDetail:m})]}):(0,Gf.jsxs)(Rf,{$lvl:S,$hasChildren:k,$editingMode:!1,className:G.cellWithExpandButton,children:[k&&(0,Gf.jsx)(Zd,{className:G.expandTreeButton,tabIndex:u,row:c,tableConfigSubRows:n}),Uf((0,Gf.jsx)(`span`,{className:lt(G.cellContent,G.subRowCell),title:typeof E==`string`||typeof E==`number`?E.toString():void 0,children:E}),C,s),T&&(0,Gf.jsx)(rd,{className:G.expandDetailButton,row:c,handleExpandRowDetail:m})]})}})))()}var q,Jf;function Yf(){return(Yf=e((()=>{a(),z(),Cs(),gs(),id(),pd(),Dr(),$d(),zr(),ba(),Bf(),q=o(),Jf=({renderEditCellProps:e,column:t,tableConfigSubRows:n,tableConfigRowDetailPanel:r,keyText:i})=>{let{row:a}=e,{handleExpandRowDetail:o,expandButtonColumnKey:s}=fd(),{rowSize:c}=An(),l=(()=>{if(t.editingCell)return t.editingCell.component===`inputString`?(0,q.jsx)(bs,{...e}):t.editingCell.component===`inputNumber`?(0,q.jsx)(xs,{...e,formatOptions:t?.contentFormat}):t.editingCell.component===`select`?(0,q.jsx)(ps,{columnConfig:t,...e}):t.editingCell.component(e,0)})(),u=!!n,d=!!r;if(!u&&!d)return l;let f=()=>hr(a)&&t.key===s;if(!u&&d)return f()?(0,q.jsxs)(zf,{className:G.editableCellWithExpandButton,children:[l,(0,q.jsx)(rd,{className:G.expandDetailButton,row:a,handleExpandRowDetail:o})]}):l;let{lvl:p}=Nr(a),m=Pr(t.subRow?.isColumnWithArrow,i),h=f();if(p===0){if(!m&&!h)return l;let e=n?.getSubRows?.(a),t=u&&!!e?.length,r=m&&t,i=d&&f();return!m&&!i?l:!m&&i?(0,q.jsxs)(zf,{className:G.editableCellWithExpandButton,children:[l,(0,q.jsx)(rd,{className:G.expandDetailButton,row:a,handleExpandRowDetail:o})]}):(0,q.jsxs)(Rf,{className:G.editableCellWithExpandButton,$lvl:p,$hasChildren:r,$editingMode:{$columnHasArrow:m,$rowSize:c},children:[r&&(0,q.jsx)(Zd,{tabIndex:void 0,className:G.expandTreeButton,row:a,tableConfigSubRows:n}),l,i&&(0,q.jsx)(rd,{className:G.expandDetailButton,row:a,handleExpandRowDetail:o})]})}let g=(()=>{if(!t.subRow||!t.subRow.editingCell)return;let n=t.subRow.parentKeyAsDefault,r=()=>t?.subRow?.keyOfColumnInSubRow?typeof t.subRow.keyOfColumnInSubRow==`function`?t.subRow.keyOfColumnInSubRow(p).toString():t.subRow.keyOfColumnInSubRow.toString():t?.subRow?.parentKeyAsDefault?t.key:``,{column:i,...a}=e,o={...i,...!n&&{key:r()},editingCell:t.subRow.editingCell},s={...a,column:o};return t.subRow.editingCell.component===`inputString`?(0,q.jsx)(bs,{...s}):t.subRow.editingCell.component===`inputNumber`?(0,q.jsx)(xs,{...s,formatOptions:t?.contentFormat}):t.subRow.editingCell.component===`select`?(0,q.jsx)(ps,{columnConfig:t,...s}):t.subRow.editingCell.component(s,p)})(),_=n?.getSubRows?.(a),v=u&&!!_?.length,y=m&&v;return!m&&!h?g:!m&&h?(0,q.jsxs)(zf,{className:G.editableCellWithExpandButton,children:[g,(0,q.jsx)(rd,{className:G.expandDetailButton,row:a,handleExpandRowDetail:o})]}):(0,q.jsxs)(Rf,{className:G.editableCellWithExpandButton,$lvl:p,$hasChildren:y,$editingMode:{$columnHasArrow:m,$rowSize:c},children:[y&&(0,q.jsx)(Zd,{className:G.expandTreeButton,tabIndex:void 0,row:a,tableConfigSubRows:n}),g,h&&(0,q.jsx)(rd,{className:G.expandDetailButton,row:a,handleExpandRowDetail:o})]})}})))()}var Xf;function Zf(){return(Zf=e((()=>{Xf=(e,t)=>typeof e==`function`?e(t):e})))()}var Qf;function $f(){return($f=e((()=>{Qf={searching:{font:`16px SB Sans Text, sans-serif`,indent:68,letterSpacing:-.32,baseIndent:88},paddingInline:8}})))()}var ep,tp;function np(){return(np=e((()=>{ln(),U(),z(),a(),ep=o(),tp=({checked:e,...t})=>{let{rowSize:n}=Fn();return(0,ep.jsx)(un,{toggleSize:V[n].switch,checked:e,style:{pointerEvents:`none`},onChange:()=>{},...t})}})))()}var rp,ip,ap;function op(){return(op=e((()=>{ne(),F(),rp=t(a(),1),z(),ip=o(),ap=(0,rp.forwardRef)((e,t)=>{let{enableCollapse:n,isCollapsed:r,toggleCollapse:i,collapseText:a,expandText:o,domMetadata:s,collapseButtonPlacement:c}=Un();return n?(0,ip.jsx)(`div`,{ref:t,className:s?.className,...s?.dataAttributes,children:(0,ip.jsx)(N,{...e,contentLeft:(0,ip.jsx)(Ce,{size:`s`,style:{transition:`rotate 0.3s`,rotate:r?`0turn`:`0.25turn`}}),view:`clear`,size:`s`,onClick:t=>{c!==`above`&&r||i(),e.onClick?.(t)},children:r?o:a})}):null}),ap.displayName=`CollapseTableButton`})))()}var sp,cp,lp;function up(){return(up=e((()=>{I(),a(),u(),z(),U(),fs(),op(),sp=o(),cp=p(L)`
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding-inline: 8px;

  height: ${41}px;
  max-height: ${41}px;

  border: 1px solid;
  border-bottom: ${({$collapsedTable:e})=>e?`1px solid`:`none`};

  // Скругления: при открытой таблице - сверху, при закрытой - везде
  border-radius: ${({$borderTopRounded:e,$collapsedTable:t})=>{let n=e?8:0,r=t?8:0;return f`
      ${n}px
      ${n}px 
      ${r}px 
      ${r}px
    `}};

  transition: all ${ni}s ease;

  ${({$activeView:e})=>f({...e===`rows`&&{backgroundColor:H.white,borderColor:H.border},...e===`cards`&&{borderColor:`transparent`}})}

  overflow-y: hidden;
`,lp=({activeView:e,$borderTopRounded:t,rightSlot:n})=>{let{isCollapsed:r,enableCollapse:i}=Un();return i?(0,sp.jsxs)(cp,{$activeView:e,$borderTopRounded:t,$collapsedTable:r,children:[(0,sp.jsx)(ap,{}),n&&n]}):null}})))()}var dp,fp;function pp(){return(pp=e((()=>{a(),z(),dp=o(),fp=({children:e})=>{let{toggleCollapse:t,isCollapsed:n}=Un();return(0,dp.jsx)(`div`,{role:`button`,tabIndex:n?0:-1,onClick:()=>{n&&t()},onKeyDown:e=>{n&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t())},"aria-expanded":!n,style:n?{cursor:`pointer`}:void 0,children:e})}})))()}var mp,hp,gp,_p;function vp(){return(vp=e((()=>{vn(),M(),qt(),S(),u(),mp=({$isFullHeight:e})=>f`
  && {
    .input-wrapper {
      height: 100%;
      max-height: 32px;
      padding-block: 8px;
      padding-inline: 10px;
      box-shadow: none;
      ${e&&f({maxHeight:`unset`,height:`100%`})}
    }

    ${e&&f({maxHeight:`unset`,height:`100%`})}
  }
`,hp=p(Yt)`
  ${mp}
`,gp=p(yn)`
  ${mp}
`,_p=p(he)`
  background-color: transparent;
  height: 100%;
  width: 24px !important;
  color: ${()=>m.textSecondary};
  &:hover {
    background-color: transparent;
    color: ${()=>m.textSecondary};
  }
`})))()}var yp,bp,xp,Sp;function Cp(){return(Cp=e((()=>{I(),F(),S(),bt(),yp=a(),u(),z(),U(),fs(),vp(),bp=o(),xp=({isVisible:e=!1,size:t=`s`,iconSize:n=`s`,$isFullHeight:r=!1})=>{let i=Jn(),a=zn();if(!a)throw Error(`SearchBlock must be used within SearchContextProvider`);let{searchQuery:o,setSearchQuery:s,clearSearch:c,onDebouncedChange:l,onChange:u,debounceDelay:d,isDebounceActive:f,searchClasses:p,placeholder:h=`Поиск`,internalLocalValue:g,setInternalLocalValue:_,domMetadata:v,searchOnType:y,autocomplete:b}=a,x=!y,S=(0,yp.useRef)(o),C=(0,yp.useRef)(null),w=ft(g,f?d:0);(0,yp.useLayoutEffect)(()=>{let e=S.current;S.current=o,e!==o&&g!==o&&(_(o),C.current=o,!x&&f&&l?.(o))},[o,g,_,x,f,l]),(0,yp.useEffect)(()=>{if(!x){if(!f)g!==o&&(u?.(g),s(g));else if(w===g){if(C.current!==null){if(w===C.current)C.current=null;else return}w!==o&&(l?.(w),s(w))}}},[w,o,s,l,f,g,u,x]);let T=e=>{let{value:t}=e.target;_(t),x||u?.(t)},E=()=>{c(),s(``),u?.(``),!x&&f&&l?.(``)},D=()=>{g!==o&&(s(g),u?.(g))},O=e=>{e.key.toLowerCase()===`enter`&&(x?D():s(g))},k=e=>{_(e.label),s(e.label),u?.(e.label),l?.(e.label),b?.onSuggestionSelect?.(e)};if(!e)return null;if(b){let{onSuggestionSelect:e,...t}=b;return(0,bp.jsx)(gp,{placeholder:h,value:g,onChange:T,onKeyDown:O,contentLeft:(0,bp.jsx)(`span`,{style:{marginRight:`4px`},children:(0,bp.jsx)(Ye,{size:n,color:m.textSecondary})}),onClear:g?E:void 0,onSuggestionSelect:k,portal:i,className:lt(p,v?.className),$isFullHeight:r,...t,...v?.dataAttributes})}return(0,bp.jsx)(hp,{placeholder:h,size:t,value:g,onChange:T,onKeyDown:O,contentLeft:(0,bp.jsx)(`span`,{style:{marginRight:`2px`},children:(0,bp.jsx)(Ye,{size:n})}),contentRight:g?(0,bp.jsx)(_p,{onClick:E,"aria-label":`Очистить поиск`,children:(0,bp.jsx)(Oe,{size:n})}):void 0,appearance:`clear`,className:lt(p,v?.className),$isFullHeight:r,...v?.dataAttributes})},Sp=p(L)`
  height: ${41}px;
  max-height: ${41}px;
  padding-inline: 16px;
  border: 1px solid;
  border-bottom: none;
  transition: max-height 0.1s ease;
  ${({$activeView:e,$isCollapsed:t})=>f({...e===`rows`&&{backgroundColor:H.white,borderColor:H.border},...e===`cards`&&{borderColor:`transparent`},...t&&{maxHeight:0,overflow:`hidden`,borderTop:`none`,transitionDelay:`0.3s`}})}
`})))()}function wp(e){return`value`in e?`details`in e||`CustomIconRender`in e&&typeof e.CustomIconRender==`function`:!1}var Tp,Ep,Dp,Op;function kp(){return(kp=e((()=>{ln(),F(),vt(),Tp=a(),z(),xd(),ya(),Ep=o(),Dp=(e,t)=>{if(!(`details`in e)||!e.details)return null;let{details:n}=e,r={value:e.value,label:`label`in n?n.label:e.value};switch(n.type){case`button`:{let i=n;return t.set(e.value,(e,t)=>{t.preventDefault(),i.onClick()}),{...r,contentLeft:i.icon}}case`switch`:{let e=n;return{...r,contentRight:(0,Ep.jsx)(un,{checked:e.checked,onChange:e.onChange})}}case`select`:{let e=n,[i,a]=ht(e.options.map(e=>({label:e.label,value:e.value})),(t,n)=>{n.preventDefault(),e.onChange(t.value)});return a.forEach((e,n)=>t.set(n,e)),{...r,contentLeft:e.icon,items:i}}case`custom`:{let e=n;return{...r,contentLeft:e.render()}}default:return null}},Op=(e=[])=>{let{rowSize:t,setRowSize:n,activeView:r,setActiveView:i,onRowSizeChange:a}=Fn();return(0,Tp.useMemo)(()=>{let o=[],s={},c=new Map;return e.forEach(e=>{if(wp(e)){let t=Dp(e,c);t&&o.push(t)}else if(e.value===`rowSize`){let r=[{label:`Максимальная`,value:`big`},{label:`Средняя`,value:`medium`},{label:`Минимальная`,value:`small`}];o.push({label:e.text||`Высота строк`,value:`row-size-group`,contentLeft:yd(t)({}),items:r.map(e=>({...e,contentLeft:yd(e.value)({})}))}),r.forEach(e=>{c.set(e.value,()=>{switch(e.value){case`big`:n(`big`),a?.(`big`);break;case`small`:n(`small`),a?.(`small`);break;case`medium`:n(`medium`),a?.(`medium`)}})})}else if(e.value===`view-mode`){let e=[{label:`Таблица`,value:`rows`},{label:`Карточки`,value:`cards`}];o.push({label:`Вид отображения`,value:`view-mode-group`,contentLeft:r===`rows`?(0,Ep.jsx)(ke,{}):(0,Ep.jsx)(De,{}),items:e.map(e=>({...e,contentLeft:e.value===`rows`?(0,Ep.jsx)(ke,{}):(0,Ep.jsx)(De,{})}))}),e.forEach(e=>{c.set(e.value,()=>{switch(e.value){case`rows`:i(`rows`);break;case`cards`:i(`cards`)}})})}else if(e.dropdown){let t;t=e.itemID===`groupingRows`?va:`group-${e.key||e.text}`,e.dropdown.onItemSelect&&c.set(t.toString(),e.dropdown.onItemSelect);let[n,r]=ht(e.dropdown.items||[],e.dropdown.onItemSelect);r.forEach((e,t)=>c.set(t,e)),e.dropdown?.$css&&Object.assign(s,e.dropdown?.$css),o.push({label:e.text??``,value:t,contentLeft:e.contentLeft,items:n,className:e.className})}else{let t=e.key||e.text||`btn-${Date.now()}`,n={label:e.text||`Кнопка`,value:t.toString(),disabled:e.disabled,contentLeft:e.contentLeft};e.onClick&&c.set(t.toString(),(t,n)=>{let r={...n,nativeEvent:n.nativeEvent,preventDefault:n.preventDefault,stopPropagation:n.stopPropagation,target:n.target,currentTarget:n.currentTarget};e.onClick?.(r)}),o.push(n)}}),{dropdownItems:o,handlerMap:c,$summaryCSS:s}},[r,e,t,i,n])}})))()}var Ap,jp,Mp;function Np(){return(Np=e((()=>{A(),F(),vt(),Ap=t(a(),1),Xc(),kp(),jp=o(),Mp=({buttons:e=[],dividerIndexes:t=[],triggerSlot:n,dropdownProps:r})=>{let{dropdownItems:i,handlerMap:a,$summaryCSS:o}=Op(e),s=Ct(a),[c,l]=(0,Ap.useState)(!1);return(0,jp.jsx)(Jc,{$css:o,closeOnSelect:!0,...r,onItemSelect:s,items:i.map((e,n)=>(t.includes(n)&&(e.dividerAfter=!0),e)),onToggle:e=>l(e),children:n||(0,jp.jsx)(ee,{text:`Действия`,contentRight:(0,jp.jsx)(`span`,{style:{transform:c?`rotate(180deg)`:`rotate(0deg)`,display:`inline-flex`,alignItems:`center`},children:(0,jp.jsx)(Je,{size:`s`})}),style:{fontWeight:500,paddingInline:`16px`}})})}})))()}var Pp;function Fp(){return(Fp=e((()=>{Pp={size:`s`,view:`linkDefault`}})))()}var Ip,Lp,Rp,zp,Bp,Vp;function Hp(){return(Hp=e((()=>{oe(),_e(),A(),it(),a(),u(),Xc(),Fp(),Ip=o(),Lp=p(ee)({paddingInline:tt.x8}),Rp=p(ge)({paddingLeft:`1px`}),p(te)`
  ${({$hasDropdown:e})=>e&&f`
      & > div > span:last-child {
        max-width: fit-content;
        min-width: unset;
      }
    `}
  ${({$buttonStyles:e})=>e&&f`
      ${e};
    `}
`,zp=p(Lp)`
  ${({$hasDropdown:e})=>e&&f`
      & > div > span:last-child {
        max-width: fit-content;
        min-width: unset;
      }
    `}
  ${({$buttonStyles:e})=>e&&f`
      ${e}
    `}
`,Bp=e=>e?.split?.(`link`)?.[1]?.toLowerCase(),Vp=({dropdown:e,isLastButtonInnArray:t=!0,index:n,view:r,showLabel:i,text:a,itemID:o,buttonStyles:s,...c})=>{let{view:l,...u}=Pp,d=r??l,f=i?a:void 0,p=!!e,m=!!c.disabled,h=d?.startsWith(`link`)?(0,Ip.jsx)(zp,{...u,...c,view:Bp(d),text:f,$hasDropdown:p,$showLabel:i,$buttonStyles:s}):(0,Ip.jsx)(zp,{...u,...c,view:d,text:f,$hasDropdown:p,$showLabel:i,$buttonStyles:s});return e&&!m&&(h=(0,Ip.jsx)(Jc,{...e,children:h})),(0,Ip.jsxs)(Ip.Fragment,{children:[h,!t&&(0,Ip.jsx)(Rp,{orientation:`vertical`,length:`16px`})]})}})))()}var Up,Wp;function Gp(){return(Gp=e((()=>{oe(),_e(),Ni(),vf(),a(),Up=o(),Wp=({iconsLength:e,index:t,...n})=>{if(`CustomIconRender`in n){let{CustomIconRender:e}=n;return(0,Up.jsx)(`div`,{style:{width:`40px`,height:`40px`,display:`flex`,justifyContent:`center`,alignItems:`center`},children:(0,Up.jsx)(e,{},n.value)})}let{Icon:r,onClick:i,dividerLeft:a,modal:o,...s}=n,c=e-1===t;return(0,Up.jsxs)(Up.Fragment,{children:[(0,Up.jsx)(`div`,{children:(0,Up.jsx)(Mi,{text:`label`in s?s.label:``,animated:!0,target:(0,Up.jsx)(te,{onClick:i,className:n.className,..._f(n),style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,Up.jsx)(r,{color:`inherit`})})})}),a&&!c&&(0,Up.jsx)(ge,{orientation:`vertical`,length:`16px`,style:{paddingLeft:`1px`}}),o]})}})))()}var Kp,qp;function Jp(){return(Jp=e((()=>{I(),a(),Gp(),Kp=o(),qp=({icons:e,featureItems:t})=>(0,Kp.jsxs)(L,{$css:`display: flex; flex-direction: row-reverse;`,children:[e.map((t,n)=>(0,Kp.jsx)(Wp,{...t,iconsLength:e.length,index:n},t.value)),!!t.length&&(0,Kp.jsx)(Kp.Fragment,{children:t.map(e=>`CustomIconRender`in e||!e?.modal?null:e?.modal)})]})})))()}var Yp,Xp;function Zp(){return(Zp=e((()=>{I(),bt(),u(),U(),fs(),Ui(),$f(),Yp=p(L)`
  display: flex;
  justify-content: space-between;
  align-items: center;

  height: ${41}px;
  max-height: ${41}px;
  padding-inline: ${Qf.paddingInline}px;

  border: 1px solid;
  border-bottom: ${({$collapsedTable:e})=>e?`1px solid`:`none`};
  border-radius: ${({$borderTopRounded:e,$collapsedTable:t})=>{let n=e?8:0;return f`
      ${n}px
      ${n}px 
      ${t?8:0}px 
      ${t?8:0}px
    `}};
  transition: all ${ni}s ease;
  ${({$activeView:e})=>f({...e===`rows`&&{backgroundColor:H.white,borderColor:H.border},...e===`cards`&&{borderColor:`transparent`}})}

  overflow-y: hidden;

  ${({$isVisibleSearching:e,$calculatedSearchQuery:t})=>e&&f`
      justify-content: unset;

      & .${Hi.searchControlBlock} {
        margin-left: 6px;
        ${()=>{let{font:e,indent:n,letterSpacing:r}=Qf.searching,i=St(t||``,e,r);if(!t||t.length===0)return f`
              width: 100%;
              min-width: 250px;
            `;let a=n;return f`
            width: min(calc(${i+25}px + ${a}px), 100%);
            min-width: 40px;
          `}}
      }

      & .${Hi.rightControlBlock} {
        margin-left: auto;
      }
    `}
`,Xp=p(L).attrs({className:Hi.leftControlBlock})`
  display: flex;
`})))()}var J,Y,Qp,$p,em;function tm(){return(tm=e((()=>{bt(),J=a(),Y={BUTTON_WITH_LABEL:100,BUTTON_ICON_ONLY:40,RIGHT_SIDE_INNER:{BUTTON_WITH_LABEL:100,BUTTON_ICON_ONLY:60},SEARCH_INLINE:266,SEARCH_COLLAPSED:0,FEATURE_ICON:40,FEATURE_EDITING:{EDIT_MODE_ENABLED:155,EDIT_MODE_DISABLED:168,ICON:60},SELECTING:{SELECTING_ROW:122,SELECTING_ROW_COUNTER:45,SELECTING_ICON:41},GROUPING:{ICON_WITH_COUNTER:74,ICON_WITHOUT_COUNTER:56,GROUPING_ROW:157,GROUPING_ROW_WITH_COUNTER:173},IS_LEFT_SIDE_INNER_INSIDE_DROPDOWN:124,COLLAPSING_LABEL:200},Qp=10,$p=new WeakMap,em=(e,t,n)=>{let r=(0,J.useRef)(e),i=(0,J.useRef)(t);(0,J.useLayoutEffect)(()=>{r.current=e,i.current=t});let[a,o]=(0,J.useState)(e),s=(0,J.useRef)({cache:new Map});(0,J.useEffect)(()=>{if(n){let e=$p.get(n);e||(e={cache:new Map},$p.set(n,e)),s.current=e}else s.current={cache:new Map}},[n]),(0,J.useEffect)(()=>{n&&s.current&&s.current.cache.clear()},[t,n]);let c=(0,J.useCallback)(()=>JSON.stringify({state:r.current,measuredWidths:i.current}),[]),l=(0,J.useCallback)(e=>{let t=c(),n=s.current.cache.get(t);if(!n)return null;let r=n.ranges.find(t=>e>=t.min&&e<=t.max);return r?r.state:null},[c]),u=(0,J.useCallback)((e,t,n)=>{let i=c(),a=s.current.cache.get(i);a||(a={originalState:Et?structuredClone(r.current):JSON.parse(JSON.stringify(r.current)),ranges:[]},s.current.cache.set(i,a));let o={min:n,max:e,state:Et?structuredClone(t):JSON.parse(JSON.stringify(t)),stateWidth:n};a.ranges.some(e=>o.min>=e.min&&o.max<=e.max)||(a.ranges.push(o),a.ranges.sort((e,t)=>e.min-t.min))},[c]),d=(0,J.useCallback)(e=>{let t=0;return e.leftSide.collapsingBlock.isActive&&(t+=i.current?.collapseBlock?.[0]??Y.COLLAPSING_LABEL),e.leftSide.selectingRowFeature.isActive&&(t+=e.leftSide.selectingRowFeature.isLabelVisible?Y.SELECTING.SELECTING_ROW:Y.SELECTING.SELECTING_ICON,e.leftSide.selectingRowFeature.isCounterVisible&&(t+=Y.SELECTING.SELECTING_ROW_COUNTER)),e.leftSide.editRowFeature.isActive&&(e.leftSide.editRowFeature.isLabelVisible?e.leftSide.editRowFeature.editModeEnabled?t+=Y.FEATURE_EDITING.EDIT_MODE_ENABLED:t+=Y.FEATURE_EDITING.EDIT_MODE_DISABLED:t+=Y.FEATURE_EDITING.ICON),e.leftSide.isLeftSideInnerInsideDropdown?t+=Y.IS_LEFT_SIDE_INNER_INSIDE_DROPDOWN:e.leftSide.leftSideInner.forEach((e,n)=>{let r=i.current?.leftSideInner?.[n]??Y.BUTTON_WITH_LABEL;t+=e.isLabelVisible?r:Y.BUTTON_ICON_ONLY}),t},[]),f=(0,J.useCallback)(e=>{let t=0;return e.rightSide.rightSideInner.forEach((e,n)=>{let r=i.current?.rightSideInner?.[n]??Y.RIGHT_SIDE_INNER.BUTTON_WITH_LABEL;t+=e.isLabelVisible||e.isTargetAction?r:Y.RIGHT_SIDE_INNER.BUTTON_ICON_ONLY}),t+=e.rightSide.customFeatures.filter(e=>!e.isMovedToRightSidebar).length*Y.FEATURE_ICON,e.rightSide.groupingRowsFeature.isActive&&(e.rightSide.groupingRowsFeature.isVisibleLabel?e.rightSide.groupingRowsFeature.isCounterVisible?t+=Y.GROUPING.GROUPING_ROW_WITH_COUNTER:t+=Y.GROUPING.GROUPING_ROW:e.rightSide.groupingRowsFeature.isCounterVisible?t+=Y.GROUPING.ICON_WITH_COUNTER:t+=Y.GROUPING.ICON_WITHOUT_COUNTER),t},[]),p=(0,J.useCallback)(e=>{let t=d(e),n=f(e),r=0;return e.middle.searchingFeature.isActive&&(r=e.middle.searchingFeature.searchPosition===`inline`?Y.SEARCH_INLINE:Y.SEARCH_COLLAPSED),t+r+n+Qp},[d,f]),m=(0,J.useMemo)(()=>({compressionLevels:[{priority:0,target:`right`,action:{type:`remove-label`,target:`groupingRowFeature`,strategy:`one`},condition:e=>e.rightSide.groupingRowsFeature.isActive&&e.rightSide.groupingRowsFeature.isVisibleLabel},{priority:1,target:`right`,action:{type:`remove-label`,target:`action-buttons`,strategy:`all`},condition:e=>e.rightSide.rightSideInner.some(e=>!e.isTargetAction&&e.isLabelVisible)},{priority:2,target:`right`,action:{type:`hide-custom-features`,strategy:`all`},condition:e=>e.rightSide.customFeatures.some(e=>!e.isMandatory&&!e.isMovedToRightSidebar)},{priority:3,target:`left`,action:{type:`remove-label`,target:`editRowFeature`},condition:e=>e.leftSide.editRowFeature.isActive&&e.leftSide.editRowFeature.isLabelVisible},{priority:4,target:`center`,action:{type:`move-search-down`},condition:e=>e.middle.searchingFeature.searchPosition===`inline`},{priority:6,target:`left`,action:{type:`remove-label`,target:`selectingRowFeature`},condition:e=>e.leftSide.selectingRowFeature.isActive&&e.leftSide.selectingRowFeature.isLabelVisible},{priority:6,target:`left`,action:{type:`remove-counter`,target:`select`},condition:e=>e.leftSide.selectingRowFeature.isActive&&e.leftSide.selectingRowFeature.isCounterVisible},{priority:7,target:`right`,action:{type:`hide-right-side-features`},condition:e=>e.rightSide.groupingRowsFeature.isActive&&e.rightSide.rightSideInner.some(e=>!e.isTargetAction)||(e.rightSide.customFeatures??[]).some(e=>e.canBeCompressedInToolsMenu&&e.isMandatory)&&e.rightSide.groupingRowsFeature.isActive||(e.rightSide.customFeatures??[]).some(e=>e.canBeCompressedInToolsMenu&&e.isMandatory)&&e.rightSide.rightSideInner.some(e=>!e.isTargetAction)||(e.rightSide.rightSideInner??[]).filter(e=>!e.isTargetAction).length>=2||(e.rightSide.customFeatures??[]).filter(e=>e.canBeCompressedInToolsMenu&&e.isMandatory).length>=2}]}),[e.rightSide.rightSideInner.length,e.rightSide.customFeatures.length]),h=(0,J.useCallback)((e,t,n)=>{let r={...e},i=e=>{if(e.type===`remove-label`){if(e.strategy===`one`){let e=-1;if(n===`right`&&r.rightSide.rightSideInner.length>0){if(r.rightSide.rightSideInner.forEach((t,n)=>{t&&!t.isTargetAction&&t.isLabelVisible&&(e=n)}),e!==-1){let t=r.rightSide.rightSideInner[e];t&&(t.isLabelVisible=!1)}}else if(n===`left`&&r.leftSide.leftSideInner.length>0&&(r.leftSide.leftSideInner.forEach((t,n)=>{t&&!t.isTargetAction&&t.isLabelVisible&&(e=n)}),e!==-1)){let t=r.leftSide.leftSideInner[e];t&&(t.isLabelVisible=!1)}}else(e.strategy===`all`||e.strategy===void 0)&&(n===`right`&&r.rightSide.rightSideInner.length>0?r.rightSide.rightSideInner=r.rightSide.rightSideInner.map(e=>e&&!e.isTargetAction?{...e,isLabelVisible:!1}:e):r.leftSide.leftSideInner=r.leftSide.leftSideInner.map(e=>e&&!e.isTargetAction?{...e,isLabelVisible:!1}:e))}};switch(t.type){case`remove-label`:switch(t.target){case`action-buttons`:i(t);break;case`editRowFeature`:r.leftSide.editRowFeature&&(r.leftSide.editRowFeature.isLabelVisible=!1);break;case`groupingRowFeature`:r.rightSide.groupingRowsFeature&&(r.rightSide.groupingRowsFeature.isVisibleLabel=!1);break;case`selectingRowFeature`:r.leftSide.selectingRowFeature.isActive&&(r.leftSide.selectingRowFeature.isLabelVisible=!1)}break;case`hide-custom-features`:if(r.rightSide.customFeatures.filter(e=>!e.isMandatory&&!e.isMovedToRightSidebar).length===0)break;if(t.strategy===`all`)r.rightSide.customFeatures=r.rightSide.customFeatures.map(e=>({...e,isMovedToRightSidebar:!e.isMandatory||e.isMovedToRightSidebar}));else{let e=r.rightSide.customFeatures.findIndex(e=>!e.isMandatory&&!e.isMovedToRightSidebar);e!==-1&&(r.rightSide.customFeatures=r.rightSide.customFeatures.map((t,n)=>n===e?{...t,isMovedToRightSidebar:!0}:t))}break;case`move-search-down`:r.middle.searchingFeature.searchPosition=`below`;break;case`remove-counter`:t.target===`select`&&(r.leftSide.selectingRowFeature.isCounterVisible=!1);break;case`hide-right-side-features`:r.rightSide.isRightSideInsideDropdown=!0}return r},[]);return{compressedState:a,compress:(0,J.useCallback)(e=>{let t=l(e);o(t||(()=>{let t=Et?structuredClone(r.current):JSON.parse(JSON.stringify(r.current)),n=p(t);if(n<=e)return u(e,t,n),t;let i=[...m.compressionLevels].sort((e,t)=>e.priority-t.priority),a=!1;return i.some(r=>{if(a)return!0;if(r.condition&&!r.condition(t))return!1;let i=h(t,r.action,r.target),o=p(i);return o<n&&(t=i,n=o,u(n,t,n),n<=e&&(a=!0)),a}),u(e,t,n),t}))},[u,h,p,m.compressionLevels,l]),calculateCurrentWidth:p,resetCompression:(0,J.useCallback)(()=>{s.current.cache.clear(),o(r.current)},[]),maxLevel:m.compressionLevels.length}}})))()}var nm=n({ControlBlock:()=>im}),X,Z,rm,im;function am(){return(am=e((()=>{I(),Ut(),ce(),A(),F(),bt(),X=t(a(),1),z(),op(),Cp(),fs(),Ui(),Np(),Hp(),Jp(),Zp(),tm(),Z=o(),rm=({visibleRightButtons:e,featureRightButtons:t})=>e.length>0&&t.length===0?[e.length-1]:e.length===0&&t.length>0?[t.length-1]:e.length>0&&t.length>0?[e.length+t.length-1]:[],im=({leftSideInner:e,rightSideInner:t,isHaveControlBlock:n,activeView:r,fullScreened:i,editModeEnabled:a,featuresObj:{isActivated:o,icons:s,featureItems:c,featureRightButtons:l,featureLeftButtons:u,featureSearching:{isActiveSearching:d,showSearchBlock:f,searchQueryLocalValue:p,placeholderSearchBlock:m}},$borderTopRounded:h,setCompressionVisibility:g,controlBlockLeftSideDropdownProps:_,controlBlockRightSideDropdownProps:v,collapseButtonPlacement:y=`inside`})=>{let b=Kn(),{enableCollapse:x,isCollapsed:S}=Un(),C=(0,X.useRef)(null),[w,T]=(0,X.useState)({}),E=(0,X.useRef)({}),D=(0,X.useRef)({}),O=(0,X.useRef)({}),k=(0,X.useRef)({}),A=(0,X.useMemo)(()=>({leftSide:{collapsingBlock:{isActive:x&&y===`inside`},selectingRowFeature:{isActive:!1,isLabelVisible:!1,isCounterVisible:!1},editRowFeature:{isActive:o.editingMode,isLabelVisible:!0,editModeEnabled:a},leftSideInner:[...e??[]].map(e=>({isLabelVisible:!0,isTargetAction:e.isTargetAction||e.view===`linkAccent`||!1})),isLeftSideInnerInsideDropdown:(e??[]).length>=2},middle:{searchingFeature:{isActive:d&&f,searchPosition:`inline`}},rightSide:{rightSideInner:[...t??[]].map(e=>({isLabelVisible:!0,isTargetAction:e.isTargetAction||e.view===`linkAccent`||!1})),customFeatures:s.map(e=>({isMovedToRightSidebar:!1,isMandatory:e.mandatory||!1,canBeCompressedInToolsMenu:e.canBeCompressedInToolsMenu||!1})),groupingRowsFeature:{isActive:o.rowsGrouping,isVisibleLabel:!0,isCounterVisible:!0},isRightSideInsideDropdown:!1}}),[x,o.editingMode,o.rowsGrouping,a,e,d,f,t,s,y]);(0,X.useLayoutEffect)(()=>{if(Object.keys(w).length>0)return;let e={},t=[];Object.entries(E.current).forEach(([e,n])=>{if(!n)return;let r=Number(e);t[r]=n.getBoundingClientRect().width}),t.length>0&&(e.rightSideInner=t);let n=[];Object.entries(D.current).forEach(([e,t])=>{if(!t)return;let r=Number(e);n[r]=t.getBoundingClientRect().width}),n.length>0&&(e.leftSideInner=n);let r=[];Object.entries(k.current).forEach(([e,t])=>{if(!t)return;let n=Number(e);r[n]=t.getBoundingClientRect().width}),r.length>0&&(e.collapseBlock=r),Object.keys(e).length>0&&T(e)},[t?.length,e?.length,w,i]);let{compressedState:j,compress:te}=em(A,w,b?.current?.element),ne=(0,X.useCallback)(e=>{try{let t=e[0];if(t){let{width:e}=t.contentRect;e&&typeof e==`number`?te(e):console.warn(`Cannot get valid width for compression`)}}catch(e){console.error(`ResizeObserver error:`,e),C.current&&te(C.current.clientWidth)}},[te]),re=(0,X.useMemo)(()=>mt(ne,100),[ne]);wn(re),(0,X.useEffect)(()=>()=>re.cancel(),[re]),(0,X.useEffect)(()=>{if(C.current){let e=C.current.clientWidth;e&&typeof e==`number`&&te(e)}},[te,w,A]),(0,X.useEffect)(()=>{g(j)},[j,g]);let ie=(0,X.useCallback)((e,t,n)=>{switch(n){case`rightSideInner`:E.current[t]=e;break;case`leftSideInner`:D.current[t]=e;break;case`customFeatures`:O.current[t]=e;break;case`collapsingBlock`:k.current[t]=e}},[]),{isRightSideInsideDropdown:ae}=j.rightSide,M=(e??[]).filter((e,t)=>j.leftSide.leftSideInner[t]?.isLabelVisible!==!1),oe=t??[],N=s.filter((e,t)=>!j.rightSide.customFeatures[t]?.isMovedToRightSidebar),se=ae?[...N.filter(e=>!e.canBeCompressedInToolsMenu)]:[...N],ce=j.middle.searchingFeature.searchPosition===`inline`,P=!ce&&d&&f,le=()=>M.length>=2?(0,Z.jsx)(Mp,{buttons:M,dropdownProps:_}):M.map((e,t)=>(0,Z.jsx)(X.Fragment,{children:(0,Z.jsx)(`div`,{ref:e=>ie(e,t,`leftSideInner`),children:(0,Z.jsx)(Vp,{...e,index:t,showLabel:j.leftSide.leftSideInner?.[t]?.isLabelVisible??!0})})},e.key??`${e.text}${t}`)),ue=({onlyTargetActions:e=!1}={})=>oe.filter(t=>e?t.isTargetAction||t.view===`linkAccent`:t).map((e,t,n)=>{let r=t===n.length-1&&l.length===0;return(0,Z.jsxs)(X.Fragment,{children:[(0,Z.jsx)(`div`,{ref:e=>ie(e,t,`rightSideInner`),children:(0,Z.jsx)(Vp,{...e,index:t,showLabel:j.rightSide.rightSideInner[t]?.isLabelVisible??!0})}),r&&(0,Z.jsx)(Rp,{orientation:`vertical`,length:`16px`})]},e.key??`${e.text}${t}`)});return(0,Z.jsxs)(Wt,{isOpen:n,sizeOnOpen:41+(P?41:0),unMountOnClose:!0,children:[(0,Z.jsxs)(Yp,{ref:C,$activeView:r,$borderTopRounded:y!==`above`&&h,$isVisibleSearching:d&&f&&ce,$calculatedSearchQuery:p,$placeholderSearchBlock:m,$collapsedTable:S,children:[(0,Z.jsxs)(me,{alignment:`center`,style:{flexWrap:`nowrap`},children:[y===`inside`&&(0,Z.jsx)(ap,{ref:e=>ie(e,0,`collapsingBlock`)}),(0,Z.jsxs)(Xp,{children:[u.map((e,t,n)=>(0,Z.jsx)(X.Fragment,{children:(0,Z.jsx)(Vp,{...e,index:t,isLastButtonInnArray:t===n.length-1&&M.length===0,showLabel:j.leftSide.editRowFeature.isLabelVisible??!0})},e.key??`${e.text}${t}`)),le()]})]}),(0,Z.jsx)(`div`,{className:Hi.searchControlBlock,children:d&&j.middle.searchingFeature.searchPosition===`inline`&&(0,Z.jsx)(xp,{isVisible:f})}),(0,Z.jsxs)(L,{$css:`display: flex;`,className:Hi.rightControlBlock,children:[ae?(0,Z.jsxs)(Z.Fragment,{children:[ue({onlyTargetActions:!0}),(0,Z.jsx)(Mp,{buttons:oe.concat(l.filter(e=>!e.isTargetAction)).concat(N.reverse().filter(e=>e.canBeCompressedInToolsMenu)),dividerIndexes:N.some(e=>e.canBeCompressedInToolsMenu)?rm({visibleRightButtons:oe,featureRightButtons:l}):[],triggerSlot:(0,Z.jsx)(ee,{size:`s`,contentRight:(0,Z.jsx)(Xe,{size:`s`}),style:{paddingInline:`5px 8px`}}),dropdownProps:v}),se.length>0&&(0,Z.jsx)(Rp,{orientation:`vertical`,length:`16px`})]}):(0,Z.jsxs)(Z.Fragment,{children:[ue(),l.map((e,t,n)=>{let r=t===n.length-1&&N.length>0;return(0,Z.jsxs)(X.Fragment,{children:[(0,Z.jsx)(Vp,{...e,index:t,showLabel:j.rightSide.groupingRowsFeature.isVisibleLabel??!0}),r&&(0,Z.jsx)(Rp,{orientation:`vertical`,length:`16px`})]},e.key??`${e.text}${t}`)})]}),(0,Z.jsx)(qp,{icons:se,featureItems:c})]})]}),P&&(0,Z.jsx)(Sp,{$activeView:r,$isCollapsed:S,children:(0,Z.jsx)(xp,{isVisible:f,$isFullHeight:!0})})]})}})))()}var om,sm;function cm(){return(cm=e((()=>{om=a(),r(),sm=(0,om.lazy)(()=>i(()=>Promise.resolve().then(()=>(am(),nm)).then(e=>({default:e.ControlBlock})),void 0))})))()}var lm,um;function dm(){return(dm=e((()=>{I(),Ut(),ce(),a(),z(),op(),Cp(),fs(),Ui(),Hp(),Jp(),Zp(),lm=o(),um=({leftSideInner:e,rightSideInner:t,isHaveControlBlock:n,activeView:r,featuresObj:{icons:i,featureItems:a,featureRightButtons:o,featureLeftButtons:s,featureSearching:{isActiveSearching:c,showSearchBlock:l,searchQueryLocalValue:u,placeholderSearchBlock:d}},$borderTopRounded:f,collapseButtonPlacement:p=`inside`})=>{let{isCollapsed:m}=Un(),h=[...t??[],...o],g=[...s,...e??[]];return(0,lm.jsx)(Wt,{isOpen:n,sizeOnOpen:41,unMountOnClose:!0,children:(0,lm.jsxs)(Yp,{$activeView:r,$borderTopRounded:p!==`above`&&f,$isVisibleSearching:c&&l,$calculatedSearchQuery:u,$placeholderSearchBlock:d,$collapsedTable:m,children:[(0,lm.jsxs)(me,{alignment:`center`,style:{flexWrap:`nowrap`},children:[p===`inside`&&(0,lm.jsx)(ap,{}),(0,lm.jsx)(Xp,{children:g?.map((e,t,n)=>(0,lm.jsx)(Vp,{...e,index:t,isLastButtonInnArray:t===n.length-1,showLabel:!0},e.key??`${e.text}${t}`))})]}),c&&(0,lm.jsx)(`div`,{className:Hi.searchControlBlock,children:(0,lm.jsx)(xp,{isVisible:l})}),(0,lm.jsxs)(L,{$css:`display: flex;`,className:Hi.rightControlBlock,children:[!!h.length&&(0,lm.jsxs)(lm.Fragment,{children:[h.map((e,t,n)=>(0,lm.jsx)(Vp,{...e,index:t,isLastButtonInnArray:t===n.length-1,showLabel:!0},e.key??`${e?.text} ${t}`)),!!i.length&&(0,lm.jsx)(Rp,{orientation:`vertical`,length:`16px`})]}),(0,lm.jsx)(qp,{icons:i,featureItems:a})]})]})})}})))()}function fm({columnConfig:e,tableConfigSorting:t,tableConfigFiltering:n,tabIndex:r,columnIsPinned:i,reorderInHeaderIsActive:a,subRowIsActiveAndColumnWithArrow:o,...s}){let c=Fn(),l=c.sortState?.find(e=>e.columnKey===s.column.key),u=n&&e.filtering,d=t&&e.sortingType,f=!e.subRow?.hideHeaderExpandAllArrow,p=o&&f,h=l?.columnKey===s.column.key||c.sortIsVisible;return(0,pm.jsxs)(L,{className:W.headerCellContainer,children:[(p||a||i)&&(0,pm.jsxs)(L,{className:W.headerCellLeftIcons,children:[p&&(0,pm.jsx)(tf,{}),a&&(0,pm.jsx)(L,{$css:`display: inline;`,children:(0,pm.jsx)(Mi,{animated:!0,placement:`top`,target:(0,pm.jsx)(et,{color:m.textTertiary,size:`xs`}),text:`Перетащить колонку`})}),i&&(0,pm.jsx)(L,{$css:`display: inline;`,children:(0,pm.jsx)(Mi,{animated:!0,placement:`top`,target:(0,pm.jsx)(we,{color:m.textSecondary,size:`xs`}),text:`Колонка закреплена`})})]}),typeof s.column.name==`string`?(0,pm.jsx)(Bt,{tooltipText:s.column.name,className:W.headerCellTextContent,variant:`BodyXS`,tooltipProps:{placement:`top`},children:s.column.name}):(0,pm.jsx)(se,{className:W.headerCellTextContent,children:s.column.name}),(u||d)&&(0,pm.jsxs)(L,{className:W.headerCellRightIcons,children:[u&&(0,pm.jsx)(L,{children:(0,pm.jsx)(Mc,{columnConfig:e,tabIndex:r})}),d&&(0,pm.jsx)(L,{className:`${W.headerCellFilterSorting} ${h?W.headerCellSortingIsActive:``} ${W.headerCellSortingIsAvailable}`,children:(0,pm.jsx)(Od,{columnKey:s.column.key,columnSorted:l,setSortState:c.setSortState})})]})]})}var pm;function mm(){return(mm=e((()=>{I(),ue(),Rt(),F(),S(),a(),Ni(),z(),Nc(),kd(),nf(),Wi(),pm=o()})))()}var hm,gm,_m,vm,ym;function bm(){return(bm=e((()=>{A(),kt(),hm=t(a(),1),u(),z(),so(),uo(),gm=o(),_m=p.div`
  display: flex;
  align-items: center;
  gap: 16px;
`,vm=p(ee)`
  margin-left: 12px;
`,ym=({buttons:e,isHaveSomeFeatureInSidebar:t=!1,collapsedDropdownProps:n,bottom:r=24,forceShow:i=!1,size:a=`s`})=>{let{selectedRows:o,selectingRowConfig:s}=Qa(),{selectingRowsIsActive:c}=s,l=Jn(),u=Vn(),d=(0,hm.useRef)(null),f=o?.size??0,p=(0,hm.useMemo)(()=>({isOpen:u.isOpen,width:u.width,togglePanelWidth:44}),[u.isOpen,u.width]),m=(0,hm.useRef)(e=>{}),h=c&&f>0,g=(0,hm.useMemo)(()=>h?(0,gm.jsx)(`div`,{ref:d,children:(0,gm.jsx)(lo,{isHaveRightDivider:!1,hideCheckbox:!0,onChangeHandlerRef:m})}):null,[m,h]),_=(0,hm.useMemo)(()=>h?(0,gm.jsx)(_m,{children:(0,gm.jsx)(vm,{text:`Сбросить всё`,size:a===`xs`?`xxs`:`s`,onClick:()=>m.current({clearButtonClicked:!0,checkedAll:!0})})}):null,[a,m,h]);return!l||!i&&(f===0||!c)?null:(0,gm.jsx)(At,{containerRef:l,leftSection:g,middleSection:_,buttons:e,sidebarConfig:p,isHaveSomeFeatureInSidebar:t,collapsedDropdownProps:n,selectedCount:f,useTableDropdown:!0,minPadding:24,bottom:r,size:a})}})))()}var xm;function Sm(){return(Sm=e((()=>{xm=`/dais-ui/pr-preview/pr-262/assets/no-rows-image-DIn5rd_B.png`})))()}var Cm,wm,Tm;function Em(){return(Em=e((()=>{de(),ue(),S(),a(),u(),Sm(),Cm=o(),wm=p.div`
  grid-column: 1/-1;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  & .img {
    margin-bottom: -4.8px;
    margin-left: -13.65px;
  }
  & .text {
    margin-top: -2px;
  }
`,Tm=({text:e})=>(0,Cm.jsxs)(wm,{children:[(0,Cm.jsx)(ae,{className:`img`,src:xm,width:`122px`,height:`98px`,alt:`Картинка для случая, когда в таблице нет данных`}),(0,Cm.jsx)(E,{className:`text`,color:m.surfaceSolidTertiary,children:e??`Нет данных по заданным параметрам`})]})})))()}var Dm;function Om(){return(Om=e((()=>{Dm=[-5,-15]})))()}var km,Am;function jm(){return(jm=e((()=>{bt(),u(),km=p.button`
  ${Tt}
`,Am=p.div`
  position: ${({$isFixed:e})=>e?`fixed`:`absolute`};
  display: inline-block;
  left: ${({position:e})=>e.x}px;
  top: ${({position:e})=>e.y}px;

  ${({$zIndex:e})=>e!==void 0&&f`
      z-index: ${e};
    `}
`})))()}var Mm,Nm,Pm;function Fm(){return(Fm=e((()=>{Mm=t(a(),1),Xc(),z(),Om(),jm(),Nm=o(),Pm=()=>{let{isOpen:e,items:t,position:n,close:r,onItemSelect:i,offset:a,open:o,...s}=Ln(),c=(0,Mm.useRef)(null),l=(0,Mm.useCallback)(e=>{e?.click()},[]);return!e||!n?null:t&&(0,Nm.jsx)(Am,{position:n,ref:c,$isOpen:e,children:(0,Nm.jsx)(Yc,{items:t,portal:c,offset:a??Dm,onItemSelect:i,listWidth:void 0,closeOnOverlayClick:!1,isOpen:e,onClose:r,...s,children:(0,Nm.jsx)(km,{ref:l,type:`button`})},`${n.x}-${n.y}`)})}})))()}var Im,Lm;function Rm(){return(Rm=e((()=>{Im=a(),Lm=e=>{let{active:t,showSubtitleDelay:n=1e4}=e,[r,i]=(0,Im.useState)({showOverlay:!1,showSubtitle:!1,elapsedTime:0});return(0,Im.useEffect)(()=>{if(!t){i({showOverlay:!1,showSubtitle:!1,elapsedTime:0});return}i({showOverlay:!0,showSubtitle:!1,elapsedTime:0});let e=Date.now(),r=setTimeout(()=>{i(e=>({...e,showSubtitle:!0}))},n),a=setInterval(()=>{i(t=>({...t,elapsedTime:Math.floor((Date.now()-e)/1e3)}))},1e3);return()=>{clearTimeout(r),clearInterval(a)}},[t,n]),r}})))()}var zm,Bm,Vm,Hm,Um,Wm,Gm,Km;function qm(){return(qm=e((()=>{le(),h(),S(),x(),y(),_t(),a(),u(),at(),Rm(),zm=o(),Bm=()=>f(b.h3Bold),Vm=()=>f(b.bodyM),Hm=p.h3`
  padding: 0;
  margin: 0;
  margin-bottom: 6px;
  ${()=>Bm()}
  text-align: center;
  color: ${()=>m.textPrimary};
  opacity: 0;
  animation: ${gt} 0.3s ease-out forwards;
  animation-delay: 0.2s;
  transition: ${ot};
`,Um=p.h3`
  padding: 0;
  margin: 0;
  min-height: 20px;
  ${()=>Vm()}
  text-align: center;
  color: ${()=>m.textSecondary};
  opacity: 0;
  transform: translateY(-10px);
  transition: ${ot};

  ${({$show:e})=>e&&f`
      opacity: 1;
      transform: translateY(0);
    `}
`,Wm=p.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-radius: ${()=>g.borderRadiusXs};
  border: 1px solid red;
  border-color: ${()=>m.onLightOutlineSolidPrimary};
  background: ${()=>m.surfaceSolidCard};
  transition: ${ot};
  animation: ${gt} 0.1s ease-out forwards;
`,Gm=p.div`
  margin-bottom: ${_.spacing4x};
  align-self: center;
  transition: ${ot};
  animation: ${gt} 0.2s ease-out forwards;
  animation-delay: 0.1s;
`,Km=({loadingOverlayConfig:e={},containerStyle:t})=>{let{active:n=!0,spinner:r=(0,zm.jsx)(T,{view:`secondary`,size:`l`}),title:i=`Загрузка таблицы`,subtitle:a=``,showSubtitleDelay:o=1e4}=e,{showOverlay:s,showSubtitle:c}=Lm({active:n,showSubtitleDelay:o});return s?(0,zm.jsxs)(Wm,{style:t,children:[(0,zm.jsx)(Gm,{children:r}),(0,zm.jsx)(Hm,{children:i}),(0,zm.jsx)(Um,{$show:c,children:c?a:``})]}):null}})))()}var Jm,Ym,Xm,Zm,Qm;function $m(){return($m=e((()=>{M(),j(),F(),bt(),Jm=t(a(),1),u(),z(),U(),oa(),Ym=o(),Xm=p.div(()=>({border:`1px solid ${H.border}`,borderTop:`none`,borderBottomLeftRadius:`8px`,borderBottomRightRadius:`8px`,backgroundColor:H.white,padding:`4px`})),Zm=p(O)`
  ${({$hideQuickJump:e})=>e&&f`
      .pagination-actions.pagination-type-default.pagination-has-perpage-select {
        flex-direction: row;
      }
    `}
`,Qm=e=>{let{onChangePageValue:t,onChange:n,setPaginationHeight:r,size:i=`s`,responsiveSlots:a=!1,onResize:o,value:s,count:c,...l}=e??{},u=(0,Jm.useRef)(null),d=Kn(),[f,p]=(0,Jm.useState)(void 0),[m,h]=(0,Jm.useState)(!0),g=a&&f===1,_=l.perPage,v=(0,Jm.useMemo)(()=>{if(c&&_)return Math.ceil(c/_)},[c,_]),y=(0,Jm.useCallback)(()=>{d?.current?.scrollToCell({rowIdx:0,idx:0})},[d]),b=(0,Jm.useCallback)((e,t)=>{n?.(e,t,y)},[n,y]),x=(0,Jm.useCallback)(e=>{t?.(e,y)},[t,y]),S=(0,Jm.useCallback)(()=>{s&&s>1&&(n?n(s-1,_,y):t&&t(s-1,y))},[s,_,n,t,y]),C=(0,Jm.useCallback)(()=>{s&&v&&s<v&&(n?n(s+1,_,y):t&&t(s+1,y))},[s,v,_,n,t,y]),w=(0,Jm.useMemo)(()=>g?(0,Ym.jsx)(he,{size:i,view:`clear`,onClick:S,disabled:!s||s<=1,children:(0,Ym.jsx)(Ge,{})}):void 0,[g,i,S,s]),T=(0,Jm.useMemo)(()=>g?(0,Ym.jsx)(he,{size:i,view:`clear`,onClick:C,disabled:!s||!v||s>=v,children:(0,Ym.jsx)(xe,{})}):void 0,[g,i,C,s,v]);return(0,Jm.useEffect)(()=>{if(!u.current||!r)return;let e=wt(e=>{let t=e[0];if(t){let{contentRect:{height:e,width:n}}=t;r(e),o?.(n);let[s,c]=aa(i,n);a&&(p(()=>s),h(c))}});return e.observe(u.current),()=>{e.disconnect()}},[r,i,a]),(0,Ym.jsx)(`div`,{ref:u,children:(0,Ym.jsx)(Xm,{children:(0,Ym.jsx)(Zm,{...ta,size:i,value:s,count:c,hasQuickJump:a?m:l.hasQuickJump,slots:a?f:l.slots,leftContent:w,rightContent:T,onChange:n?b:void 0,onChangePageValue:t?x:void 0,$hideQuickJump:a?!m:!1,...l})})})}})))()}function eh(e,t,n){return e===t}var th,nh,rh,ih;function ah(){return(ah=e((()=>{I(),bt(),th=t(a(),1),dn(),nh=s(),z(),up(),pp(),Fm(),qm(),$m(),fs(),U(),Wi(),bm(),rh=o(),ih=({containerProps:{viewProp:{activeView:e,view:t},controlBlock:n,containerId:r,sidebarBlock:i,refTableGlobalContainer:a,refTableContainer:o,$borderLeftTopRadiusRounded:s,$borderRightTopRadiusRounded:c,$borderLeftBottomRadiusRounded:l,$borderRightBottomRadiusRounded:u,$containerStyle:d,$columnsGroupingIsActive:f,$containerCss:p,$css:m,$fullScreened:h,fullScreenPortal:g,$tableAndSidebarContainerHeightStyle:_,$highlightActiveType:v,collapseButtonPlacement:y,collapseButtonAboveRightSlot:b,$borderTopRounded:x,isHaveSomeFeatureInSidebar:S},dataGridProps:{className:C,rowSize:w,refTable:T,onCellContextMenu:E,...D},pagination:O,setPaginationHeight:k,loadingOverlayConfig:ee,containerStyle:A,massActionPanel:j})=>{let{openHeaderContextMenu:te,enableHeaderContextMenu:ne,enableCellContextMenu:re,openCellContextMenu:ie}=Ln(),ae=eh(`cards`,e,t),M=!ae,oe=h?W.tableContainerFullScreened:``,{isCollapsed:N,enableCollapse:se}=Un(),ce=ct(),P=(0,th.useMemo)(()=>({maxHeight:0,opacity:0,overflow:`hidden`}),[]),le=(0,rh.jsx)(ls,{ref:a,id:r,className:`${W.tableContainer} ${oe} ${e}-view-container-all`,$activeView:e,$isHaveRowHeightAnimation:!0,$borderRightTopRadiusRounded:c,$borderLeftTopRadiusRounded:s,$borderLeftBottomRadiusRounded:l,$borderRightBottomRadiusRounded:u,$rowHeight:w,$fullScreened:h,$columnsGroupingIsActive:f,$containerCss:p,style:d,$css:m,$highlightActiveType:v,...ne&&{onContextMenu:e=>{te(e)}},$isCollapsed:N,$isEnabledCollapse:se,$activeTheme:ce,children:ee?.active?(0,rh.jsx)(Km,{loadingOverlayConfig:ee,containerStyle:A}):(0,rh.jsxs)(rh.Fragment,{children:[y===`above`&&(0,rh.jsx)(lp,{activeView:e,$borderTopRounded:x,rightSlot:b}),(0,rh.jsx)(fp,{children:n}),ae&&(0,rh.jsx)(L,{className:`${W.table} ${W.tableCardsViewContainer}`,style:{...D.style,...N&&P},children:t.typeCardsRender}),M&&(0,rh.jsxs)(L,{className:W.tableSidebarLayout,style:{..._,...N&&P},children:[(0,rh.jsx)(`div`,{className:W.tableSidebarTableContainer,ref:o,children:(0,rh.jsx)(fn,{ref:T,className:`${W.table}-light ${W.tableRowsViewContainer} ${C??``}`,rowHeight:V[w].rowHeight,summaryRowHeight:V[w].rowHeight,...D,style:{...D.style},...re&&{onCellContextMenu:(e,t)=>{ie(e,t)}}})}),i,j?.show!==!1&&(0,rh.jsx)(ym,{buttons:j?.buttons,isHaveSomeFeatureInSidebar:S,collapsedDropdownProps:j?.collapsedDropdownProps,bottom:j?.bottom,forceShow:j?.show===!0,size:j?.size})]}),O&&(0,rh.jsx)(Qm,{...O,setPaginationHeight:k}),(0,rh.jsx)(Pm,{})]})});return h&&g?(0,nh.createPortal)(le,g):le}})))()}var oh,sh,ch;function lh(){return(lh=e((()=>{oh=t(a(),1),Vr(),Es(),Vc(),Sl(),Kd(),Dr(),il(),ma(),dl(),Aa(),ya(),vo(),rr(),so(),zr(),qf(),Yf(),Wi(),Zf(),mm(),sh=o(),ch=({columnConfig:e,tableConfig:t,selectingRowsIsActive:n,isLoadingTable:r,pinnedCols:i,hiddenCols:a,reorderIsActive:o,reorderInHeaderIsActive:s,showRowInstruments:c,keyText:l,tableConfigKeyTextBoolean:u,colsWithKeyTextMap:d,editModeEnabled:f})=>{let p=!!t.filtering,m=!!t.sorting,h=f,g=!!t.rowsGrouping,_=!!t.subRows,v=!!t.rowDetailPanel,y=(t.rowsGrouping??{})?.groupByState?.[0],b=(0,oh.useMemo)(()=>{let o=Oa({rowsGroupingIsActiveInConfig:g,groupByArr:y??[],columnConfig:e,tableConfigGroupedColumnProps:t.rowsGrouping?.groupedColumnProps,pinnedCols:i}),d=n?c?{..._o,cellClass:`${_o?.cellClass??``} ${pa}`,headerCellClass:`${_o?.headerCellClass??``} ${pa}`,summaryCellClass:`${_o?.summaryCellClass??``} ${pa}`}:_o:null,b=[...n?[d]:[],...c?[ul]:[],...o],x=u?bl(b,l):b,S=new Set(a),C=S.size?x.filter(e=>!S.has(e.key)):x,w=new Set(i);return C.map((e,n,i)=>{let a=w.has(e.key),o=i[0]?.key,c=s&&!rl(e.key)&&e.key!==`_group-col`,u=_&&Pr(e.subRow?.isColumnWithArrow,l),d=!!e.filtering,g=!!e.sortingType,y=n=>{if(ws(e))return!0;if(!h||r||v&&_r(n)||n?.skeletonXXXXXXXXX)return!1;let i=_,a=t?.editing?.rowEditable;if(!i)return Ts(e.editingCell,n,a);let{lvl:o}=Nr(n);return Ts(o===0?e.editingCell:e.subRow?.editingCell,n,a)},b;b=e.key===`checkbox-row`||e.key===`row-instruments-column-key`||e.renderHeaderCell||!p&&!m&&!s&&!a&&!u||!e.filtering&&!e.sortingType&&!s&&!a&&!u?e.renderHeaderCell:t=>(0,sh.jsx)(fm,{columnConfig:e,tableConfigSorting:m,tableConfigFiltering:p,columnIsPinned:a,reorderInHeaderIsActive:c,subRowIsActiveAndColumnWithArrow:u,...t});let x=r=>{let i=(0,sh.jsx)(Kf,{renderCellProps:r,column:e,tableConfigSubRows:t.subRows,tableConfigRowDetailPanel:t.rowDetailPanel,currIndex:n,indexZeroColKey:o,keyText:l,editModeEnabled:y(r.row)});return e.key===`checkbox-row`?(0,sh.jsx)(ao,{...r,children:i}):i},S=(()=>{if(ws(e))return e.renderEditCell;if(h&&!r)return r=>(0,sh.jsx)(Jf,{renderEditCellProps:r,column:e,tableConfigSubRows:t.subRows,tableConfigRowDetailPanel:t.rowDetailPanel,currIndex:n,indexZeroColKey:o,keyText:l})})(),C=t.resizableColumn&&e.resizable,T=v?wr({indexZeroColKey:o,currIndex:n,arr:i,columnColSpan:e.colSpan}):e.colSpan,E=(()=>{if(e?.cellClass||f&&e.editingCell)return t=>{let n=``,{lvl:r}=Nr(t),i=Br(t),a=Xf(e?.cellClass,i);if(a&&(n+=` ${a}`),!f)return n||void 0;y(t)&&(n+=` ${W.editableCell}`);let o=(r===0?e.editingCell?.editedSuccessfully?.value(i,r):e.subRow?.editingCell?.editedSuccessfully?.value(i,r))&&W.editedSuccessfullyCell;o&&(n+=` ${o}`);let s=(r===0?e.editingCell?.error?.value(i,r):e.subRow?.editingCell?.error?.value(i,r))&&W.editedWithErrorCell;return s&&(n+=` ${s}`),n||void 0}})();return{...e,renderHeaderCell:b,minWidth:e.minWidth??gf({isHaveFiltering:d,isHaveSorting:g,columnIsPinned:a,subRowIsActiveAndColumnWithArrow:u,reorderForColIsActive:c}),renderCell:x,editable:y,renderEditCell:S,resizable:C,draggable:c,cellClass:E,...a&&{frozen:!0},...T&&{colSpan:T}}})},[e,t.resizableColumn,n,r,_,h,p,m,v,g,s,y,i,a,c,l,u]),{reorderedColumns:x,onColumnsReorder:S,setColumnsOrder:C,columnsOrder:w,getDefaultColumnsOrder:T}=Gd({columns:b,reorderIsActive:o,tableConfigColumnsControl:t.columnsControl,columnConfig:e,selectingRowsIsActive:n,rowsGroupingIsActive:g,showRowInstruments:c,tableConfigKeyTextBoolean:u,keyText:l,colsWithKeyTextMap:d});return{columns:b,reorderedColumns:x,columnsOrder:w,getDefaultColumnsOrder:T,setColumnsOrder:C,onColumnsReorder:S}}})))()}var uh,dh,fh,ph;function mh(){return(mh=e((()=>{uh=a(),Wi(),dh=`[role="columnheader"]`,fh={row:`aria-rowindex`,col:`aria-colindex`},ph=({tableConfig:e,refTableX:t})=>{let{onHeaderContextMenu:n,onHeaderContextMenuDropDown:r,onCellContextMenu:i,onCellContextMenuDropDown:a}=e,[o,s]=(0,uh.useState)({isOpen:!1,position:null,items:null,targetElement:void 0}),c=(0,uh.useCallback)(({position:e,items:t=null,asyncParams:n,targetElement:r=void 0,context:i})=>{s({isOpen:!0,position:e,items:t,asyncParams:n,targetElement:r,context:i})},[]),l=(0,uh.useCallback)(()=>{s(e=>({...e,isOpen:!1,items:null,asyncParams:void 0,targetElement:void 0,context:void 0}))},[]),u=(0,uh.useCallback)(e=>{if(!(e.target instanceof HTMLElement))return;let t=e.target.closest(dh);if(t)return`innerText`in t&&t.innerText?{columnLabel:String(t.innerText),columnHeader:t}:void 0},[]),d=(0,uh.useCallback)(()=>t.current?.element?.querySelectorAll(`.${W.headerRow}`).length||0,[t]),f=(0,uh.useCallback)((e,t)=>{let n=e.getAttribute(fh.col),r=e?.parentElement?.getAttribute(fh.row);if(n===null||r===null)return null;let i=parseInt(n,10);return{rowIdx:-(t-parseInt(r??`1`,10)+1),idx:i-1}},[]),p=(0,uh.useCallback)(e=>{let i=u(e)?.columnLabel,a=u(e)?.columnHeader,o;if(e.currentTarget instanceof HTMLElement&&(o=e.currentTarget),!i||(n&&n(e,i,o),!r))return;let s=o?.getBoundingClientRect()??{left:0,top:0};e.preventDefault();let l={columnLabel:i},p={x:e.clientX-s.left,y:e.clientY-s.top},m={type:`header`,data:{header:{columnLabel:i}}},h=()=>{if(a instanceof HTMLElement){let e=f(a,d());e&&t.current?.selectCell(e)}};if(r.onOpen){r.onOpen(l),c({position:p,asyncParams:{type:`header`,params:l},targetElement:o,context:m}),h();return}let g=r.getDropDownItems(l);g&&g.length>0&&(c({position:p,items:g,targetElement:o,context:m}),h())},[u,n,r,c,f,d,t]),m=(0,uh.useCallback)((e,t)=>{if(i&&i(e,t),!a)return;t.preventDefault();let n=t.currentTarget.closest(`.${W.table}`),r={row:e.row,column:e.column},o={x:t.clientX-(n?.getBoundingClientRect().left||0),y:t.clientY-(n?.getBoundingClientRect().top||0)},s={type:`cell`,data:{cell:{row:e.row,column:e.column,selectCell:e.selectCell}}};if(a.onOpen){a.onOpen(r),c({position:o,asyncParams:{type:`cell`,params:r},targetElement:t.currentTarget,context:s});return}let l=a.getDropDownItems(r);l&&l.length>0&&c({position:o,items:l,targetElement:t.currentTarget,context:s})},[i,a,c]),h=o.context?.type,g=(0,uh.useMemo)(()=>{let e=h===`header`?r:a??r;if(!e)return{};let{type:t,getDropDownItems:n,onItemSelect:i,onOpen:o,...s}=e;return s},[h,a,r]),_=(0,uh.useMemo)(()=>{if(!o.isOpen)return null;let e=o.asyncParams;return e?e.type===`header`?r?.getDropDownItems(e.params)??null:a?.getDropDownItems(e.params)??null:o.items},[o,r,a]);return(0,uh.useMemo)(()=>({...o,...g,items:_,open:c,close:l,enableHeaderContextMenu:!!n||!!r,enableCellContextMenu:!!i||!!a,openHeaderContextMenu:p,openCellContextMenu:m,getClosestColumn:u,onItemSelect:(e,t)=>{o.context?o.context.type===`header`&&o.context.data.header?r?.onItemSelect?.(e,o.context.data.header,t):o.context.data.cell&&a?.onItemSelect?.(e,o.context.data.cell,t):l()}}),[o,g,_,c,l,n,r,i,a,p,m,u])}})))()}var hh,gh;function _h(){return(_h=e((()=>{hh=a(),Ls(),gh=({filters:e,setFilters:t,rowSize:n,setRowSize:r,sortColumns:i,setSortColumns:a,sortIsVisible:o,setSortIsVisible:s,tableConfig:c,headerContextValue:l,rowContextValue:u,isExpandedAllRows:d,toggleExpandAllButton:f,activeView:p,setActiveView:m})=>{let h=(0,hh.useMemo)(()=>({...u,rowSize:n}),[u,n]);return{headerContextValueTotal:(0,hh.useMemo)(()=>({filters:e,setFilters:t,clearedFiltersValue:Fs(c?.filtering),sortState:i,setSortState:a,sortIsVisible:o,setSortIsVisible:s,...l,rowSize:n,setRowSize:r,onRowSizeChange:c.rowSize?.onRowSizeChange,isExpandedAllRows:d,toggleExpandAllButton:f,activeView:p,setActiveView:m}),[e,t,c?.filtering,c.rowSize?.onRowSizeChange,i,a,o,s,l,n,r,d,f,p,m]),rowContextValueTotal:h}}})))()}var vh,yh;function bh(){return(bh=e((()=>{vh=a(),Ls(),yh=({columnConfig:e,tableConfig:t,rows:n,infinityScrollActiveInConfig:r,paginationActiveInConfig:i,searchingActiveInConfig:a,searchQuery:o,isManualSearching:s})=>{let[c,l]=t.filtering?.state??[],u=!!t.filtering,d=!!t?.filtering?.manualFiltering,f=t.filtering?.filtersInfo,p=t.filtering?.clearedValue;return{filtersAreVisible:(0,vh.useMemo)(()=>u&&!!c&&Object.entries(c).some(e=>{let t=e[0],n=e[1],r=Array.isArray(n);return!(!(r&&n.length||!r&&n)||n===(f&&t in f?f[t]?.clearedValue:p?.[t]))}),[p,c,f,u]),filteredRows:(0,vh.useMemo)(()=>{if(r||i)return n;let t=[...n];if(a&&o?.trim()&&!s){let n=o.trim().toLowerCase();t=t.filter(t=>e.some(e=>e.searching?e.searching.valueInRow(t).toString().toLowerCase().includes(n):(t[e.key]?.toString().toLowerCase()||``).includes(n)))}if(!u||!c||d)return t;let l=e.filter(e=>!!e.filtering);return l.length?t.filter(e=>l.every(t=>{if(!t.filtering.valueInRow||!t.filtering.filter)return!0;let n=t.filtering.valueInRow(e),r=c[t.filtering.keyInFilterState];return t.filtering.component===`input`?t.filtering.filter===`includes`?!r||n.toString().toLowerCase().includes(r.toLowerCase()):t.filtering.filter===`startWith`?!r||n.toString().toLowerCase().startsWith(r.toLowerCase()):t.filtering.filter===`equal`?!r||n.toString().toLowerCase()===r.toString().toLowerCase():t.filtering.filter(r,n.toString()):t.filtering.component===`select`?!(`filteringType`in t.filtering.filter)||typeof t.filtering.filter.filteringType!=`function`||(t.filtering.filter.typeOfValue,t.filtering.filter.filteringType(r,n.toString())):t.filtering.component!==`custom`||t.filtering.filter(r,n)})):t},[r,i,n,a,o,s,u,c,d,e]),filters:c,setFilters:l,clearedFiltersValue:Fs(t?.filtering)}}})))()}var xh,Sh,Ch;function wh(){return(wh=e((()=>{xh=a(),jr(),Sh=({r:e,parentId:t,getRowIsExpanded:n,rowKeyGetter:r,getSubRows:i})=>{let a=i?.(e),o=!!a?.length,s=[{...e,...t&&{treeId:`${t}`}}];if(!o||!r)return s;let c=r(e);return!c||!n(c)||a.forEach((e,a)=>{let o=Sh({r:e,getRowIsExpanded:n,rowKeyGetter:r,getSubRows:i,parentId:`${t?`${t}`:`${c.toString()}`}.${kr}.${a}`});s.push(...o)}),s},Ch=({rows:e,tableConfig:t,groupedCols:n})=>{let r=(0,xh.useState)(()=>new Set),i=t.subRows?.expandedIdsState??r,[a,o]=i;(0,xh.useEffect)(()=>{n&&o(new Set)},[n]);let s=!!t.subRows,c=(0,xh.useMemo)(()=>{if(!s)return null;let n=t.subRows?.rowKeyGetter,r=t.subRows?.getSubRows;return e.reduce((e,t)=>(Sh({r:t,getRowIsExpanded:()=>!0,rowKeyGetter:n,getSubRows:r}).forEach(t=>{let r=n?.(t);r&&e.add(r)}),e),new Set)},[e,s]),l=(0,xh.useMemo)(()=>{if(!s||a.size===0)return e;let n=t.subRows?.rowKeyGetter,r=t.subRows?.getSubRows;return e.reduce((e,t)=>{let i=Sh({r:t,getRowIsExpanded(e){return a.has(e)},rowKeyGetter:n,getSubRows:r});return e.push(...i),e},[])},[a,e,s]),u=s&&!!c&&c.size===l.length,d=(0,xh.useMemo)(()=>{let e=t.rowsGrouping?.expandAllBtn?.expandedAll;return s&&e?e({allRowsIds:c,shownRows:l,expandedRowsIds:a}):null},[c,l,s])??u;return{flattenedRows:l,expandedRowsIdsStateAndSetter:i,expandedRowsIds:a,isExpandedAllRows:d,toggleExpandAllButton:(0,xh.useCallback)(()=>{d?o(new Set):c&&o(c)},[c,d,o])}}})))()}var Th,Eh;function Dh(){return(Dh=e((()=>{Th=a(),Ai(),Eh=(e,t)=>{let[n,r]=(0,Th.useState)(null),i=(0,Th.useMemo)(()=>e.map(e=>e.key).join(`,`),[e]),a=(0,Th.useCallback)(()=>{r(`calc(100% - 0.005px)`);let e=setTimeout(()=>r(null),50);return()=>clearTimeout(e)},[]);return(0,Th.useLayoutEffect)(()=>{a()},[i,a]),(0,Th.useEffect)(()=>{if(!t?.current)return;let e=t.current,n=ki.recalculateWidth;return e.addEventListener(n,a),()=>{e.removeEventListener(n,a)}},[t,a]),{widthOfTable:n}}})))()}var Oh,kh;function Ah(){return(Ah=e((()=>{Oh=a(),Qi(),fs(),Dh(),kh=({tableConfig:e,reorderedColumns:t,filtersAreVisible:n,style:r,controlBlockIsHave:i,fullScreened:a,paginationActiveInConfig:o,paginationCustomSize:s,paginationHeight:c,isSearchingBellow:l,tableCollapsingValue:u,refTableContainer:d,collapseButtonPlacement:f=`inside`})=>{let p=JSON.stringify(r??{}),m=u.enableCollapse&&u.isCollapsed,h=a?{...e.containerStyle,height:Zi.HEIGHT_TABLE_CONTAINER,maxHeight:Zi.HEIGHT_TABLE_CONTAINER}:m&&i?{...e.containerStyle,height:`41px`}:!e.containerStyle?.height&&!e.containerStyle?.maxHeight?{height:`350px`,maxHeight:`350px`,...e.containerStyle}:e.containerStyle,{widthOfTable:g}=Eh(t,d),{styleMemo:_,tableAndSidebarContainerHeightStyle:v}=(0,Oh.useMemo)(()=>{let t=ds(e?.containerStyle?.height,e?.containerStyle?.maxHeight,i,n,a,o,c,s,l,m,f),r={height:t.height,maxHeight:t.maxHeight},u={height:`100%`,maxHeight:`100%`};return{styleMemo:{...JSON.parse(p),...u,...g!==null&&{width:g}},tableAndSidebarContainerHeightStyle:r}},[e?.containerStyle?.height,e?.containerStyle?.maxHeight,i,n,a,o,c,s,l,m,p,g,f]);return{styleMemo:_,containerStyleResult:h,tableAndSidebarContainerHeightStyle:v}}})))()}var jh;function Mh(){return(Mh=e((()=>{jh=({tableConfig:e})=>{let t=e.isLoading,{boolean:n,skeletonRowsCount:r}=t===void 0?{boolean:!1,skeletonRowsCount:10}:typeof t==`boolean`?{boolean:t,skeletonRowsCount:10}:t;return{isLoadingTable:n,skeletonRowsCount:r}}})))()}var Nh,Ph;function Fh(){return(Fh=e((()=>{Nh=a(),Ph=({onCellClickExternal:e})=>(0,Nh.useCallback)((t,n)=>{e&&e(t,n),(typeof t.column?.editable==`function`&&t.column?.editable?.(t.row)||t.column?.editable)&&!window.getSelection()?.toString()&&(n.preventGridDefault(),t.selectCell(!0))},[e])})))()}function Ih(e,t){return t!==-1}var Lh,Rh,zh;function Bh(){return(Bh=e((()=>{Lh=a(),jr(),Af(),Rh=e=>typeof e==`object`?Array.isArray(e)?[...e]:{...e}:e,zh=({rows:e,tableConfig:t})=>{let n=t.editing,r=n?.onRowsChange,i=n?.subRowsKey,a=!!n&&!!r&&!!n.rowKeyGetter;return{onRowsChangeLastVersion:(0,Lh.useMemo)(()=>{if(a)return((t,a)=>{let o=[...e],s={column:a.column,indexes:[],rows:[]};a.indexes.forEach(e=>{let r=t[e],a=o[e],{treeId:c,...l}=r;if(c){let e=c.split(`.`);if(i){let t=i.split(`.`);e=e.map(e=>e===`subRows`?[t]:e).flat(1)}let t=o.findIndex(t=>n.rowKeyGetter(t)===e[0]),r=o[t];if(Ih(r,t)){let n=e.slice(1).join(`.`),i=kf(r,n),a=l;s.rows.push({before:Rh(i),after:a}),s.indexes.push(t),Of(r,n,a)}return}let u=o.findIndex(e=>n.rowKeyGetter(e)===n.rowKeyGetter(a));if(u>=0){let e=o[u],t=r;s.indexes.push(u),s.rows.push({before:Rh(e),after:t}),o[u]=t}}),r(o,s)})},[e,a,r])}}})))()}var Vh;function Hh(){return(Hh=e((()=>{Vh=(e,t)=>{let n=[],r=!1,i,a=!1;return[(...o)=>{if(a)return;if(r){n=[e,o];return}let s=e(...o);return r=!0,i=window.setTimeout(()=>{n.length&&n?.[0]&&n?.[1]&&(n[0](...n[1]),n=[]),r=!1},t),s},()=>{a=!0,clearTimeout(i)}]}})))()}var Uh,Wh;function Gh(){return(Gh=e((()=>{Uh=a(),Hh(),Wh=({onScrollExternal:e,infinityScrollHandler:t,isHaveActiveInfinityScroll:n,onScrollInternal:r})=>({onScroll:(0,Uh.useMemo)(()=>{let i=n?Vh(t,200)[0]:null;return t=>{r?.(t),i?.(t),e?.(t)}},[t,n,e,r])})})))()}var Kh;function qh(){return(qh=e((()=>{Na(),Kh=({tableConfigExternal:e})=>{if(!e)return{tableConfig:e};let{rowsGrouping:t}=e||{};return t?{tableConfig:{...e,...t&&{subRows:Ma(t)}}}:{tableConfig:e}}})))()}var Jh,Yh;function Xh(){return(Xh=e((()=>{Jh=a(),Dr(),jr(),U(),Yh=({rowClassExternal:e,tableConfigSubRowsBoolean:t,tableConfigRowDetailBoolean:n})=>({rowClass:(0,Jh.useCallback)((r,i)=>{let a=e?.(r,i)??``,o=``,s=!t||r?.treeId===void 0,c=n&&_r(r);return s&&!c&&(o=`${ri} ${o}`),c&&(o=`${ii} ${o}`),`${a} ${ai}${i} ${o}`},[e,n,t])})})))()}var Zh,Qh;function $h(){return($h=e((()=>{Zh=a(),Vr(),Dr(),U(),Qh=({rowSize:e,rowDetailIsActiveInConfig:t,tableConfig:n})=>{let r=n.rowHeight,i=n.rowDetailPanel;return{resultRowHeight:(0,Zh.useMemo)(()=>{if(!r&&!t)return;let i={rowSizeName:e,rowSizeValue:V[e].rowHeight};if(t)return t=>{let a=Br(t);return _r(t)?Sr(a,n.rowDetailPanel):r?typeof r==`number`?r:r(a,i):V[e].rowHeight};if(r)return typeof r==`number`?r:e=>r(e,i)},[r,t,e,i])}}})))()}var eg,tg;function ng(){return(ng=e((()=>{eg=a(),tg=e=>{let[t,n]=(0,eg.useState)(e?.defaultOpened??!1);return{showRowInstruments:e?.openedState?.[0]===void 0?t:e.openedState[0],setShowRowInstruments:t=>e?.openedState?.[1]?e.openedState?.[1](t):n(t),getRowDropdownConfig:e?.getRowDropdownConfig??null}}})))()}var rg;function ig(){return(ig=e((()=>{rg=e=>Array.from({length:e},(e,t)=>t)})))()}var ag,og;function sg(){return(sg=e((()=>{ag=a(),Vc(),ig(),og=({isLoadingTable:e,skeletonRowsCount:t,rows:n,infinityScrollActiveInConfig:r,infinityScrollHasMore:i})=>({rowsWithSkeletonsOrNot:(0,ag.useMemo)(()=>e?rg(t).map(()=>Lc):r&&i?[...n,...rg(5).map(()=>Lc)]:n,[t,n,i,r,e])})})))()}var cg,lg;function ug(){return(ug=e((()=>{cg=a(),lg=({tableConfig:e})=>{let t=e?.searching?.enabled??!1,n=e?.searching?.manualSearching??!1,r=e?.searching?.searchQueryState,[i,a]=(0,cg.useState)(e?.searching?.showSearchBlock??!0),o=(0,cg.useState)(e?.searching?.defaultSearchQuery??``),[s,c]=r||o,[l,u]=(0,cg.useState)(s||``),{onDebouncedChange:d,onChange:f,debounceDelay:p=300,isDebounceActive:m=!0,searchClasses:h,placeholder:g=`Поиск`}=e?.searching||{};return{searchQuery:s,setSearchQuery:c,clearSearch:()=>{u(``)},showSearchBlock:i,setShowSearchBlock:a,onDebouncedChange:d,onChange:f,debounceDelay:p,isDebounceActive:m,enabled:t,searchClasses:h,placeholder:g,internalLocalValue:l,setInternalLocalValue:u,isManualSearching:n,domMetadata:e.searching?.domMetadata,searchOnType:e.searching?.searchOnType??!0,autocomplete:e.searching?.autocomplete}}})))()}var dg,fg,pg;function mg(){return(mg=e((()=>{bt(),dg=a(),Ai(),ui(),fg=100,pg=({tableConfig:e,refTableContainer:t})=>{let n=(0,dg.useState)(e.sidebarConfig?.defaultOpen??!1),[r,i]=e.sidebarConfig?.openState??n,[a,o]=(0,dg.useState)(400);return{isOpen:r,width:a,toggle:()=>{i(!r),setTimeout(()=>{t?.current&&ut(t?.current,ki.recalculateWidth)},li*1e3+fg)},setWidth:o}}})))()}var hg,gg;function _g(){return(_g=e((()=>{hg=a(),gg=({tableConfig:e})=>{let{enableCollapse:t=!1,defaultCollapsed:n=!1,collapseText:r=`Свернуть`,expandText:i=`Развернуть`,onToggleCollapse:a,collapsedState:o}=e.collapsing||{},[s,c]=(0,hg.useState)(n),[l,u]=o??[s,c];(0,hg.useEffect)(()=>{a&&a(l)},[l,a]);let d=(0,hg.useCallback)(()=>{u(e=>!e)},[u]);return(0,hg.useMemo)(()=>({isCollapsed:l,toggleCollapse:d,collapseText:r,expandText:i,enableCollapse:t,domMetadata:e.collapsing?.domMetadata,collapseButtonPlacement:e.collapsing?.collapseButtonPlacement,collapseButtonAboveRightSlot:e.collapsing?.collapseButtonAboveRightSlot}),[l,d,r,i,t,e.collapsing?.domMetadata,e.collapsing?.collapseButtonPlacement,e.collapsing?.collapseButtonAboveRightSlot])}})))()}var vg,yg;function bg(){return(bg=e((()=>{k(),S(),y(),u(),vg={small:{padding:`8px 8px`,labelMargin:`4px`,...b.bodyXS},medium:{padding:`8px 12px`,labelMargin:`6px`,...b.bodyS},big:{padding:`12px 14px`,labelMargin:`6px`,...b.bodyM}},yg=p(D)`
  && {
    ${({$rowSize:e=`medium`})=>{let t=vg[e];return`
        padding: ${t.padding};
        border-bottom: 1px solid ${m.outlineSolidPrimary};
        
        & label {
          width: 100%;
        }

        & label > div:last-child {
          margin-left: ${t.labelMargin};
        }

        & label > div:last-child > span {
          font-size: ${t.fontSize};
          flex-grow: 1;
        }
      `}}
  }
`})))()}var xg,Sg;function Cg(){return(Cg=e((()=>{jt(),qt(),a(),U(),yc(),bg(),xg=o(),Sg=()=>({renderFilter:(e,t,n)=>{let{columnConfig:r,headerContextState:i}=e,{filters:a,setFilters:o,rowSize:s}=i;if(t)return(0,xg.jsx)(vc,{render:t});let c=r.filtering;if(!c)return null;if(c.component===`custom`)return(0,xg.jsx)(vc,{render:()=>c.customRender(e)});if(c.component===`input`){let e=c.keyInFilterState||r.key;return(0,xg.jsx)(Yt,{size:V[s].input,autoComplete:`off`,value:a?.[e],onChange:t=>{let n=t.target.value;o?.(t=>t[e]===n?t:{...t,[e]:n})}})}if(c.component===`select`){let t=c.keyInFilterState,r=a?.[t],l=c.filter.typeOfValue,u=(()=>{if(c.selectOptions.type===`constant`)return c.selectOptions.options;let e=c.selectOptions.optionsKeyInHeaderContext;return e in i?i?.[e]??[]:[]})().map(e=>({value:String(e.value),label:String(e.text)})),d=c?.beforeList??(()=>void 0),f=c?.afterList??(()=>void 0),p=()=>{if(l!==`multiple`)return null;let e=Array.isArray(r)&&r.length===u.length;return(0,xg.jsx)(yg,{checked:e,indeterminate:Array.isArray(r)&&r.length>0&&r.length<u.length,onChange:()=>{e?o?.(e=>({...e,[t]:[]})):o?.(e=>({...e,[t]:u.map(e=>e.value)}))},label:`Выбрать всё`,size:V[s].checkboxOfCombobox,$rowSize:s})};return l===`multiple`?(0,xg.jsx)(Mt,{multiple:!0,size:V[s].input,items:u,value:r,onChange:e=>{o?.(n=>({...n,[t]:e}))},beforeList:(0,xg.jsxs)(xg.Fragment,{children:[d&&(0,xg.jsx)(d,{...e}),p()]}),afterList:(0,xg.jsx)(f,{...e}),filter:(e,t)=>e.label.toLowerCase().includes(t.toLowerCase()),closeAfterSelect:!1,placeholder:`Выберите ${n??`значение`}`,listMaxHeight:c.listMaxHeight??`360px`}):(0,xg.jsx)(Mt,{size:V[s].input,items:u,value:r,onChange:e=>{o?.(n=>({...n,[t]:e}))},beforeList:(0,xg.jsxs)(xg.Fragment,{children:[d&&(0,xg.jsx)(d,{...e}),p()]}),afterList:(0,xg.jsx)(f,{...e}),filter:(e,t)=>e.label.toLowerCase().includes(t.toLowerCase()),closeAfterSelect:!0,placeholder:`Выберите ${n??`значение`}`,listMaxHeight:c.listMaxHeight??`360px`})}return null}})})))()}var wg,Tg,Eg,Dg,Og;function kg(){return(kg=e((()=>{k(),it(),u(),Gr(),wg={spaceX8:()=>tt.x8,spaceX4:()=>tt.x4},Tg=p.div`
  height: 100%;
  padding-right: 4px;
  display: flex;
  flex-direction: column;
  gap: ${wg.spaceX8};
  overflow-x: hidden;
  overflow-y: auto;

  ${({$isEmptySearch:e})=>e&&f`
      justify-content: center;
    `}
`,Eg=p.div`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 100%;

  & .${Wr.tableSidebarFilterSearchBlock} {
    margin-bottom: ${wg.spaceX8};
  }

  & .${Wr.tableSidebarFilterItem} {
    display: flex;
    flex-direction: column;
    gap: ${wg.spaceX4};
    min-width: 0;
  }

  && .${Wr.tableSidebarFilterLabel} {
    min-width: 0;
    white-space: normal;
    overflow-wrap: anywhere;
  }
`,Dg=p.div`
  display: flex;
  justify-content: space-between;
  padding-top: ${wg.spaceX8};
  gap: ${wg.spaceX4};
`,Og=p.div`
  display: flex;
  gap: ${wg.spaceX4};
`,p(D)})))()}var Ag,jg;function Mg(){return(Mg=e((()=>{ne(),a(),kg(),Ag=o(),jg=({clear:e,apply:t,reset:n,isDirty:r})=>(0,Ag.jsxs)(Dg,{children:[(0,Ag.jsx)(N,{size:`xs`,view:`clear`,onClick:()=>e(),children:`Очистить`}),(0,Ag.jsxs)(Og,{children:[(0,Ag.jsx)(N,{size:`xs`,view:`secondary`,onClick:()=>n(),children:`Отменить`}),(0,Ag.jsx)(N,{size:`xs`,view:`accent`,onClick:()=>t(),children:`Применить`})]})]})})))()}var Ng,Pg,Fg,Ig,Lg;function Rg(){return(Rg=e((()=>{rn(),ue(),F(),pn(),gn(),S(),Ng=t(bn(),1),Pg=t(a(),1),z(),ac(),Cg(),yc(),Gr(),Mg(),kg(),Fg=o(),Ig={},Lg=({tableConfig:e,columnConfig:t})=>{let n=Fn(),[r,i]=(0,Pg.useState)(n.filters||Ig),a=(0,Pg.useCallback)(e=>{i(t=>typeof e==`function`?e(t):e)},[]);(0,Pg.useEffect)(()=>{i(n.filters||Ig)},[n.filters]);let o=(0,Pg.useCallback)(()=>{n.setFilters?.(r)},[r,n]),{renderFilter:s}=Sg(),[c,l]=(0,Pg.useState)(``),u=(0,Pg.useCallback)(e=>{l(e.target.value.toLowerCase())},[]),d=(0,Pg.useCallback)(()=>{l(``)},[]),f=e.filtering?.sidebarConfig,{columnFilters:p,globalFilters:h}=(0,Pg.useMemo)(()=>{let e=[],o=[];return t.forEach(t=>{if(!t.filtering)return;let o=t.filtering.keyInFilterState||t.key,c=f?.items?.[o]?.customRenderFn,l=f?.items?.[o]?.label||(typeof t.name==`string`?t.name:t.nameAsString)||o;e.push({key:o,label:l,render:()=>s({columnConfig:t,headerContextState:{...n,filters:r,setFilters:a},popoverIsOpen:!0,setPopoverIsOpen:()=>{},tabIndex:0,filterSource:`sidebar`},c?.bind(void 0,r,i),l)})}),f?.items&&Object.entries(f.items).forEach(([t,n])=>{e.some(e=>e.key===t)||o.push({key:t,label:n?.label||t,render:()=>(0,Fg.jsx)(vc,{render:()=>n?.customRenderFn?.(r,i)||null})})}),{columnFilters:e,globalFilters:o}},[t,f,s,n,r,a]),{options:g,filtersInfo:_,filtersOrder:v}=ic({columnConfig:t,filters:r,tableConfig:e,headerContextValue:n}),y=(0,Pg.useMemo)(()=>{let e=new Map;return[...p,...h].forEach(t=>{e.set(t.key,t)}),v.map(t=>e.get(t)).filter(e=>e?e.key.toLowerCase().includes(c.toLowerCase())||e.label.toLowerCase().includes(c.toLowerCase()):!1)},[v,p,h,c]),{clearAll:b}=nn({filters:r??Ig,options:g,updateFilters:(e,t)=>{i&&i(n=>({...n??Ig,[e]:t}))},filtersInfo:_}),x=(0,Pg.useCallback)(()=>{i(n.filters||Ig)},[n.filters]),S=(0,Pg.useMemo)(()=>!(0,Ng.default)(r,n.filters||Ig),[r,n.filters]),C=!!(y.length===0&&c),w=p.length+h.length;return(0,Fg.jsxs)(Eg,{$isEmptySearch:C,children:[w>=1&&(0,Fg.jsx)(`div`,{className:Wr.tableSidebarFilterSearchBlock,children:(0,Fg.jsx)(hn,{placeholder:`Поиск по фильтрам`,value:c,onChange:u,contentLeft:(0,Fg.jsx)(`span`,{style:{marginRight:`2px`},children:(0,Fg.jsx)(Ye,{})}),contentRight:c?(0,Fg.jsx)(_n,{onClick:d,"aria-label":`Очистить поиск`,children:(0,Fg.jsx)(Oe,{})}):void 0,appearance:`clear`})}),(0,Fg.jsxs)(Tg,{$isEmptySearch:C,children:[C&&(0,Fg.jsx)(mn,{icon:(0,Fg.jsx)(ze,{size:`m`})}),y.map(e=>(0,Fg.jsxs)(`div`,{className:Wr.tableSidebarFilterItem,children:[(0,Fg.jsx)(fe,{className:Wr.tableSidebarFilterLabel,color:m.textPrimary,children:e.label}),(0,Fg.jsx)(`div`,{className:Wr.tableSidebarFilterControl,children:e.render()})]},e.key))]}),(0,Fg.jsx)(jg,{clear:b,apply:o,reset:x,isDirty:S})]})}})))()}var zg,Bg,Vg,Hg,Ug,Wg,Gg,Kg,qg,Jg;function Yg(){return(Yg=e((()=>{I(),S(),u(),zg=()=>({whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`}),Bg=p(L)({height:`40px`,boxSizing:`border-box`,display:`flex`,alignItems:`center`,justifyContent:`space-between`,padding:`10px 12px`,borderRadius:`8px`,background:m.surfaceTransparentPrimary,"& label":{width:`100%`,"& *":{fontSize:`14px`}}}),Vg=p(L)({background:m.surfaceTransparentPrimary,height:`40px`,display:`flex`,alignItems:`center`,boxSizing:`border-box`,justifyContent:`space-between`,gap:`6px`,position:`relative`,width:`100%`,padding:`8px 12px`,borderRadius:`8px`,flexWrap:`nowrap`}),Hg=p(L)(({$isFullWidthTarget:e=!1})=>({cursor:`pointer`,flexGrow:1,display:`flex`,justifyContent:`flex-end`,marginLeft:`auto`,...zg(),"& > div":{width:e?`100%`:`auto`}})),Ug=p.button({appearance:`none`,background:`transparent`,border:`none`,marginLeft:`auto`,width:`100%`,textAlign:`right`,paddingInline:`0`,cursor:`pointer`,color:m.textSecondary,...zg()}),p(L)({fontSize:`14px`,fontWeight:`400`,lineHeight:`20px`,letterSpacing:`-2%`}),Wg=p(L)({display:`flex`,flexDirection:`column`,gap:`8px`,overflowY:`auto`,overflowX:`hidden`,height:`100%`}),Gg=p.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  width: 100%;
  // Для нечетного количества кнопок
  ${({$count:e})=>e%2!=0&&`
    & > :last-child {
      grid-column: 1 / -1;
    }
  `}
`,Kg=p(L)({marginBottom:`16px`,width:`100%`}),qg=d`
  from { opacity: 0; }
  to { opacity: 1; }
`,Jg=p.div`
  overflow: hidden;
  opacity: 0;
  animation: ${qg};
  animation-delay: 0.1s;
  animation-duration: 0.3s;
  animation-fill-mode: forwards;
  height: 100%;
`})))()}var Xg,Q,Zg,Qg,$g;function e_(){return(e_=e((()=>{I(),ne(),ce(),ln(),ue(),F(),S(),Xg=t(a(),1),Xc(),z(),U(),vf(),Yg(),Q=o(),Zg=[0,5],Qg=({feature:e})=>{let{rowSize:t}=Fn(),n=(0,Xg.useRef)(null),r=(0,Xg.useRef)(null),i=(0,Xg.useRef)(null),[a,o]=(0,Xg.useState)(!1);if((0,Xg.useEffect)(()=>{let e=n.current?.offsetWidth,t=r.current?.offsetWidth,a=i.current?.offsetWidth;e&&t&&a&&o(e<t+a)},[t,e.details]),!e.details)return null;switch(e.details.type){case`button`:return(0,Q.jsx)(N,{onClick:e.details.onClick,stretching:`filled`,view:`secondary`,className:e.details.className,size:`s`,..._f(e.details),children:(0,Q.jsxs)(me,{orientation:`horizontal`,mainAxisGap:6,alignment:`center`,children:[e.details.icon,e.details.label]})});case`switch`:return(0,Q.jsx)(Bg,{title:e.details.checked?`Выключить`:`Включить`,className:e.details?.className,..._f(e.details),children:(0,Q.jsx)(un,{label:e.details.label,checked:e.details.checked,onChange:e.details.onChange,toggleSize:`s`})});case`select`:{let o=e.details;return(0,Q.jsxs)(Vg,{className:e.details.className,..._f(e.details),children:[(0,Q.jsxs)(me,{mainAxisGap:8,alignment:`center`,style:{maxWidth:`230px`,flexShrink:0,flexWrap:`nowrap`},children:[(0,Q.jsx)(me,{alignment:`center`,children:o.icon}),(0,Q.jsx)(fe,{style:{marginLeft:`auto`,...zg()},children:e.details.label})]}),(0,Q.jsx)(Hg,{ref:n,$isFullWidthTarget:a,children:(0,Q.jsx)(Jc,{offset:Zg,items:e.details.options.map(e=>({value:e.value,label:e.label,contentLeft:(0,Q.jsx)(L,{$css:{visibility:e.value===o.value?`visible`:`hidden`},children:(0,Q.jsx)(Ve,{size:t?V[t].icon:`s`,color:m.textInfo})})})),onItemSelect:t=>`details`in e&&e.details!==void 0&&e.details.type===`select`&&e.details.onChange(String(t.value)),trigger:`click`,closeOnSelect:!0,children:(0,Q.jsxs)(me,{orientation:`horizontal`,alignment:`center`,style:{flexWrap:`nowrap`},children:[(0,Q.jsx)(Ug,{children:(0,Q.jsx)(se,{style:{...zg()},ref:r,children:`${e.details.options.find(e=>e.value===o?.value)?.label}`})}),(0,Q.jsx)(`div`,{ref:i,children:(0,Q.jsx)(Ae,{size:`xs`,color:m.textSecondary})})]})})})]})}case`custom`:return e.details.render();default:return null}},$g=({features:e})=>(0,Q.jsx)(Q.Fragment,{children:e.map((e,t)=>(0,Q.jsx)(Qg,{feature:e},`${e.value}-${e?.details?.type}-${t}`))})})))()}var t_,n_;function r_(){return(r_=e((()=>{a(),Yg(),e_(),t_=o(),n_=({defaultSettings:e=[],features:t=[],customGeneralSettingsSlot:n})=>{let r=[],i=[],a=[];return[...e,...t].forEach(e=>{switch(e.details?.type){case`button`:r.push(e);break;case`switch`:i.push(e);break;default:a.push(e)}}),(0,t_.jsxs)(Wg,{children:[r.length>0&&(0,t_.jsx)(Gg,{$count:r.length,children:(0,t_.jsx)($g,{features:r})}),i.length>0&&(0,t_.jsx)($g,{features:i}),a.length>0&&(0,t_.jsx)($g,{features:a}),n]})}})))()}var i_,a_,o_;function s_(){return(s_=e((()=>{be(),ye(),i_=t(a(),1),Yg(),r_(),a_=o(),o_=({generalSettings:e=[],customFeatures:t=[],filteringContent:n,columnsContent:r,showFiltering:i,showColumns:a,filteringDomMetadata:o,columnsDomMetadata:s,customGeneralSettingsSlot:c,activeSettingsTabId:l,setActiveSettingsTabId:u})=>{let d=[{id:`general`,label:`Общие`,content:(0,a_.jsx)(n_,{defaultSettings:e,features:t,customGeneralSettingsSlot:c}),show:e.length>0||t.length>0||!!c},{id:`filtering`,label:`Фильтры`,content:n,show:i,domMetadata:o},{id:`columns`,label:`Столбцы`,content:r,show:a,domMetadata:s}].filter(e=>e.show),[f,p]=[l,u],m=d.some(e=>e.id===f),h=m&&f?f:d.length>0&&d[0]?d[0].id:null;if((0,i_.useEffect)(()=>{h!==f&&h!==null&&p(h)},[h,f,p]),d.length===0)return null;if(d.length===1)return(0,a_.jsx)(a_.Fragment,{children:d[0]&&d[0].content});let g=d.find(e=>e.id===h);return(0,a_.jsxs)(a_.Fragment,{children:[(0,a_.jsx)(Kg,{children:(0,a_.jsx)(ie,{view:`divider`,orientation:`horizontal`,size:`s`,stretch:!0,children:d.map(e=>(0,a_.jsx)(ve,{view:`divider`,size:`s`,selected:e.id===(m&&f?f:h),onClick:()=>p(e.id),tabIndex:0,style:{flexGrow:`1`},className:e?.domMetadata?.className,...e?.domMetadata?.dataAttributes||{},children:e.label},e.id))})}),(0,a_.jsx)(Jg,{children:g?.content},h)]})}})))()}var c_,l_,u_,d_,f_;function p_(){return(p_=e((()=>{F(),c_=t(a(),1),ju(),Ls(),Rg(),hl(),Tl(),Sl(),xd(),Va(),s_(),qr(),l_=o(),u_=(e,t)=>e?[t]:[],d_=(e,t)=>e?[t]:[],f_=({tableConfig:e,activeView:t,setActiveView:n,summaryRowsIsActive:r,setSummaryRowsIsActive:i,selectingRowsIsActive:a,setSelectingRowsIsActive:o,rowSize:s,setRowSize:c,columnsControlEnable:l,fullScreened:u,setFullScreened:d,showRowInstruments:f,setShowRowInstruments:p,keyText:m,setKeyText:h,rowsGroupingIsActiveInConfig:g,groupedCols:_,setGroupedCols:v,columnConfig:y,editModeEnabled:b,setEditModeEnabled:x,showSearchBlock:S,setShowSearchBlock:C,searchQueryLocalValue:w,placeholderSearchBlock:T,openControlModal:E,setOpenControlModal:D,setColumnsOrder:O,columnsOrder:k,pinnedCols:ee,setPinnedCols:A,hiddenCols:j,setHiddenCols:te,getDefaultColumnsOrder:ne,columnsControlConfig:re,colsWithKeyTextMap:ie,tableConfigKeyTextBoolean:ae,compressionVisibility:M,enableAdaptiveCompress:oe})=>{let N=t===`rows`,[se,ce]=(0,c_.useState)(`general`),P={viewChanging:e?.view?.type===`both-types`,rowSize:N&&hd(e.rowSize),columnsControl:N&&l,summaryRows:N&&!!e.summaryRows?.showInControl,selectingRows:N&&!!e.selecting&&(e.selecting?.showInControl??!0),fullScreen:N&&!!e.fullScreenEnabled&&(typeof e.fullScreenEnabled==`object`?e.fullScreenEnabled.showInControl??!0:!0),rowInstruments:N&&!!e.rowInstruments&&(e.rowInstruments.showInControl??!0),keyText:N&&_l(e.keyText),rowsGrouping:g&&(e.rowsGrouping?.showInControl??!0),editingMode:!!e.editing&&e.editing?.showToggleEnabledButton!==!1&&typeof e.editing.enabled!=`boolean`,searching:N&&!!e?.searching?.enabled,filtering:Is({tableConfig:e,columnConfig:y}),collapsing:e.collapsing?.enableCollapse},{rowsGroupingButtonProps:le}=Ba({tableConfig:e,columnConfig:y,groupedCols:_,setGroupedCols:v,isActivatedRowsGrouping:P.rowsGrouping}),ue=[...d_(P.editingMode,{text:b?`Просмотреть`:`Редактировать`,contentLeft:(0,l_.jsx)(Fe,{}),onClick:()=>{x&&x(t=>{let n=!t;return e.editing?.onToggleEnableEditing?.(n),n})},className:e?.editing?.domMetadata?.className,...e.editing?.domMetadata?.dataAttributes})],de=[...d_(P.rowsGrouping,le)],fe={isActiveSearching:P.searching,showSearchBlock:S,setShowSearchBlock:C,searchQueryLocalValue:w,placeholderSearchBlock:T},{all:pe,icons:me,featureItems:he,mandatoryFeatures:ge}=(()=>{let r=[...u_(P.fullScreen,{value:`full-screen`,label:u?`Выйти из полноэкранного режима`:`На весь экран`,dividerLeft:!0,onClick:()=>d(e=>!e),Icon:u?We:Ee,mandatory:!0,canBeCompressedInToolsMenu:!1,className:typeof e?.fullScreenEnabled==`boolean`?``:e.fullScreenEnabled?.domMetadata?.className,...typeof e?.fullScreenEnabled==`boolean`?{}:e.fullScreenEnabled?.domMetadata?.dataAttributes||{}}),...u_(P.rowSize,{value:`rowSize`,label:bd(s),onClick:()=>{let t;c(n=>{let r=_d(n,e.rowSize);return e.rowSize?.onRowSizeChange?.(r),t=r,r}),e.rowSize?.domMetadata?.onClick?.(void 0,{action:Kr.CHANGE_ROW_SIZE,size:t})},Icon:yd(s),mandatory:!0,canBeCompressedInToolsMenu:!0,dividerLeft:!P.viewChanging&&e.controlBlock?.customFeatures&&e.controlBlock?.customFeatures?.length>0,className:e.rowSize?.domMetadata?.className,...e?.rowSize?.domMetadata?.dataAttributes}),...u_(P.viewChanging,{value:`view-mode`,label:`Изменить вид отображения`,onClick:()=>{n(e=>e===`cards`&&`rows`||`cards`)},Icon:t===`rows`&&ke||De,mandatory:!0,canBeCompressedInToolsMenu:!0,dividerLeft:e.controlBlock?.customFeatures&&e.controlBlock?.customFeatures?.length>0,className:e?.view?.domMetadata?.className,...e?.view?.domMetadata?.dataAttributes})],i=[...u_(P.keyText,{value:`key-text-wrapper`,CustomIconRender:()=>(0,l_.jsx)(wl,{keyText:m,setKeyText:h,className:typeof e?.keyText==`boolean`?``:e.keyText?.controlBlock.domMetadata?.className,...typeof e?.keyText==`boolean`?{}:e.keyText?.controlBlock.domMetadata?.dataAttributes||{}}),details:{type:`select`,label:`Ключ и текст`,icon:(0,l_.jsx)(je,{color:`inherit`,size:`s`}),value:m,options:ml,onChange:e=>h(e),className:typeof e?.keyText==`boolean`?``:e.keyText?.sidebar.domMetadata?.className,...typeof e?.keyText==`boolean`?{}:e.keyText?.sidebar.domMetadata?.dataAttributes||{}}}),...(e.controlBlock?.customFeatures??[]).map(e=>({...e,mandatory:e.mandatory||!1,canBeCompressedInToolsMenu:!0}))],a=[...r,...i.filter(e=>e.mandatory)],o=i.filter(e=>!e.mandatory),l;if(a.length>=5)l=a.slice(0,5);else{let e=Math.min(o.length,5-a.length);l=[...a,...o.slice(0,e)]}let f=oe&&M?o.filter((e,t)=>{let n=l.some(t=>t.value===e.value),r=a.length+t,i=M?.rightSide.customFeatures[r]?.isMovedToRightSidebar??!1;return!n||i}):o.filter(e=>!l.some(t=>t.value===e.value));return{all:[...a,...o],icons:l,featureItems:f,mandatoryFeatures:a}})(),_e=pe.length>0||ue.length>0||de.length>0||fe.isActiveSearching||P.collapsing,ve=oe?M?M.rightSide.customFeatures.slice(ge.length).some(e=>e.isMovedToRightSidebar):!1:he.length>0,ye=(0,c_.useCallback)(t=>e?.sidebarConfig?.defaultTabs?.find(e=>e.id===t),[e?.sidebarConfig?.defaultTabs]),be=ye(`tableSettings`),xe=ye(`filtering`),Se=ye(`columns`),Ce=[...P.summaryRows?[{value:`summary-rows`,label:`Итоговые строки`,onClick:()=>{},Icon:()=>null,details:{type:`switch`,label:`Итоговые строки`,checked:r,className:e.summaryRows?.domMetadata?.className,onChange:t=>{i(t.target.checked),e.summaryRows?.onChange?.(t.target.checked)},...e.summaryRows?.domMetadata?.dataAttributes}}]:[],...P.selectingRows?[{value:`selecting-rows`,label:`Выбор строк`,onClick:()=>{},Icon:()=>null,details:{type:`switch`,label:`Выбор строк`,checked:a,onChange:e=>o(e.target.checked),className:e.selecting?.sidebar?.domMetadata?.className,...e.selecting?.sidebar?.domMetadata?.dataAttributes}}]:[],...P.rowInstruments?[{value:`row-instruments`,label:`Инструменты в строках`,onClick:()=>{},Icon:()=>null,details:{type:`switch`,label:`Инструменты в строках`,checked:f,onChange:e=>p(e.target.checked)}}]:[]],we=be&&`customGeneralSettingsSlot`in be&&!!be?.customGeneralSettingsSlot,Oe=Ce.length>0||he.length>0||we,Ae=P.filtering,Me=P.columnsControl,Ne=[Oe,Ae,Me].filter(Boolean).length,Pe=be?.title??`Настройки`;Ne===1&&(Oe?Pe=`Общие настройки`:Ae?Pe=`Фильтры`:Me&&(Pe=`Настройки столбцов`));let Ie=[{id:`tableSettings`,label:be?.label??`Настройки`,icon:(0,l_.jsx)(Te,{size:`s`}),showInSidebar:P.summaryRows||P.selectingRows||P.rowInstruments||ve||P.filtering||P.columnsControl||we,title:Pe,titleRightSlot:be?.titleRightSlot,content:(0,l_.jsx)(o_,{generalSettings:Ce,customFeatures:he,filteringContent:(0,l_.jsx)(Lg,{tableConfig:e,columnConfig:y}),columnsContent:(0,l_.jsx)(Au,{opened:E,onClose:()=>D(!1),setColumnsOrder:O,columnsOrder:k,pinnedCols:ee,setPinnedCols:A,hiddenCols:j,setHiddenCols:te,getDefaultColumnsOrder:ne,columnConfig:y,columnsControlConfig:re,colsWithKeyTextMap:ie,keyText:m,tableConfigKeyTextBoolean:ae}),showFiltering:P.filtering,showColumns:P.columnsControl,activeSettingsTabId:se,setActiveSettingsTabId:ce,filteringDomMetadata:xe?.domMetadata,columnsDomMetadata:Se?.domMetadata,customGeneralSettingsSlot:we?be?.customGeneralSettingsSlot:null}),domMetadata:be?.domMetadata}],Le=(()=>{let t=[...Ie];if(e.sidebarConfig?.customTabs){let{customTabs:n,customTabsOrder:r}=e.sidebarConfig;if(r){let e=r.map(e=>n.find(t=>t.id===e)).filter(Boolean),i=n.filter(e=>!r.includes(e.id));t.push(...e,...i)}else t.push(...n)}return t})(),Re=(()=>{let e=Le.find(e=>e.showInSidebar);return e?e.id:null})();return{icons:me,featureItems:he,all:pe,featureRightButtons:de,featureLeftButtons:ue,isHaveSomeFeature:_e,featureSearching:fe,isHaveSomeFeatureInSidebar:(e.sidebarConfig?.enabled??!0)&&Le.some(e=>e.showInSidebar),activeSidebarTabId:Re,sidebarTabs:Le,isActivated:P}}})))()}function m_({tableConfig:e={},columnConfig:t,rows:n,topSummaryRows:r,bottomSummaryRows:i,headerContextValue:a,rowContextValue:o,refTable:s,refTableContainer:c}){let l=(0,h_.useRef)(null),u=(0,h_.useRef)(null),d=(0,h_.useMemo)(()=>dt(u,c),[c]),f=(0,h_.useRef)(null),p=(0,h_.useMemo)(()=>s?dt(s,f):f,[s]),{tableConfig:m}=Kh({tableConfigExternal:e}),{columnConfig:h,allColsFlattened:g,columnsGroupingIsActive:_}=qu(t),{isLoadingTable:v,skeletonRowsCount:y}=jh({tableConfig:m}),{infinityScrollHandler:b,infinityScrollHasMore:x,infinityScrollActiveInConfig:S,isHaveActiveInfinityScroll:C}=ed({tableConfig:m,rows:n}),{pagination:w}=m,T=!!w,[E,D]=(0,h_.useState)(0),O=!!m.keyText,{keyText:k,setKeyText:ee}=jl(m.keyText),A=Dl({keyText:k,columnConfig:h,tableConfigKeyTextBoolean:O}),{showRowInstruments:j,setShowRowInstruments:te,getRowDropdownConfig:ne}=tg(m.rowInstruments),{selectingRowsIsActive:re,setSelectingRowsIsActive:ie,selectedRows:ae,setSelectedRows:M,selectingRowConfig:oe,flattenedRowsArrAndMap:N,isSelectingRowCounterVisible:se,setIsSelectingRowCounterVisible:ce,isSelectingRowLabelVisible:P,setIsSelectingRowLabelVisible:le,controlBlock:ue,sidebar:de}=Sd({tableConfig:m,rows:n}),{columnsControlConfig:fe,columnsControlEnable:pe,reorderInHeaderIsActive:me,reorderIsActive:he,pinnedCols:ge,setPinnedCols:_e,hiddenCols:ve,setHiddenCols:ye,openControlModal:be,setOpenControlModal:xe}=Nu({tableConfigColumnsControl:m.columnsControl,tableConfigKeyTextBoolean:O,colsWithKeyTextMap:A,columnsGroupingIsActive:_}),Se=(0,h_.useState)(!!m.editing&&!!m?.editing?.defaultEnabled),[Ce,we]=Hr(m.editing?.enabled,Se),{columns:Te,reorderedColumns:Ee,columnsOrder:De,getDefaultColumnsOrder:Oe,setColumnsOrder:ke,onColumnsReorder:Ae}=ch({tableConfig:m,columnConfig:h,selectingRowsIsActive:re,isLoadingTable:v,pinnedCols:ge,hiddenCols:ve,reorderIsActive:he,reorderInHeaderIsActive:me,showRowInstruments:j,keyText:k,tableConfigKeyTextBoolean:O,colsWithKeyTextMap:A,editModeEnabled:Ce}),{columnsWithParentGroups:je}=Wu(Ee,g,_),Me=m.view??{type:`rows`},[Ne,Pe]=(0,h_.useState)(()=>Me.type===`both-types`?Me.default??`rows`:Me.type),[Fe,Ie]=(0,h_.useState)(()=>gd(m.rowSize)),[Le,Re]=(0,h_.useState)(!!m.summaryRows?.showDefault),ze=lg({tableConfig:m}),{enabled:Be,searchQuery:Ve,internalLocalValue:He,showSearchBlock:Ue,setShowSearchBlock:We,placeholder:Ge,isManualSearching:Ke}=ze,qe=ph({tableConfig:m,refTableX:f}),Je=Hd(qe),Ye=pg({tableConfig:m,refTableContainer:u}),Xe=gg({tableConfig:m}),{filters:Ze,setFilters:Qe,filteredRows:$e,filtersAreVisible:et,clearedFiltersValue:F}=yh({rows:n,tableConfig:m,columnConfig:h,infinityScrollActiveInConfig:S,paginationActiveInConfig:T,searchingActiveInConfig:Be,searchQuery:Ve,isManualSearching:Ke}),{sortColumns:tt,setSortColumns:nt,sortedRows:rt,sortIsVisible:it,setSortIsVisible:at}=zd({rows:$e,columns:Te,tableConfig:m,infinityScrollActiveInConfig:S,paginationActiveInConfig:T}),{groupedRows:ot,groupedCols:st,setGroupedCols:ct,rowsGroupingIsActiveInConfig:lt,isRowsGroupingCounterVisible:ut,setIsRowsGroupingCounterVisible:ft,isRowsGroupingLabelVisible:pt,setIsRowsGroupingLabelVisible:mt}=Ga({tableConfig:m,rows:rt}),{flattenedRows:ht,expandedRowsIdsStateAndSetter:gt,isExpandedAllRows:_t,toggleExpandAllButton:vt}=Ch({rows:ot,tableConfig:m,groupedCols:st}),{onRowsChangeLastVersion:yt}=zh({tableConfig:m,rows:n}),{containerCss:bt,style:xt,summaryRowHeight:St,onFill:Ct,onCopy:wt,onPaste:Tt,onCellClick:Et,onCellDoubleClick:I,onCellContextMenu:L,onCellKeyDown:Dt,onSelectedCellChange:Ot,onColumnResize:kt,enableVirtualization:At,onScroll:jt,rowClass:Mt,headerRowHeight:Pt}=m,Ft=Ph({onCellClickExternal:Et}),{onScroll:It}=Wh({onScrollExternal:jt,infinityScrollHandler:b,isHaveActiveInfinityScroll:C,onScrollInternal:Je}),{rowClass:Lt}=Yh({rowClassExternal:Mt,tableConfigSubRowsBoolean:!!m.subRows,tableConfigRowDetailBoolean:!!m.rowDetailPanel}),{rowsWithExpDetails:Rt,rowDetailContextValue:zt,rowDetailIsActiveInConfig:Bt}=od({tableConfigRowDetail:m.rowDetailPanel,rows:ht}),{rowsWithSkeletonsOrNot:Vt}=og({isLoadingTable:v,infinityScrollActiveInConfig:S,infinityScrollHasMore:x,skeletonRowsCount:y,rows:Rt}),{isInTabs:Ht}=Nt(),{state:[Ut,Wt],fullScreenPortal:Gt}=Zu(m.fullScreenEnabled),[Kt,qt]=(0,h_.useState)(),Jt=m.controlBlock?.enableAdaptiveCompress??!0,Yt=f_({tableConfig:m,activeView:Ne,setActiveView:Pe,summaryRowsIsActive:Le,setSummaryRowsIsActive:Re,selectingRowsIsActive:re,setSelectingRowsIsActive:ie,rowSize:Fe,setRowSize:Ie,clearedFiltersValue:F,columnsControlEnable:pe,fullScreened:Ut,setFullScreened:Wt,showRowInstruments:j,setShowRowInstruments:te,keyText:k,setKeyText:ee,rowsGroupingIsActiveInConfig:lt,groupedCols:st,setGroupedCols:ct,columnConfig:h,editModeEnabled:Ce,setEditModeEnabled:we,showSearchBlock:Ue,setShowSearchBlock:We,searchQueryLocalValue:He,placeholderSearchBlock:Ge,openControlModal:be,setOpenControlModal:xe,setColumnsOrder:ke,columnsOrder:De,pinnedCols:ge,setPinnedCols:_e,hiddenCols:ve,setHiddenCols:ye,getDefaultColumnsOrder:Oe,columnsControlConfig:fe,colsWithKeyTextMap:A,tableConfigKeyTextBoolean:O,compressionVisibility:Kt,enableAdaptiveCompress:Jt}),{controlBlock:Xt={show:!0,leftSideDropdownProps:{},rightSideDropdownProps:{}}}=m,Zt=!!Xt.leftSideInner?.length||!!Xt.rightSideInner,Qt=(Xt.show??!0)&&(!!Yt.isHaveSomeFeature||Zt),{styleMemo:$t,containerStyleResult:en,tableAndSidebarContainerHeightStyle:tn}=kh({style:xt,tableConfig:m,reorderedColumns:Ee,filtersAreVisible:et,controlBlockIsHave:Qt,isSearchingBellow:Kt?.middle.searchingFeature.searchPosition===`below`,fullScreened:Ut,paginationActiveInConfig:T,paginationCustomSize:w?.size,tableCollapsingValue:Xe,paginationHeight:E,refTableContainer:u,collapseButtonPlacement:m.collapsing?.collapseButtonPlacement}),{resultRowHeight:nn}=Qh({rowDetailIsActiveInConfig:Bt,rowSize:Fe,tableConfig:m}),{noRowsFallback:rn}=m,an=typeof rn==`object`,{headerContextValueTotal:on,rowContextValueTotal:sn}=gh({filters:Ze,setFilters:Qe,sortColumns:tt,setSortColumns:nt,sortIsVisible:it,setSortIsVisible:at,rowSize:Fe,setRowSize:Ie,tableConfig:m,isExpandedAllRows:_t,toggleExpandAllButton:vt,headerContextValue:a,rowContextValue:o,setActiveView:Pe,activeView:Ne}),cn=on;return(0,$.jsx)(qn.Provider,{value:l,children:(0,$.jsx)(Yn.Provider,{value:u,children:(0,$.jsx)(Gn.Provider,{value:f,children:(0,$.jsx)(Wn,{headerCtxV:cn,rowCtxV:sn,expandedRowCtxV:gt,searchCtxV:ze,contextMenuCtxV:qe,sideBarCtxV:Ye,tableCollapseCtxV:Xe,massActionsDropdown:Jc,children:(0,$.jsx)(tl,{value:ne,children:(0,$.jsx)(no,{selectingRowConfig:oe,rows:n,flattenedRowsArrAndMap:N,selectedRows:ae,setSelectedRows:M,rowKeyGetter:m?.selecting?.rowKeyGetter,rowsGroupingIsActive:lt&&!!st?.length,isRowsGroupingCounterVisible:ut,setIsRowsGroupingCounterVisible:ft,setIsRowsGroupingLabelVisible:mt,isRowsGroupingLabelVisible:pt,isSelectingRowCounterVisible:se,setIsSelectingRowCounterVisible:ce,isSelectingRowLabelVisible:P,setIsSelectingRowLabelVisible:le,controlBlock:ue,sidebar:de,children:(0,$.jsx)(dd,{value:zt,children:(0,$.jsx)(En,{refTableContainer:l,children:(0,$.jsx)(ih,{containerProps:{controlBlock:(0,$.jsxs)(`div`,{className:W.rootControlBlock,children:[Jt?(0,$.jsx)(h_.Suspense,{fallback:Qt?(0,$.jsx)(Yp,{$isVisibleSearching:!1,$activeView:`rows`,$borderTopRounded:!Ht||Ut,$placeholderSearchBlock:Ge,$calculatedSearchQuery:``,$collapsedTable:Xe.isCollapsed,children:(0,$.jsx)(`p`,{children:`Загрузка панели управления...`})}):null,children:(0,$.jsx)(sm,{isHaveControlBlock:Qt,leftSideInner:Xt?.leftSideInner,rightSideInner:Xt?.rightSideInner,activeView:Ne,featuresObj:Yt,$borderTopRounded:!Ht||Ut,setCompressionVisibility:qt,editModeEnabled:Ce,fullScreened:Ut,controlBlockLeftSideDropdownProps:Xt.leftSideDropdownProps,controlBlockRightSideDropdownProps:Xt.rightSideDropdownProps,collapseButtonPlacement:Xe.collapseButtonPlacement})}):(0,$.jsx)(um,{isHaveControlBlock:Qt,leftSideInner:Xt?.leftSideInner,rightSideInner:Xt?.rightSideInner,activeView:Ne,featuresObj:Yt,$borderTopRounded:!Ht||Ut,collapseButtonPlacement:Xe.collapseButtonPlacement}),(0,$.jsx)(h_.Suspense,{fallback:null,children:(0,$.jsx)(dc,{isOpened:et&&!Xe.isCollapsed,activeView:Ne,tableConfig:m,columnConfig:h,headerContextValue:a,$borderLeftTopRadiusRounded:!Ht&&!Qt,$borderRightTopRadiusRounded:!Ht&&!Qt})})]}),sidebarBlock:(m.sidebarConfig?.enabled??!0)&&Yt.isHaveSomeFeatureInSidebar?(0,$.jsx)(Bi,{$borderRightBottomRadiusRounded:!T,$borderRightTopRadiusRounded:!Ht&&!Qt,activeTabId:Yt.activeSidebarTabId,sidebarTabs:Yt.sidebarTabs,defaultActiveTabId:m.sidebarConfig?.defaultActiveTabId,activeTabState:m.sidebarConfig?.activeTabState,onActiveTabChange:m.sidebarConfig?.onActiveTabChange}):null,refTableGlobalContainer:l,refTableContainer:d,$tableAndSidebarContainerHeightStyle:tn,viewProp:{activeView:Ne,view:Me},containerId:m.containerId,$borderLeftTopRadiusRounded:!Ht&&!Qt&&!et,$borderRightTopRadiusRounded:!Ht&&!Qt&&!et&&!Yt.isHaveSomeFeatureInSidebar,$borderLeftBottomRadiusRounded:!T,$borderRightBottomRadiusRounded:!T&&!Yt.isHaveSomeFeatureInSidebar,$columnsGroupingIsActive:_,$containerStyle:en,$containerCss:bt,$fullScreened:Ut,fullScreenPortal:Gt,$css:m.css,$highlightActiveType:m.highlightActiveType??`cell`,collapseButtonPlacement:Xe.collapseButtonPlacement,isHaveSomeFeatureInSidebar:Yt.isHaveSomeFeatureInSidebar,collapseButtonAboveRightSlot:Xe.collapseButtonAboveRightSlot,$borderTopRounded:!Ht||Ut},dataGridProps:{refTable:p,rows:Vt,rowSize:Fe,...nn&&{rowHeight:nn},headerRowHeight:Pt??33,...m.editing&&!v&&{onRowsChange:yt},columns:je,...me&&{onColumnsReorder:Ae},...Le&&!v&&{topSummaryRows:r,bottomSummaryRows:i},...rn&&{renderers:{noRowsFallback:an?rn.custom:(0,$.jsx)(Tm,{})}},rowClass:Lt,style:$t,onScroll:It,onCellClick:Ft,...yf({"data-testid":m[`data-testid`],summaryRowHeight:St,onFill:Ct,onCopy:wt,onPaste:Tt,onCellDoubleClick:I,onCellContextMenu:L,onCellKeyDown:Dt,onSelectedCellChange:Ot,onColumnResize:kt,enableVirtualization:At})},pagination:w,setPaginationHeight:D,loadingOverlayConfig:m.loadingOverlay,containerStyle:m.containerStyle,massActionPanel:m?.controlBlock?.massActionPanel})})})})})})})})})}var h_,$;function g_(){return(g_=e((()=>{bt(),h_=t(a(),1),Xc(),z(),Pu(),Gu(),Ju(),Ur(),fc(),Qu(),td(),Ol(),Ml(),Vi(),sd(),pd(),nl(),xd(),qa(),so(),wd(),Bd(),Pt(),Wi(),Ud(),lh(),mh(),_h(),bh(),wh(),Ah(),Mh(),Fh(),Bh(),Gh(),qh(),Xh(),$h(),ng(),sg(),ug(),mg(),_g(),bf(),cm(),Em(),ah(),dm(),Zp(),p_(),$=o()})))()}export{qr as $,is as A,ii as B,ys as C,ds as D,cs as E,Wi as F,ri as G,ci as H,W as I,$r as J,ai as K,H as L,Ca as M,xa as N,fs as O,Sa as P,Kr as Q,ti as R,Ns as S,ls as T,oi as U,ni as V,si as W,Zr as X,Qr as Y,U as Z,Vs as _,tp as a,Jn as at,Us as b,Hc as c,zc as d,Br as et,Bc as f,Bs as g,Xs as h,Em as i,Kn as it,$o as j,os as k,Uc as l,Ys as m,g_ as n,z as nt,np as o,An as ot,Vc as p,V as q,Tm as r,Fn as rt,Wc as s,Vn as st,m_ as t,Vr as tt,Rc as u,Hs as v,Cs as w,Ls as x,Rs as y,ei as z};