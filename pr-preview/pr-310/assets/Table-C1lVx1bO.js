import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./preload-helper-CJyCbtTI.js";import{n as a,t as o}from"./react-Gwvb4P4p.js";import{Ic as s,Lc as c,Uf as l}from"./vendor-BZbpBSaV.js";import{a as u,i as d,n as f,o as p}from"./styled-components-DWvKwDg7.js";import{C as m,E as h,T as g,_,b as v,g as y,h as b,v as x,w as S,y as C}from"./@sddsjs/sdds_finai-CKJNr741.js";import{A as w,Aa as T,Bi as E,Br as D,Jr as O,Rn as k,Rr as ee,Vi as A,Vr as j,Xt as te,Yr as ne,Yt as re,_n as ie,a as ae,aa as oe,bn as se,ci as M,cr as ce,di as le,fi as N,gn as ue,ia as de,it as fe,k as pe,ka as me,lr as he,ma as ge,o as _e,pa as ve,rt as ye,ui as be,xn as xe,zn as Se,zr as Ce}from"./@salutejs/sdds-finai-BiYkQAyH.js";import{$y as we,CN as Te,CV as Ee,DL as De,FV as Oe,Lh as ke,Ln as Ae,Nn as je,TI as Me,UQ as Ne,Uh as Pe,Vd as Fe,X3 as Ie,YB as Le,ZE as Re,ZQ as ze,Zy as Be,_I as Ve,_P as He,dd as Ue,hV as We,hj as Ge,pP as Ke,pj as qe,qD as Je,qP as Ye,rP as Xe,rb as Ze,sP as Qe,sd as $e,xI as et,yP as tt,zh as nt,zs as rt}from"./@salutejs/plasma-icons-5ye94Av3.js";import{n as P}from"./icons-C6UowEuc.js";import{a as it,c as at,i as ot,m as st,o as ct,r as lt}from"./constants-Cjw5XkPR.js";import"./border-C4YDvKZV.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import"./spacing-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{J as ut,L as dt,P as ft,Rt as pt,Vt as mt,W as ht,Z as gt,_ as _t,_t as vt,d as yt,f as bt,gt as xt,i as St,p as Ct,r as wt,tt as Tt,vt as Et,xt as Dt,y as Ot,z as kt}from"./utils-DGcdfZ6I.js";import{n as F,t as I}from"./Box-BFPKm5sQ.js";import{d as At,f as jt,n as Mt,t as Nt}from"./MassActions-CtKBiE65.js";import{n as Pt,t as Ft}from"./Combobox-CyLmqg1f.js";import{a as It,i as Lt,o as Rt,s as zt}from"./TableTabs-De7NeMJ6.js";import{o as Bt,r as Vt,s as Ht,t as Ut}from"./Typography-BlmkcLzB.js";import{n as Wt,r as Gt}from"./TableStateColors-nPSJ7Kz8.js";import{n as Kt,t as qt}from"./Collapse-bfpHsftM.js";import{n as Jt,t as Yt}from"./sharedUiAnimatedCounter-AR7YK7Zw.js";import{i as Xt,n as Zt,r as Qt,t as $t}from"./TextField-Cwjk5yXH.js";import{n as en,t as tn}from"./NumberFormat-nh789aYW.js";import{n as nn,t as rn}from"./EmptyState-DvaCcJg2.js";import{t as an}from"./sharedUtilsDebug-3zcnAZOg.js";import{i as on,r as sn}from"./ListOfFilters-le-M5VdO.js";import{f as cn,u as ln}from"./FiltersActions-DdDZJvoT.js";import{n as un,t as dn}from"./Switch-BwDy06Ls.js";import{n as fn,t as pn}from"./react-data-grid-DBybJ4Y4.js";import{a as mn,i as hn,n as gn,r as _n,t as vn}from"./sharedUiSearch-C6ISS5Sz.js";import{n as yn,t as bn}from"./Autocomplete-BLnhdmjT.js";import{t as xn}from"./lodash.isequal-D84wxlL-.js";var Sn,Cn,wn,Tn,En,Dn;function On(){return(On=e((()=>{Ct(),Sn=t(a(),1),Cn=o(),wn=(0,Sn.createContext)(null),Tn=e=>{let t=(0,Sn.useContext)(wn);if(!t)throw Error(`useTableResizeObserver must be used within TableResizeObserverProvider`);let n=(0,Sn.useRef)(e);n.current=e,(0,Sn.useEffect)(()=>t.subscribe(e=>{n.current(e)}),[t])},En=({children:e,element:t})=>{let n=(0,Sn.useRef)(null),r=(0,Sn.useRef)(new Set),i=(0,Sn.useRef)(null),a=(0,Sn.useRef)(null);(0,Sn.useEffect)(()=>{if(n.current&&a.current!==t&&(n.current.disconnect(),n.current=null),!t){a.current=null;return}a.current=t,n.current=Dt(e=>{let t=e[0];t&&(i.current=t.contentRect.width,r.current.forEach(t=>{try{t(e)}catch(e){console.error(`Error in resize observer callback:`,e)}}))}),n.current.observe(t);let e=t.getBoundingClientRect().width;if(e>0){i.current=e;let t=[{contentRect:{width:e,height:0}}];r.current.forEach(e=>{try{e(t)}catch(e){console.error(`Error in initial resize observer callback:`,e)}})}return()=>{n.current&&=(n.current.disconnect(),null),a.current=null}},[t]);let o=(0,Sn.useCallback)(e=>(r.current.add(e),()=>{r.current.delete(e)}),[]),s=(0,Sn.useCallback)(()=>i.current,[]),c=(0,Sn.useMemo)(()=>({subscribe:o,getCurrentWidth:s}),[o,s]);return(0,Cn.jsx)(wn.Provider,{value:c,children:e})},Dn=({children:e,refTableContainer:t})=>{let[n,r]=Sn.useState(t?.current??null);return Sn.useLayoutEffect(()=>{t?.current&&r(t.current)},[t]),(0,Cn.jsx)(En,{element:n,children:e})}})))()}var L,kn,An,jn,Mn,Nn,Pn,Fn,In,Ln,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn;function R(){return(R=e((()=>{L=t(a(),1),jt(),kn=o(),On(),An=(0,L.createContext)({rowSize:`big`}),jn=()=>{let e=(0,L.useContext)(An);if(!e)throw Error(`useRowContext must be used within a Provider`);return e},Mn=(0,L.createContext)(null),Nn=(0,L.createContext)(null),Pn=()=>{let e=(0,L.useContext)(Mn),t=(0,L.useContext)(Nn);if(e===void 0||t===void 0)throw Error(`useExpandedRowsContext must be used within a Provider`);return{expandedRowsIds:e,setExpandedRowsIds:t}},Fn=(0,L.createContext)({}),In=()=>{let e=(0,L.useContext)(Fn);if(!e)throw Error(`useHeaderContext must be used within a Provider`);return e},Ln=(0,L.createContext)(null),Rn=()=>{let e=(0,L.useContext)(Ln);if(!e)throw Error(`useContextMenu used outside Provider`);return e},zn=(0,L.createContext)(null),Bn=()=>{let e=(0,L.useContext)(zn);if(!e)throw Error(`useSearchContext must be used within a Provider`);return e},Vn=(0,L.createContext)(null),Hn=()=>{let e=(0,L.useContext)(Vn);if(!e)throw Error(`useSidebar used outside Provider`);return e},Un=(0,L.createContext)(null),Wn=()=>{let e=(0,L.useContext)(Un);if(!e)throw Error(`useTableCollapse used outside Provider`);return e},Gn=({children:e,headerCtxV:t,rowCtxV:n,expandedRowCtxV:r,searchCtxV:i,contextMenuCtxV:a,sideBarCtxV:o,tableCollapseCtxV:s,massActionsDropdown:c})=>(0,kn.jsx)(Fn.Provider,{value:t,children:(0,kn.jsx)(An.Provider,{value:n,children:(0,kn.jsx)(Mn.Provider,{value:r[0],children:(0,kn.jsx)(Nn.Provider,{value:r[1],children:(0,kn.jsx)(zn.Provider,{value:i,children:(0,kn.jsx)(Ln.Provider,{value:a,children:(0,kn.jsx)(Vn.Provider,{value:o,children:(0,kn.jsx)(Un.Provider,{value:s,children:(0,kn.jsx)(At.Provider,{value:c,children:e})})})})})})})})}),Kn=(0,L.createContext)(null),qn=()=>{let e=(0,L.useContext)(Kn);if(e===void 0)throw Error(`вне провайдера контекст - refTableContext`);return e},Jn=(0,L.createContext)(null),Yn=()=>{let e=(0,L.useContext)(Jn);if(e===void 0)throw Error(`вне провайдера контекст - refTableContext`);return e??void 0},Xn=(0,L.createContext)(null),Zn=()=>{let e=(0,L.useContext)(Xn);if(e===void 0)throw Error(`вне провайдера контекст - refTableContext`);return e??void 0}})))()}var Qn,$n,er,tr,nr,rr;function ir(){return(ir=e((()=>{Qn={level:`level`,parent:`parent`},$n={levels:1,changeableDisabledRow:!0,changeableOfRowWithoutCheckbox:!0},er=`checkbox-row`,tr=`checkbox-column-custom`,nr=`checbox-header-column-custom`,rr=`checbox-summary-column-custom`})))()}var z,ar,or,sr,cr,lr,ur,dr,fr,pr,mr;function hr(){return(hr=e((()=>{z={IS_HAVE:`SERVICE_IS_HAVE_DETAIL`,IS_HAVE_EXPANDED:`SERVICE_IS_HAVE_EXPANDED`,IS_DETAIL_PANEL_ROW:`SERVICE_IS_DETAIL_PANEL_ROW`,ROW_DATA:`SERVICE_ROW_DATA`,ROW_DETAIL_RENDER:`SERVICE_ROW_DETAIL_RENDER`,ROW_DETAIL_RENDER_EDITING:`SERVICE_ROW_DETAIL_RENDER_EDITING`,EXPAND_ICON_BUTTON_PROPS:`SERVICE_EXPAND_ICON_BUTTON_PROPS`,EXPAND_ICON_CLOSED:`SERVICE_EXPAND_ICON_CLOSED`,EXPAND_ICON_OPENED:`SERVICE_EXPAND_ICON_OPENED`,ROW_DETAIL_IS_EDITABLE:`SERVICE_ROW_DETAIL_IS_EDITABLE`},{IS_DETAIL_PANEL_ROW:ar,ROW_DATA:or,ROW_DETAIL_RENDER:sr}=z,cr={IS_DETAIL_PANEL_ROW:ar,ROW_DATA:or,ROW_DETAIL_RENDER:sr},{EXPAND_ICON_BUTTON_PROPS:lr,EXPAND_ICON_CLOSED:ur,EXPAND_ICON_OPENED:dr,IS_HAVE:fr,IS_HAVE_EXPANDED:pr}=z,mr={EXPAND_ICON_BUTTON_PROPS:lr,EXPAND_ICON_CLOSED:ur,EXPAND_ICON_OPENED:dr,IS_HAVE:fr,IS_HAVE_EXPANDED:pr}})))()}var gr,_r,vr,yr,br,xr,Sr,Cr,wr,Tr,Er,Dr;function Or(){return(Or=e((()=>{ir(),hr(),gr=e=>!!e?.[z.IS_HAVE],_r=e=>!!e?.[z.IS_HAVE_EXPANDED],vr=e=>!!e?.[z.IS_DETAIL_PANEL_ROW],yr=(e,t,n)=>vr(e)&&!(n===`checkbox-row`?t===1:t===0)?{isEmptyCell:!0}:{isEmtpyCell:!1},br=e=>e?.[z.ROW_DATA],xr=e=>e?.[z.ROW_DETAIL_RENDER],Sr=({indexZeroColKey:e,currIndex:t,arrOfCols:n})=>{let r=e===`checkbox-row`?t===1:t===0,i=e===`checkbox-row`?n.length-1:n.length;return r?i:0},Cr=(e,t)=>t?typeof t.detailHeight==`function`?t.detailHeight(e):t.detailHeight:200,wr=e=>{Object.values(z).forEach(t=>{delete e[t]})},Tr=({indexZeroColKey:e,currIndex:t,arr:n,columnColSpan:r})=>i=>i.type===`ROW`&&vr(i.row)?Sr({indexZeroColKey:e,currIndex:t,arrOfCols:n}):r?.(i),Er=(e,t)=>e?.[t===`closed`?z.EXPAND_ICON_CLOSED:z.EXPAND_ICON_OPENED],Dr=e=>e?.[z.EXPAND_ICON_BUTTON_PROPS]})))()}var kr,Ar,jr;function Mr(){return(Mr=e((()=>{kr=`treeId`,Ar=`subRows`,jr={level:`level`,parent:`parent`,customProps:`customProps`}})))()}function Nr(e){return e?e.split(`.${Ar}.`).length-1:0}function Pr(e){let t=e?.[kr];return{treeId:t,lvl:Nr(t)}}function Fr(e,t){return e?typeof e==`boolean`?e:e({keyText:t}):!1}var Ir,Lr,Rr,zr;function Br(){return(Br=e((()=>{Mr(),Ir=e=>e?.[jr.level]!==void 0||e?.[jr.customProps]!==void 0,Lr=e=>[kr].some(t=>e?.[t]!==void 0),Rr=e=>{[kr].forEach(t=>{delete e[t]})},zr=e=>{Object.values(jr).forEach(t=>{delete e[t]})}})))()}function Vr(e){if(vr(e))return{...e.SERVICE_ROW_DATA};let t={...e};return Ir(t)&&zr(t),Lr(t)&&Rr(t),gr(t)&&wr(t),t}function Hr(){return(Hr=e((()=>{Or(),Br()})))()}var Ur;function Wr(){return(Wr=e((()=>{Ur=(e,t)=>e===void 0?t:typeof e==`boolean`?[e,null]:e})))()}var Gr;function Kr(){return(Kr=e((()=>{Gr={tableSidebarFilterSearchBlock:`rdg-table-sidebar-filter-search`,tableSidebarFilterItem:`rdg-table-sidebar-filter-item`,tableSidebarFilterLabel:`rdg-table-sidebar-filter-label`,tableSidebarFilterControl:`rdg-table-sidebar-filter-control`}})))()}var qr;function Jr(){return(Jr=e((()=>{qr={TOGGLE_GROUP:`toggle-group`,RESET_GROUPS:`reset-groups`,CUSTOM_ITEM_SELECT:`custom-item-select`,CHANGE_ROW_SIZE:`change-row-size`,TOGGLE_SIDEBAR_TAB:`toggle-sidebar-tab`,CLOSE_SIDEBAR:`close-sidebar`,PIN_COLUMN:`pin-column`,UNPIN_COLUMN:`unpin-column`,HIDE_COLUMN:`hide-column`,SHOW_COLUMN:`show-column`}})))()}var Yr,Xr;function Zr(){return(Zr=e((()=>{Gt(),Yr={headerColor:{light:`#ECF6FC`,dark:`#071A26`,highContrastLight:`#CFE5F2`,betaCoreLight:`#EFF8FF`,highContrastDark:`#071A26`,betaCoreDark:Wt.bgHeader.betaCoreDark},editableCellColor:{light:`#FFF6E5`,dark:`#211807`,highContrastLight:`#F1DDB8`,betaCoreLight:`#FFF6E5`,highContrastDark:`#211807`,betaCoreDark:Wt.bgEditableCell.betaCoreDark},editableCellHoverColor:{light:`#FFF4E0`,dark:`#2A1F09`,highContrastLight:`#E8D4AD`,betaCoreLight:`#FFF4E0`,highContrastDark:`#2A1F09`,betaCoreDark:Wt.bgEditableCellHovered.betaCoreDark},editedSuccessfullyCellColor:{light:`#EDF8FF`,dark:`#0A1924`,highContrastLight:`#DAE8F1`,betaCoreLight:`#EDF8FF`,highContrastDark:`#0A1924`,betaCoreDark:Wt.editedSuccessfullyCellColor.betaCoreDark},editedSuccessfullyCellHoverColor:{light:`#E6F5FF`,dark:`#0C1E2C`,highContrastLight:`#D0E0ED`,betaCoreLight:`#E6F5FF`,highContrastDark:`#0C1E2C`,betaCoreDark:Wt.editedSuccessfullyCellHoverColor.betaCoreDark}},Xr=()=>{let e=Object.fromEntries(Object.keys(Yr).map(e=>[e,`--${e}`])),t=Object.keys(e).map(t=>[t,`var(${e[t]})`]);return{customColorTokensKeys:e,customColorTokens:Object.fromEntries(t),customColorGlobalVars:n=>t.map(([t])=>{let r=t;return`${e[r]}: ${Yr[r][n]};`}).join(`
`)}}})))()}var B,Qr,$r,ei,ti,ni,V,ri,ii,ai,oi,si,ci,li;function H(){return(H=e((()=>{S(),y(),Zr(),B={small:{rowHeight:41,cell:{"padding-block":`8px`,"padding-inline":`16px`},editorCell:{"padding-block":`0px`,"padding-inline":`0px`},input:`xs`,icon:`xs`,combobox:`xs`,checkboxOfCombobox:`s`,switch:`s`,font:()=>b.bodyS},medium:{rowHeight:49,cell:{"padding-block":`12px`,"padding-inline":`16px`},editorCell:{"padding-block":`0px`,"padding-inline":`0px`},input:`s`,icon:`s`,combobox:`s`,checkboxOfCombobox:`m`,switch:`s`,font:()=>b.bodyM},big:{rowHeight:57,cell:{"padding-block":`16px`,"padding-inline":`16px`},editorCell:{"padding-block":`0px`,"padding-inline":`0px`},input:`s`,icon:`m`,combobox:`s`,checkboxOfCombobox:`l`,switch:`l`,font:()=>b.bodyL}},{customColorTokensKeys:Qr,customColorTokens:$r,customColorGlobalVars:ei}=Xr(),ti={...Qr,zIndexCell:`--zIndexCell`},ni={...$r,zIndexCell:`var(${ti.zIndexCell})`},V={headerColor:ni.headerColor,rowHoverColor:m.surfaceSolidPrimary,textColor:m.textPrimary,headerTextColor:m.textSecondary,selectCellColor:m.textAccent,editableCellColor:ni.editableCellColor,editableCellHoverColor:ni.editableCellHoverColor,editedSuccessfullyCellColor:ni.editedSuccessfullyCellColor,editedSuccessfullyCellHoverColor:ni.editedSuccessfullyCellHoverColor,white:m.surfaceSolidCard,border:m.outlineSolidPrimary,red:m.outlineNegative},ri=.5,ii=`lvl-1-row`,ai=`detail-panel-row`,oi=`row-idx-`,si=`${oi}0`,ci={small:`200px`,medium:`240px`,big:`320px`},li={small:`192px`,medium:`232px`,big:`232px`}})))()}var ui;function di(){return(di=e((()=>{H(),ui=ri})))()}var fi;function pi(){return(pi=e((()=>{fi={tableSidebarLayout:`rdg-table-sidebar-layout`,tableSidebarTableContainer:`rdg-table-sidebar-layout-table-container`,tableSidebarToggleIcon:`rdg-table-sidebar-layout__toggle-icon`,tableSidebarInner:`rdg-table-sidebar-layout__sidebar-inner`,tableSidebarContent:`rdg-table-sidebar-layout__sidebar-content`,tableSidebarToggleButton:`rdg-table-sidebar-layout__toggle-button`,tableSidebarCloseButton:`rdg-table-sidebar-layout__close-button`}})))()}var mi,hi,gi,_i,vi,yi,bi,xi,Si,Ci,wi,Ti;function Ei(){return(Ei=e((()=>{F(),ie(),xe(),S(),x(),u(),H(),di(),pi(),mi=`all ${ui}s ease`,hi=d`
  from {  opacity: 0; }
  to {  opacity: 1; }
`,gi=(e,t)=>f`
    border-radius: 0px ${e?8:0}px ${t?8:0}px 0px;
  `,_i=p(I)({height:`32px`,display:`flex`,alignItems:`center`,fontSize:`18px`,fontWeight:`600`,lineHeight:`28px`,letterSpacing:`0px`,gap:`16px`,minWidth:`0px`,marginRight:`16px`}),vi=p(I)`
  --table-sidebar-toggle-panel-width: 44px;
  display: flex;
  flex-direction: row-reverse;
  border: 1px solid ${()=>m.outlineSolidPrimary};
  border-left: none;
  box-sizing: border-box;

  overflow-x: hidden;
  transition: ${mi};
  will-change: width, min-width;
  background-color: ${()=>m.surfaceSolidCard};
  max-width: calc(
    ${({$contentWidth:e})=>e}px +
      var(--table-sidebar-toggle-panel-width)
  );

  & .${fi.tableSidebarCloseButton} {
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
  ${({$borderRightTopRadiusRounded:e,$borderRightBottomRadiusRounded:t})=>gi(e,t)}
`,yi=p(I)`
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

  & .${fi.tableSidebarToggleButton} {
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: center;

    & .${fi.tableSidebarToggleIcon} {
      transition: ${mi};
      transform: ${({isOpen:e})=>e?`scaleX(-1)`:``};
    }
  }
`,bi=p(I)`
  min-width: ${({isOpen:e,$contentWidth:t})=>e?`${t}px`:`0`};
  padding: ${_.spacing8x};
  flex-grow: 1;

  transition: ${mi};
  /* ширину схлопываем только после анимации закрытия, чтобы контент не дёргался */
  transition-delay: ${({isOpen:e})=>e?`0s`:`${ui}s`};
  overflow-y: auto;

  & .${fi.tableSidebarContent} {
    overflow: hidden;
    height: 100%;
    opacity: 0;
    ${({isOpen:e})=>e?f`
            visibility: visible;
            animation: ${hi};
            animation-delay: 0.1s;
            animation-duration: 0.3s;
            animation-fill-mode: forwards;
          `:f`
            /* контент прячем только ПОСЛЕ анимации закрытия,
               иначе он исчезает раньше, чем сайдбар схлопнется */
            opacity: 1;
            visibility: hidden;
            animation: none;
            transition: visibility 0s linear ${ui}s;
          `}
  }

  ${({isOpen:e})=>e?`
        pointer-events: auto;
      `:`
        pointer-events: none;
      `}
`,xi=p.div`
  --table-sidebar-layout-header: 32px;
  --table-sidebar-layout-header-margin-bottom: 16px;
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
`,Si=p.div`
  height: var(--table-sidebar-layout-header);
  display: flex;
  align-items: center;
  margin-bottom: var(--table-sidebar-layout-header-margin-bottom);
`,Ci=p.div`
  height: calc(
    100% - var(--table-sidebar-layout-header) - var(
        --table-sidebar-layout-header-margin-bottom
      )
  );
  display: flex;
  flex-direction: column;
`,wi=p(ue)`
  width: var(--table-sidebar-toggle-panel-width, 44px);
  height: 40px;
  &&::after {
    left: -1px;
  }
`,Ti=p(se)`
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
`})))()}var Di,Oi;function ki(){return(ki=e((()=>{j(),Vt(),P(),a(),R(),Jr(),Ei(),pi(),Di=o(),Oi=({title:e,titleRightSlot:t,domMetadata:n,children:r})=>{let{toggle:i}=Hn();return(0,Di.jsxs)(xi,{children:[(0,Di.jsxs)(Si,{children:[(0,Di.jsxs)(_i,{children:[(0,Di.jsx)(Ut,{variant:`H4`,bold:!0,lines:1,tooltipText:e,tooltipProps:{placement:`top`},children:e}),t]}),(0,Di.jsx)(`div`,{className:fi.tableSidebarCloseButton,children:(0,Di.jsx)(D,{onClick:e=>{i(),n?.onClick?.(e,{action:qr.CLOSE_SIDEBAR})},size:`xs`,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,children:(0,Di.jsx)(Le,{size:`xs`})})})]}),(0,Di.jsx)(Ci,{children:r})]})}})))()}var Ai;function ji(){return(ji=e((()=>{Ai={recalculateWidth:`Table::recalculateWidth`}})))()}var Mi,Ni;function Pi(){return(Pi=e((()=>{te(),ji(),R(),Mi=o(),Ni=({children:e,...t})=>{let n=Zn();return(0,Mi.jsx)(re,{trigger:`hover`,usePortal:!0,hasArrow:!0,frame:n,mouseEnterDelay:750,...t,children:e})}})))()}var Fi,Ii,Li;function Ri(){return(Ri=e((()=>{Fi=t(a(),1),Pi(),ji(),Jr(),Ei(),Ii=o(),Li=({tabs:e,activeTabId:t,onTabChange:n})=>(0,Ii.jsx)(Ti,{view:`divider`,orientation:`vertical`,size:`xs`,children:e.filter(e=>e.showInSidebar).map(e=>(0,Ii.jsx)(Ni,{text:e.label,placement:`left`,trigger:`hover`,hasArrow:!0,mouseEnterDelay:750,children:(0,Ii.jsx)(wi,{view:`divider`,orientation:`vertical`,size:`xs`,selected:e.id===t,tabIndex:0,contentLeft:(0,Fi.isValidElement)(e.icon)&&e.icon,onClick:t=>{n(e.id),e.domMetadata?.onClick?.(t,{action:qr.TOGGLE_SIDEBAR_TAB,tabId:e.id})},style:{justifyContent:`center`},className:e.domMetadata?.className,...e.domMetadata?.dataAttributes},e.id)},`tooltip-${e.id}`))})})))()}var zi,Bi,Vi;function Hi(){return(Hi=e((()=>{zi=t(a(),1),R(),ki(),Ri(),Ei(),pi(),Bi=o(),Vi=({activeTabId:e,sidebarTabs:t,children:n,defaultActiveTabId:r,activeTabState:i,onActiveTabChange:a,$borderRightBottomRadiusRounded:o,$borderRightTopRadiusRounded:s})=>{let{isOpen:c,toggle:l,width:u}=Hn(),d=r&&t.some(e=>e.id===r&&e.showInSidebar)?r:null,[f,p]=(0,zi.useState)(d??(c?e:null)),m=i?.[1],h=i?i[0]:f,g=e=>{m?m(e):p(e),a?.(e,e?t.find(t=>t.id===e):void 0)},_=e=>{g(e),c&&h!==e||l()};(0,zi.useEffect)(()=>{let e=null;return!c&&h!==null&&(e=setTimeout(()=>{g(null)},300)),()=>{e&&clearTimeout(e)}},[c]),(0,zi.useEffect)(()=>{!c&&h!==null&&g(null)},[]);let v=h?t.find(e=>e.id===h):null;return(0,Bi.jsxs)(vi,{isOpen:c,$contentWidth:u,$borderRightTopRadiusRounded:s,$borderRightBottomRadiusRounded:o,children:[(0,Bi.jsx)(yi,{isOpen:c,as:`div`,"aria-label":c?`Скрыть сайдбар`:`Показать сайдбар`,children:(0,Bi.jsx)(Li,{tabs:t,activeTabId:h,onTabChange:_})}),(0,Bi.jsx)(bi,{isOpen:c,$contentWidth:u,children:(0,Bi.jsx)(`div`,{className:fi.tableSidebarContent,children:(0,Bi.jsx)(Oi,{title:v?.title??v?.label??``,titleRightSlot:v?.titleRightSlot,domMetadata:v?.domMetadata,children:v?.content||n})})},h)]})}})))()}var Ui;function Wi(){return(Wi=e((()=>{Ui={rootControlBlock:`rdg-control-block-container`,rightControlBlock:`rdg-control-block-right`,searchControlBlock:`rdg-control-block-search`,leftControlBlock:`rdg-control-block-left`}})))()}var U;function Gi(){return(Gi=e((()=>{Rt(),Kr(),pi(),Wi(),U={tableContainer:`rdg-container-all`,tableContainerFullScreened:`rdg-container-all__full-screened`,table:`rdg`,tableCardsViewContainer:`rdg-cards-view-container`,tableRowsViewContainer:`rdg-rows-view-container`,cell:`rdg-cell`,cellPinnedLeft:`rdg-cell-frozen`,row:`rdg-row`,editingCell:`rdg-editor-container`,editableCell:`rdg-editable-cell`,editedSuccessfullyCell:`rdg-edited-successfully-cell`,editedWithErrorCell:`rdg-edited-with-error-cell`,summaryRow:`rdg-summary-row`,bottomSummaryRow:`rdg-bottom-summary-row`,topSummaryRow:`rdg-top-summary-row`,headerRow:`rdg-header-row`,headerCellFilterSorting:`rdg-header-cell__filter-sorting`,headerCellLeftIcons:`rdg-header-cell__left-icons`,headerCellTextContent:`rdg-header-cell__text-content`,headerCellRightIcons:`rdg-header-cell__right-icons`,headerCellFilterIsActive:`rdg-header-cell__filter-sorting--is-filter-active`,headerCellFilterIsAvailable:`rdg-header-cell__filter-sorting--is-filter-available`,headerCellSortingIsActive:`rdg-header-cell__filter-sorting--is-sorting-active`,headerCellSortingIsAvailable:`rdg-header-cell__filter-sorting--is-sorting-available`,headerCellContainer:`rdg-header-cell__container`,...zt,...Ui,...fi,...Gr}})))()}var Ki;function qi(){return(qi=e((()=>{Ki=`pinned-right-col`})))()}var Ji,Yi,Xi,Zi,Qi;function $i(){return($i=e((()=>{Ji=8,Yi=16,Xi=`calc(100dvh - 32px)`,Zi=`calc(100dvh - 48px)`,Qi={TOP:`${Yi}px`,LEFT:`${Yi}px`,MARGIN:`${Yi}px`,BOX_SHADOW:`64px`,PADDING:Ji,HEIGHT_TABLE_CONTAINER:Xi,HEIGHT_TABLE:Zi,WIDTH_TABLE_CONTAINER:`calc(100vw - 32px)`}})))()}var ea,ta,na,ra,ia,aa,oa;function sa(){return(sa=e((()=>{ea={xs:4,s:4},ta={xs:32,s:40},na={textQuickJump:`Перейти к`,textPerPage:`Показывать по`},ra={xs:33,s:41},ia={xs:670,s:800},aa={xs:[{minWidth:ia.xs-ea.xs*2,slots:9,hasQuickJump:!0},{minWidth:ia.xs-ra.xs-ea.xs*2,slots:8,hasQuickJump:!0},{minWidth:ia.xs-ra.xs*2-ea.xs*2,slots:7,hasQuickJump:!0},{minWidth:ia.xs-ra.xs*3-ea.xs*2,slots:1,hasQuickJump:!0},{minWidth:ia.xs-ra.xs*6-ea.xs*2,slots:1,hasQuickJump:!0},{minWidth:ia.xs-ra.xs*7-ea.xs*2,slots:1,hasQuickJump:!1},{minWidth:0,slots:1}],s:[{minWidth:ia.s-ea.s*2,slots:7,hasQuickJump:!0},{minWidth:ia.s-ra.s-ea.s*2,slots:8,hasQuickJump:!0},{minWidth:ia.s-ra.s*2-ea.s*2,slots:7,hasQuickJump:!0},{minWidth:ia.s-ra.s*3-ea.s*2,slots:1,hasQuickJump:!0},{minWidth:ia.s-ra.s*6-ea.s*2,slots:1,hasQuickJump:!0},{minWidth:ia.s-ra.s*7-ea.s*2,slots:1,hasQuickJump:!1},{minWidth:0,slots:1,hasQuickJump:!1}]},oa=(e,t)=>{let n=aa[e];if(!n)return[void 0,!0];let r=n.find(e=>t>=e.minWidth);return[r?.slots,r?.hasQuickJump??!0]}})))()}var ca;function la(){return(la=e((()=>{sa(),ca=(e,t)=>e?ta[t??`s`]+ea[t??`s`]*2:0})))()}var ua,da,fa,pa,ma;function ha(){return(ha=e((()=>{ua=`row-instruments-column-key`,da=`row-instruments-column-cellclass`,fa=`row-instruments-column-header-cellclass`,pa=`row-instruments-column-summary-cellclass`,ma=`row-instruments-active`})))()}var ga,_a,va,ya;function ba(){return(ba=e((()=>{ga={childGroups:`childGroups`,groupKey:`groupKey`,groupByKey:`groupByKey`,groupParents:`groupParents`,childRows:`childRows`,column:`column`,tabIndex:`tabIndex`},_a=`_group-col`,va=`groupingRows`,ya=`GROUPING_ROWS_TRIGGER`})))()}var W;function xa(){return(xa=e((()=>{W={cellContent:`cell-content`,expandDetailButton:`expand-detail`,expandTreeButton:`expand-tree`,selectArrowContainer:`cell-select-arrow-container`,selectArrow:`cell-select-arrow`,subRowCell:`cell-subrow`,editableCellWithExpandButton:`cell-edit-with-expand-button`,cellWithExpandButton:`cell-with-expand-button`}})))()}function Sa(e){let t=e;return!!(t.childGroups&&t.childRows&&t.groupKey)}function Ca(e){return!Sa(e)}function wa(){return(wa=e((()=>{})))()}var Ta,Ea,Da;function Oa(){return(Oa=e((()=>{a(),xa(),ba(),Ta=o(),Ea=({text:e})=>(0,Ta.jsx)(`span`,{className:W.cellContent,title:e,children:e}),Da=({rowsGrouping:e,renderCellProps:t,groupByArr:n,groupedColRenderers:r,col:i})=>{let{row:a,column:o,tabIndex:s}=t;if(i.key===`_group-col`){if(Sa(a)){let{groupKey:e}=a;if(r?.rowsGrouping?.renderGroupCell){let e=a;return r?.rowsGrouping?.renderGroupCell({...e,column:o,tabIndex:s})}return e===void 0?null:(0,Ta.jsx)(Ea,{text:e})}let e=a[n[n.length-1]??0];return r?.renderCell?r.renderCell({...t,parentGroupKey:e,groupByArr:n}):e===void 0?null:(0,Ta.jsx)(Ea,{text:e})}if(Sa(a)){if(!e)return null;let t=a;return e.renderGroupCell?e.renderGroupCell({...t,column:o,tabIndex:s}):null}return i.renderCell?i.renderCell(t):a[i.key]}})))()}function ka({rowsGroupingIsActiveInConfig:e,groupByArr:t,columnConfig:n,tableConfigGroupedColumnProps:r,pinnedCols:i}){if(!e||!t||t.length===0)return n;let{renderCell:a,rowsGrouping:o,...s}=r??{},c={renderCell:a,rowsGrouping:o},l={key:_a,name:`Группировка`,frozen:i.length>0,dragable:!1,...s};return[l,...n].filter(e=>!t.some(t=>t===e.key)).map(e=>{let{rowsGrouping:n,renderCell:r,...i}=e;return{...i,renderCell:r=>(0,Aa.jsx)(Da,{renderCellProps:r,rowsGrouping:n,col:e,groupByArr:t,groupedColRenderers:c}),subRow:{isColumnWithArrow:e.key===l.key,renderSubRowCell:r=>(0,Aa.jsx)(Da,{renderCellProps:r,rowsGrouping:n,col:e,groupByArr:t,groupedColRenderers:c})}}})}var Aa;function ja(){return(ja=e((()=>{a(),ba(),Oa(),Aa=o()})))()}function Ma(e,t){let n=e?.[ga.groupKey];if(!n)return t.rowKeyGetter(e);let r=e?.[ga.groupParents]??``;return r?`${r}-$$$-${n}`:n}function Na(e){return{getSubRows:e=>e?.[ga.childGroups],rowKeyGetter:t=>Ma(t,e)}}function Pa(){return(Pa=e((()=>{ba()})))()}var Fa,Ia,La,Ra,za,Ba,Va;function Ha(){return(Ha=e((()=>{A(),P(),S(),Fa=t(a(),1),u(),Jt(),Jr(),ba(),Ia=o(),La=()=>({"& .reset-groups-btn > div > div":{justifyContent:`center`,"& > div":{maxWidth:`fit-content`,"& *":{fontWeight:600}}}}),Ra=({checked:e})=>(0,Ia.jsx)(E,{size:`m`,style:{pointerEvents:`none`},checked:e,onChange:()=>{}}),za=({text:e})=>(0,Ia.jsx)(Yt,{className:`counter`,count:Number(e),size:`xs`,view:`accent`},e),Ba=p.span({color:m.textSecondary,marginLeft:`0.25rem`,overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`}),Va=({isActivatedRowsGrouping:e,columnConfig:t,groupedCols:n,setGroupedCols:r,tableConfig:i})=>{let{getGroupedCount:a,onItemSelect:o,defaultCustomItems:s}=i?.rowsGrouping?.groupButton??{},c=i?.rowsGrouping?.domMetadata;return(0,Fa.useMemo)(()=>{if(!e||!n)return{rowsGroupingButtonProps:{}};let i={visible:[],hidden:[]},l=t.filter(e=>{let t=e.rowsGrouping?e.rowsGrouping.groupByColumn??!0:!1;return i[t?`visible`:`hidden`].push(e.key),t}).map(e=>{let t=n?.findIndex(t=>t===e.key)??-1,r=t>-1,i=e.rowsGrouping?.columnGroupLabel??e.key;return{value:e.key,label:i,contentLeft:(0,Ia.jsx)(Ra,{checked:r}),...r&&{contentRight:(0,Ia.jsx)(za,{text:t+1})}}}),u=(s??[]).map(e=>{i.visible.push(e.value.toString());let t=n?.findIndex(t=>t===e.value)??-1,r=t>-1;return{contentLeft:(0,Ia.jsx)(Ra,{checked:r}),...r&&{contentRight:(0,Ia.jsx)(za,{text:t+1})},...e}});l.push(...u),l.push({label:`Сбросить все`,value:`reset`,className:`reset-groups-btn`,contentLeft:(0,Ia.jsx)(Le,{color:`inherit`})});let d=a?a({currCount:n.length,groupedCols:n,columns:i}):n.length;return{rowsGroupingButtonProps:{text:`Группировать`,contentLeft:(0,Ia.jsx)(De,{color:`inherit`}),view:`default`,contentRight:d>0&&(0,Ia.jsx)(Ba,{children:d.toString()}),dropdown:{onItemSelect(e){if(r){if(o){o({item:e,setGroupedCols:r,columns:i}),c?.onClick?.(void 0,{action:qr.CUSTOM_ITEM_SELECT,columnKey:e.value});return}if(e.value===`reset`){r([]),c?.onClick?.(void 0,{action:qr.RESET_GROUPS});return}if(e.value===`GROUPING_ROWS_TRIGGER`)return;r(t=>{let n=[...t],r=n.findIndex(t=>t===e.value),i=r===-1;return r>-1?n.splice(r,1):n.push(`${e.value}`),c?.onClick?.(void 0,{action:qr.TOGGLE_GROUP,columnKey:e.value,enabled:i}),n})}},items:l,closeOnSelect:!1,$css:La()},itemID:va,className:c?.className,...c?.dataAttributes}}},[t,n,e,r])}})))()}function Ua(e,t){return e.reduce((e,n)=>{let r=t(n);return e[r]===void 0?e[r]=[n]:e[r].push(n),e},{})}function Wa(e,t,n){return Object.entries(e).map(([e,r])=>{let i={[n?.labelKey??`groupLabel`]:e,[n?.itemsKey??`childGroups`]:r,...n?.additionalPropertiesForGroup?.(e,r)};return t?t(i):i})}function Ga(e,t){return Ua(e,e=>e[t])}function Ka({tableConfig:e={},rows:t}){let{rowsGrouping:n}=e,r=!!n,[i,a]=(0,qa.useState)(!0),[o,s]=(0,qa.useState)(!0),[c,l]=n?.groupByState??[],[u]=(0,qa.useMemo)(()=>{if(!r||!c||c.length===0)return[t,t.length];let e=(t,[r,...i],a,o)=>{if(r===void 0)return[t,t.length];let s=0,c={},l={},u=Object.entries(Ga(t,r));for(let[t,n]of u){let[r,u]=i.length===0?[n,n.length]:e(n,i,a+s+1,`${o?`${o}-$$$-`:``}${t}`);c[t]=r,l[t]=n,s+=u+1}return[Wa(c,n.groupRowReplaceTo,{additionalPropertiesForGroup:e=>({groupKey:e,groupByKey:r,childRows:l?.[e],groupParents:o})}),s]};return e(t,c,0,``)},[c,t,r]);return{groupedRows:u,groupedCols:c,setGroupedCols:l,rowsGroupingIsActiveInConfig:r,isRowsGroupingLabelVisible:i,setIsRowsGroupingLabelVisible:a,isRowsGroupingCounterVisible:o,setIsRowsGroupingCounterVisible:s}}var qa;function Ja(){return(Ja=e((()=>{qa=a()})))()}var Ya,Xa,Za;function Qa(){return(Qa=e((()=>{ir(),Ya=(e,t,n,r,i,a,o)=>Array.prototype.concat.apply(e?.reduce((e,t)=>{let n=r||1,s=i||null;if(o&&!o(n,t,s))return e;let c={...t,[Qn.level]:n,[Qn.parent]:s,customProps:a?.(n,t,s)??{}};return e.push(c),e},[]),e?.map(e=>Ya(t(e)||[],t,n,(r||1)+1,n(e),a,o))),Xa=(e,t,n)=>{let r=new Map;if(!e)return{allParents:r};let i=e=>{let a=n(e),o=t.find(e=>n(e)===a)?.parent;if(!o)return;let s=n(o);r.set(s,o),i(o)};return i(e),{allParents:r}},Za=e=>({...e,levels:e?.levels??$n.levels})})))()}function $a(){let e=(0,eo.useContext)(no);if(e===void 0)throw Error(`useSelectingRowContext must be used within DataGrid cells`);return e}var eo,to,no,ro,io,ao,oo,so;function co(){return(co=e((()=>{eo=t(a(),1),Hr(),Or(),Mr(),ir(),Qa(),to=o(),no=(0,eo.createContext)(void 0),ro=({children:e,...t})=>(0,to.jsx)(no.Provider,{value:t,children:e}),io=(0,eo.createContext)(void 0),ao=(e,t)=>typeof t==`number`?e===t:t===`all`?!0:typeof t==`function`?t(e):t.some(t=>t===e),oo=({children:e,...t})=>{let{flattenedRowsArrAndMap:n,selectingRowConfig:r,selectedRows:i,setSelectedRows:a,rowKeyGetter:o,rowsGroupingIsActive:s}=$a(),{flattenedRows:c,flattenedRowsMap:l}=n??{},u=!!c&&!!l,{row:d}=t,{selectingRowsIsActive:f,selectingRules:p,rowCheckboxDisabled:m,rowShowCheckbox:h}=r,{levels:g}=Za(p),{isRowSelected:_,isIndeterminate:v,isRowSelectionDisabled:y,isHaveCheckbox:b,onChange:x}=(()=>{if(!f||!o||!u||vr(d)||!i||!a)return{isRowSelected:!1,isIndeterminate:!1,isRowSelectionDisabled:!1,isHaveCheckbox:!1,onChange:null};if(s&&Sa(d)){let e=d.childRows.reduce((e,t)=>e+ +!!i?.has(o(Vr(t))),0),t=!!d.childRows.length&&e===d.childRows.length,n=!t&&e>0,a=r.groupedRow?.getStates?.({checkedCalculated:t,indeterminateCalculated:n,row:d,selectedRows:i,selectedChildCount:e,childCount:d.childRows.length});return{isHaveCheckbox:a?.showCheckbox??!0,isRowSelected:a?.checked??t,isIndeterminate:a?.indeterminate??n,isRowSelectionDisabled:a?.checkboxDisabled??!1,onChange:null}}let e=l.get(o(d)),t=e?.[Qn.level]??1,n=e?.[Qn.parent]??null,c=ao(t,g),p=Vr(d),_=!!i?.has(o(p)),v=()=>{let e={all:[],disabled:[],notDisabled:[],notDisabledAndNotHidden:[],notDisabledAndNotHiddenAreSelected:!1,hidden:[],notHidden:[],selected:[],notSelected:[],someChildrenIsSelected:!1};return c&&(Ya([d],e=>e?.[Ar],e=>e,void 0,void 0,(e,t)=>({rowKey:o(t)}),(t,n,r)=>{if(t===1)return!1;let a=o(n),s=l.get(a)?.level??1;if(!ao(s,g))return!1;e.all.push(n);let c=i.has(a);e[i.has(a)?`selected`:`notSelected`].push(a);let u=h?.(n,s,r)??!0;e[u?`notHidden`:`hidden`].push(a);let d=m?.(n,s,r)??!1;return e[d?`disabled`:`notDisabled`].push(a),u&&!d&&(e.notDisabledAndNotHidden.push(a),e.notDisabledAndNotHidden.length===1&&c&&(e.notDisabledAndNotHiddenAreSelected=!0),c||(e.notDisabledAndNotHiddenAreSelected=!1)),!0}),e.selected.length&&(e.someChildrenIsSelected=!0)),e},y=e=>{let t=e??v().all;return!!t.length&&t.some(e=>!!i?.has(o(e)))},b=()=>!_&&y(),x=r?.rowCheckboxDisabled?r?.rowCheckboxDisabled?.(d,t,n):!1,S=r.rowShowCheckbox?c&&r.rowShowCheckbox(d,t,n):ao(t,g),C=b(),w=r?.rowGetStates?.({isHaveCheckboxCalculated:S,isRowSelectedCalculated:_,isIndeterminateCalculated:C,isRowSelectionDisabled:x,row:d,rowKeyGetter:o,flattenedRowsMap:l,selectedRows:i,level:t,parent:n,getRowChildrenInfo:v,rowShowCheckbox:h,rowCheckboxDisabled:m,setSelectedRows:a});return{isHaveCheckbox:w?.showCheckbox??S,isRowSelected:w?.checked??_,isIndeterminate:w?.indeterminate??C,isRowSelectionDisabled:w?.checkboxDisabled??x,onChange:w?.onChange??null}})(),S=(0,eo.useCallback)(()=>{if(!f||!i||!l||!a||!o||!u)return;if(s&&Sa(d)){let e=()=>a(e=>{let t=new Set(e);return d.childRows.forEach(e=>t[_?`delete`:`add`](o(Vr(e)))),t});if(r.groupedRow?.onChange){r.groupedRow.onChange({row:d,setSelectedRows:a,checked:_,indeterminate:v,checkboxDisabled:y,showCheckbox:b,defaultSetter:e});return}e();return}let e=l.get(o(d)),t=g===1,{allParents:n}=t?{allParents:new Map}:Xa(e,c,o),p=()=>{let e=Array.from(n);return{all:e.map(([e,t])=>t),getShouldBeSelectedInfo:t=>e.reduce((e,[n,r])=>{let i=o(r),a=l.get(i)?.[Qn.level]??1,s=ao(a,g);return(r?.subRows).every(e=>t?.has(o(e)))&&s?(e.shouldBeSelected.push(n),e):(e.shouldNotBeSelected.push(n),e)},{shouldBeSelected:[],shouldNotBeSelected:[]})}},m=t?[d]:Ya([d],e=>e?.[Ar],e=>e),h=e=>{let t=o(e),n=l.get(t)?.[Qn.level]??1;return ao(n,g)},S=()=>a(e=>{let t=!!e?.has(o(d)),n=new Set([...e]);m.forEach(e=>{let r=o(e);t?n.delete(r):h(e)&&n.add(o(e))});let{getShouldBeSelectedInfo:r}=p(),{shouldBeSelected:i,shouldNotBeSelected:a}=r(n);return i.forEach(e=>n.add(e)),a.forEach(e=>n.delete(e)),n});x?x({allParentsMap:n,isRowInLevels:h,defaultSetter:S,getRowParentsInfo:p}):S()},[f,i,l,a,o,u,s,d,g,c,x,r.groupedRow,_,v,y,b]),C=(0,eo.useMemo)(()=>({isRowSelected:_,isIndeterminate:v,isRowSelectionDisabled:y,isHaveCheckbox:b,onChange:S}),[b,_,v,y,S]);return(0,to.jsx)(io.Provider,{value:C,children:e})},so=()=>{let e=(0,eo.useContext)(io);if(e===void 0)throw Error(`useSelectingCheckBoxCellContext must be used within DataGrid cells`);return e}})))()}var lo,uo;function fo(){return(fo=e((()=>{F(),A(),Kt(),ge(),Ht(),Ct(),Jt(),co(),lo=o(),uo=({isHaveRightDivider:e,hideCheckbox:t=!1,renderOnlyCheckbox:n=!1,onChangeHandlerRef:r})=>{let{down:i}=mt(),a=i(`xl`)?`BodyXS`:`BodyS`,{rows:o,flattenedRowsArrAndMap:s,selectingRowConfig:c,selectedRows:l,setSelectedRows:u,rowKeyGetter:d,isSelectingRowLabelVisible:f,isSelectingRowCounterVisible:p,controlBlock:m}=$a(),{selectingRowsIsActive:h,selectingRules:g,summaryChecked:_,summaryCheckedUncontrolled:v,rowCheckboxDisabled:y,rowShowCheckbox:b,disableSummaryCheckboxInHeader:x,hideSummaryCheckboxInHeader:S,summaryCounterMaxCount:C}=c,w=v?.onChange;if(!h||!d||!l||n&&S||!n&&c?.hideSummaryCheckbox)return null;let{levels:T=1}=g??{},{flattenedRows:D}=s??{},{allRowsOnLevel:O,checkedAll:k}=(()=>{let e=[];return!D||!l?{checkedAll:!1,allRowsOnLevel:e}:T===1?(e=o,{checkedAll:e.length>0&&l.size===e.length,allRowsOnLevel:e}):T===`all`?(e=D,{checkedAll:e.length>0&&l.size===e.length,allRowsOnLevel:e}):(e=D.filter(e=>{if(typeof T==`number`){let t=T;return(e.level??1)===(t??1)}return typeof T==`function`?T(e.level??1):T.some(t=>t===(e.level??1))}),{checkedAll:e.length>0&&e.length===l.size,allRowsOnLevel:e})})(),ee=()=>{let e={all:O,disabled:[],notDisabled:[],notDisabledAndNotHidden:[],notDisabledAndNotHiddenAreSelected:!1,hidden:[],notHidden:[],selected:[],notSelected:[],someChildrenIsSelected:!1};return O.forEach(({level:t,parent:n,...r})=>{let i=d(r),a=l.has(i);e[a?`selected`:`notSelected`].push(i);let o=b?.(r,t,n)??!0;e[o?`notHidden`:`hidden`].push(i);let s=y?.(r,t,n)??!1;e[s?`disabled`:`notDisabled`].push(i),o&&!s&&(e.notDisabledAndNotHidden.push(i),e.notDisabledAndNotHidden.length===1&&a&&(e.notDisabledAndNotHiddenAreSelected=!0),a||(e.notDisabledAndNotHiddenAreSelected=!1))}),e.selected.length&&(e.someChildrenIsSelected=!0),e},A=()=>({rows:o,flattenedRows:D??[],selectedRowsIds:l??new Set,setSelectedRowsIds:u??(()=>{}),rowKeyGetter:d,rowCheckboxDisabled:y,rowShowCheckbox:b,allRowsInLevels:O,getAllRowsInfo:ee}),j=(()=>{if(_!==void 0){let e;return e=typeof _.checked==`boolean`?_.checked:_.checked(A()),e}return k})(),te=_?typeof _.indeterminate==`boolean`?_.indeterminate:_.indeterminate({checkedAll:j,...A()}):l&&l.size!==0&&!j,{isHaveCounter:ne,count:re}=(()=>{if(_){let e=_.getCountOfChecked(A());return{isHaveCounter:e>0,count:e}}let e=l&&typeof l.size==`number`&&l.size||0;return{isHaveCounter:e>0,count:e}})(),ie=typeof C==`number`&&re>C?`${C}+`:`${re}`,ae=(()=>{if(!l||l.size===0)return`0px`;let e=ie.length;return`${Math.max(16,7.1+e*6.1)+4}px`})(),oe=e=>{_?_.onChange({...A(),checkedAll:j,setSelectedRowsIds:u??(()=>{}),...e}):u&&d&&(j||e?.clearButtonClicked?u(new Set):u(new Set(O.map(e=>d(e)))))};r?.current&&(r.current=oe);let se=(0,lo.jsx)(E,{checked:j,indeterminate:te,disabled:n&&x,onChange:e=>{w?.(e),oe()},label:!n&&f&&`Выбрано`});return n?se:(0,lo.jsxs)(I,{$css:{display:`flex`,alignItems:`center`,"& .divider":{paddingLeft:`1px`,marginLeft:`16px`}},className:m?.domMetadata?.className,...m?.domMetadata?.dataAttributes,children:[!t&&se,t&&f&&(0,lo.jsx)(Bt,{variant:a,children:`Выбрано`}),(0,lo.jsx)(qt,{duration:.3,orientation:`horizontal`,isOpen:ne&&p,sizeOnOpen:ae,unMountOnClose:!0,extContainerCss:{overflow:`visible`,display:`flex`,justifyContent:`flex-end`},intContainerCss:{always:{opacity:`0`,transition:`.3s ease`},onOpen:{opacity:1}},children:ne&&p&&(0,lo.jsx)(Yt,{className:`counter`,view:`accent`,size:`xs`,count:re,maxCount:C,style:{marginBottom:`3px`}},re)}),e&&(0,lo.jsx)(ve,{className:`divider`,orientation:`vertical`,length:`16px`})]})}})))()}function po(e){return(0,mo.jsx)(uo,{isHaveRightDivider:!1,renderOnlyCheckbox:!0})}var mo;function ho(){return(ho=e((()=>{a(),fo(),mo=o()})))()}function go(e){let{isHaveCheckbox:t,isRowSelected:n,isIndeterminate:r,isRowSelectionDisabled:i,onChange:a}=so();return t?(0,_o.jsx)(E,{className:`select-row-checkbox`,indeterminate:r,checked:n,disabled:i,onChange:a}):null}var _o,vo;function yo(){return(yo=e((()=>{a(),A(),ho(),ir(),co(),_o=o(),vo={key:er,name:``,width:56,minWidth:56,maxWidth:56,cellClass:tr,headerCellClass:`${tr} ${nr}`,summaryCellClass:`${tr} ${rr}`,resizable:!1,sortable:!1,frozen:!0,renderCell(e){return(0,_o.jsx)(go,{...e})},renderHeaderCell(e){return(0,_o.jsx)(po,{...e})}}})))()}var bo,xo,So,Co,wo;function To(){return(To=e((()=>{S(),u(),Gi(),H(),bo=(e,t)=>f`
  &::before {
    content: '';
    display: block;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    ${()=>`border${t?`-${t}`:``}: 1px solid ${e??V.selectCellColor};`}
    z-index: 1;
    pointer-events: none;
  }
`,xo=f`
  &[aria-selected='true'] {
    ${bo()}
  }
`,So=f`
  &.${U.editableCell}:not(.${U.editingCell}) {
    background-color: ${V.editableCellColor};
  }

  &:hover.${U.editableCell}:not(.${U.editingCell}) {
    background-color: ${V.editableCellHoverColor};
  }
`,Co=f`
  &.${U.editedWithErrorCell}:not(.${U.editingCell}):not(
      [aria-selected='true']
    ) {
    ${()=>bo(m.outlineNegative)}
  }
`,wo=f`
  &.${U.editedSuccessfullyCell}:not(.${U.editingCell}):not(
      [aria-selected='true']
    ) {
    background-color: ${V.editedSuccessfullyCellColor};

    &:hover {
      background-color: ${V.editedSuccessfullyCellHoverColor};
    }
  }
`})))()}var Eo,Do;function Oo(){return(Oo=e((()=>{u(),H(),Eo=f`
  content: '';
  position: absolute;
  right: 0px;
  width: 1px;
  background-color: ${V.border};
`,Do=e=>e?f`
        & .rdg-cell {
          border-right: 1px solid ${V.border};
        }
      `:f`
        & .rdg-cell:not(:last-of-type):not(:only-of-type)::after {
          ${Eo}
          top: 50%;
          transform: translate(0, -50%);
          height: calc(100% - 15px);
          border-radius: 2px;
        }
      `})))()}var ko,Ao,jo,Mo,No,Po,Fo;function Io(){return(Io=e((()=>{u(),Gi(),it(),H(),ko=`.${U.headerCellRightIcons}`,Ao=`.${U.headerCellFilterIsActive}`,jo=`.${U.headerCellFilterIsAvailable}`,Mo=`.${U.headerCellSortingIsActive}`,No=`.${U.headerCellSortingIsAvailable}`,Po=f`
  ${ko} {
    flex-shrink: 0;
    display: flex;
    opacity: 0;
    width: 0;
    transition: ${lt};
    margin-left: auto;
    gap: 4px;
    background-color: ${V.headerColor};
    min-width: 0;

    /* Активная сортировка или активная фильтрация */
    &:has(${Ao}, ${Mo}) {
      opacity: 1;

      /* Обе фичи доступны */
      &:has(${jo}):has(${No}) {
        width: 36px;
        & ${Ao}, & ${Mo} {
          opacity: 1;
          width: 16px;
        }
      }

      /* Только фильтр активен */
      &:has(${Ao}):not(:has(${Mo})) {
        width: 16px;
        gap: 0;
        & ${No} {
          opacity: 0;
          width: 0;
        }
      }

      /* Только сортировка активна */
      &:has(${Mo}):not(:has(${Ao})) {
        width: 16px;
        gap: 0;
        transition: none;
        & ${jo} {
          transition: none;
          opacity: 0;
          width: 0;
        }
      }
    }
  }
`,Fo=f`
  &:hover,
  &[aria-selected='true'] {
    ${ko} {
      opacity: 1;

      /* Обе иконки доступны */
      &:has(${jo}):has(${No}) {
        width: 36px;
        gap: 4px;
        & ${jo}, & ${No} {
          opacity: 1;
          width: 16px;
        }
      }

      /* Только сортировка доступна */
      &:has(${No}):not(:has(${jo})) {
        width: 16px;
        gap: 0;
      }

      /* Только фильтр доступен */
      &:has(${jo}):not(:has(${No})) {
        width: 16px;
        gap: 0;
      }
    }
  }
`})))()}var Lo,Ro,zo,Bo,Vo,Ho,Uo,Wo,Go;function Ko(){return(Ko=e((()=>{u(),To(),Gi(),H(),Lo=`:has(.${U.cell}[aria-selected='true'])`,Ro=`.${U.row}:not(.${U.headerRow}):not(.${U.summaryRow})`,zo=`.${U.topSummaryRow}${Lo}`,Bo=`${zo}:nth-child(1 of .${U.topSummaryRow})`,Vo=`.${U.topSummaryRow}:has(+ .${U.topSummaryRow} > .${U.cell}[aria-selected='true'])`,Ho=`.${U.bottomSummaryRow}${Lo}`,Uo=`${Ho} + .${U.bottomSummaryRow}`,Wo=`${Ho}:nth-last-child(1 of .${U.bottomSummaryRow})`,Go=f`
  ${Ro}${Lo} {
    &.${si} {
      .${U.cell} {
        ${()=>bo(void 0,`top`)};
      }
    }
    &:not(.${si}) {
      .${U.cell} {
        border-top: 1px solid ${V.selectCellColor};
      }
    }
    & + ${Ro} {
      .${U.cell} {
        border-top: 1px solid ${V.selectCellColor};
      }
    }
    &:nth-last-child(1 of ${Ro}) {
      .${U.cell} {
        border-block-end: 1px solid ${V.selectCellColor};
      }
    }
    & {
      .${U.cell} {
        &:first-of-type {
          ${()=>bo(void 0,`left`)};
        }
        &:last-of-type {
          ${()=>bo(void 0,`right`)};
        }
      }
    }
  }
  .${U.headerRow} {
    .${U.cell} {
      ${xo}
    }
  }

  ${Vo}, ${zo} {
    .${U.cell} {
      border-block-end-color: ${V.selectCellColor};
    }
  }

  ${Bo} {
    .${U.cell} {
      ${()=>bo(void 0,`top`)};
    }
  }

  ${Ho}, ${Uo} {
    .${U.cell} {
      border-block-start-color: ${V.selectCellColor};
    }
  }
  ${Wo} {
    .${U.cell} {
      ${()=>bo(void 0,`bottom`)};
    }
  }

  .${U.summaryRow}${Lo} {
    .${U.cell} {
      &:first-of-type {
        ${()=>bo(void 0,`left`)};
      }
      &:last-of-type {
        ${()=>bo(void 0,`right`)};
      }
    }
  }
`})))()}var qo,Jo,Yo;function Xo(){return(Xo=e((()=>{u(),qi(),Gi(),H(),qo=f`
  /* var */
  ${ti.zIndexCell}: 0;

  z-index: ${ni.zIndexCell};

  &.${U.cellPinnedLeft}, &.${Ki} {
    z-index: calc(${ni.zIndexCell} + 1);
  }
`,Jo=f`
  ${ti.zIndexCell}: 1;
`,Yo=f`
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
`})))()}var Zo,Qo,$o,es,ts,ns,rs,is,as,os,ss,cs,ls,us,ds,fs;function ps(){return(ps=e((()=>{S(),y(),u(),qi(),$i(),la(),ha(),ir(),xa(),To(),Gi(),Oo(),Io(),Ko(),H(),Xo(),Zo=(e=`right`)=>`${e===`left`?`-`:``}48px 24px 48px -8px rgba(0, 0, 0, 0.04)`,Qo=e=>f(B[e].font()),$o=({maxHeight:e}={})=>f`
  transition:
    grid-template-rows ${ri}s ease,
    max-height ${e??.5}s linear,
    border-radius ${ri+.2}s ease,
    border-color ${ri+.2}s ease;
`,es=(e,t,n,r)=>f`
    border-radius: ${e?8:0}px ${t?8:0}px ${r?8:0}px
      ${n?8:0}px;
  `,ts=()=>f(b.bodyXS),ns=f`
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
`,rs=f`
  // Tooltips
  && .popover-root > * {
    --plasma-tooltip-background-color: ${()=>m.inverseSurfaceSolidCard};
    --plasma-popover-arrow-background: ${()=>m.inverseSurfaceSolidCard};
    --plasma-tooltip-color: ${()=>m.inverseSurfaceSolidDefault};
  }
`,is=e=>f`
  /* custom tokens */
  ${()=>f`
    ${ei(e)}
  `}

  /* data-grid tokens */
  --rdg-color: ${V.textColor};
  --rdg-border-color: ${V.border};
  --rdg-summary-border-color: ${V.border};
  --rdg-background-color: ${V.white};

  --rdg-selection-color: transparent; // задаем через :before element, так как нужен border-radius, поэтому здесь зануляем

  --rdg-header-background-color: ${V.headerColor};
  --rdg-header-draggable-background-color: ${V.headerColor};

  --rdg-row-hover-background-color: ${V.rowHoverColor};
  --rdg-row-selected-background-color: ${V.white};
  --rdg-row-selected-hover-background-color: ${V.headerColor};

  --rdg-checkbox-color: hsl(207deg 100% 29%);
  --rdg-checkbox-focus-color: hsl(207deg 100% 69%);
  --rdg-checkbox-disabled-border-color: #ccc;
  --rdg-checkbox-disabled-background-color: #ddd;

  --rdg-cell-frozen-box-shadow: ${Zo()};
`,as=f`
  &::-webkit-scrollbar {
    width: 16px;
    height: 16px;
    background-color: ${V.white};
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
        border-left: 1px solid ${V.border};
      }
      &:horizontal {
        border-top-right-radius: 0px;
        border-top-left-radius: 0px;
        border-bottom-left-radius: inherit;
        border-bottom-right-radius: inherit;
        border-top: 1px solid ${V.border};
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
      border-left: 1px solid ${V.border};
      border-bottom-right-radius: 50px;
    }
  }
`,os=f`
  &
    .${tr},
    &
    .rdg-header-row
    .${tr},
    .rdg-row
    .${tr},
    &
    .rdg-summary-row
    .${tr} {
    display: flex;
    justify-content: center;
    align-items: center;

    border-inline-end: 1px solid ${V.border};
  }

  /* Убираем границу справа у чекбокса, если активна колонка row instruments */
  &
    .${tr}.${ma},
    &
    .rdg-header-row
    .${tr}.${ma},
    .rdg-row
    .${tr}.${ma},
    &
    .rdg-summary-row
    .${tr}.${ma} {
    border-inline-end: 0px;
  }

  & .rdg-header-row .${nr} {
    &::after {
      display: none;
    }
  }
`,ss=f`
  & .${fa} {
    border-inline-end: 0px solid ${V.border} !important;
  }
  &
    .${da},
    &
    .rdg-header-row
    .${da},
    .rdg-row
    .${da},
    &
    .rdg-summary-row
    .${da} {
    display: flex;
    justify-content: center;
    align-items: center;

    border-inline-end: 1px solid ${V.border};
  }

  // отключаем divider  у колонки перед rowInstruments column
  & .rdg-header-row .rdg-cell:has(+ .${fa}) {
    &::after {
      display: none;
    }
  }
`,cs={allRows:f`
    &.${Ki} {
      position: sticky;
      right: 0;

      &:nth-child(1 of &) {
        box-shadow: ${Zo(`left`)};
      }
    }
  `,header:f`
    &.${Ki} {
      background-color: ${V.headerColor};

      z-index: calc(var(--current-z-index) + 100);
    }
  `},ls=f`
  position: fixed;
  z-index: 9000; // как у модальных окон sdds
  top: 0;
  left: 0;
  margin: ${Qi.MARGIN};
  width: ${Qi.WIDTH_TABLE_CONTAINER};
  max-width: ${Qi.WIDTH_TABLE_CONTAINER};
  min-width: ${Qi.WIDTH_TABLE_CONTAINER};
  height: ${Qi.HEIGHT_TABLE_CONTAINER};
  max-height: ${Qi.HEIGHT_TABLE_CONTAINER};
  min-height: ${Qi.HEIGHT_TABLE_CONTAINER};
  padding: 8px;
  background-color: ${V.white};
  border-radius: 16px;

  box-shadow: 0px 0px 0px ${Qi.BOX_SHADOW} ${()=>m.onDarkOverlayBlur};

  // ::before - используется как overlay
  &::before {
    content: '';
    position: absolute;
    z-index: -1;

    top: -${Qi.MARGIN};
    left: -${Qi.MARGIN};
    width: 100dvw;
    height: 100dvh;
  }

  & > .rdg {
    ${()=>$o({maxHeight:0})};
  }
`,us=p.div`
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
  & .${U.tableSidebarLayout} {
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

    & .${U.tableSidebarTableContainer} {
      ${()=>$o()}
      flex-grow: 1;
      min-width: 0;
    }
  }

  & {
    box-sizing: border-box;
    position: relative;
  }

  ${({$activeView:e,$isHaveRowHeightAnimation:t,$columnsGroupingIsActive:n,$borderLeftTopRadiusRounded:r,$borderRightTopRadiusRounded:i,$borderLeftBottomRadiusRounded:a,$borderRightBottomRadiusRounded:o,$rowHeight:s,$highlightActiveType:c,$activeTheme:l,$css:u})=>e===`cards`?f`
        ${as}
        & .${U.tableCardsViewContainer} {
          transition:
            opacity 2s ease,
            max-height 0.3s ease;
          border: 1px solid transparent;
        }
      `:f`
      // Tooltips
      ${rs}
      // Будет необходимо возможно для тултипов в controlBlock
      /* & {
        z-index: 1;
        overflow: visible;
      } */
      
      & .rdg {
        border: 1px solid var(--rdg-border-color);
        ${as}
        ${is(l)}
        ${()=>$o()}
    
            ${t&&ns}
    
            // --------------------------- styles ---------------------------
            ${es(r,i,a,o)}
    

    
            
        & .rdg-cell {
          align-content: center;

          ${qo}

          &:not(.${tr}) {
            border-inline-end: 0px;
          }

          ${Qo(s)}

          padding-block: ${B[s].cell[`padding-block`]};
          padding-inline: ${B[s].cell[`padding-inline`]};

          border-block-end: 0px;

          // В режиме редактирования padding для элементов редактирования
          &.rdg-editor-container.rdg-editable-cell {
            & .input-wrapper {
              padding-block: ${B[s].cell[`padding-block`]};
              padding-inline: ${B[s].cell[`padding-inline`]};
            }
          }

          & .${W.editableCellWithExpandButton} {
            padding-right: ${B[s].cell[`padding-inline`]};
          }

          & .${W.cellWithExpandButton} .${W.selectArrowContainer} {
            padding-right: ${B[s].cell[`padding-inline`]};
          }

          &.rdg-editable-cell {
            // Стили иконки селекта скопированные из компонента селект атомарной либы
            & .${W.selectArrow} {
              margin-left: 12px;
              margin-right: -2px;
              margin-block: -1px;
            }
          }

          &.expanded-row-cell {
          }
          ${cs.allRows}

          ${So}
          ${wo}
          ${Co}
          ${c===`cell`&&xo}
        }

        & .rdg-editor-container {
          padding-block: ${B[s].editorCell[`padding-block`]};
          padding-inline: ${B[s].editorCell[`padding-inline`]};
        }

        // fullheight for rowDetailPanel
        & .rdg-row.${ai} .rdg-cell > * {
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

            .${U.headerCellLeftIcons} {
              flex-shrink: 0;
              margin-right: 6px;
              display: inline-flex;
              gap: 4px;
              color: ${()=>m.textTertiary};
            }

            .${U.headerCellContainer} {
              display: flex;
              max-height: 16px;
              position: relative;
              width: 100%;
              min-width: 0;
            }

            .${U.headerCellTextContent} {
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

            ${Po}

            ${Fo}

            color: ${V.headerTextColor};
            border-block-end: 1px solid ${V.border};

            align-content: start;
            ${()=>ts()}
            ${Yo}
                        ${cs.header}
    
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
          ${()=>Do(n)}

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
            box-shadow: 0 1px 0px 0px ${V.border};
          }
        }

        // у всех строк 1 уровня вложенности кроме первой ставим border-top
        & .rdg-row.${ii}:not(.${si}) {
          & .rdg-cell {
            border-block-start: 1px solid ${V.border};
          }
        }

        ${c===`row`&&Go}

        // ↓ detail panel row borders
        & .rdg-row {
          // border-top - для всех detail-panel-row
          &.${ai}
            .rdg-cell:not(.${tr}) {
            border-block-start: 1px solid ${V.border};
          }

          // border-top - для всех строк, которые после detail-panel-row
          &.${ai} + .rdg-row {
            .rdg-cell:not(.${tr}) {
              border-block-start: 1px solid ${V.border};
            }
          }
        }

        // ------------------------------- ↑ border for rows -------------------------------
        // delete hover for detailPanelRow
        & .rdg-row.${ai}:hover {
          background-color: inherit;
        }

        & .rdg-summary-row {
          background-color: ${V.headerColor};
          & .rdg-cell {
            ${Jo}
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
        ${os}
        ${ss}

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
    ${({$fullScreened:e})=>e&&ls}
  }
`,ds=(e,t,n,r,i,a,o,s,c=`inside`)=>{if(s)return`0px`;let l=e??350,u=typeof l==`number`&&l<316?316:l;if(typeof u==`number`||typeof u==`string`){let e=typeof u==`number`?`${u}px`:u,s=t?41:0,l=c===`above`?41:0,d=n?33:0,f=i===0?ca(r,a):i;return`max(316px, calc(${e} - ${(o?s*2:s)+l+d+f}px))`}},fs=(e,t,n,r,i,a,o,s,c,l,u=`inside`)=>{if(i){let e=ds(Qi.HEIGHT_TABLE,n,r,a,o,s,c,l,u);return{height:e,maxHeight:e}}let d=e=>ds(e,n,r,a,o,s,c,l,u),f=d(e);return{height:f,maxHeight:t===void 0?f:d(t)}}})))()}function ms({row:e,column:t,columnConfig:n,onRowChange:r}){let i=jn(),a=t?.editingCell?.selectProps,o=n.editingCell,s=e[t.key],c=typeof o.component==`function`||o.component===`inputNumber`||o.component===`inputString`?[]:o?.options.type===`constant`?o?.options.options:i?.[o?.options.optionsKeyInRowContext]??[],l=c.find(e=>e.value===s)?.value?.toString?.()??``,u=(0,hs.useRef)(null),d=Yn();(0,hs.useEffect)(()=>{let e=setTimeout(()=>{u.current?.click?.()},0);return()=>clearTimeout(e)},[]);let f=[...c.map(e=>({value:e.value.toString(),label:e.text.toString()}))];return(0,gs.jsx)(Ft,{ref:u,portal:d,value:l,size:B[i.rowSize].combobox,onChange:n=>{typeof n==`string`&&r({...e,[t.key]:n},!0)},view:`clear`,items:f,...a})}var hs,gs;function _s(){return(_s=e((()=>{Pt(),hs=t(a(),1),R(),H(),gs=o()})))()}var vs;function ys(){return(ys=e((()=>{en(),u(),vs=p(tn)`
  ${({$align:e})=>e&&f`
      & input {
        text-align: ${e};
      }
    `}
`})))()}function bs(e){e?.focus(),e?.select()}function xs({row:e,column:t,onRowChange:n,onClose:r}){let{rowSize:i}=jn(),a=t?.editingCell?.inputProps;return(0,Cs.jsx)(Qt,{size:B[i].input,view:`clear`,ref:bs,value:e[t.key],onChange:r=>n({...e,[t.key]:r.target.value}),onBlur:()=>r(!0,!1),...a})}function Ss({row:e,column:t,onRowChange:n,onClose:r,formatOptions:i}){let{rowSize:a}=jn(),o=t?.editingCell?.inputProps,{decimalSeparator:s,thousandSeparator:c,minimumFractionDigits:l,maximumFractionDigits:u,alignContent:d}=(()=>{let e={type:`number`,decimalSeparator:`,`,thousandSeparator:` `,minimumFractionDigits:0,maximumFractionDigits:0,alignContent:`left`};return!i||i===`number`?e:`type`in i&&i.type===`number`?{...e,...i}:e})();return(0,Cs.jsx)(vs,{ref:bs,size:B[a].input,value:e[t.key],onChange:(r,i)=>{i&&n({...e,[t.key]:i.floatValue??i.formattedValue})},decimalSeparator:s,thousandSeparator:c,decimalScale:u,fixedDecimalScale:l!==void 0,allowNegative:!0,onBlur:()=>r(!0,!1),$align:d,view:`clear`,...o})}var Cs;function ws(){return(ws=e((()=>{Xt(),a(),R(),H(),ys(),Cs=o()})))()}var Ts,Es;function Ds(){return(Ds=e((()=>{Ts=e=>{let t=e;return typeof t?.editable==`boolean`&&!!t.editable},Es=(e,t,n)=>e?e.editable===void 0?!n||n(t):typeof e.editable==`boolean`?e.editable:e.editable(t):!1})))()}var Os,ks,As,js,Ms;function Ns(){return(Ns=e((()=>{Os=a(),ks=`[filter-focus]`,As=an(`TABLE_CANVAS_FILTER`),js=e=>{if(!e)return null;let t=e;return{tag:e.tagName,role:e.getAttribute(`role`),id:t.id||null,tabindex:e.getAttribute(`tabindex`),floatingFocusable:e.hasAttribute(`data-floating-ui-focusable`)}},Ms=()=>{let e=(0,Os.useRef)(null);return(0,Os.useEffect)(()=>{As(ks,`mount`,{refInput:js(e.current),active:js(document.activeElement)});let t=!0,n=n=>{if(!t)return;let r=e.current,i=n.target;r&&i&&i!==r&&i===r.closest(`[data-floating-ui-focusable]`)&&(As(ks,`focusin-redirect`,{from:js(i)}),r.focus(),t=!1)};document.addEventListener(`focusin`,n,!0);let r=0,i=requestAnimationFrame(()=>{r=requestAnimationFrame(()=>{e.current?.focus(),As(ks,`raf-focus`,{active:js(document.activeElement)})})}),a=setTimeout(()=>{t=!1},300),o=[50,150,300].map(t=>setTimeout(()=>{As(ks,`t+${t}`,{active:js(document.activeElement),focusedOurInput:document.activeElement===e.current})},t));return()=>{document.removeEventListener(`focusin`,n,!0),cancelAnimationFrame(i),cancelAnimationFrame(r),clearTimeout(a),o.forEach(clearTimeout)}},[]),e}})))()}function Ps(e){[`ArrowLeft`,`ArrowRight`].includes(e.key)&&e.stopPropagation()}function Fs(e){return Object.entries(e)}function Is(e){if(e)return e.filtersInfo?Fs(e.filtersInfo).reduce((e,[t,n])=>(e[t]=n.clearedValue,e),{}):e.clearedValue}var Ls;function Rs(){return(Rs=e((()=>{Ls=e=>{let{tableConfig:t,columnConfig:n}=e,r=n.some(e=>!!e.filtering),i=t.filtering?.sidebarConfig?.items&&Object.values(t.filtering.sidebarConfig.items).some(e=>!!e?.customRenderFn);return(r||i)??!1}})))()}var zs,Bs,Vs,Hs,Us;function Ws(){return(Ws=e((()=>{F(),Zt(),S(),y(),u(),H(),zs=p(I)`
  background-color: ${V.white};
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

        border-bottom: 1px solid ${V.border};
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

        border-bottom: 1px solid ${V.border};
      }
    `}
`,Bs={small:()=>({...b.bodyXS,padding:`10px 12px`,borderRadius:`6px`}),medium:()=>({...b.bodyS,padding:`10px 12px`,borderRadius:`8px`}),big:()=>({...b.bodyM,padding:`10px 12px`,borderRadius:`10px`})},Vs=p.ul`
  * {
    box-sizing: border-box;
  }
  padding: 0px;
  margin: 0px;
  max-height: ${({$maxHeight:e})=>e||`360px`};
  overflow-y: auto;
  overflow-x: hidden;
`,Hs=p.li`
  cursor: pointer;
  display: flex;
  align-items: center;
  min-width: 0;
  overflow-wrap: anywhere;

  ${({$size:e=`medium`,$selected:t})=>f({...Bs[e](),...t&&{backgroundColor:V.headerColor},...!t&&{"&:hover":{backgroundColor:m.surfaceTransparentSecondaryHover}}})}
  ${({$css:e})=>e}
`,Us=p($t)`
  && .input-wrapper {
    border-radius: 8px;
  }
`})))()}function Gs(e,t){return e===`single`}var Ks,qs,Js,Ys,Xs;function Zs(){return(Zs=e((()=>{F(),A(),nn(),P(),S(),Ks=a(),H(),Ns(),Rs(),Ws(),qs=o(),Js={xs:`16px`,s:`24px`,m:`24px`},Ys=(e,t,n)=>Gs(t,n)?e.value===n:n.some(t=>t===e.value),Xs=({value:e,onChange:t,mode:n=`single`,options:r,tabIndex:i,beforeList:a,afterList:o,size:s=`medium`,listMaxHeight:c=`360px`,width:l})=>{let[u,d]=(0,Ks.useState)(r.find(t=>t.value===e)?.text??``),f=Ms(),p=(0,Ks.useMemo)(()=>new Map(r.map(e=>[e.value,e.text])),[r]),h=(0,Ks.useMemo)(()=>Gs(n,e)?u===``||p.get(e)===u?r:r.filter(e=>e.text.toLowerCase().includes(u.toLowerCase())):u===``?r:r.filter(e=>e.text.toLowerCase().includes(u.toLowerCase())),[u,n,r,p,e]),g={indeterminate:e?.length!==0&&e?.length!==r.length,checked:e?.length!==0&&e?.length===r.length,onChange:()=>{}},_=s===`big`?`m`:`s`,v=s===`small`?`xs`:`s`,y=Js[v];return(0,qs.jsxs)(I,{$css:{width:l??`unset`},children:[(0,qs.jsx)(Us,{ref:f,size:B[s].input,autoComplete:`off`,tabIndex:i,value:u,onChange:e=>{d(e.target.value)},onClick:e=>{e.stopPropagation()},onKeyDown:Ps}),(0,qs.jsxs)(Vs,{$maxHeight:c,children:[a,!Gs(n,t)&&h.length>1&&(0,qs.jsx)(zs,{$listIsNonEmpty:!!h.length,$beforeList:!!a,children:(0,qs.jsxs)(Hs,{$size:s,$selected:g.checked,onClick:()=>{d(``),g.checked?t([]):t(r.map(e=>e.value))},children:[(0,qs.jsx)(E,{...g,size:_,style:{pointerEvents:`none`,marginRight:`8px`}}),`Выбрать всё`]})}),h.length===0?(0,qs.jsx)(rn,{size:`s`,variant:`not-result`,title:`Ничего не найдено`}):h.map(r=>{let i=Ys(r,n,e);return(0,qs.jsxs)(Hs,{$size:s,$selected:i,onClick:()=>{if(Gs(n,t))t(r.value),d(r.text);else if(!Gs(n,e)){let n=new Set(e);n[n.has(r.value)?`delete`:`add`](r.value),t([...n])}},children:[n===`single`&&(0,qs.jsx)(`span`,{style:{width:y,minWidth:y,display:`inline-flex`,justifyContent:`center`,alignItems:`center`,marginRight:`8px`,visibility:i?`visible`:`hidden`},children:(0,qs.jsx)(Ye,{size:v,color:m.textAccent})}),n===`multiple`&&(0,qs.jsx)(E,{checked:i,onChange:()=>{},size:_,style:{pointerEvents:`none`,marginRight:`8px`}}),r.text]},r.value)}),o]})]})}})))()}var Qs,$s;function ec(){return(ec=e((()=>{Qs=a(),$s=(e,t,n)=>(0,Qs.useMemo)(()=>{let r=new Set;return e.forEach(e=>{e.filtering&&r.add(e.filtering.keyInFilterState)}),Object.keys(t??{}).forEach(e=>r.add(e)),Array.from(r).reduce((e,t)=>(e[t]={label:n?.filtering?.filtersInfo?.[t]?.label??t,clearedValue:n?.filtering?.filtersInfo?.[t]?.clearedValue??n.filtering?.clearedValue?.[t]??void 0},e),{})},[e,t,n.filtering?.clearedValue,n.filtering?.filtersInfo])})))()}var tc,nc;function rc(){return(rc=e((()=>{tc=a(),nc=(e,t)=>(0,tc.useMemo)(()=>{let n={};return e.forEach(e=>{if(e.filtering?.component===`select`){let r=e.filtering.keyInFilterState,i=[];if(e.filtering.selectOptions.type===`constant`)i=e.filtering.selectOptions.options?.map(e=>({label:e.text?.toString()??e.value.toString(),value:e.value}))??[];else if(t){let n=t[e.filtering.selectOptions.optionsKeyInHeaderContext];i=((Array.isArray(n)?n:void 0)?.filter(e=>e&&e.value!==void 0)??[]).map(e=>({label:e.text?.toString()??e.value.toString(),value:e.value}))??[]}i.length>0&&(n[r]=i)}}),n},[e,t])})))()}var ic,ac;function oc(){return(oc=e((()=>{ic=a(),ec(),rc(),ac=({columnConfig:e,filters:t,tableConfig:n,headerContextValue:r})=>({options:nc(e,r),filtersInfo:$s(e,t,n),filtersOrder:(0,ic.useMemo)(()=>{let t=n.filtering?.sidebarConfig?.order||[],r=[],i=[];e.forEach(e=>{e.filtering&&i.push(e.filtering.keyInFilterState||e.key)}),n.filtering?.sidebarConfig?.items&&Object.keys(n.filtering.sidebarConfig.items).forEach(e=>{i.includes(e)||r.push(e)});let a=[],o=[...r],s=[...i];return t.forEach(e=>{let t=o.indexOf(e);if(t>=0){a.push(e),o.splice(t,1);return}let n=s.indexOf(e);n>=0&&(a.push(e),s.splice(n,1))}),a.push(...o),a.push(...s),a},[e,n.filtering?.sidebarConfig])})})))()}var sc,cc,lc,uc,dc,fc;function pc(){return(pc=e((()=>{sn(),cn(),a(),H(),ps(),oc(),sc=o(),cc=1,lc=8,uc=`${cc}px solid ${V.border}`,dc={},fc=({isOpened:e,activeView:t,columnConfig:n,tableConfig:r,headerContextValue:i,$borderLeftTopRadiusRounded:a,$borderRightTopRadiusRounded:o})=>{let[s,c]=r.filtering?.state??[void 0,void 0],{options:l,filtersInfo:u,filtersOrder:d}=ac({columnConfig:n,filters:s,tableConfig:r,headerContextValue:i}),{filterList:f,clearAll:p}=on({filters:s??dc,options:l,updateFilters:(e,t)=>{c&&c(n=>({...n??dc,[e]:t}))},updateAllFilters:e=>{c?.(e)},filtersInfo:u,order:d});return r.filtering?(0,sc.jsx)(ln,{clearAll:p,opened:e,items:f,chipPresentation:`legacy`,ellipsisLabel:!0,sizeOnOpen:33,paddingTop:0,paddingInline:lc,maxHeight:33,extraCss:{marginTop:0,borderInline:uc,borderTop:uc,borderTopLeftRadius:a?8:void 0,borderTopRightRadius:o?8:void 0,backgroundColor:V.white,transition:`all ${ri}s ease`,...t===`cards`&&{backgroundColor:`transparent`,borderColor:`transparent`}},chipStyle:r.filtering.chipStyle,renderGroupLabel:r.filtering.renderGroupLabel,renderChipLabel:r.filtering.renderChipLabel}):null}})))()}var mc,hc,gc;function _c(){return(_c=e((()=>{F(),_e(),a(),u(),mc=o(),hc=p(ae)`
  &.popover-root {
    padding: 0;
  }
`,gc=({opened:e,setIsOpen:t,children:n,popoverInnerCss:r,...i})=>(0,mc.jsx)(hc,{opened:e,onToggle:t,id:`popover`,flip:!0,shift:!0,offset:6,hasArrow:!1,...i,children:(0,mc.jsx)(I,{$css:r,children:n})})})))()}var vc,yc;function bc(){return(bc=e((()=>{vc=o(),yc=({render:e})=>(0,vc.jsx)(vc.Fragment,{children:e()})})))()}var xc,Sc,Cc;function wc(){return(wc=e((()=>{a(),H(),Zs(),Ws(),bc(),Rs(),xc=o(),Sc=()=>null,Cc=e=>{let{columnConfig:t,popoverIsOpen:n,setPopoverIsOpen:r,tabIndex:i,headerContextState:a}=e,{filters:o,setFilters:s,rowSize:c}=a,l=t.filtering;if(!l||!n)return null;if(l.component===`custom`)return(0,xc.jsx)(yc,{render:()=>l.customRender(e)});if(l.component===`input`){let e=l.keyInFilterState?l.keyInFilterState:t.key;return(0,xc.jsx)(Us,{size:B[c].input,autoComplete:`off`,autoFocus:!0,tabIndex:i,value:o?.[e],onChange:t=>{s?.(n=>({...n,[e]:t.target.value}))},onClick:e=>{e.stopPropagation()},onKeyDown:Ps,width:li[c]})}let u=l.keyInFilterState,d=o?.[u],f=l.filter.typeOfValue,{value:p,onChange:m}=f===`single`?{value:d,onChange:e=>{s?.(t=>({...t,[u]:e})),r(!1)}}:{value:d,onChange:e=>{s?.(t=>({...t,[u]:e}))}},h=(()=>{if(l.selectOptions.type===`constant`)return l.selectOptions.options;let e=l.selectOptions.optionsKeyInHeaderContext;return e in a?a?.[e]??[]:[]})(),g=l?.beforeList??Sc,_=l?.afterList??Sc;return(0,xc.jsx)(Xs,{tabIndex:i,size:c,mode:f,value:p,onChange:m,options:h,beforeList:(0,xc.jsx)(g,{...e}),afterList:(0,xc.jsx)(_,{...e}),listMaxHeight:l.listMaxHeight??`360px`,width:li[c]})}})))()}var Tc;function Ec(){return(Ec=e((()=>{j(),u(),Tc=p(D)`
  &:hover {
    background-color: transparent;
  }
`})))()}var Dc,Oc,kc;function Ac(){return(Ac=e((()=>{F(),P(),S(),Dc=t(a(),1),H(),it(),Ec(),Oc=o(),kc=(0,Dc.forwardRef)(({redSquare:e,...t},n)=>(0,Oc.jsxs)(Tc,{ref:n,size:`s`,view:`clear`,style:{width:16,height:16,position:`relative`},...t,children:[(0,Oc.jsx)(I,{$css:{position:`absolute`,top:-3,right:-3,width:`6px`,aspectRatio:`1`,borderRadius:`50%`,transition:lt,backgroundColor:`transparent`,transform:`scale(0)`,...e&&{backgroundColor:V.red,transform:`scale(1)`}}}),(0,Oc.jsx)(Ue,{size:`xs`,color:m.textSecondary})]}))})))()}var jc,Mc,Nc;function Pc(){return(Pc=e((()=>{v(),jc=t(a(),1),Pi(),R(),H(),Gi(),_c(),wc(),Ac(),Mc=o(),Nc=({columnConfig:e,tabIndex:t})=>{let n=In(),{filters:r,clearedFiltersValue:i}=n,a=(()=>{let t=e.filtering?.keyInFilterState;if(!t)return!1;let n=r?.[t],a=i?.[t];if(e.filtering?.component===`custom`){let t=e.filtering;return t.compareWithClearedValue?t.compareWithClearedValue(a,n):JSON.stringify(n)===JSON.stringify(a)}let o=e.filtering?.component===`input`||e.filtering?.component===`select`?e.filtering.filter:void 0;return typeof o==`object`&&o.typeOfValue===`multiple`?Array.isArray(a)?n.length===a.length&&n.sort().join()===a.sort().join():!1:n===a})(),[o,s]=(0,jc.useState)(!1);return(0,Mc.jsx)(`div`,{className:` ${a?``:U.headerCellFilterIsActive} ${U.headerCellFilterIsAvailable}`,children:(0,Mc.jsx)(Ni,{text:`Отфильтровать по данной колонке`,placement:`top`,animated:!0,target:(0,Mc.jsx)(gc,{placement:`bottom-start`,hasTail:!1,opened:o,setIsOpen:s,target:(0,Mc.jsx)(kc,{redSquare:!a}),popoverInnerCss:`
            padding: 4px;
            background-color: ${V.white};
            border-radius: 8px;
            box-shadow: ${C.shadowDownSoftS};
            `,zIndex:`9001`,children:(0,Mc.jsx)(Cc,{columnConfig:e,popoverIsOpen:o,setPopoverIsOpen:s,tabIndex:t,headerContextState:n,filterSource:`header`})})})})}})))()}function Fc({event:{currentTarget:e,target:t},scrollThreshold:n=100}){let r=t;return r.scrollTop+n>=r.scrollHeight-r.clientHeight}var Ic,Lc,Rc,zc,Bc,Vc;function Hc(){return(Hc=e((()=>{Ic=`skeletonXXXXXXXXX`,Lc=`SKELETON_CELLS_XXXXXXXXX`,Rc={[Ic]:!0},zc=(e,t)=>{let n=e?.[Lc];return n?(n.add(t),{...e,[Lc]:n}):{...e,[Lc]:new Set([t])}},Bc=e=>({...e,[Ic]:!0}),Vc=e=>{let t={...e};return delete t?.[Ic],t}})))()}var Uc,Wc;function Gc(){return(Gc=e((()=>{hr(),Uc=e=>!!e?.[cr.IS_DETAIL_PANEL_ROW],Wc=e=>!!e?.[mr.IS_HAVE]})))()}var Kc,qc,Jc,Yc,Xc;function Zc(){return(Zc=e((()=>{N(),Kc=t(a(),1),u(),R(),H(),qc=o(),Jc=p(le)(({$css:e})=>e),Yc=e=>{let t=Yn(),{rowSize:n}=In();return(0,qc.jsx)(Jc,{portal:t,listWidth:ci[n],size:B[n].input,...e})},Xc=({onClose:e,isOpen:t,portal:n,...r})=>{let i=Yn(),{rowSize:a}=In();return(0,Kc.useEffect)(()=>{if(!t)return;let r=t=>{let r=null;typeof n==`string`?r=document.getElementById(n):n&&`current`in n?r=n.current:i?.current&&(r=i.current),r&&!r.contains(t.target)&&e&&e()},a=t=>{t.key===`Escape`&&e&&e()};return document.addEventListener(`mousedown`,r),document.addEventListener(`keydown`,a),()=>{document.removeEventListener(`mousedown`,r),document.removeEventListener(`keydown`,a)}},[t,e,n,i]),(0,qc.jsx)(Jc,{listWidth:ci[a],size:B[a].input,closeOnOverlayClick:!1,...r})}})))()}var Qc,$c,el,tl,nl;function rl(){return(rl=e((()=>{Qc=t(a(),1),$c=o(),el=(0,Qc.createContext)(null),tl=()=>{let e=(0,Qc.useContext)(el);if(e===void 0)throw Error(`useRowInstrumentsCtx должен вызываться внутри контекста`);return e},nl=({children:e,value:t})=>(0,$c.jsx)(el.Provider,{value:t,children:e})})))()}var il;function al(){return(al=e((()=>{ha(),il=e=>e===ua})))()}function ol({row:e,rowIdx:t,onRowChange:n}){let r=tl(),i=In();if(!r)return null;let{items:a,dropdownProps:o}=r({row:Vr(e),rowIdx:t,onRowChange:e=>{n(Vr(e))},additional:i});if(a.length===0)return null;if(o?.useItemContentAsButtonContent&&a.length===1&&a[0]){let e=a[0],t=e.contentLeft??e.contentRight;if(t)return(0,sl.jsx)(ul,{title:e.label,onClick:t=>{o?.onItemSelect?o.onItemSelect(e,t):e.onItemSelect&&e.onItemSelect(e,t)},children:t})}return(0,sl.jsx)(Yc,{onItemSelect:(e,t)=>{e.onItemSelect&&e.onItemSelect(e,t)},items:a,...o,children:(0,sl.jsx)(ul,{...ll})})}var sl,cl,ll,ul,dl;function fl(){return(fl=e((()=>{j(),P(),a(),u(),Zc(),R(),Hr(),ha(),rl(),sl=o(),cl=p(D)({flexShrink:0}),ll={title:`Инструменты строки`,children:(0,sl.jsx)(He,{size:`xs`,color:`inherit`})},ul=({children:e,...t})=>(0,sl.jsx)(cl,{view:`secondary`,size:`xs`,...t,children:e}),dl={key:ua,name:``,width:56,minWidth:56,maxWidth:56,cellClass:`${da}`,headerCellClass:`${da} ${fa}`,summaryCellClass:`${da} ${pa}`,frozen:!0,resizable:!1,sortable:!1,renderCell(e){return(0,sl.jsx)(ol,{...e})}}})))()}var pl,ml,hl;function gl(){return(gl=e((()=>{pl={key:{value:`key`,label:`Ключ`},text:{value:`text`,label:`Текст`},keyText:{value:`keyText`,label:`Ключ и текст`},textKey:{value:`textKey`,label:`Текст и ключ`}},ml=`SERVICE_KEY_TEXT_PARENT`,pl.keyText.value,hl=Object.values(pl)})))()}var _l,vl,yl,bl,xl,Sl;function Cl(){return(Cl=e((()=>{F(),P(),S(),a(),H(),gl(),_l=o(),vl=e=>e?typeof e==`boolean`?e:e.showInControl??!0:!1,yl=(e,t)=>typeof e==`function`?e({keyText:t}):e,bl=({keyText:e,key:t,text:n})=>{let r=[];switch(e){case`key`:r.push(t);break;case`keyText`:r.push(t,n);break;case`textKey`:r.push(n,t);break;default:r.push(n)}return r},xl=(e,t)=>e.reduce((e,n)=>{if(!n.keyText)return e.push(n),e;let r={...yl(n.keyText,t),[ml]:n.key},i={...n,keyText:r},a=bl({keyText:t,key:r,text:i});return e.push(...a),e},[]),Sl=({keyText:e,onItemSelect:t,rowSize:n})=>hl.map(r=>({...r,contentLeft:(0,_l.jsx)(I,{$css:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,visibility:e===r.value?`visible`:`hidden`},children:(0,_l.jsx)(Ye,{size:n?B[n].icon:`s`,color:m.textInfo})}),...t&&{onItemSelect:()=>t(r.value)}}))})))()}var wl,Tl;function El(){return(El=e((()=>{w(),P(),a(),Zc(),Pi(),R(),Cl(),wl=o(),Tl=({keyText:e,setKeyText:t,className:n,...r})=>{let{rowSize:i}=In();return(0,wl.jsx)(Yc,{onItemSelect:e=>{t(e.value)},items:Sl({keyText:e,rowSize:i}),children:(0,wl.jsx)(Ni,{text:`Ключ текст`,animated:!0,target:(0,wl.jsx)(pe,{size:`m`,className:n,style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},...r,children:(0,wl.jsx)(Je,{color:`inherit`})})})})}})))()}var Dl,Ol;function kl(){return(kl=e((()=>{Dl=a(),Cl(),Ol=({tableConfigKeyTextBoolean:e,columnConfig:t,keyText:n})=>(0,Dl.useMemo)(()=>e?t.reduce((e,t)=>{if(t.keyText){let r={keyKey:yl(t.keyText,n).key,textKey:t.key};e.set(r.keyKey,r),e.set(r.textKey,r)}return e},new Map):new Map,[t,n,e])})))()}var Al,jl,Ml;function Nl(){return(Nl=e((()=>{Al=a(),jl=e=>{let t=`text`;return!e||typeof e==`boolean`?t:e.defaultActiveOption??t},Ml=e=>{let[t,n]=(0,Al.useState)(()=>jl(e));return{keyText:t,setKeyText:n}}})))()}function Pl(e,t){let n=0;for(;n<e.length;)t(e[n])?e.splice(n,1):n+=1;return e}function Fl(e,t,n){let r=0;for(;r<e.length;)t(e[r])?e.splice(r,1,...n):r+=1;return e}function Il(e,t,n){let r=e[t],i=e[n];r&&i&&(e[n]=r,e[t]=i)}function Ll({colsWithKeyTextMap:e,sourceKey:t,targetKey:n,orderArrayForChanging:r,keyText:i,sourceColumnOrderIndex:a,targetColumnOrderIndex:o}){let s=e.get(t),c=e.get(n);if(s||c){if(s&&!c){let{keyKey:e,textKey:n}=s,a=t===e?n:e;Pl(r,e=>e===a);let o=r.findIndex(e=>e===t);if(o===-1)return;let c=bl({keyText:i,key:e,text:n});r.splice(o,1,...c)}else if(!s&&c){let{keyKey:e,textKey:s}=c,l=a<o,u=bl({keyText:i,key:e,text:s});if(u.length<=1)return;let d=n===u[0],f=r.findIndex(e=>e===t);if(l){if(d){Il(r,f,f-1);return}return}if(!l){if(d)return;d||Il(r,f,f+1);return}}else if(s&&c){let{keyKey:e,textKey:l}=s,{keyKey:u,textKey:d}=c;if(e===u){r[a]=t,r[o]=n;return}if(i===`key`||i===`text`)return;let f=t===e?l:e;Pl(r,e=>e===f);let p=r.findIndex(e=>e===t);if(p===-1)return;let m=bl({keyText:i,key:e,text:l}),h=bl({keyText:i,key:u,text:d}),g=a<o,_=n===h[0];if(g){if(_){Il(r,p,p-1),r.splice(p-1,1,...m);return}_||r.splice(p,1,...m);return}if(!g){if(_){r.splice(p,1,...m);return}_||(Il(r,p,p+1),r.splice(p+1,1,...m))}}}}function Rl({colsWithKeyTextMap:e,keyText:t,currentId:n,borderPlacement:r,tableConfigKeyTextBoolean:i}){if(!i)return null;let a=e.get(n);if(!a||t===`key`||t===`text`)return null;let o=r===`bottom`,{keyKey:s,textKey:c}=a,l=bl({keyText:t,key:s,text:c});return o?n===l[0]?`top`:null:n===l[1]?`bottom`:null}function zl({colsWithKeyTextMap:e,draggingId:t,currentIsDraggingOver:n,currentId:r,tableConfigKeyTextBoolean:i}){if(!i||!n)return null;let a=e.get(t),o=e.get(r);if(!o||!a)return null;let{keyKey:s}=o,{keyKey:c}=a;return s!==c&&null}var Bl,Vl,Hl,Ul;function Wl(){return(Wl=e((()=>{Cl(),al(),ha(),ba(),ir(),Bl=({orderArrayForChanging:e})=>{let t=new Set(e),n=new Set;return[er,ua,_a].forEach(e=>{t.has(e)&&(t.delete(e),n.add(e))}),t.forEach(e=>{n.add(e)}),Array.from(n)},Vl=({prevOrder:e,defaultOrder:t})=>{let n=[...e],r=new Set(n),i;return t.forEach(e=>{if(!r.has(e)){let t=i===void 0?0:n.indexOf(i)+1;n.splice(t,0,e),r.add(e)}i=e}),n},Hl=({keyText:e,orderArrayForChanging:t,colsWithKeyTextMap:n})=>{let r=new Map(t.map((e,t)=>[e,t])),i={},a={},o={},s={};t.forEach(c=>{let l=n.get(c);if(!l)return;let{keyKey:u,textKey:d}=l,f=`${u}${d}`;if(i[f]||a[f]||o[f]||s[f])return;let p=r.get(u),m=r.get(d);if(typeof p!=`number`||typeof m!=`number`){let n=p??m;if(n===void 0)return;let r=t[n],a=bl({keyText:e,key:u,text:d});i[f]=e=>{let t=e.findIndex(e=>e===r);e.splice(t,1,...a)};return}let h=bl({keyText:e,key:u,text:d});if(e===`key`||e===`text`){let t=e===`key`?d:u,n=e===`key`?u:d;a[f]=e=>{Pl(e,e=>e===n),Fl(e,e=>e===t,[n])};return}let g=Math.min(p,m),_=Math.max(p,m),v=[t[g],t[_]],y=h.every((e,t)=>e===v[t]);if(_-g<=1){if(y)return;let e=t[g],n=t[_];o[f]=t=>{t[g]=n,t[_]=e};return}let b=t[_],x=t[g];s[f]=e=>{let t=e.findIndex(e=>e===b),n=e.findIndex(e=>e===x);t!==void 0&&n!==void 0&&(y?e.splice(n+1,0,e.splice(t,1)[0]):e.splice(n,0,e.splice(t,1)[0]))}}),Object.values(i).forEach(e=>{e(t)}),Object.values(a).forEach(e=>{e(t)}),Object.values(o).forEach(e=>{e(t)}),Object.values(s).forEach(e=>{e(t)})},Ul=({columnConfig:e,tableConfigDefaultOrder:t,selectingRowsIsActive:n,rowsGroupingIsActive:r,showRowInstruments:i,colsWithKeyTextMap:a,keyText:o})=>{let s=[];return n&&s.push(er),i&&s.push(ua),r&&s.push(_a),t&&t.forEach(t=>{t===`checkbox-row`||il(t)||t===`_group-col`||(e.find(e=>e.key===t)||a.has(t))&&s.push(t)}),e.forEach(e=>{let t=o===`key`?a.get(e.key):void 0;(t?s.includes(t.keyKey)||s.includes(t.textKey):s.includes(e.key))||s.push(e.key)}),Hl({keyText:o,orderArrayForChanging:s,colsWithKeyTextMap:a}),Bl({orderArrayForChanging:s})}})))()}var Gl,Kl;function ql(){return(ql=e((()=>{al(),Wl(),Gl=(e,t,n)=>{let r=[...e];return r.splice(t,n),r},Kl=({sourceKey:e,targetKey:t,reorderIsActive:n,setColumnsOrder:r,onReorderingHeader:i,tableConfigKeyTextBoolean:a,keyText:o,colsWithKeyTextMap:s})=>{n&&(il(e)||il(t)||r(n=>{let r=n.findIndex(t=>t===e),c=n.findIndex(e=>e===t),l=Gl(n,r,1);return l.splice(c,0,e),a&&Ll({keyText:o,sourceKey:e,targetKey:t,colsWithKeyTextMap:s,sourceColumnOrderIndex:r,targetColumnOrderIndex:c,orderArrayForChanging:l}),i&&i({newOrder:l,sourceKey:e,targetKey:t}),l}))}})))()}var Jl;function Yl(){return(Yl=e((()=>{F(),j(),Xt(),S(),u(),p(I)({height:`40px`,display:`flex`,alignItems:`center`,paddingInline:`8px`,marginBottom:`12px`}),Jl=p(I)({height:`112px`,marginInline:`-16px`,paddingInline:`16px`,marginBottom:`14px`,display:`flex`,alignItems:`center`,flexWrap:`wrap`,gap:`8px`}),p(Qt)`
  && .input-wrapper {
    height: 100%;
    max-height: 40px;
    padding-block: 12px;
    padding-inline: 10px;
    border-radius: 8px;
    background: ${()=>m.surfaceTransparentPrimary};
  }
`,p(D)`
  background-color: transparent;
  height: 100%;
  width: 24px !important;
  color: ${()=>m.textSecondary};
  &:hover {
    background-color: transparent;
    color: ${()=>m.textSecondary};
  }
`})))()}var Xl,Zl;function Ql(){return(Ql=e((()=>{F(),T(),un(),P(),S(),a(),Yl(),Xl=o(),Zl=({clearLocalPinned:e,disabledClearPinnedButton:t,resetToDefaultOrder:n,disableResetToDefaultOrderButton:r,allColumnsIsVisible:i,allColumnsVisibilityChanger:a,columnsControlConfig:o})=>(0,Xl.jsxs)(Jl,{children:[o.pinning&&(0,Xl.jsx)(me,{view:`secondary`,size:`xs`,contentLeft:(0,Xl.jsx)(Be,{color:`inherit`,size:`xs`}),onClick:e,disabled:t,children:`Открепить все`}),(o.reorderingAside||o.reorderingHeader)&&(0,Xl.jsx)(me,{view:`secondary`,size:`xs`,contentLeft:(0,Xl.jsx)(Re,{color:`inherit`,size:`xs`}),onClick:n,disabled:r,children:`Сбросить порядок`}),o.hiding&&(0,Xl.jsx)(I,{$css:{width:`100%`,padding:`10px 12px`,backgroundColor:m.surfaceTransparentPrimary,borderRadius:`8px`},children:(0,Xl.jsx)(dn,{label:`Включить все столбцы`,checked:i,onChange:a,size:`s`,toggleSize:`s`})})]})})))()}var $l,eu;function tu(){return(tu=e((()=>{F(),P(),S(),a(),$l=o(),eu=({onMouseEnter:e,onMouseLeave:t,itemIsDragging:n,itemIsHovered:r})=>(0,$l.jsx)(I,{className:`drag-button`,onMouseEnter:e,onMouseLeave:t,$css:{mr:`8px`,display:`inline`,height:`24px`,...n?{color:m.textSecondary,pointerEvents:`none`}:{color:m.textTertiary,...r&&{color:m.textSecondary}}},children:(0,$l.jsx)(Xe,{color:`inherit`})})})))()}var nu,ru;function iu(){return(iu=e((()=>{F(),S(),u(),it(),nu=p(I)(e=>({overflowY:`auto`,marginBottom:`16px`,paddingRight:e.$hasScroll?`8px`:`0`,flexGrow:1,minHeight:`40px`,"& .drag-button":{cursor:`grabbing`},".drag-item":{marginTop:`8px`,"&:first-of-type":{marginTop:`0px`}},"&, & *":{transition:`margin ${ot} ease-in-out`},...e.$isEmptySearch?{display:`flex`,flexDirection:`column`,justifyContent:`center`}:{}})),ru=p(I)(({$isOvered:e,$borderPlacement:t,draggable:n})=>({display:`flex`,alignItems:`center`,paddingInline:`12px`,paddingBlock:`8px`,height:`40px`,borderRadius:`8px`,backgroundColor:m.surfaceTransparentPrimary,...n&&{cursor:`grab`,"&:active":{cursor:`grabbing`},position:`relative`,"&&":{...e&&{...t===`top`?{marginTop:`10px !important`,"&::after":{content:`''`,position:`absolute`,top:`-6px`,left:`0px`,width:`100%`,backgroundColor:m.outlineAccent,height:`2px`,borderRadius:`12px 12px 2px 2px`}}:{marginBottom:`6px`,"&::after":{content:`''`,position:`absolute`,bottom:`-4px`,left:`0px`,width:`100%`,backgroundColor:m.outlineAccent,height:`2px`,borderRadius:`12px 12px 2px 2px`}}}}}}))})))()}var au,ou;function su(){return(su=e((()=>{au=a(),ou=({columnsOrder:e,onColumnsReorder:t,setDroppedAsHovered:n})=>{let[r,i]=(0,au.useState)(``),[a,o]=(0,au.useState)(``),[s,c]=(0,au.useState)(`bottom`),l=e=>i(e);return{draggingId:r,draggingOverId:a,borderPlacement:s,handleDragStart:e=>{e.dataTransfer.dropEffect=`move`,o(``),l(e.target?.id??``)},handleDragEnd:()=>l(``),handleDragOver:t=>{t.preventDefault(),t.dataTransfer.dropEffect=`move`;let{id:n}=t.target;if(n&&n!==a&&o(n??``),r&&a){let t=new Map(e.map((e,t)=>[e,t])),n=(t.get(r)??0)<(t.get(a)??0)?`bottom`:`top`;n&&n!==s&&c(n)}},handleDrop:e=>{e.preventDefault(),r&&a&&r!==a&&t(r,a),n(r),l(``),o(``)}}}})))()}var cu,lu,uu;function du(){return(du=e((()=>{cu=a(),lu=`$$dropped:1:`,uu=()=>{let[e,t]=(0,cu.useState)(``),n=e=>{t(t=>t.startsWith(lu)?t.split(`:`)[2]??``:e)};return{hoveredId:e,setDroppedAsHovered:n=>{e&&t(`${lu}${n}`)},onDragIconHoverStart:(t,r)=>{!r&&t!==e&&n(t)},onDragIconHoverEnd:(t,r)=>{!r&&e&&n(``)}}}})))()}var fu,pu;function mu(){return(mu=e((()=>{Cl(),fu=({columnsControlConfig:e,key:t,isHiddenColumn:n,isPinnedColumn:r,columnsConfigMap:i,isKeyText:a,keyText:o,tableConfigKeyTextBoolean:s})=>{let c=e?.columnsLabel?.[t];if(c)return typeof c==`function`?c(n,r):c;let l=i.get(t);if(s&&a){let{keyKey:e,textKey:n}=a;if(t===e){let e=n,t=i.get(e)?.keyText;t&&(l=yl(t,o))}}let u=l?.name,d=l?.nameAsString;return typeof u==`string`&&u||typeof d==`string`&&d||t},pu=(e,{currentKey:t,colsWithKeyTextMap:n,tableConfigKeyTextBoolean:r})=>{if(!r)return null;let i=n.get(t);if(!i)return null;let{keyKey:a,textKey:o}=i;return e.has(a)||e.has(o)?!0:null}})))()}var hu,gu,_u;function vu(){return(vu=e((()=>{F(),j(),un(),Vt(),P(),mn(),S(),wt(),hu=t(a(),1),Wl(),al(),ba(),ir(),Jr(),tu(),iu(),su(),du(),mu(),gu=o(),_u=({searchQuery:e=``,columnsOrder:t,onColumnsReorder:n,setPinnedCols:r,setHiddenCols:i,columnConfig:a,columnsControlConfig:o,colsWithKeyTextMap:s,keyText:c,tableConfigKeyTextBoolean:l,disablePinningSet:u,disableHidingSet:d,pinnedColsSet:f,hiddenColsSet:p})=>{let h=(0,hu.useRef)(null),g=(0,hu.useMemo)(()=>t.filter(e=>e!==`checkbox-row`&&e!==`_group-col`&&!il(e)),[t]),{hoveredId:_,setDroppedAsHovered:v,onDragIconHoverStart:y,onDragIconHoverEnd:b}=uu(),{draggingId:x,draggingOverId:S,borderPlacement:C,handleDragStart:w,handleDragEnd:T,handleDragOver:E,handleDrop:O}=ou({columnsOrder:g,onColumnsReorder:n,setDroppedAsHovered:v}),k=(0,hu.useMemo)(()=>new Map(a.map(e=>[e.key,e])),[a]),ee=St(h,`vertical`),A=typeof ee==`boolean`?ee:ee.vertical,j=!!o.reorderingAside,te=!!o.pinning,ne=!!o.hiding,re=(0,hu.useMemo)(()=>e?g.filter(t=>{let n=s.get(t),r=fu({columnsControlConfig:o,columnsConfigMap:k,isHiddenColumn:p.has(t),isPinnedColumn:f.has(t),key:t,isKeyText:n,keyText:c,tableConfigKeyTextBoolean:l});return String(r).toLowerCase().includes(e.toLowerCase())}):g,[g,e,s,o,k,p,f,c,l]),ie=!!(re.length===0&&e);return(0,gu.jsxs)(nu,{onDrop:O,onDragOver:E,ref:h,$hasScroll:A,$isEmptySearch:ie,children:[ie&&(0,gu.jsx)(hn,{icon:(0,gu.jsx)(we,{size:`m`})}),re.map(e=>{let t=p.has(e),n=f.has(e),a=d.has(e),h=u.has(e),g=s.get(e),v=fu({columnsControlConfig:o,columnsConfigMap:k,isHiddenColumn:t,isPinnedColumn:n,key:e,isKeyText:g,keyText:c,tableConfigKeyTextBoolean:l}),E=()=>{te&&r(n?t=>t.filter(t=>g?t!==g.keyKey&&t!==g.textKey:t!==e):t=>g?[...t,g.keyKey,g.textKey]:[...t,e])},O=()=>{ne&&i(t?t=>t.filter(t=>g?t!==g.keyKey&&t!==g.textKey:t!==e):t=>g?[...t,g.keyKey,g.textKey]:[...t,e])},ee=Rl({keyText:c,colsWithKeyTextMap:s,currentId:e,borderPlacement:C,tableConfigKeyTextBoolean:l}),A=S===e,re=zl({colsWithKeyTextMap:s,draggingId:x,currentId:e,currentIsDraggingOver:A,tableConfigKeyTextBoolean:l}),ie=pu(d,{colsWithKeyTextMap:s,currentKey:e,tableConfigKeyTextBoolean:l}),ae=pu(u,{colsWithKeyTextMap:s,currentKey:e,tableConfigKeyTextBoolean:l});return(0,gu.jsxs)(ru,{className:`drag-item`,id:e,...j&&{draggable:!0,onDragStart:w,onDragEnd:T,$isOvered:re??A,$borderPlacement:ee??C,title:`Перетащить колонку`},children:[j&&(0,gu.jsx)(eu,{itemIsDragging:x===e,itemIsHovered:_===e,onMouseEnter:()=>y(e,x),onMouseLeave:()=>b(e,x)}),te&&(0,gu.jsx)(D,{disabled:ae??h,id:`pin-column-btn`,title:n?`Открепить`:`Закрепить`,size:`s`,view:`clear`,style:{flexShrink:0},onClick:t=>{E(),o?.pinDomMetadata?.onClick?.(t,{action:n?qr.UNPIN_COLUMN:qr.PIN_COLUMN,columnKey:e,enabled:!n})},className:o?.pinDomMetadata?.className,...o?.pinDomMetadata?.dataAttributes,children:n?(0,gu.jsx)(Ze,{color:m.textSecondary}):(0,gu.jsx)(Be,{color:m.textSecondary})}),(0,gu.jsx)(I,{$css:{flex:1,minWidth:0},children:(0,gu.jsx)(Ut,{variant:`BodyS`,tooltipText:v,children:v})}),ne&&(0,gu.jsx)(I,{title:t?`Показать`:`Скрыть`,$css:{marginLeft:`auto`,flexShrink:0},className:o?.switchDomMetadata?.className,...o?.switchDomMetadata?.dataAttributes,children:(0,gu.jsx)(dn,{checked:!t,disabled:ie??a,onChange:n=>{O(),o?.switchDomMetadata?.onClick?.(n,{action:t?qr.SHOW_COLUMN:qr.HIDE_COLUMN,columnKey:e,enabled:t})},toggleSize:`s`})})]},e)})]})}})))()}var yu,bu;function xu(){return(xu=e((()=>{yu=(e,t)=>[...e].sort().join()===[...t].sort().join(),bu=(e,t)=>({...!yu(e.pinned,t.pinned)&&{pinned:`pinned`},...e.order.join()!==t.order.join()&&{order:`order`},...!yu(e.hidden,t.hidden)&&{hidden:`hidden`}})})))()}var Su,Cu;function wu(){return(wu=e((()=>{F(),T(),a(),Su=o(),Cu=({confirmAllLocalChanging:e,resetAllLocalChanging:t})=>(0,Su.jsxs)(I,{$css:{height:`32px`,marginTop:`auto`,display:`flex`,justifyContent:`end`,gap:`8px`},children:[(0,Su.jsx)(me,{size:`xs`,view:`secondary`,onClick:t,children:`Отменить`}),(0,Su.jsx)(me,{size:`xs`,view:`accent`,onClick:e,children:`Применить`})]})})))()}var G,Tu,Eu,Du,Ou;function ku(){return(ku=e((()=>{F(),P(),_n(),G=t(a(),1),ql(),ha(),ba(),ir(),Ql(),vu(),mu(),xu(),wu(),Tu=o(),Eu=new Set([ua,er,_a]),Du=e=>e.filter(e=>!Eu.has(e)),Ou=({onClose:e,columnsOrder:t,getDefaultColumnsOrder:n,setColumnsOrder:r,pinnedCols:i,setPinnedCols:a,hiddenCols:o,setHiddenCols:s,columnConfig:c,columnsControlConfig:l,colsWithKeyTextMap:u,keyText:d,tableConfigKeyTextBoolean:f})=>{let p=l.applyMode===`instant`,[m,h]=(0,G.useState)(t),[g,_]=(0,G.useState)(i),[v,y]=(0,G.useState)(o),[b,x]=(0,G.useState)(``),S=(0,G.useRef)(!1),C=(0,G.useCallback)(e=>t=>{S.current=!0,e(t)},[]),w=p?t:m,T=p?i:g,E=p?o:v,D=(0,G.useMemo)(()=>p?C(r):h,[p,C,r]),O=(0,G.useMemo)(()=>p?C(a):_,[p,C,a]),k=(0,G.useMemo)(()=>p?C(s):y,[p,C,s]),ee=(0,G.useRef)({order:t,pinned:i,hidden:o});(0,G.useEffect)(()=>{let e=ee.current,n={order:t,pinned:i,hidden:o};if(ee.current=n,!p||!S.current)return;S.current=!1;let c=bu(e,n);Object.keys(c).length!==0&&l.onConfirm?.({order:Du(n.order),pinned:Du(n.pinned),hidden:Du(n.hidden),changed:c},{setColumnsOrder:r,setHiddenCols:s,setPinnedCols:a})},[t,i,o,p]);let A=Object.keys(c).length>=10,j=(0,G.useCallback)(e=>{x(e.target.value.toLowerCase())},[]),te=(0,G.useCallback)(()=>{x(``)},[]),ne=(0,G.useMemo)(()=>{let e=Eu;return n().filter(t=>!e.has(t)).join()===w.filter(t=>!e.has(t)).join()},[w]),re=(0,G.useCallback)((e,t)=>Kl({sourceKey:e,targetKey:t,reorderIsActive:!0,setColumnsOrder:D,keyText:d,tableConfigKeyTextBoolean:f,colsWithKeyTextMap:u}),[u,d,f,D]),ie={confirmAllLocalChanging(){if(r(w),a(T),s(E),l?.onConfirm){let e=bu({order:t,pinned:i,hidden:o},{order:w,pinned:T,hidden:E});l.onConfirm({order:Du(w),pinned:Du(T),hidden:Du(E),changed:e},{setColumnsOrder:r,setHiddenCols:s,setPinnedCols:a})}e()},resetAllLocalChanging(){D(t),O(i),k(o),e()}},ae=(0,G.useMemo)(()=>new Set(E),[E]),oe=new Set(l.disableHiding??[]),se=w.filter(e=>!Eu.has(e)&&!(pu(oe,{colsWithKeyTextMap:u,currentKey:e,tableConfigKeyTextBoolean:f})??oe.has(e))),M=se.every(e=>!ae.has(e)),ce={allColumnsIsVisible:M,allColumnsVisibilityChanger:()=>{k(e=>{if(M){let t=[...e,...se];return Array.from(new Set(t))}let t=new Set(se);return e.filter(e=>!t.has(e))})}},le=(0,G.useMemo)(()=>new Set(T),[T]),N=new Set(l.disablePinning??[]),ue=new Set(l.disablePinning??[]),de=w.filter(e=>{let t=ue.has(e),n=N.has(e);return t&&n}),fe=T.length===de.length;return(0,G.useEffect)(()=>{h(t)},[t]),(0,G.useEffect)(()=>{_(i)},[i]),(0,G.useEffect)(()=>{y(o)},[o]),(0,Tu.jsxs)(Tu.Fragment,{children:[A&&(0,Tu.jsx)(I,{$css:{marginBottom:`12px`},children:(0,Tu.jsx)(gn,{placeholder:`Поиск`,value:b,onChange:j,contentLeft:(0,Tu.jsx)(`span`,{style:{marginRight:`2px`},children:(0,Tu.jsx)(Fe,{})}),contentRight:b?(0,Tu.jsx)(vn,{onClick:te,"aria-label":`Очистить поиск`,children:(0,Tu.jsx)(Le,{})}):void 0,clear:!0})}),(0,Tu.jsx)(Zl,{disabledClearPinnedButton:fe,columnsControlConfig:l,clearLocalPinned:()=>O(e=>e.filter(e=>pu(N,{colsWithKeyTextMap:u,currentKey:e,tableConfigKeyTextBoolean:f})??N.has(e))),resetToDefaultOrder:()=>D(n()),disableResetToDefaultOrderButton:ne,...ce}),(0,Tu.jsx)(_u,{searchQuery:b,columnsOrder:w,onColumnsReorder:re,setPinnedCols:O,setHiddenCols:k,columnConfig:c,columnsControlConfig:l,colsWithKeyTextMap:u,keyText:d,tableConfigKeyTextBoolean:f,disableHidingSet:oe,disablePinningSet:N,pinnedColsSet:le,hiddenColsSet:ae}),!p&&(0,Tu.jsx)(Cu,{...ie})]})}})))()}var Au,ju;function Mu(){return(Mu=e((()=>{F(),a(),ku(),Au=o(),ju=({opened:e,onClose:t,...n})=>(0,Au.jsx)(I,{$css:{display:`flex`,flexDirection:`column`,height:`100%`,overflow:`hidden`},children:(0,Au.jsx)(Ou,{...n,onClose:t,opened:e})})})))()}var Nu,Pu;function Fu(){return(Fu=e((()=>{Nu=a(),Pu=({tableConfigColumnsControl:e,tableConfigKeyTextBoolean:t,colsWithKeyTextMap:n,columnsGroupingIsActive:r})=>{let i=!!e?.enable,a={enable:i,reorderingAside:i,reorderingHeader:i,pinning:i&&!r,hiding:i,...e},o=i&&(a.hiding||a.pinning||a.reorderingAside),s=i&&!!a.reorderingHeader,c=i&&!!(a.reorderingHeader||a.reorderingAside),[l,u]=(0,Nu.useState)(()=>(a.pinning&&e?.pinnedDefault||[]).reduce((e,r)=>{if(t){let t=n.get(r);if(t)return e.push(...Object.values(t)),e}return e.push(r),e},[])),[d,f]=(0,Nu.useState)(()=>(a.hiding&&e?.hiddenDefault||[]).reduce((e,r)=>{if(t){let t=n.get(r);if(t)return e.push(...Object.values(t)),e}return e.push(r),e},[])),[p,m]=(0,Nu.useState)(!1);return{columnsControlEnable:i,columnsControlConfig:a,columnsControlInControlBlockBoolean:o,reorderInHeaderIsActive:s,reorderIsActive:c,pinnedCols:l,setPinnedCols:u,hiddenCols:d,setHiddenCols:f,openControlModal:p,setOpenControlModal:m,colsWithKeyTextMap:n}}})))()}function Iu(e){return e.children===void 0}function Lu(e){if(!e.length)return e;let t=[];return e.forEach(e=>{Ru(e,t)}),t}var Ru,zu;function Bu(){return(Bu=e((()=>{Ru=(e,t)=>{Iu(e)?t.push({...e}):e.children.forEach(e=>{Ru(e,t)})},zu=(e,t,n,r,i)=>Array.prototype.concat.apply(e?.map(e=>{let t=r||1,n=i||null;return{...e,level:t,parent:n}}),e?.map(e=>zu(t(e)||[],t,n,(r||1)+1,n(e)??null)))})))()}var Vu,Hu;function Uu(){return(Uu=e((()=>{al(),ba(),ir(),Bu(),Vu=(e,t,n)=>{if(il(e.key)||e.key===`checkbox-row`||e.key===`_group-col`)return e;let r=t.get(e.key);if(!r)return e;let i=null,a=e=>{let r=Iu(e)?n.get(e.key)??e:e;if(i=i?{...e,children:[i]}:r,!e.parent)return;let{parent:o}=e,s=t.get(o.key);s&&a(s)};return a(r),i},Hu=e=>{e.forEach((e,t,n)=>{if(t>=n.length-1)return;let r=t+1;for(;;){let e=n[t],i=n[r],a=e.key===i?.key;if(r>n.length-1||!a)return;let o={...e,...i,children:[...e?.children??[],...i?.children??[]]};o.children.length>0&&Hu(o.children),n[t]=o,n.splice(r,1)}})}})))()}var Wu,Gu;function Ku(){return(Ku=e((()=>{Wu=a(),Cl(),Uu(),Bu(),Gu=(e,t,n)=>(0,Wu.useMemo)(()=>{if(!n)return{columnsWithParentGroups:e};let r=new Map(t.reduce((e,t)=>{if(e.push([t.key,t]),Iu(t)&&t.keyText){let n=yl(t.keyText,`key`),r={...n,...t.parent&&{parent:t.parent}};e.push([n.key,r])}return e},[])),i=new Map(e.map(e=>[e.key,e])),a=e.map(e=>Vu(e,r,i));return Hu(a),{columnsWithParentGroups:a}},[t,n,e])})))()}var qu,Ju;function Yu(){return(Yu=e((()=>{qu=a(),Bu(),Ju=e=>(0,qu.useMemo)(()=>{let t=Lu(e),n=zu(e,e=>e?.children,e=>e);return{columnConfig:t,allColsFlattened:n,columnsGroupingIsActive:t.length>0&&t.length!==n.length}},[e])})))()}var Xu,Zu,Qu;function $u(){return($u=e((()=>{Xu=a(),Zu=e=>typeof e!=`boolean`&&e?.state!==void 0,Qu=e=>{let t=typeof e!=`boolean`,n=(0,Xu.useState)((t&&e?.defaultOpened)??!1),r=t?e?.portal??document.body:document.body;return{state:Zu(e)?e.state:n,fullScreenPortal:r}}})))()}var ed,td;function nd(){return(nd=e((()=>{ed=a(),Hc(),td=({tableConfig:e,rows:t})=>{let{infinityScroll:n}=e,r=!!n,{onTrigger:i,hasMore:a=!0,scrollThreshold:o=100,isLoading:s=!1}=n??{},c=r&&a&&!!i;return{infinityScrollHandler:(0,ed.useCallback)(e=>{c&&Fc({event:e,scrollThreshold:o})&&!s&&i(t)},[c,s,i,t,o]),infinityScrollActiveInConfig:r,isHaveActiveInfinityScroll:c,infinityScrollHasMore:a}}})))()}var rd,id;function ad(){return(ad=e((()=>{F(),j(),P(),a(),Or(),rd=o(),id=({handleExpandRowDetail:e,row:t,className:n})=>{let r=Er(t,`closed`),i=Er(t,`opened`),{onClick:a,...o}=Dr(t)??{};return(0,rd.jsx)(I,{className:n,$css:{display:`inline-block`,paddingLeft:`8px`},children:(0,rd.jsx)(D,{size:`s`,view:`clear`,onClick:n=>{e?.(t),a&&a(n)},...o,children:_r(t)?i??(0,rd.jsx)(Ee,{color:`inherit`}):r??(0,rd.jsx)(Oe,{color:`inherit`})})})}})))()}var od,sd;function cd(){return(cd=e((()=>{od=a(),hr(),sd=({rows:e,tableConfigRowDetail:t})=>{let[n,r]=(0,od.useState)(()=>new Set),i=!!t;return{rowDetailContextValue:(0,od.useMemo)(()=>({handleExpandRowDetail:e=>{if(!i)return;let{rowKeyGetter:n}=t,a=n(e);r(e=>{let t=new Set(e);return t.has(a)?t.delete(a):t.add(a),t})},expandButtonColumnKey:t?.expandButtonColumnKey}),[i]),rowsWithExpDetails:(0,od.useMemo)(()=>{if(!i)return e;let{rowKeyGetter:r,isRowWithDetail:a,renderRowDetail:o,icons:s}=t;return e.reduce((e,t)=>{let i=a(t),c=r(t),l=i&&n.has(c);return e.push({...t,...i&&{[z.IS_HAVE]:i,[z.IS_HAVE_EXPANDED]:l,...!!s?.closed&&{[z.EXPAND_ICON_CLOSED]:s.closed},...!!s?.opened&&{[z.EXPAND_ICON_OPENED]:s.opened},...!!s?.iconButtonProps&&{[z.EXPAND_ICON_BUTTON_PROPS]:s.iconButtonProps}}}),l&&e.push({[z.IS_DETAIL_PANEL_ROW]:!0,[z.ROW_DATA]:t,[z.ROW_DETAIL_RENDER]:o}),e},[])},[e,i,n]),rowDetailIsActiveInConfig:i}}})))()}var ld,ud,dd,fd,pd;function md(){return(md=e((()=>{ld=t(a(),1),ud=o(),dd=(0,ld.createContext)(null),fd=({children:e,value:t})=>(0,ud.jsx)(dd.Provider,{value:t,children:e}),pd=()=>{let e=(0,ld.useContext)(dd);if(!e)throw Error(`useSelectingCheckBoxCellContext must be used within DataGrid cells`);return e}})))()}var hd,gd,_d,vd,yd,bd,xd;function Sd(){return(Sd=e((()=>{P(),H(),hd=Object.keys(B),gd=e=>!e||!e.showInControl?!1:!e?.available||e?.available?.length>1,_d=e=>{let t=e?.default,n=e?.available,r=n?.[0],i=!!r;return!t&&!n?`big`:t&&!n?t:!t&&n?i?n.find(e=>e===`big`)??r:`big`:t&&n&&!i?t:t&&n&&i?n.some(e=>e===t)?t:n.find(e=>e===`big`)??r:`big`},vd=(e,t)=>{let n=t?.available??hd,r=n?.[0];if(r){let t=n.findIndex(t=>t===e);return t===n.length-1?r:n[t+1]??r}return e},yd={small:{icon:nt,tooltip:`Размер строки - минимальный`},medium:{icon:ke,tooltip:`Размер строки - средний`},big:{icon:Pe,tooltip:`Размер строки - максимальный`}},bd=e=>yd[e].icon,xd=e=>yd[e].tooltip})))()}function Cd({tableConfig:e={},rows:t}){let n=e.selecting?.showState,r=(0,wd.useState)(!!e.selecting&&(e.selecting?.showDefault??!0)),[i,a]=n??r,[o,s]=(0,wd.useState)(!0),[c,l]=(0,wd.useState)(!0),[u,d]=e.selecting?.state??[];return{selectingRowsIsActive:i,setSelectingRowsIsActive:a,selectedRows:u,setSelectedRows:d,selectingRowConfig:(0,wd.useMemo)(()=>{let{state:t,selectingRules:n,...r}=e.selecting??{};return{selectingRules:Za(n),selectingRowsIsActive:i,...r}},[i,e.selecting]),flattenedRowsArrAndMap:(0,wd.useMemo)(()=>{let n=e.selecting?.rowKeyGetter;if(!i||!e.selecting||!n)return null;let r=Ya(t,e=>e?.[Ar],e=>e);return{flattenedRows:r,flattenedRowsMap:new Map(r.map(e=>[n(e),e]))}},[t,i]),isSelectingRowLabelVisible:o,setIsSelectingRowLabelVisible:s,isSelectingRowCounterVisible:c,setIsSelectingRowCounterVisible:l,controlBlock:{domMetadata:{className:e.selecting?.controlBlock?.domMetadata?.className,dataAttributes:e.selecting?.controlBlock?.domMetadata?.dataAttributes}},sidebar:{domMetadata:{className:e.selecting?.sidebar?.domMetadata?.className,dataAttributes:e.selecting?.sidebar?.domMetadata?.dataAttributes}}}}var wd;function Td(){return(Td=e((()=>{wd=a(),Mr(),Qa()})))()}var Ed;function Dd(){return(Dd=e((()=>{j(),u(),Ed=p(D)`
  &:hover {
    background-color: transparent;
  }
`})))()}var Od,kd;function Ad(){return(Ad=e((()=>{P(),S(),a(),Pi(),Dd(),Od=o(),kd=({columnKey:e,columnSorted:t,setSortState:n})=>{let r=t?.direction===`ASC`&&Ne||t?.direction===`DESC`&&ze||rt;return(0,Od.jsx)(Ni,{text:`Отсортировать по данной колонке`,placement:`top`,animated:!0,target:(0,Od.jsx)(Ed,{size:`s`,view:`clear`,style:{width:16,height:16},onClick:()=>{let r=t?.direction===void 0&&`ASC`||t?.direction===`ASC`&&`DESC`||void 0;n?.(r?[{columnKey:e,direction:r}]:[])},children:(0,Od.jsx)(r,{color:m.textSecondary,size:`xs`})})})}})))()}var jd,Md,Nd,Pd,Fd,Id,Ld;function Rd(){return(Rd=e((()=>{jd=`ru`,Md={numeric:!0,sensitivity:`base`},Nd=e=>String(e??``).trim()===``,Pd=e=>String(e??``).trim(),Fd=e=>{let t=String(e??``).trim();if(!t)return null;let n=t.replace(/\s/g,``).replace(`,`,`.`),r=Number(n);return Number.isFinite(r)?r:null},Id=e=>(t,n)=>{let r=Pd(t[e]),i=Pd(n[e]);return!r&&!i?0:r?i?r.localeCompare(i,jd,Md):-1:1},Ld=e=>(t,n)=>{let r=Fd(t[e]),i=Fd(n[e]);return r===null&&i===null?0:r===null?1:i===null?-1:r-i}})))()}var zd,Bd;function Vd(){return(Vd=e((()=>{zd=a(),Rd(),Bd=({rows:e,columns:t,tableConfig:n,infinityScrollActiveInConfig:r,paginationActiveInConfig:i})=>{let[a,o]=n.sorting?.state??[],[s,c]=(0,zd.useState)(!1),l=!!n.sorting,u=!!n.sorting?.manualSorting;return{sortColumns:a,setSortColumns:o,sortedRows:(0,zd.useMemo)(()=>{if(!l||u||r||i||!a||a.length===0)return e;let n=t.filter(e=>!!e.sortingType);return n.length===0?e:[...e].sort((e,t)=>{for(let r of a){let i=n.find(e=>e.key===r.columnKey);if(!i||!i.sortingType)return 0;let a=(i.sortingType===`stringSort`?Id(r.columnKey):i.sortingType===`numberSort`?Ld(r.columnKey):i.sortingType)(e,t);if(a!==0){let n=i.sortingType===`stringSort`||i.sortingType===`numberSort`,o=Nd(e[r.columnKey])||Nd(t[r.columnKey]);return n&&o||r.direction===`ASC`?a:-a}}return 0})},[t,e,a,u,r,i,l]),sortIsVisible:s,setSortIsVisible:c}}})))()}var Hd,Ud;function Wd(){return(Wd=e((()=>{Hd=a(),Ud=(e,t={})=>{let{scrollThreshold:n=5}=t,r=(0,Hd.useRef)(null);return(0,Hd.useEffect)(()=>{e.isOpen&&(r.current=null)},[e.isOpen]),(0,Hd.useCallback)(t=>{if(!e.isOpen)return;let{scrollTop:i}=t.currentTarget;r.current===null||Math.abs(r.current-i)>n&&e.close(),r.current=i},[e,n])}})))()}var Gd,Kd;function qd(){return(qd=e((()=>{Gd=a(),Wl(),ql(),Kd=({columns:e,reorderIsActive:t,tableConfigColumnsControl:n,columnConfig:r,selectingRowsIsActive:i,rowsGroupingIsActive:a,showRowInstruments:o,tableConfigKeyTextBoolean:s,keyText:c,colsWithKeyTextMap:l})=>{let u=n?.orderDefault,[d,f]=(0,Gd.useState)(()=>t?Ul({columnConfig:r,tableConfigDefaultOrder:u,selectingRowsIsActive:i,colsWithKeyTextMap:l,keyText:c,rowsGroupingIsActive:a,showRowInstruments:o}):[]),p=()=>Ul({columnConfig:r,tableConfigDefaultOrder:u,selectingRowsIsActive:i,rowsGroupingIsActive:a,colsWithKeyTextMap:l,keyText:c,showRowInstruments:o});return(0,Gd.useEffect)(()=>{f(e=>{let t=p(),n=new Set(t),r=e.filter(e=>n.has(e)),i=Vl({prevOrder:r,defaultOrder:t});return Hl({keyText:c,orderArrayForChanging:i,colsWithKeyTextMap:l}),Bl({orderArrayForChanging:i})})},[e]),{reorderedColumns:(0,Gd.useMemo)(()=>{if(!t)return e;let n=new Map(e.map(e=>[e.key,e]));return d.reduce((e,t)=>{let r=n.get(t);return r&&e.push(r),e},[])},[d,t]),colsWithKeyTextMap:l,columnsOrder:d,setColumnsOrder:f,onColumnsReorder:(0,Gd.useCallback)((e,r)=>{Kl({sourceKey:e,targetKey:r,reorderIsActive:t,setColumnsOrder:f,onReorderingHeader:n?.onReorderingHeader,tableConfigKeyTextBoolean:s,keyText:c,colsWithKeyTextMap:l})},[l,c,t,n?.onReorderingHeader,s]),getDefaultColumnsOrder:p}}})))()}function Jd({tabIndex:e,expanded:t,onCellExpand:n,className:r}){return(0,Yd.jsx)(Xd,{className:r,onClick:n,onKeyDown:e=>{(e.key===` `||e.key===`Enter`)&&(e.preventDefault(),n())},children:(0,Yd.jsx)(D,{tabIndex:e,view:`clear`,stretching:`auto`,children:t?(0,Yd.jsx)(Me,{color:`inherit`}):(0,Yd.jsx)(Ve,{color:`inherit`})})})}var Yd,Xd;function Zd(){return(Zd=e((()=>{j(),P(),a(),u(),Yd=o(),Xd=p.div`
  display: inline-flex;
  align-items: center;
  margin-right: 8px;
  > button {
    //     width: 24px !important;
    height: 24px !important;
  }
`})))()}function Qd({tabIndex:e,tableConfigSubRows:t,row:n,className:r}){let{expandedRowsIds:i,setExpandedRowsIds:a}=Pn(),o=t?.rowKeyGetter?.(n)??`trololo`,s=!!i?.has(o);return(0,$d.jsx)(Jd,{className:r,tabIndex:e,expanded:!!s,onCellExpand:()=>{a?.(e=>{let t=new Set(e);return s?t.delete(o):t.add(o),t})}})}var $d;function ef(){return(ef=e((()=>{a(),R(),Zd(),$d=o()})))()}var tf,nf;function rf(){return(rf=e((()=>{j(),P(),S(),a(),Pi(),R(),tf=o(),nf=()=>{let{isExpandedAllRows:e,toggleExpandAllButton:t}=In();return(0,tf.jsx)(`div`,{style:{display:`inline-block`},children:(0,tf.jsx)(Ni,{text:`${e?`Скрыть`:`Раскрыть`} все дочерние строки`,animated:!0,placement:`top`,target:(0,tf.jsx)(D,{size:`s`,view:`clear`,style:{width:16,height:16},onClick:t,children:e?(0,tf.jsx)(Qe,{size:`xs`,color:m.textSecondary}):(0,tf.jsx)(Ke,{size:`xs`,color:m.textSecondary})})})})}})))()}function af(e){return e==null?``:typeof e==`string`?e:typeof e==`number`||typeof e==`boolean`?e.toString():JSON.stringify(e)}function of(e,t={}){if(e==null)return``;let n=Number(e);if(Number.isNaN(n))return af(e);let r=new Intl.NumberFormat(t.locales??`ru-RU`,{minimumFractionDigits:t.minimumFractionDigits??0,maximumFractionDigits:t.maximumFractionDigits??2,useGrouping:t.useGrouping??!0});return!t.thousandSeparator&&!t.decimalSeparator?r.format(n):r.formatToParts(n).map(e=>e.type===`group`&&t.thousandSeparator?{...e,value:t.thousandSeparator}:e.type===`decimal`&&t.decimalSeparator?{...e,value:t.decimalSeparator}:e).map(e=>e.value).join(``)}var sf;function cf(){return(cf=e((()=>{sf=(e,t)=>t===void 0?af(e):typeof t==`object`&&`customFormat`in t?typeof t.customFormat==`function`?t.customFormat(af(e)):af(e):t===`number`?of(e,{locales:`ru-RU`,thousandSeparator:` `,decimalSeparator:`,`}):typeof t==`object`&&`type`in t&&t.type===`number`?of(e,{decimalSeparator:t.decimalSeparator,thousandSeparator:t.thousandSeparator,locales:t.locales,minimumFractionDigits:t.minimumFractionDigits,maximumFractionDigits:t.maximumFractionDigits,useGrouping:t.useGrouping}):af(e)})))()}var lf;function uf(){return(uf=e((()=>{u(),lf=p.span`
  width: 100%;
  display: inline-block;
  text-align: ${({alignContent:e=`left`})=>e};
`})))()}var df;function ff(){return(ff=e((()=>{df=e=>typeof e==`object`&&e.alignContent?e.alignContent:e===`number`||typeof e==`object`&&`type`in e&&e.type===`number`?`right`:`left`})))()}var pf,mf,hf;function gf(){return(gf=e((()=>{pf=t(a(),1),xa(),uf(),cf(),ff(),mf=o(),hf=(e,t)=>{if(pf.isValidElement(e))return e;let n=sf(e,t),r=typeof n==`string`?n:void 0,i=df(t);return(0,mf.jsx)(lf,{className:W.cellContent,title:r,alignContent:i,children:n})}})))()}function _f(e){let{isHaveFiltering:t,isHaveSorting:n,columnIsPinned:r,subRowIsActiveAndColumnWithArrow:i,reorderForColIsActive:a=!1,customMinWidth:o}=e,s=[i,a,r].filter(Boolean).length,c=s*16+Math.max(0,s-1)*4+6,l=[t,n].filter(Boolean).length,u=l*16+Math.max(0,l-1)*4+6,d=32+c+36+u;return o??d}var vf;function yf(){return(yf=e((()=>{vf=e=>{let t={};return e&&Object.entries(e).forEach(([e,n])=>{e.startsWith(`data-`)&&typeof n==`string`&&(t[e]=n)}),t}})))()}var bf;function xf(){return(xf=e((()=>{bf=e=>{let t=Object.entries(e).filter(e=>e[1]!==void 0);return t.length?Object.fromEntries(t):{}}})))()}var Sf,Cf,wf,Tf,Ef,Df,Of,kf,Af;function jf(){return(jf=e((()=>{Ct(),Sf=e=>/^\w*$/.test(e),Cf=e=>e instanceof Date,wf=e=>typeof e==`object`,Tf=e=>e==null,Ef=e=>!Tf(e)&&!Array.isArray(e)&&wf(e)&&!Cf(e),Df=e=>Array.isArray(e)?e.filter(Boolean):[],Of=e=>Df(e.replace(/["|']|\]/g,``).split(/\.|\[/)),kf=(e,t,n)=>{let r=-1,i=Sf(t)?[t]:Of(t),{length:a}=i,o=a-1;for(;++r<a;){let t=i[r],a=n;if(r!==o){let n=e[t];a=Ef(n)||Array.isArray(n)?n:Number.isNaN?.(+i[r+1])?{}:[]}if(t===`__proto__`)return;e[t]=a,e=e[t]}return e},Af=gt})))()}var Mf,Nf,Pf,Ff,If,Lf,Rf,zf,Bf;function Vf(){return(Vf=e((()=>{F(),u(),H(),it(),xa(),Mf=f`
  height: 100%;
  max-width: 100%;
  display: flex;
  align-items: center;
`,Nf=f({...ct,flexGrow:1,flexShrink:1,minWidth:0,whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`,display:`inline-block`}),Pf=f`
  margin-left: auto;
  flex-shrink: 0;
`,Ff=24,If=8,Lf=({$lvl:e,$hasChildren:t})=>Ff*e+(t?0:If),Rf=({$editingMode:e})=>{if(!e)return`0px`;let{$rowSize:t,$columnHasArrow:n}=e;return n?B?.[t]?.cell?.[`padding-inline`]:`0px`},zf=p.div`
  ${Mf}
  padding-left: calc(${Lf}px + ${Rf});
  & span.${W.cellContent} {
    ${Nf}
  }

  & .${W.cellContent}.${W.subRowCell} {
    display: inline-flex;
  }

  & .${W.expandDetailButton} {
    ${Pf}
  }
`,Bf=p(I)`
  ${Mf}
  justify-content: space-between;

  & span.${W.cellContent} {
    ${Nf}
  }

  & .${W.cellContent}.${W.subRowCell} {
    display: inline-flex;
  }

  & .${W.expandDetailButton} {
    ${Pf}
  }
`})))()}var Hf,Uf,Wf;function Gf(){return(Gf=e((()=>{P(),u(),xa(),Hf=o(),Uf=p.div({display:`flex`,flexGrow:1,height:`100%`,alignItems:`center`,minWidth:0}),Wf=(e,t,n)=>t?(0,Hf.jsxs)(Uf,{className:W.selectArrowContainer,children:[e,n?(0,Hf.jsx)(Me,{size:`s`,className:W.selectArrow}):null]}):e})))()}var K,Kf;function qf(){return(qf=e((()=>{c(),Ct(),a(),Hc(),ad(),md(),Or(),ha(),ir(),ef(),Br(),xa(),gf(),Vf(),Gf(),K=o(),Kf=({renderCellProps:e,column:t,tableConfigSubRows:n,currIndex:r,indexZeroColKey:i,tableConfigRowDetailPanel:a,keyText:o,editModeEnabled:c})=>{let{row:l,tabIndex:u,onRowChange:d,column:{idx:f},rowIdx:p}=e,{handleExpandRowDetail:m,expandButtonColumnKey:h}=pd(),g=t?.editingCell?.component===`select`;if(l?.skeletonXXXXXXXXX)return(0,K.jsx)(s,{roundness:8,width:`100%`,height:`100%`,lighter:!0});let _=l?.[Lc];if(_&&_.has(t.key))return(0,K.jsx)(s,{roundness:8,width:`100%`,height:`100%`,lighter:!0});if(vr(l)){let{isEmptyCell:t}=yr(e.row,r,i);if(t)return null;let n=br(l),a=xr(l);return(0,K.jsx)(a,{row:n,tabIndex:u,onRowChange:d,rowIdx:p,colIdx:f})}let v=t.renderCell?t.renderCell(e):hf(l?.[t.key],t.contentFormat),y=!!n,b=!!a;if(!y&&!b)return Wf(v,g,c);let x=()=>gr(l)&&t.key===h;if(!y&&b)return x()?(0,K.jsxs)(Bf,{className:W.cellWithExpandButton,children:[Wf(v,g,c),(0,K.jsx)(id,{className:W.expandDetailButton,row:l,handleExpandRowDetail:m})]}):Wf(v,g,c);let{lvl:S}=Pr(l),C=S===0?g:t?.subRow?.editingCell?.component===`select`,w=Fr(t.subRow?.isColumnWithArrow,o),T=x();if(S===0){if(!w&&!T)return Wf(v,g,c);let e=n?.getSubRows?.(l),t=y&&!!e?.length,r=w&&t,i=b&&x();return!w&&!i?Wf(v,g,c):!w&&i?(0,K.jsxs)(Bf,{className:W.cellWithExpandButton,children:[Wf(v,g,c),(0,K.jsx)(id,{className:W.expandDetailButton,row:l,handleExpandRowDetail:m})]}):(0,K.jsxs)(zf,{$lvl:S,$hasChildren:r,$editingMode:!1,className:W.cellWithExpandButton,children:[r&&(0,K.jsx)(Qd,{className:W.expandTreeButton,tabIndex:u,row:l,tableConfigSubRows:n}),Wf(v,g,c),i&&(0,K.jsx)(id,{className:W.expandDetailButton,row:l,handleExpandRowDetail:m})]})}let E=(()=>{if(t.key===`checkbox-row`&&t.renderCell||t.key===`row-instruments-column-key`&&t.renderCell)return t.renderCell(e);if(t.subRow?.renderSubRowCell)return t.subRow.renderSubRowCell(e,S);let n=()=>t.subRow?.contentFormat??t.contentFormat;if(t.subRow?.parentKeyAsDefault)return hf(l?.[t.key],n());if(t.subRow?.keyOfColumnInSubRow){let e=typeof t.subRow.keyOfColumnInSubRow==`function`?t.subRow.keyOfColumnInSubRow(S):t.subRow.keyOfColumnInSubRow;return hf(l?.[e],n())}return null})(),D=n?.getSubRows?.(l),O=y&&!!D?.length,k=w&&O;return!w&&!T?Wf(E,C,c):!w&&T?(0,K.jsxs)(Bf,{className:W.cellWithExpandButton,children:[Wf(E,C,c),(0,K.jsx)(id,{className:W.expandDetailButton,row:l,handleExpandRowDetail:m})]}):(0,K.jsxs)(zf,{$lvl:S,$hasChildren:k,$editingMode:!1,className:W.cellWithExpandButton,children:[k&&(0,K.jsx)(Qd,{className:W.expandTreeButton,tabIndex:u,row:l,tableConfigSubRows:n}),Wf((0,K.jsx)(`span`,{className:dt(W.cellContent,W.subRowCell),title:typeof E==`string`||typeof E==`number`?E.toString():void 0,children:E}),C,c),T&&(0,K.jsx)(id,{className:W.expandDetailButton,row:l,handleExpandRowDetail:m})]})}})))()}var q,Jf;function Yf(){return(Yf=e((()=>{a(),R(),ws(),_s(),ad(),md(),Or(),ef(),Br(),xa(),Vf(),q=o(),Jf=({renderEditCellProps:e,column:t,tableConfigSubRows:n,tableConfigRowDetailPanel:r,keyText:i})=>{let{row:a}=e,{handleExpandRowDetail:o,expandButtonColumnKey:s}=pd(),{rowSize:c}=jn(),l=(()=>{if(t.editingCell)return t.editingCell.component===`inputString`?(0,q.jsx)(xs,{...e}):t.editingCell.component===`inputNumber`?(0,q.jsx)(Ss,{...e,formatOptions:t?.contentFormat}):t.editingCell.component===`select`?(0,q.jsx)(ms,{columnConfig:t,...e}):t.editingCell.component(e,0)})(),u=!!n,d=!!r;if(!u&&!d)return l;let f=()=>gr(a)&&t.key===s;if(!u&&d)return f()?(0,q.jsxs)(Bf,{className:W.editableCellWithExpandButton,children:[l,(0,q.jsx)(id,{className:W.expandDetailButton,row:a,handleExpandRowDetail:o})]}):l;let{lvl:p}=Pr(a),m=Fr(t.subRow?.isColumnWithArrow,i),h=f();if(p===0){if(!m&&!h)return l;let e=n?.getSubRows?.(a),t=u&&!!e?.length,r=m&&t,i=d&&f();return!m&&!i?l:!m&&i?(0,q.jsxs)(Bf,{className:W.editableCellWithExpandButton,children:[l,(0,q.jsx)(id,{className:W.expandDetailButton,row:a,handleExpandRowDetail:o})]}):(0,q.jsxs)(zf,{className:W.editableCellWithExpandButton,$lvl:p,$hasChildren:r,$editingMode:{$columnHasArrow:m,$rowSize:c},children:[r&&(0,q.jsx)(Qd,{tabIndex:void 0,className:W.expandTreeButton,row:a,tableConfigSubRows:n}),l,i&&(0,q.jsx)(id,{className:W.expandDetailButton,row:a,handleExpandRowDetail:o})]})}let g=(()=>{if(!t.subRow||!t.subRow.editingCell)return;let n=t.subRow.parentKeyAsDefault,r=()=>t?.subRow?.keyOfColumnInSubRow?typeof t.subRow.keyOfColumnInSubRow==`function`?t.subRow.keyOfColumnInSubRow(p).toString():t.subRow.keyOfColumnInSubRow.toString():t?.subRow?.parentKeyAsDefault?t.key:``,{column:i,...a}=e,o={...i,...!n&&{key:r()},editingCell:t.subRow.editingCell},s={...a,column:o};return t.subRow.editingCell.component===`inputString`?(0,q.jsx)(xs,{...s}):t.subRow.editingCell.component===`inputNumber`?(0,q.jsx)(Ss,{...s,formatOptions:t?.contentFormat}):t.subRow.editingCell.component===`select`?(0,q.jsx)(ms,{columnConfig:t,...s}):t.subRow.editingCell.component(s,p)})(),_=n?.getSubRows?.(a),v=u&&!!_?.length,y=m&&v;return!m&&!h?g:!m&&h?(0,q.jsxs)(Bf,{className:W.editableCellWithExpandButton,children:[g,(0,q.jsx)(id,{className:W.expandDetailButton,row:a,handleExpandRowDetail:o})]}):(0,q.jsxs)(zf,{className:W.editableCellWithExpandButton,$lvl:p,$hasChildren:y,$editingMode:{$columnHasArrow:m,$rowSize:c},children:[y&&(0,q.jsx)(Qd,{className:W.expandTreeButton,tabIndex:void 0,row:a,tableConfigSubRows:n}),g,h&&(0,q.jsx)(id,{className:W.expandDetailButton,row:a,handleExpandRowDetail:o})]})}})))()}var Xf;function Zf(){return(Zf=e((()=>{Xf=(e,t)=>typeof e==`function`?e(t):e})))()}var Qf;function $f(){return($f=e((()=>{Qf={searching:{font:`16px SB Sans Text, sans-serif`,indent:68,letterSpacing:-.32,baseIndent:88},paddingInline:8}})))()}var ep,tp;function np(){return(np=e((()=>{un(),H(),R(),a(),ep=o(),tp=({checked:e,...t})=>{let{rowSize:n}=In();return(0,ep.jsx)(dn,{toggleSize:B[n].switch,checked:e,style:{pointerEvents:`none`},onChange:()=>{},...t})}})))()}var rp,ip,ap;function op(){return(op=e((()=>{T(),P(),rp=t(a(),1),R(),ip=o(),ap=(0,rp.forwardRef)((e,t)=>{let{enableCollapse:n,isCollapsed:r,toggleCollapse:i,collapseText:a,expandText:o,domMetadata:s,collapseButtonPlacement:c}=Wn();return n?(0,ip.jsx)(`div`,{ref:t,className:s?.className,...s?.dataAttributes,children:(0,ip.jsx)(me,{...e,contentLeft:(0,ip.jsx)(We,{size:`s`,style:{transition:`rotate 0.3s`,rotate:r?`0turn`:`0.25turn`}}),view:`clear`,size:`s`,onClick:t=>{c!==`above`&&r||i(),e.onClick?.(t)},children:r?o:a})}):null}),ap.displayName=`CollapseTableButton`})))()}var sp,cp,lp;function up(){return(up=e((()=>{F(),a(),u(),R(),H(),ps(),op(),sp=o(),cp=p(I)`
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

  transition: all ${ri}s ease;

  ${({$activeView:e})=>f({...e===`rows`&&{backgroundColor:V.white,borderColor:V.border},...e===`cards`&&{borderColor:`transparent`}})}

  overflow-y: hidden;
`,lp=({activeView:e,$borderTopRounded:t,rightSlot:n})=>{let{isCollapsed:r,enableCollapse:i}=Wn();return i?(0,sp.jsxs)(cp,{$activeView:e,$borderTopRounded:t,$collapsedTable:r,children:[(0,sp.jsx)(ap,{}),n&&n]}):null}})))()}var dp,fp;function pp(){return(pp=e((()=>{a(),R(),dp=o(),fp=({children:e})=>{let{toggleCollapse:t,isCollapsed:n}=Wn();return(0,dp.jsx)(`div`,{role:`button`,tabIndex:n?0:-1,onClick:()=>{n&&t()},onKeyDown:e=>{n&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t())},"aria-expanded":!n,style:n?{cursor:`pointer`}:void 0,children:e})}})))()}var mp,hp,gp,_p;function vp(){return(vp=e((()=>{yn(),j(),Xt(),S(),u(),mp=({$isFullHeight:e})=>f`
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
`,hp=p(Qt)`
  ${mp}
`,gp=p(bn)`
  ${mp}
`,_p=p(D)`
  background-color: transparent;
  height: 100%;
  width: 24px !important;
  color: ${()=>m.textSecondary};
  &:hover {
    background-color: transparent;
    color: ${()=>m.textSecondary};
  }
`})))()}var yp,bp,xp,Sp;function Cp(){return(Cp=e((()=>{F(),P(),S(),Ct(),yp=a(),u(),R(),H(),ps(),vp(),bp=o(),xp=({isVisible:e=!1,size:t=`s`,iconSize:n=`s`,$isFullHeight:r=!1})=>{let i=Yn(),a=Bn();if(!a)throw Error(`SearchBlock must be used within SearchContextProvider`);let{searchQuery:o,setSearchQuery:s,clearSearch:c,onDebouncedChange:l,onChange:u,debounceDelay:d,isDebounceActive:f,searchClasses:p,placeholder:h=`Поиск`,internalLocalValue:g,setInternalLocalValue:_,domMetadata:v,searchOnType:y,autocomplete:b}=a,x=!y,S=(0,yp.useRef)(o),C=(0,yp.useRef)(null),w=ht(g,f?d:0);(0,yp.useLayoutEffect)(()=>{let e=S.current;S.current=o,e!==o&&g!==o&&(_(o),C.current=o,!x&&f&&l?.(o))},[o,g,_,x,f,l]),(0,yp.useEffect)(()=>{if(!x){if(!f)g!==o&&(u?.(g),s(g));else if(w===g){if(C.current!==null){if(w===C.current)C.current=null;else return}w!==o&&(l?.(w),s(w))}}},[w,o,s,l,f,g,u,x]);let T=e=>{let{value:t}=e.target;_(t),x||u?.(t)},E=()=>{c(),s(``),u?.(``),!x&&f&&l?.(``)},D=()=>{g!==o&&(s(g),u?.(g))},O=e=>{e.key.toLowerCase()===`enter`&&(x?D():s(g))},k=e=>{_(e.label),s(e.label),u?.(e.label),l?.(e.label),b?.onSuggestionSelect?.(e)};if(!e)return null;if(b){let{onSuggestionSelect:e,...t}=b;return(0,bp.jsx)(gp,{placeholder:h,value:g,onChange:T,onKeyDown:O,contentLeft:(0,bp.jsx)(`span`,{style:{marginRight:`4px`},children:(0,bp.jsx)(Fe,{size:n,color:m.textSecondary})}),onClear:g?E:void 0,onSuggestionSelect:k,portal:i,className:dt(p,v?.className),$isFullHeight:r,...t,...v?.dataAttributes})}return(0,bp.jsx)(hp,{placeholder:h,size:t,value:g,onChange:T,onKeyDown:O,contentLeft:(0,bp.jsx)(`span`,{style:{marginRight:`2px`},children:(0,bp.jsx)(Fe,{size:n})}),contentRight:g?(0,bp.jsx)(_p,{onClick:E,"aria-label":`Очистить поиск`,children:(0,bp.jsx)(Le,{size:n})}):void 0,appearance:`clear`,className:dt(p,v?.className),$isFullHeight:r,...v?.dataAttributes})},Sp=p(I)`
  height: ${41}px;
  max-height: ${41}px;
  padding-inline: 16px;
  border: 1px solid;
  border-bottom: none;
  transition: max-height 0.1s ease;
  ${({$activeView:e,$isCollapsed:t})=>f({...e===`rows`&&{backgroundColor:V.white,borderColor:V.border},...e===`cards`&&{borderColor:`transparent`},...t&&{maxHeight:0,overflow:`hidden`,borderTop:`none`,transitionDelay:`0.3s`}})}
`})))()}function wp(e){return`value`in e?`details`in e||`CustomIconRender`in e&&typeof e.CustomIconRender==`function`:!1}var Tp,Ep,Dp,Op;function kp(){return(kp=e((()=>{un(),P(),xt(),Tp=a(),R(),Sd(),ba(),Ep=o(),Dp=(e,t)=>{if(!(`details`in e)||!e.details)return null;let{details:n}=e,r={value:e.value,label:`label`in n?n.label:e.value};switch(n.type){case`button`:{let i=n;return t.set(e.value,(e,t)=>{t.preventDefault(),i.onClick()}),{...r,contentLeft:i.icon}}case`switch`:{let e=n;return{...r,contentRight:(0,Ep.jsx)(dn,{checked:e.checked,onChange:e.onChange})}}case`select`:{let e=n,[i,a]=vt(e.options.map(e=>({label:e.label,value:e.value})),(t,n)=>{n.preventDefault(),e.onChange(t.value)});return a.forEach((e,n)=>t.set(n,e)),{...r,contentLeft:e.icon,items:i}}case`custom`:{let e=n;return{...r,contentLeft:e.render()}}default:return null}},Op=(e=[])=>{let{rowSize:t,setRowSize:n,activeView:r,setActiveView:i,onRowSizeChange:a}=In();return(0,Tp.useMemo)(()=>{let o=[],s={},c=new Map;return e.forEach(e=>{if(wp(e)){let t=Dp(e,c);t&&o.push(t)}else if(e.value===`rowSize`){let r=[{label:`Максимальная`,value:`big`},{label:`Средняя`,value:`medium`},{label:`Минимальная`,value:`small`}];o.push({label:e.text||`Высота строк`,value:`row-size-group`,contentLeft:bd(t)({}),items:r.map(e=>({...e,contentLeft:bd(e.value)({})}))}),r.forEach(e=>{c.set(e.value,()=>{switch(e.value){case`big`:n(`big`),a?.(`big`);break;case`small`:n(`small`),a?.(`small`);break;case`medium`:n(`medium`),a?.(`medium`)}})})}else if(e.value===`view-mode`){let e=[{label:`Таблица`,value:`rows`},{label:`Карточки`,value:`cards`}];o.push({label:`Вид отображения`,value:`view-mode-group`,contentLeft:r===`rows`?(0,Ep.jsx)(je,{}):(0,Ep.jsx)(Ae,{}),items:e.map(e=>({...e,contentLeft:e.value===`rows`?(0,Ep.jsx)(je,{}):(0,Ep.jsx)(Ae,{})}))}),e.forEach(e=>{c.set(e.value,()=>{switch(e.value){case`rows`:i(`rows`);break;case`cards`:i(`cards`)}})})}else if(e.dropdown){let t;t=e.itemID===`groupingRows`?ya:`group-${e.key||e.text}`,e.dropdown.onItemSelect&&c.set(t.toString(),e.dropdown.onItemSelect);let[n,r]=vt(e.dropdown.items||[],e.dropdown.onItemSelect);r.forEach((e,t)=>c.set(t,e)),e.dropdown?.$css&&Object.assign(s,e.dropdown?.$css),o.push({label:e.text??``,value:t,contentLeft:e.contentLeft,items:n,className:e.className})}else{let t=e.key||e.text||`btn-${Date.now()}`,n={label:e.text||`Кнопка`,value:t.toString(),disabled:e.disabled,contentLeft:e.contentLeft};e.onClick&&c.set(t.toString(),(t,n)=>{let r={...n,nativeEvent:n.nativeEvent,preventDefault:n.preventDefault,stopPropagation:n.stopPropagation,target:n.target,currentTarget:n.currentTarget};e.onClick?.(r)}),o.push(n)}}),{dropdownItems:o,handlerMap:c,$summaryCSS:s}},[r,e,t,i,n])}})))()}var Ap,jp,Mp;function Np(){return(Np=e((()=>{fe(),P(),xt(),Ap=t(a(),1),Zc(),kp(),jp=o(),Mp=({buttons:e=[],dividerIndexes:t=[],triggerSlot:n,dropdownProps:r})=>{let{dropdownItems:i,handlerMap:a,$summaryCSS:o}=Op(e),s=Et(a),[c,l]=(0,Ap.useState)(!1);return(0,jp.jsx)(Yc,{$css:o,closeOnSelect:!0,...r,onItemSelect:s,items:i.map((e,n)=>(t.includes(n)&&(e.dividerAfter=!0),e)),onToggle:e=>l(e),children:n||(0,jp.jsx)(ye,{text:`Действия`,contentRight:(0,jp.jsx)(`span`,{style:{transform:c?`rotate(180deg)`:`rotate(0deg)`,display:`inline-flex`,alignItems:`center`},children:(0,jp.jsx)(Me,{size:`s`})}),style:{fontWeight:500,paddingInline:`16px`}})})}})))()}var Pp;function Fp(){return(Fp=e((()=>{Pp={size:`s`,view:`linkDefault`}})))()}var Ip,Lp,Rp,zp,Bp,Vp;function Hp(){return(Hp=e((()=>{ge(),w(),fe(),at(),a(),u(),Zc(),Fp(),Ip=o(),Lp=p(ye)({paddingInline:st.x8}),Rp=p(ve)({paddingLeft:`1px`}),p(pe)`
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
`,Bp=e=>e?.split?.(`link`)?.[1]?.toLowerCase(),Vp=({dropdown:e,isLastButtonInnArray:t=!0,index:n,view:r,showLabel:i,text:a,itemID:o,buttonStyles:s,...c})=>{let{view:l,...u}=Pp,d=r??l,f=i?a:void 0,p=!!e,m=!!c.disabled,h=d?.startsWith(`link`)?(0,Ip.jsx)(zp,{...u,...c,view:Bp(d),text:f,$hasDropdown:p,$showLabel:i,$buttonStyles:s}):(0,Ip.jsx)(zp,{...u,...c,view:d,text:f,$hasDropdown:p,$showLabel:i,$buttonStyles:s});return e&&!m&&(h=(0,Ip.jsx)(Yc,{...e,children:h})),(0,Ip.jsxs)(Ip.Fragment,{children:[h,!t&&(0,Ip.jsx)(Rp,{orientation:`vertical`,length:`16px`})]})}})))()}var Up,Wp;function Gp(){return(Gp=e((()=>{ge(),w(),Pi(),yf(),a(),Up=o(),Wp=({iconsLength:e,index:t,...n})=>{if(`CustomIconRender`in n){let{CustomIconRender:e}=n;return(0,Up.jsx)(`div`,{style:{width:`40px`,height:`40px`,display:`flex`,justifyContent:`center`,alignItems:`center`},children:(0,Up.jsx)(e,{},n.value)})}let{Icon:r,onClick:i,dividerLeft:a,modal:o,...s}=n,c=e-1===t;return(0,Up.jsxs)(Up.Fragment,{children:[(0,Up.jsx)(`div`,{children:(0,Up.jsx)(Ni,{text:`label`in s?s.label:``,animated:!0,target:(0,Up.jsx)(pe,{onClick:i,className:n.className,...vf(n),style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,Up.jsx)(r,{color:`inherit`})})})}),a&&!c&&(0,Up.jsx)(ve,{orientation:`vertical`,length:`16px`,style:{paddingLeft:`1px`}}),o]})}})))()}var Kp,qp;function Jp(){return(Jp=e((()=>{F(),a(),Gp(),Kp=o(),qp=({icons:e,featureItems:t})=>(0,Kp.jsxs)(I,{$css:`display: flex; flex-direction: row-reverse;`,children:[e.map((t,n)=>(0,Kp.jsx)(Wp,{...t,iconsLength:e.length,index:n},t.value)),!!t.length&&(0,Kp.jsx)(Kp.Fragment,{children:t.map(e=>`CustomIconRender`in e||!e?.modal?null:e?.modal)})]})})))()}var Yp,Xp;function Zp(){return(Zp=e((()=>{F(),Ct(),u(),H(),ps(),Wi(),$f(),Yp=p(I)`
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
  transition: all ${ri}s ease;
  ${({$activeView:e})=>f({...e===`rows`&&{backgroundColor:V.white,borderColor:V.border},...e===`cards`&&{borderColor:`transparent`}})}

  overflow-y: hidden;

  ${({$isVisibleSearching:e,$calculatedSearchQuery:t})=>e&&f`
      justify-content: unset;

      & .${Ui.searchControlBlock} {
        margin-left: 6px;
        ${()=>{let{font:e,indent:n,letterSpacing:r}=Qf.searching,i=Tt(t||``,e,r);if(!t||t.length===0)return f`
              width: 100%;
              min-width: 250px;
            `;let a=n;return f`
            width: min(calc(${i+25}px + ${a}px), 100%);
            min-width: 40px;
          `}}
      }

      & .${Ui.rightControlBlock} {
        margin-left: auto;
      }
    `}
`,Xp=p(I).attrs({className:Ui.leftControlBlock})`
  display: flex;
`})))()}var J,Y,Qp,$p,em;function tm(){return(tm=e((()=>{Ct(),J=a(),Y={BUTTON_WITH_LABEL:100,BUTTON_ICON_ONLY:40,RIGHT_SIDE_INNER:{BUTTON_WITH_LABEL:100,BUTTON_ICON_ONLY:60},SEARCH_INLINE:266,SEARCH_COLLAPSED:0,FEATURE_ICON:40,FEATURE_EDITING:{EDIT_MODE_ENABLED:155,EDIT_MODE_DISABLED:168,ICON:60},SELECTING:{SELECTING_ROW:122,SELECTING_ROW_COUNTER:45,SELECTING_ICON:41},GROUPING:{ICON_WITH_COUNTER:74,ICON_WITHOUT_COUNTER:56,GROUPING_ROW:157,GROUPING_ROW_WITH_COUNTER:173},IS_LEFT_SIDE_INNER_INSIDE_DROPDOWN:124,COLLAPSING_LABEL:200},Qp=10,$p=new WeakMap,em=(e,t,n)=>{let r=(0,J.useRef)(e),i=(0,J.useRef)(t);(0,J.useLayoutEffect)(()=>{r.current=e,i.current=t});let[a,o]=(0,J.useState)(e),s=(0,J.useRef)({cache:new Map});(0,J.useEffect)(()=>{if(n){let e=$p.get(n);e||(e={cache:new Map},$p.set(n,e)),s.current=e}else s.current={cache:new Map}},[n]),(0,J.useEffect)(()=>{n&&s.current&&s.current.cache.clear()},[t,n]);let c=(0,J.useCallback)(()=>JSON.stringify({state:r.current,measuredWidths:i.current}),[]),l=(0,J.useCallback)(e=>{let t=c(),n=s.current.cache.get(t);if(!n)return null;let r=n.ranges.find(t=>e>=t.min&&e<=t.max);return r?r.state:null},[c]),u=(0,J.useCallback)((e,t,n)=>{let i=c(),a=s.current.cache.get(i);a||(a={originalState:kt?structuredClone(r.current):JSON.parse(JSON.stringify(r.current)),ranges:[]},s.current.cache.set(i,a));let o={min:n,max:e,state:kt?structuredClone(t):JSON.parse(JSON.stringify(t)),stateWidth:n};a.ranges.some(e=>o.min>=e.min&&o.max<=e.max)||(a.ranges.push(o),a.ranges.sort((e,t)=>e.min-t.min))},[c]),d=(0,J.useCallback)(e=>{let t=0;return e.leftSide.collapsingBlock.isActive&&(t+=i.current?.collapseBlock?.[0]??Y.COLLAPSING_LABEL),e.leftSide.selectingRowFeature.isActive&&(t+=e.leftSide.selectingRowFeature.isLabelVisible?Y.SELECTING.SELECTING_ROW:Y.SELECTING.SELECTING_ICON,e.leftSide.selectingRowFeature.isCounterVisible&&(t+=Y.SELECTING.SELECTING_ROW_COUNTER)),e.leftSide.editRowFeature.isActive&&(e.leftSide.editRowFeature.isLabelVisible?e.leftSide.editRowFeature.editModeEnabled?t+=Y.FEATURE_EDITING.EDIT_MODE_ENABLED:t+=Y.FEATURE_EDITING.EDIT_MODE_DISABLED:t+=Y.FEATURE_EDITING.ICON),e.leftSide.isLeftSideInnerInsideDropdown?t+=Y.IS_LEFT_SIDE_INNER_INSIDE_DROPDOWN:e.leftSide.leftSideInner.forEach((e,n)=>{let r=i.current?.leftSideInner?.[n]??Y.BUTTON_WITH_LABEL;t+=e.isLabelVisible?r:Y.BUTTON_ICON_ONLY}),t},[]),f=(0,J.useCallback)(e=>{let t=0;return e.rightSide.rightSideInner.forEach((e,n)=>{let r=i.current?.rightSideInner?.[n]??Y.RIGHT_SIDE_INNER.BUTTON_WITH_LABEL;t+=e.isLabelVisible||e.isTargetAction?r:Y.RIGHT_SIDE_INNER.BUTTON_ICON_ONLY}),t+=e.rightSide.customFeatures.filter(e=>!e.isMovedToRightSidebar).length*Y.FEATURE_ICON,e.rightSide.groupingRowsFeature.isActive&&(e.rightSide.groupingRowsFeature.isVisibleLabel?e.rightSide.groupingRowsFeature.isCounterVisible?t+=Y.GROUPING.GROUPING_ROW_WITH_COUNTER:t+=Y.GROUPING.GROUPING_ROW:e.rightSide.groupingRowsFeature.isCounterVisible?t+=Y.GROUPING.ICON_WITH_COUNTER:t+=Y.GROUPING.ICON_WITHOUT_COUNTER),t},[]),p=(0,J.useCallback)(e=>{let t=d(e),n=f(e),r=0;return e.middle.searchingFeature.isActive&&(r=e.middle.searchingFeature.searchPosition===`inline`?Y.SEARCH_INLINE:Y.SEARCH_COLLAPSED),t+r+n+Qp},[d,f]),m=(0,J.useMemo)(()=>({compressionLevels:[{priority:0,target:`right`,action:{type:`remove-label`,target:`groupingRowFeature`,strategy:`one`},condition:e=>e.rightSide.groupingRowsFeature.isActive&&e.rightSide.groupingRowsFeature.isVisibleLabel},{priority:1,target:`right`,action:{type:`remove-label`,target:`action-buttons`,strategy:`all`},condition:e=>e.rightSide.rightSideInner.some(e=>!e.isTargetAction&&e.isLabelVisible)},{priority:2,target:`right`,action:{type:`hide-custom-features`,strategy:`all`},condition:e=>e.rightSide.customFeatures.some(e=>!e.isMandatory&&!e.isMovedToRightSidebar)},{priority:3,target:`left`,action:{type:`remove-label`,target:`editRowFeature`},condition:e=>e.leftSide.editRowFeature.isActive&&e.leftSide.editRowFeature.isLabelVisible},{priority:4,target:`center`,action:{type:`move-search-down`},condition:e=>e.middle.searchingFeature.searchPosition===`inline`},{priority:6,target:`left`,action:{type:`remove-label`,target:`selectingRowFeature`},condition:e=>e.leftSide.selectingRowFeature.isActive&&e.leftSide.selectingRowFeature.isLabelVisible},{priority:6,target:`left`,action:{type:`remove-counter`,target:`select`},condition:e=>e.leftSide.selectingRowFeature.isActive&&e.leftSide.selectingRowFeature.isCounterVisible},{priority:7,target:`right`,action:{type:`hide-right-side-features`},condition:e=>e.rightSide.groupingRowsFeature.isActive&&e.rightSide.rightSideInner.some(e=>!e.isTargetAction)||(e.rightSide.customFeatures??[]).some(e=>e.canBeCompressedInToolsMenu&&e.isMandatory)&&e.rightSide.groupingRowsFeature.isActive||(e.rightSide.customFeatures??[]).some(e=>e.canBeCompressedInToolsMenu&&e.isMandatory)&&e.rightSide.rightSideInner.some(e=>!e.isTargetAction)||(e.rightSide.rightSideInner??[]).filter(e=>!e.isTargetAction).length>=2||(e.rightSide.customFeatures??[]).filter(e=>e.canBeCompressedInToolsMenu&&e.isMandatory).length>=2}]}),[e.rightSide.rightSideInner.length,e.rightSide.customFeatures.length]),h=(0,J.useCallback)((e,t,n)=>{let r={...e},i=e=>{if(e.type===`remove-label`){if(e.strategy===`one`){let e=-1;if(n===`right`&&r.rightSide.rightSideInner.length>0){if(r.rightSide.rightSideInner.forEach((t,n)=>{t&&!t.isTargetAction&&t.isLabelVisible&&(e=n)}),e!==-1){let t=r.rightSide.rightSideInner[e];t&&(t.isLabelVisible=!1)}}else if(n===`left`&&r.leftSide.leftSideInner.length>0&&(r.leftSide.leftSideInner.forEach((t,n)=>{t&&!t.isTargetAction&&t.isLabelVisible&&(e=n)}),e!==-1)){let t=r.leftSide.leftSideInner[e];t&&(t.isLabelVisible=!1)}}else(e.strategy===`all`||e.strategy===void 0)&&(n===`right`&&r.rightSide.rightSideInner.length>0?r.rightSide.rightSideInner=r.rightSide.rightSideInner.map(e=>e&&!e.isTargetAction?{...e,isLabelVisible:!1}:e):r.leftSide.leftSideInner=r.leftSide.leftSideInner.map(e=>e&&!e.isTargetAction?{...e,isLabelVisible:!1}:e))}};switch(t.type){case`remove-label`:switch(t.target){case`action-buttons`:i(t);break;case`editRowFeature`:r.leftSide.editRowFeature&&(r.leftSide.editRowFeature.isLabelVisible=!1);break;case`groupingRowFeature`:r.rightSide.groupingRowsFeature&&(r.rightSide.groupingRowsFeature.isVisibleLabel=!1);break;case`selectingRowFeature`:r.leftSide.selectingRowFeature.isActive&&(r.leftSide.selectingRowFeature.isLabelVisible=!1)}break;case`hide-custom-features`:if(r.rightSide.customFeatures.filter(e=>!e.isMandatory&&!e.isMovedToRightSidebar).length===0)break;if(t.strategy===`all`)r.rightSide.customFeatures=r.rightSide.customFeatures.map(e=>({...e,isMovedToRightSidebar:!e.isMandatory||e.isMovedToRightSidebar}));else{let e=r.rightSide.customFeatures.findIndex(e=>!e.isMandatory&&!e.isMovedToRightSidebar);e!==-1&&(r.rightSide.customFeatures=r.rightSide.customFeatures.map((t,n)=>n===e?{...t,isMovedToRightSidebar:!0}:t))}break;case`move-search-down`:r.middle.searchingFeature.searchPosition=`below`;break;case`remove-counter`:t.target===`select`&&(r.leftSide.selectingRowFeature.isCounterVisible=!1);break;case`hide-right-side-features`:r.rightSide.isRightSideInsideDropdown=!0}return r},[]);return{compressedState:a,compress:(0,J.useCallback)(e=>{let t=l(e);o(t||(()=>{let t=kt?structuredClone(r.current):JSON.parse(JSON.stringify(r.current)),n=p(t);if(n<=e)return u(e,t,n),t;let i=[...m.compressionLevels].sort((e,t)=>e.priority-t.priority),a=!1;return i.some(r=>{if(a)return!0;if(r.condition&&!r.condition(t))return!1;let i=h(t,r.action,r.target),o=p(i);return o<n&&(t=i,n=o,u(n,t,n),n<=e&&(a=!0)),a}),u(e,t,n),t}))},[u,h,p,m.compressionLevels,l]),calculateCurrentWidth:p,resetCompression:(0,J.useCallback)(()=>{s.current.cache.clear(),o(r.current)},[]),maxLevel:m.compressionLevels.length}}})))()}var nm=n({ControlBlock:()=>im}),X,Z,rm,im;function am(){return(am=e((()=>{F(),Kt(),oe(),fe(),P(),Ct(),X=t(a(),1),R(),op(),Cp(),ps(),Wi(),Np(),Hp(),Jp(),Zp(),tm(),Z=o(),rm=({visibleRightButtons:e,featureRightButtons:t})=>e.length>0&&t.length===0?[e.length-1]:e.length===0&&t.length>0?[t.length-1]:e.length>0&&t.length>0?[e.length+t.length-1]:[],im=({leftSideInner:e,rightSideInner:t,isHaveControlBlock:n,activeView:r,fullScreened:i,editModeEnabled:a,featuresObj:{isActivated:o,icons:s,featureItems:c,featureRightButtons:l,featureLeftButtons:u,featureSearching:{isActiveSearching:d,showSearchBlock:f,searchQueryLocalValue:p,placeholderSearchBlock:m}},$borderTopRounded:h,setCompressionVisibility:g,controlBlockLeftSideDropdownProps:_,controlBlockRightSideDropdownProps:v,collapseButtonPlacement:y=`inside`})=>{let b=qn(),{enableCollapse:x,isCollapsed:S}=Wn(),C=(0,X.useRef)(null),[w,T]=(0,X.useState)({}),E=(0,X.useRef)({}),D=(0,X.useRef)({}),O=(0,X.useRef)({}),k=(0,X.useRef)({}),ee=(0,X.useMemo)(()=>({leftSide:{collapsingBlock:{isActive:x&&y===`inside`},selectingRowFeature:{isActive:!1,isLabelVisible:!1,isCounterVisible:!1},editRowFeature:{isActive:o.editingMode,isLabelVisible:!0,editModeEnabled:a},leftSideInner:[...e??[]].map(e=>({isLabelVisible:!0,isTargetAction:e.isTargetAction||e.view===`linkAccent`||!1})),isLeftSideInnerInsideDropdown:(e??[]).length>=2},middle:{searchingFeature:{isActive:d&&f,searchPosition:`inline`}},rightSide:{rightSideInner:[...t??[]].map(e=>({isLabelVisible:!0,isTargetAction:e.isTargetAction||e.view===`linkAccent`||!1})),customFeatures:s.map(e=>({isMovedToRightSidebar:!1,isMandatory:e.mandatory||!1,canBeCompressedInToolsMenu:e.canBeCompressedInToolsMenu||!1})),groupingRowsFeature:{isActive:o.rowsGrouping,isVisibleLabel:!0,isCounterVisible:!0},isRightSideInsideDropdown:!1}}),[x,o.editingMode,o.rowsGrouping,a,e,d,f,t,s,y]);(0,X.useLayoutEffect)(()=>{if(Object.keys(w).length>0)return;let e={},t=[];Object.entries(E.current).forEach(([e,n])=>{if(!n)return;let r=Number(e);t[r]=n.getBoundingClientRect().width}),t.length>0&&(e.rightSideInner=t);let n=[];Object.entries(D.current).forEach(([e,t])=>{if(!t)return;let r=Number(e);n[r]=t.getBoundingClientRect().width}),n.length>0&&(e.leftSideInner=n);let r=[];Object.entries(k.current).forEach(([e,t])=>{if(!t)return;let n=Number(e);r[n]=t.getBoundingClientRect().width}),r.length>0&&(e.collapseBlock=r),Object.keys(e).length>0&&T(e)},[t?.length,e?.length,w,i]);let{compressedState:A,compress:j}=em(ee,w,b?.current?.element),te=(0,X.useCallback)(e=>{try{let t=e[0];if(t){let{width:e}=t.contentRect;e&&typeof e==`number`?j(e):console.warn(`Cannot get valid width for compression`)}}catch(e){console.error(`ResizeObserver error:`,e),C.current&&j(C.current.clientWidth)}},[j]),ne=(0,X.useMemo)(()=>_t(te,100),[te]);Tn(ne),(0,X.useEffect)(()=>()=>ne.cancel(),[ne]),(0,X.useEffect)(()=>{if(C.current){let e=C.current.clientWidth;e&&typeof e==`number`&&j(e)}},[j,w,ee]),(0,X.useEffect)(()=>{g(A)},[A,g]);let re=(0,X.useCallback)((e,t,n)=>{switch(n){case`rightSideInner`:E.current[t]=e;break;case`leftSideInner`:D.current[t]=e;break;case`customFeatures`:O.current[t]=e;break;case`collapsingBlock`:k.current[t]=e}},[]),{isRightSideInsideDropdown:ie}=A.rightSide,ae=(e??[]).filter((e,t)=>A.leftSide.leftSideInner[t]?.isLabelVisible!==!1),oe=t??[],se=s.filter((e,t)=>!A.rightSide.customFeatures[t]?.isMovedToRightSidebar),M=ie?[...se.filter(e=>!e.canBeCompressedInToolsMenu)]:[...se],ce=A.middle.searchingFeature.searchPosition===`inline`,le=!ce&&d&&f,N=()=>ae.length>=2?(0,Z.jsx)(Mp,{buttons:ae,dropdownProps:_}):ae.map((e,t)=>(0,Z.jsx)(X.Fragment,{children:(0,Z.jsx)(`div`,{ref:e=>re(e,t,`leftSideInner`),children:(0,Z.jsx)(Vp,{...e,index:t,showLabel:A.leftSide.leftSideInner?.[t]?.isLabelVisible??!0})})},e.key??`${e.text}${t}`)),ue=({onlyTargetActions:e=!1}={})=>oe.filter(t=>e?t.isTargetAction||t.view===`linkAccent`:t).map((e,t,n)=>{let r=t===n.length-1&&l.length===0;return(0,Z.jsxs)(X.Fragment,{children:[(0,Z.jsx)(`div`,{ref:e=>re(e,t,`rightSideInner`),children:(0,Z.jsx)(Vp,{...e,index:t,showLabel:A.rightSide.rightSideInner[t]?.isLabelVisible??!0})}),r&&(0,Z.jsx)(Rp,{orientation:`vertical`,length:`16px`})]},e.key??`${e.text}${t}`)});return(0,Z.jsxs)(qt,{isOpen:n,sizeOnOpen:41+(le?41:0),unMountOnClose:!0,children:[(0,Z.jsxs)(Yp,{ref:C,$activeView:r,$borderTopRounded:y!==`above`&&h,$isVisibleSearching:d&&f&&ce,$calculatedSearchQuery:p,$placeholderSearchBlock:m,$collapsedTable:S,children:[(0,Z.jsxs)(de,{alignment:`center`,style:{flexWrap:`nowrap`},children:[y===`inside`&&(0,Z.jsx)(ap,{ref:e=>re(e,0,`collapsingBlock`)}),(0,Z.jsxs)(Xp,{children:[u.map((e,t,n)=>(0,Z.jsx)(X.Fragment,{children:(0,Z.jsx)(Vp,{...e,index:t,isLastButtonInnArray:t===n.length-1&&ae.length===0,showLabel:A.leftSide.editRowFeature.isLabelVisible??!0})},e.key??`${e.text}${t}`)),N()]})]}),(0,Z.jsx)(`div`,{className:Ui.searchControlBlock,children:d&&A.middle.searchingFeature.searchPosition===`inline`&&(0,Z.jsx)(xp,{isVisible:f})}),(0,Z.jsxs)(I,{$css:`display: flex;`,className:Ui.rightControlBlock,children:[ie?(0,Z.jsxs)(Z.Fragment,{children:[ue({onlyTargetActions:!0}),(0,Z.jsx)(Mp,{buttons:oe.concat(l.filter(e=>!e.isTargetAction)).concat(se.reverse().filter(e=>e.canBeCompressedInToolsMenu)),dividerIndexes:se.some(e=>e.canBeCompressedInToolsMenu)?rm({visibleRightButtons:oe,featureRightButtons:l}):[],triggerSlot:(0,Z.jsx)(ye,{size:`s`,contentRight:(0,Z.jsx)(tt,{size:`s`}),style:{paddingInline:`5px 8px`}}),dropdownProps:v}),M.length>0&&(0,Z.jsx)(Rp,{orientation:`vertical`,length:`16px`})]}):(0,Z.jsxs)(Z.Fragment,{children:[ue(),l.map((e,t,n)=>{let r=t===n.length-1&&se.length>0;return(0,Z.jsxs)(X.Fragment,{children:[(0,Z.jsx)(Vp,{...e,index:t,showLabel:A.rightSide.groupingRowsFeature.isVisibleLabel??!0}),r&&(0,Z.jsx)(Rp,{orientation:`vertical`,length:`16px`})]},e.key??`${e.text}${t}`)})]}),(0,Z.jsx)(qp,{icons:M,featureItems:c})]})]}),le&&(0,Z.jsx)(Sp,{$activeView:r,$isCollapsed:S,children:(0,Z.jsx)(xp,{isVisible:f,$isFullHeight:!0})})]})}})))()}var om,sm;function cm(){return(cm=e((()=>{om=a(),r(),sm=(0,om.lazy)(()=>i(()=>Promise.resolve().then(()=>(am(),nm)).then(e=>({default:e.ControlBlock})),void 0))})))()}var lm,um;function dm(){return(dm=e((()=>{F(),Kt(),oe(),a(),R(),op(),Cp(),ps(),Wi(),Hp(),Jp(),Zp(),lm=o(),um=({leftSideInner:e,rightSideInner:t,isHaveControlBlock:n,activeView:r,featuresObj:{icons:i,featureItems:a,featureRightButtons:o,featureLeftButtons:s,featureSearching:{isActiveSearching:c,showSearchBlock:l,searchQueryLocalValue:u,placeholderSearchBlock:d}},$borderTopRounded:f,collapseButtonPlacement:p=`inside`})=>{let{isCollapsed:m}=Wn(),h=[...t??[],...o],g=[...s,...e??[]];return(0,lm.jsx)(qt,{isOpen:n,sizeOnOpen:41,unMountOnClose:!0,children:(0,lm.jsxs)(Yp,{$activeView:r,$borderTopRounded:p!==`above`&&f,$isVisibleSearching:c&&l,$calculatedSearchQuery:u,$placeholderSearchBlock:d,$collapsedTable:m,children:[(0,lm.jsxs)(de,{alignment:`center`,style:{flexWrap:`nowrap`},children:[p===`inside`&&(0,lm.jsx)(ap,{}),(0,lm.jsx)(Xp,{children:g?.map((e,t,n)=>(0,lm.jsx)(Vp,{...e,index:t,isLastButtonInnArray:t===n.length-1,showLabel:!0},e.key??`${e.text}${t}`))})]}),c&&(0,lm.jsx)(`div`,{className:Ui.searchControlBlock,children:(0,lm.jsx)(xp,{isVisible:l})}),(0,lm.jsxs)(I,{$css:`display: flex;`,className:Ui.rightControlBlock,children:[!!h.length&&(0,lm.jsxs)(lm.Fragment,{children:[h.map((e,t,n)=>(0,lm.jsx)(Vp,{...e,index:t,isLastButtonInnArray:t===n.length-1,showLabel:!0},e.key??`${e?.text} ${t}`)),!!i.length&&(0,lm.jsx)(Rp,{orientation:`vertical`,length:`16px`})]}),(0,lm.jsx)(qp,{icons:i,featureItems:a})]})]})})}})))()}function fm({columnConfig:e,tableConfigSorting:t,tableConfigFiltering:n,tabIndex:r,columnIsPinned:i,reorderInHeaderIsActive:a,subRowIsActiveAndColumnWithArrow:o,...s}){let c=In(),l=c.sortState?.find(e=>e.columnKey===s.column.key),u=n&&e.filtering,d=t&&e.sortingType,f=!e.subRow?.hideHeaderExpandAllArrow,p=o&&f,h=l?.columnKey===s.column.key||c.sortIsVisible;return(0,pm.jsxs)(I,{className:U.headerCellContainer,children:[(p||a||i)&&(0,pm.jsxs)(I,{className:U.headerCellLeftIcons,children:[p&&(0,pm.jsx)(nf,{}),a&&(0,pm.jsx)(I,{$css:`display: inline;`,children:(0,pm.jsx)(Ni,{animated:!0,placement:`top`,target:(0,pm.jsx)(Xe,{color:m.textTertiary,size:`xs`}),text:`Перетащить колонку`})}),i&&(0,pm.jsx)(I,{$css:`display: inline;`,children:(0,pm.jsx)(Ni,{animated:!0,placement:`top`,target:(0,pm.jsx)(Ze,{color:m.textSecondary,size:`xs`}),text:`Колонка закреплена`})})]}),typeof s.column.name==`string`?(0,pm.jsx)(Ut,{tooltipText:s.column.name,className:U.headerCellTextContent,variant:`BodyXS`,tooltipProps:{placement:`top`},children:s.column.name}):(0,pm.jsx)(ne,{className:U.headerCellTextContent,children:s.column.name}),(u||d)&&(0,pm.jsxs)(I,{className:U.headerCellRightIcons,children:[u&&(0,pm.jsx)(I,{children:(0,pm.jsx)(Nc,{columnConfig:e,tabIndex:r})}),d&&(0,pm.jsx)(I,{className:`${U.headerCellFilterSorting} ${h?U.headerCellSortingIsActive:``} ${U.headerCellSortingIsAvailable}`,children:(0,pm.jsx)(kd,{columnKey:s.column.key,columnSorted:l,setSortState:c.setSortState})})]})]})}var pm;function mm(){return(mm=e((()=>{F(),be(),Vt(),P(),S(),a(),Pi(),R(),Pc(),Ad(),rf(),Gi(),pm=o()})))()}var hm,gm,_m,vm,ym;function bm(){return(bm=e((()=>{fe(),Mt(),hm=t(a(),1),u(),R(),co(),fo(),gm=o(),_m=p.div`
  display: flex;
  align-items: center;
  gap: 16px;
`,vm=p(ye)`
  margin-left: 12px;
`,ym=({buttons:e,isHaveSomeFeatureInSidebar:t=!1,collapsedDropdownProps:n,bottom:r=24,forceShow:i=!1,size:a=`s`})=>{let{selectedRows:o,selectingRowConfig:s}=$a(),{selectingRowsIsActive:c}=s,l=Yn(),u=Hn(),d=(0,hm.useRef)(null),f=o?.size??0,p=(0,hm.useMemo)(()=>({isOpen:u.isOpen,width:u.width,togglePanelWidth:44}),[u.isOpen,u.width]),m=(0,hm.useRef)(e=>{}),h=c&&f>0,g=(0,hm.useMemo)(()=>h?(0,gm.jsx)(`div`,{ref:d,children:(0,gm.jsx)(uo,{isHaveRightDivider:!1,hideCheckbox:!0,onChangeHandlerRef:m})}):null,[m,h]),_=(0,hm.useMemo)(()=>h?(0,gm.jsx)(_m,{children:(0,gm.jsx)(vm,{text:`Сбросить всё`,size:a===`xs`?`xxs`:`s`,onClick:()=>m.current({clearButtonClicked:!0,checkedAll:!0})})}):null,[a,m,h]);return!l||!i&&(f===0||!c)?null:(0,gm.jsx)(Nt,{containerRef:l,leftSection:g,middleSection:_,buttons:e,sidebarConfig:p,isHaveSomeFeatureInSidebar:t,collapsedDropdownProps:n,selectedCount:f,useTableDropdown:!0,minPadding:24,bottom:r,size:a})}})))()}var xm;function Sm(){return(Sm=e((()=>{xm=`/dais-ui/pr-preview/pr-310/assets/no-rows-image-DIn5rd_B.png`})))()}var Cm,wm,Tm;function Em(){return(Em=e((()=>{Ce(),be(),S(),a(),u(),Sm(),Cm=o(),wm=p.div`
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
`,Tm=({text:e})=>(0,Cm.jsxs)(wm,{children:[(0,Cm.jsx)(ee,{className:`img`,src:xm,width:`122px`,height:`98px`,alt:`Картинка для случая, когда в таблице нет данных`}),(0,Cm.jsx)(M,{className:`text`,color:m.surfaceSolidTertiary,children:e??`Нет данных по заданным параметрам`})]})})))()}var Dm;function Om(){return(Om=e((()=>{Dm=[-5,-15]})))()}var km,Am;function jm(){return(jm=e((()=>{Ct(),u(),km=p.button`
  ${Ot}
`,Am=p.div`
  position: ${({$isFixed:e})=>e?`fixed`:`absolute`};
  display: inline-block;
  left: ${({position:e})=>e.x}px;
  top: ${({position:e})=>e.y}px;

  ${({$zIndex:e})=>e!==void 0&&f`
      z-index: ${e};
    `}
`})))()}var Mm,Nm,Pm;function Fm(){return(Fm=e((()=>{Mm=t(a(),1),Zc(),R(),Om(),jm(),Nm=o(),Pm=()=>{let{isOpen:e,items:t,position:n,close:r,onItemSelect:i,offset:a,open:o,...s}=Rn(),c=(0,Mm.useRef)(null),l=(0,Mm.useCallback)(e=>{e?.click()},[]);return!e||!n?null:t&&(0,Nm.jsx)(Am,{position:n,ref:c,$isOpen:e,children:(0,Nm.jsx)(Xc,{items:t,portal:c,offset:a??Dm,onItemSelect:i,listWidth:void 0,closeOnOverlayClick:!1,isOpen:e,onClose:r,...s,children:(0,Nm.jsx)(km,{ref:l,type:`button`})},`${n.x}-${n.y}`)})}})))()}var Im,Lm;function Rm(){return(Rm=e((()=>{Im=a(),Lm=e=>{let{active:t,showSubtitleDelay:n=1e4}=e,[r,i]=(0,Im.useState)({showOverlay:!1,showSubtitle:!1,elapsedTime:0});return(0,Im.useEffect)(()=>{if(!t){i({showOverlay:!1,showSubtitle:!1,elapsedTime:0});return}i({showOverlay:!0,showSubtitle:!1,elapsedTime:0});let e=Date.now(),r=setTimeout(()=>{i(e=>({...e,showSubtitle:!0}))},n),a=setInterval(()=>{i(t=>({...t,elapsedTime:Math.floor((Date.now()-e)/1e3)}))},1e3);return()=>{clearTimeout(r),clearInterval(a)}},[t,n]),r}})))()}var zm,Bm,Vm,Hm,Um,Wm,Gm,Km;function qm(){return(qm=e((()=>{Se(),h(),S(),x(),y(),bt(),a(),u(),it(),Rm(),zm=o(),Bm=()=>f(b.h3Bold),Vm=()=>f(b.bodyM),Hm=p.h3`
  padding: 0;
  margin: 0;
  margin-bottom: 6px;
  ${()=>Bm()}
  text-align: center;
  color: ${()=>m.textPrimary};
  opacity: 0;
  animation: ${yt} 0.3s ease-out forwards;
  animation-delay: 0.2s;
  transition: ${lt};
`,Um=p.h3`
  padding: 0;
  margin: 0;
  min-height: 20px;
  ${()=>Vm()}
  text-align: center;
  color: ${()=>m.textSecondary};
  opacity: 0;
  transform: translateY(-10px);
  transition: ${lt};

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
  transition: ${lt};
  animation: ${yt} 0.1s ease-out forwards;
`,Gm=p.div`
  margin-bottom: ${_.spacing4x};
  align-self: center;
  transition: ${lt};
  animation: ${yt} 0.2s ease-out forwards;
  animation-delay: 0.1s;
`,Km=({loadingOverlayConfig:e={},containerStyle:t})=>{let{active:n=!0,spinner:r=(0,zm.jsx)(k,{view:`secondary`,size:`l`}),title:i=`Загрузка таблицы`,subtitle:a=``,showSubtitleDelay:o=1e4}=e,{showOverlay:s,showSubtitle:c}=Lm({active:n,showSubtitleDelay:o});return s?(0,zm.jsxs)(Wm,{style:t,children:[(0,zm.jsx)(Gm,{children:r}),(0,zm.jsx)(Hm,{children:i}),(0,zm.jsx)(Um,{$show:c,children:c?a:``})]}):null}})))()}var Jm,Ym,Xm,Zm,Qm;function $m(){return($m=e((()=>{j(),he(),P(),Ct(),Jm=t(a(),1),u(),R(),H(),sa(),Ym=o(),Xm=p.div(()=>({border:`1px solid ${V.border}`,borderTop:`none`,borderBottomLeftRadius:`8px`,borderBottomRightRadius:`8px`,backgroundColor:V.white,padding:`4px`})),Zm=p(ce)`
  ${({$hideQuickJump:e})=>e&&f`
      .pagination-actions.pagination-type-default.pagination-has-perpage-select {
        flex-direction: row;
      }
    `}
`,Qm=e=>{let{onChangePageValue:t,onChange:n,setPaginationHeight:r,size:i=`s`,responsiveSlots:a=!1,onResize:o,value:s,count:c,...l}=e??{},u=(0,Jm.useRef)(null),d=qn(),[f,p]=(0,Jm.useState)(void 0),[m,h]=(0,Jm.useState)(!0),g=a&&f===1,_=l.perPage,v=(0,Jm.useMemo)(()=>{if(c&&_)return Math.ceil(c/_)},[c,_]),y=(0,Jm.useCallback)(()=>{d?.current?.scrollToCell({rowIdx:0,idx:0})},[d]),b=(0,Jm.useCallback)((e,t)=>{n?.(e,t,y)},[n,y]),x=(0,Jm.useCallback)(e=>{t?.(e,y)},[t,y]),S=(0,Jm.useCallback)(()=>{s&&s>1&&(n?n(s-1,_,y):t&&t(s-1,y))},[s,_,n,t,y]),C=(0,Jm.useCallback)(()=>{s&&v&&s<v&&(n?n(s+1,_,y):t&&t(s+1,y))},[s,v,_,n,t,y]),w=(0,Jm.useMemo)(()=>g?(0,Ym.jsx)(D,{size:i,view:`clear`,onClick:S,disabled:!s||s<=1,children:(0,Ym.jsx)(et,{})}):void 0,[g,i,S,s]),T=(0,Jm.useMemo)(()=>g?(0,Ym.jsx)(D,{size:i,view:`clear`,onClick:C,disabled:!s||!v||s>=v,children:(0,Ym.jsx)(Ve,{})}):void 0,[g,i,C,s,v]);return(0,Jm.useEffect)(()=>{if(!u.current||!r)return;let e=Dt(e=>{let t=e[0];if(t){let{contentRect:{height:e,width:n}}=t;r(e),o?.(n);let[s,c]=oa(i,n);a&&(p(()=>s),h(c))}});return e.observe(u.current),()=>{e.disconnect()}},[r,i,a]),(0,Ym.jsx)(`div`,{ref:u,children:(0,Ym.jsx)(Xm,{children:(0,Ym.jsx)(Zm,{...na,size:i,value:s,count:c,hasQuickJump:a?m:l.hasQuickJump,slots:a?f:l.slots,leftContent:w,rightContent:T,onChange:n?b:void 0,onChangePageValue:t?x:void 0,$hideQuickJump:a?!m:!1,...l})})})}})))()}function eh(e,t,n){return e===t}var th,nh,rh,ih;function ah(){return(ah=e((()=>{F(),Ct(),th=t(a(),1),fn(),nh=l(),R(),up(),pp(),Fm(),qm(),$m(),ps(),H(),Gi(),bm(),rh=o(),ih=({containerProps:{viewProp:{activeView:e,view:t},controlBlock:n,containerId:r,sidebarBlock:i,refTableGlobalContainer:a,refTableContainer:o,$borderLeftTopRadiusRounded:s,$borderRightTopRadiusRounded:c,$borderLeftBottomRadiusRounded:l,$borderRightBottomRadiusRounded:u,$containerStyle:d,$columnsGroupingIsActive:f,$containerCss:p,$css:m,$fullScreened:h,fullScreenPortal:g,$tableAndSidebarContainerHeightStyle:_,$highlightActiveType:v,collapseButtonPlacement:y,collapseButtonAboveRightSlot:b,$borderTopRounded:x,isHaveSomeFeatureInSidebar:S},dataGridProps:{className:C,rowSize:w,refTable:T,onCellContextMenu:E,...D},pagination:O,setPaginationHeight:k,loadingOverlayConfig:ee,containerStyle:A,massActionPanel:j})=>{let{openHeaderContextMenu:te,enableHeaderContextMenu:ne,enableCellContextMenu:re,openCellContextMenu:ie}=Rn(),ae=eh(`cards`,e,t),oe=!ae,se=h?U.tableContainerFullScreened:``,{isCollapsed:M,enableCollapse:ce}=Wn(),le=ut(),N=(0,th.useMemo)(()=>({maxHeight:0,opacity:0,overflow:`hidden`}),[]),ue=(0,rh.jsx)(us,{ref:a,id:r,className:`${U.tableContainer} ${se} ${e}-view-container-all`,$activeView:e,$isHaveRowHeightAnimation:!0,$borderRightTopRadiusRounded:c,$borderLeftTopRadiusRounded:s,$borderLeftBottomRadiusRounded:l,$borderRightBottomRadiusRounded:u,$rowHeight:w,$fullScreened:h,$columnsGroupingIsActive:f,$containerCss:p,style:d,$css:m,$highlightActiveType:v,...ne&&{onContextMenu:e=>{te(e)}},$isCollapsed:M,$isEnabledCollapse:ce,$activeTheme:le,children:ee?.active?(0,rh.jsx)(Km,{loadingOverlayConfig:ee,containerStyle:A}):(0,rh.jsxs)(rh.Fragment,{children:[y===`above`&&(0,rh.jsx)(lp,{activeView:e,$borderTopRounded:x,rightSlot:b}),(0,rh.jsx)(fp,{children:n}),ae&&(0,rh.jsx)(I,{className:`${U.table} ${U.tableCardsViewContainer}`,style:{...D.style,...M&&N},children:t.typeCardsRender}),oe&&(0,rh.jsxs)(I,{className:U.tableSidebarLayout,style:{..._,...M&&N},children:[(0,rh.jsx)(`div`,{className:U.tableSidebarTableContainer,ref:o,children:(0,rh.jsx)(pn,{ref:T,className:`${U.table}-light ${U.tableRowsViewContainer} ${C??``}`,rowHeight:B[w].rowHeight,summaryRowHeight:B[w].rowHeight,...D,style:{...D.style},...re&&{onCellContextMenu:(e,t)=>{ie(e,t)}}})}),i,j?.show!==!1&&(0,rh.jsx)(ym,{buttons:j?.buttons,isHaveSomeFeatureInSidebar:S,collapsedDropdownProps:j?.collapsedDropdownProps,bottom:j?.bottom,forceShow:j?.show===!0,size:j?.size})]}),O&&(0,rh.jsx)(Qm,{...O,setPaginationHeight:k}),(0,rh.jsx)(Pm,{})]})});return h&&g?(0,nh.createPortal)(ue,g):ue}})))()}var oh,sh,ch;function lh(){return(lh=e((()=>{oh=t(a(),1),Hr(),Ds(),Hc(),Cl(),qd(),Or(),al(),ha(),fl(),ja(),ba(),yo(),ir(),co(),Br(),qf(),Yf(),Gi(),Zf(),mm(),sh=o(),ch=({columnConfig:e,tableConfig:t,selectingRowsIsActive:n,isLoadingTable:r,pinnedCols:i,hiddenCols:a,reorderIsActive:o,reorderInHeaderIsActive:s,showRowInstruments:c,keyText:l,tableConfigKeyTextBoolean:u,colsWithKeyTextMap:d,editModeEnabled:f})=>{let p=!!t.filtering,m=!!t.sorting,h=f,g=!!t.rowsGrouping,_=!!t.subRows,v=!!t.rowDetailPanel,y=(t.rowsGrouping??{})?.groupByState?.[0],b=(0,oh.useMemo)(()=>{let o=ka({rowsGroupingIsActiveInConfig:g,groupByArr:y??[],columnConfig:e,tableConfigGroupedColumnProps:t.rowsGrouping?.groupedColumnProps,pinnedCols:i}),d=n?c?{...vo,cellClass:`${vo?.cellClass??``} ${ma}`,headerCellClass:`${vo?.headerCellClass??``} ${ma}`,summaryCellClass:`${vo?.summaryCellClass??``} ${ma}`}:vo:null,b=[...n?[d]:[],...c?[dl]:[],...o],x=u?xl(b,l):b,S=new Set(a),C=S.size?x.filter(e=>!S.has(e.key)):x,w=new Set(i);return C.map((e,n,i)=>{let a=w.has(e.key),o=i[0]?.key,c=s&&!il(e.key)&&e.key!==`_group-col`,u=_&&Fr(e.subRow?.isColumnWithArrow,l),d=!!e.filtering,g=!!e.sortingType,y=n=>{if(Ts(e))return!0;if(!h||r||v&&vr(n)||n?.skeletonXXXXXXXXX)return!1;let i=_,a=t?.editing?.rowEditable;if(!i)return Es(e.editingCell,n,a);let{lvl:o}=Pr(n);return Es(o===0?e.editingCell:e.subRow?.editingCell,n,a)},b;b=e.key===`checkbox-row`||e.key===`row-instruments-column-key`||e.renderHeaderCell||!p&&!m&&!s&&!a&&!u||!e.filtering&&!e.sortingType&&!s&&!a&&!u?e.renderHeaderCell:t=>(0,sh.jsx)(fm,{columnConfig:e,tableConfigSorting:m,tableConfigFiltering:p,columnIsPinned:a,reorderInHeaderIsActive:c,subRowIsActiveAndColumnWithArrow:u,...t});let x=r=>{let i=(0,sh.jsx)(Kf,{renderCellProps:r,column:e,tableConfigSubRows:t.subRows,tableConfigRowDetailPanel:t.rowDetailPanel,currIndex:n,indexZeroColKey:o,keyText:l,editModeEnabled:y(r.row)});return e.key===`checkbox-row`?(0,sh.jsx)(oo,{...r,children:i}):i},S=(()=>{if(Ts(e))return e.renderEditCell;if(h&&!r)return r=>(0,sh.jsx)(Jf,{renderEditCellProps:r,column:e,tableConfigSubRows:t.subRows,tableConfigRowDetailPanel:t.rowDetailPanel,currIndex:n,indexZeroColKey:o,keyText:l})})(),C=t.resizableColumn&&e.resizable,T=v?Tr({indexZeroColKey:o,currIndex:n,arr:i,columnColSpan:e.colSpan}):e.colSpan,E=(()=>{if(e?.cellClass||f&&e.editingCell)return t=>{let n=``,{lvl:r}=Pr(t),i=Vr(t),a=Xf(e?.cellClass,i);if(a&&(n+=` ${a}`),!f)return n||void 0;y(t)&&(n+=` ${U.editableCell}`);let o=(r===0?e.editingCell?.editedSuccessfully?.value(i,r):e.subRow?.editingCell?.editedSuccessfully?.value(i,r))&&U.editedSuccessfullyCell;o&&(n+=` ${o}`);let s=(r===0?e.editingCell?.error?.value(i,r):e.subRow?.editingCell?.error?.value(i,r))&&U.editedWithErrorCell;return s&&(n+=` ${s}`),n||void 0}})();return{...e,renderHeaderCell:b,minWidth:e.minWidth??_f({isHaveFiltering:d,isHaveSorting:g,columnIsPinned:a,subRowIsActiveAndColumnWithArrow:u,reorderForColIsActive:c}),renderCell:x,editable:y,renderEditCell:S,resizable:C,draggable:c,cellClass:E,...a&&{frozen:!0},...T&&{colSpan:T}}})},[e,t.resizableColumn,n,r,_,h,p,m,v,g,s,y,i,a,c,l,u]),{reorderedColumns:x,onColumnsReorder:S,setColumnsOrder:C,columnsOrder:w,getDefaultColumnsOrder:T}=Kd({columns:b,reorderIsActive:o,tableConfigColumnsControl:t.columnsControl,columnConfig:e,selectingRowsIsActive:n,rowsGroupingIsActive:g,showRowInstruments:c,tableConfigKeyTextBoolean:u,keyText:l,colsWithKeyTextMap:d});return{columns:b,reorderedColumns:x,columnsOrder:w,getDefaultColumnsOrder:T,setColumnsOrder:C,onColumnsReorder:S}}})))()}var uh,dh,fh,ph;function mh(){return(mh=e((()=>{uh=a(),Gi(),dh=`[role="columnheader"]`,fh={row:`aria-rowindex`,col:`aria-colindex`},ph=({tableConfig:e,refTableX:t})=>{let{onHeaderContextMenu:n,onHeaderContextMenuDropDown:r,onCellContextMenu:i,onCellContextMenuDropDown:a}=e,[o,s]=(0,uh.useState)({isOpen:!1,position:null,items:null,targetElement:void 0}),c=(0,uh.useCallback)(({position:e,items:t=null,asyncParams:n,targetElement:r=void 0,context:i})=>{s({isOpen:!0,position:e,items:t,asyncParams:n,targetElement:r,context:i})},[]),l=(0,uh.useCallback)(()=>{s(e=>({...e,isOpen:!1,items:null,asyncParams:void 0,targetElement:void 0,context:void 0}))},[]),u=(0,uh.useCallback)(e=>{if(!(e.target instanceof HTMLElement))return;let t=e.target.closest(dh);if(t)return`innerText`in t&&t.innerText?{columnLabel:String(t.innerText),columnHeader:t}:void 0},[]),d=(0,uh.useCallback)(()=>t.current?.element?.querySelectorAll(`.${U.headerRow}`).length||0,[t]),f=(0,uh.useCallback)((e,t)=>{let n=e.getAttribute(fh.col),r=e?.parentElement?.getAttribute(fh.row);if(n===null||r===null)return null;let i=parseInt(n,10);return{rowIdx:-(t-parseInt(r??`1`,10)+1),idx:i-1}},[]),p=(0,uh.useCallback)(e=>{let i=u(e)?.columnLabel,a=u(e)?.columnHeader,o;if(e.currentTarget instanceof HTMLElement&&(o=e.currentTarget),!i||(n&&n(e,i,o),!r))return;let s=o?.getBoundingClientRect()??{left:0,top:0};e.preventDefault();let l={columnLabel:i},p={x:e.clientX-s.left,y:e.clientY-s.top},m={type:`header`,data:{header:{columnLabel:i}}},h=()=>{if(a instanceof HTMLElement){let e=f(a,d());e&&t.current?.selectCell(e)}};if(r.onOpen){r.onOpen(l),c({position:p,asyncParams:{type:`header`,params:l},targetElement:o,context:m}),h();return}let g=r.getDropDownItems(l);g&&g.length>0&&(c({position:p,items:g,targetElement:o,context:m}),h())},[u,n,r,c,f,d,t]),m=(0,uh.useCallback)((e,t)=>{if(i&&i(e,t),!a)return;t.preventDefault();let n=t.currentTarget.closest(`.${U.table}`),r={row:e.row,column:e.column},o={x:t.clientX-(n?.getBoundingClientRect().left||0),y:t.clientY-(n?.getBoundingClientRect().top||0)},s={type:`cell`,data:{cell:{row:e.row,column:e.column,selectCell:e.selectCell}}};if(a.onOpen){a.onOpen(r),c({position:o,asyncParams:{type:`cell`,params:r},targetElement:t.currentTarget,context:s});return}let l=a.getDropDownItems(r);l&&l.length>0&&c({position:o,items:l,targetElement:t.currentTarget,context:s})},[i,a,c]),h=o.context?.type,g=(0,uh.useMemo)(()=>{let e=h===`header`?r:a??r;if(!e)return{};let{type:t,getDropDownItems:n,onItemSelect:i,onOpen:o,...s}=e;return s},[h,a,r]),_=(0,uh.useMemo)(()=>{if(!o.isOpen)return null;let e=o.asyncParams;return e?e.type===`header`?r?.getDropDownItems(e.params)??null:a?.getDropDownItems(e.params)??null:o.items},[o,r,a]);return(0,uh.useMemo)(()=>({...o,...g,items:_,open:c,close:l,enableHeaderContextMenu:!!n||!!r,enableCellContextMenu:!!i||!!a,openHeaderContextMenu:p,openCellContextMenu:m,getClosestColumn:u,onItemSelect:(e,t)=>{o.context?o.context.type===`header`&&o.context.data.header?r?.onItemSelect?.(e,o.context.data.header,t):o.context.data.cell&&a?.onItemSelect?.(e,o.context.data.cell,t):l()}}),[o,g,_,c,l,n,r,i,a,p,m,u])}})))()}var hh,gh;function _h(){return(_h=e((()=>{hh=a(),Rs(),gh=({filters:e,setFilters:t,rowSize:n,setRowSize:r,sortColumns:i,setSortColumns:a,sortIsVisible:o,setSortIsVisible:s,tableConfig:c,headerContextValue:l,rowContextValue:u,isExpandedAllRows:d,toggleExpandAllButton:f,activeView:p,setActiveView:m})=>{let h=(0,hh.useMemo)(()=>({...u,rowSize:n}),[u,n]);return{headerContextValueTotal:(0,hh.useMemo)(()=>({filters:e,setFilters:t,clearedFiltersValue:Is(c?.filtering),sortState:i,setSortState:a,sortIsVisible:o,setSortIsVisible:s,...l,rowSize:n,setRowSize:r,onRowSizeChange:c.rowSize?.onRowSizeChange,isExpandedAllRows:d,toggleExpandAllButton:f,activeView:p,setActiveView:m}),[e,t,c?.filtering,c.rowSize?.onRowSizeChange,i,a,o,s,l,n,r,d,f,p,m]),rowContextValueTotal:h}}})))()}var vh,yh;function bh(){return(bh=e((()=>{vh=a(),Rs(),yh=({columnConfig:e,tableConfig:t,rows:n,infinityScrollActiveInConfig:r,paginationActiveInConfig:i,searchingActiveInConfig:a,searchQuery:o,isManualSearching:s})=>{let[c,l]=t.filtering?.state??[],u=!!t.filtering,d=!!t?.filtering?.manualFiltering,f=t.filtering?.filtersInfo,p=t.filtering?.clearedValue;return{filtersAreVisible:(0,vh.useMemo)(()=>u&&!!c&&Object.entries(c).some(e=>{let t=e[0],n=e[1],r=Array.isArray(n);return!(!(r&&n.length||!r&&n)||n===(f&&t in f?f[t]?.clearedValue:p?.[t]))}),[p,c,f,u]),filteredRows:(0,vh.useMemo)(()=>{if(r||i)return n;let t=[...n];if(a&&o?.trim()&&!s){let n=o.trim().toLowerCase();t=t.filter(t=>e.some(e=>e.searching?e.searching.valueInRow(t).toString().toLowerCase().includes(n):(t[e.key]?.toString().toLowerCase()||``).includes(n)))}if(!u||!c||d)return t;let l=e.filter(e=>!!e.filtering);return l.length?t.filter(e=>l.every(t=>{if(!t.filtering.valueInRow||!t.filtering.filter)return!0;let n=t.filtering.valueInRow(e),r=c[t.filtering.keyInFilterState];return t.filtering.component===`input`?t.filtering.filter===`includes`?!r||n.toString().toLowerCase().includes(r.toLowerCase()):t.filtering.filter===`startWith`?!r||n.toString().toLowerCase().startsWith(r.toLowerCase()):t.filtering.filter===`equal`?!r||n.toString().toLowerCase()===r.toString().toLowerCase():t.filtering.filter(r,n.toString()):t.filtering.component===`select`?!(`filteringType`in t.filtering.filter)||typeof t.filtering.filter.filteringType!=`function`||(t.filtering.filter.typeOfValue,t.filtering.filter.filteringType(r,n.toString())):t.filtering.component!==`custom`||t.filtering.filter(r,n)})):t},[r,i,n,a,o,s,u,c,d,e]),filters:c,setFilters:l,clearedFiltersValue:Is(t?.filtering)}}})))()}var xh,Sh,Ch;function wh(){return(wh=e((()=>{xh=a(),Mr(),Sh=({r:e,parentId:t,getRowIsExpanded:n,rowKeyGetter:r,getSubRows:i})=>{let a=i?.(e),o=!!a?.length,s=[{...e,...t&&{treeId:`${t}`}}];if(!o||!r)return s;let c=r(e);return!c||!n(c)||a.forEach((e,a)=>{let o=Sh({r:e,getRowIsExpanded:n,rowKeyGetter:r,getSubRows:i,parentId:`${t?`${t}`:`${c.toString()}`}.${Ar}.${a}`});s.push(...o)}),s},Ch=({rows:e,tableConfig:t,groupedCols:n})=>{let r=(0,xh.useState)(()=>new Set),i=t.subRows?.expandedIdsState??r,[a,o]=i;(0,xh.useEffect)(()=>{n&&o(new Set)},[n]);let s=!!t.subRows,c=(0,xh.useMemo)(()=>{if(!s)return null;let n=t.subRows?.rowKeyGetter,r=t.subRows?.getSubRows;return e.reduce((e,t)=>(Sh({r:t,getRowIsExpanded:()=>!0,rowKeyGetter:n,getSubRows:r}).forEach(t=>{let r=n?.(t);r&&e.add(r)}),e),new Set)},[e,s]),l=(0,xh.useMemo)(()=>{if(!s||a.size===0)return e;let n=t.subRows?.rowKeyGetter,r=t.subRows?.getSubRows;return e.reduce((e,t)=>{let i=Sh({r:t,getRowIsExpanded(e){return a.has(e)},rowKeyGetter:n,getSubRows:r});return e.push(...i),e},[])},[a,e,s]),u=s&&!!c&&c.size===l.length,d=(0,xh.useMemo)(()=>{let e=t.rowsGrouping?.expandAllBtn?.expandedAll;return s&&e?e({allRowsIds:c,shownRows:l,expandedRowsIds:a}):null},[c,l,s])??u;return{flattenedRows:l,expandedRowsIdsStateAndSetter:i,expandedRowsIds:a,isExpandedAllRows:d,toggleExpandAllButton:(0,xh.useCallback)(()=>{d?o(new Set):c&&o(c)},[c,d,o])}}})))()}var Th,Eh;function Dh(){return(Dh=e((()=>{Th=a(),ji(),Eh=(e,t)=>{let[n,r]=(0,Th.useState)(null),i=(0,Th.useMemo)(()=>e.map(e=>e.key).join(`,`),[e]),a=(0,Th.useCallback)(()=>{r(`calc(100% - 0.005px)`);let e=setTimeout(()=>r(null),50);return()=>clearTimeout(e)},[]);return(0,Th.useLayoutEffect)(()=>{a()},[i,a]),(0,Th.useEffect)(()=>{if(!t?.current)return;let e=t.current,n=Ai.recalculateWidth;return e.addEventListener(n,a),()=>{e.removeEventListener(n,a)}},[t,a]),{widthOfTable:n}}})))()}var Oh,kh;function Ah(){return(Ah=e((()=>{Oh=a(),$i(),ps(),Dh(),kh=({tableConfig:e,reorderedColumns:t,filtersAreVisible:n,style:r,controlBlockIsHave:i,fullScreened:a,paginationActiveInConfig:o,paginationCustomSize:s,paginationHeight:c,isSearchingBellow:l,tableCollapsingValue:u,refTableContainer:d,collapseButtonPlacement:f=`inside`})=>{let p=JSON.stringify(r??{}),m=u.enableCollapse&&u.isCollapsed,h=a?{...e.containerStyle,height:Qi.HEIGHT_TABLE_CONTAINER,maxHeight:Qi.HEIGHT_TABLE_CONTAINER}:m&&i?{...e.containerStyle,height:`41px`}:!e.containerStyle?.height&&!e.containerStyle?.maxHeight?{height:`350px`,maxHeight:`350px`,...e.containerStyle}:e.containerStyle,{widthOfTable:g}=Eh(t,d),{styleMemo:_,tableAndSidebarContainerHeightStyle:v}=(0,Oh.useMemo)(()=>{let t=fs(e?.containerStyle?.height,e?.containerStyle?.maxHeight,i,n,a,o,c,s,l,m,f),r={height:t.height,maxHeight:t.maxHeight},u={height:`100%`,maxHeight:`100%`};return{styleMemo:{...JSON.parse(p),...u,...g!==null&&{width:g}},tableAndSidebarContainerHeightStyle:r}},[e?.containerStyle?.height,e?.containerStyle?.maxHeight,i,n,a,o,c,s,l,m,p,g,f]);return{styleMemo:_,containerStyleResult:h,tableAndSidebarContainerHeightStyle:v}}})))()}var jh;function Mh(){return(Mh=e((()=>{jh=({tableConfig:e})=>{let t=e.isLoading,{boolean:n,skeletonRowsCount:r}=t===void 0?{boolean:!1,skeletonRowsCount:10}:typeof t==`boolean`?{boolean:t,skeletonRowsCount:10}:t;return{isLoadingTable:n,skeletonRowsCount:r}}})))()}var Nh,Ph;function Fh(){return(Fh=e((()=>{Nh=a(),Ph=({onCellClickExternal:e})=>(0,Nh.useCallback)((t,n)=>{e&&e(t,n),(typeof t.column?.editable==`function`&&t.column?.editable?.(t.row)||t.column?.editable)&&!window.getSelection()?.toString()&&(n.preventGridDefault(),t.selectCell(!0))},[e])})))()}function Ih(e,t){return t!==-1}var Lh,Rh,zh;function Bh(){return(Bh=e((()=>{Lh=a(),Mr(),jf(),Rh=e=>typeof e==`object`?Array.isArray(e)?[...e]:{...e}:e,zh=({rows:e,tableConfig:t})=>{let n=t.editing,r=n?.onRowsChange,i=n?.subRowsKey,a=!!n&&!!r&&!!n.rowKeyGetter;return{onRowsChangeLastVersion:(0,Lh.useMemo)(()=>{if(a)return((t,a)=>{let o=[...e],s={column:a.column,indexes:[],rows:[]};a.indexes.forEach(e=>{let r=t[e],a=o[e],{treeId:c,...l}=r;if(c){let e=c.split(`.`);if(i){let t=i.split(`.`);e=e.map(e=>e===`subRows`?[t]:e).flat(1)}let t=o.findIndex(t=>n.rowKeyGetter(t)===e[0]),r=o[t];if(Ih(r,t)){let n=e.slice(1).join(`.`),i=Af(r,n),a=l;s.rows.push({before:Rh(i),after:a}),s.indexes.push(t),kf(r,n,a)}return}let u=o.findIndex(e=>n.rowKeyGetter(e)===n.rowKeyGetter(a));if(u>=0){let e=o[u],t=r;s.indexes.push(u),s.rows.push({before:Rh(e),after:t}),o[u]=t}}),r(o,s)})},[e,a,r])}}})))()}var Vh;function Hh(){return(Hh=e((()=>{Vh=(e,t)=>{let n=[],r=!1,i,a=!1;return[(...o)=>{if(a)return;if(r){n=[e,o];return}let s=e(...o);return r=!0,i=window.setTimeout(()=>{n.length&&n?.[0]&&n?.[1]&&(n[0](...n[1]),n=[]),r=!1},t),s},()=>{a=!0,clearTimeout(i)}]}})))()}var Uh,Wh;function Gh(){return(Gh=e((()=>{Uh=a(),Hh(),Wh=({onScrollExternal:e,infinityScrollHandler:t,isHaveActiveInfinityScroll:n,onScrollInternal:r})=>({onScroll:(0,Uh.useMemo)(()=>{let i=n?Vh(t,200)[0]:null;return t=>{r?.(t),i?.(t),e?.(t)}},[t,n,e,r])})})))()}var Kh;function qh(){return(qh=e((()=>{Pa(),Kh=({tableConfigExternal:e})=>{if(!e)return{tableConfig:e};let{rowsGrouping:t}=e||{};return t?{tableConfig:{...e,...t&&{subRows:Na(t)}}}:{tableConfig:e}}})))()}var Jh,Yh;function Xh(){return(Xh=e((()=>{Jh=a(),Or(),Mr(),H(),Yh=({rowClassExternal:e,tableConfigSubRowsBoolean:t,tableConfigRowDetailBoolean:n})=>({rowClass:(0,Jh.useCallback)((r,i)=>{let a=e?.(r,i)??``,o=``,s=!t||r?.treeId===void 0,c=n&&vr(r);return s&&!c&&(o=`${ii} ${o}`),c&&(o=`${ai} ${o}`),`${a} ${oi}${i} ${o}`},[e,n,t])})})))()}var Zh,Qh;function $h(){return($h=e((()=>{Zh=a(),Hr(),Or(),H(),Qh=({rowSize:e,rowDetailIsActiveInConfig:t,tableConfig:n})=>{let r=n.rowHeight,i=n.rowDetailPanel;return{resultRowHeight:(0,Zh.useMemo)(()=>{if(!r&&!t)return;let i={rowSizeName:e,rowSizeValue:B[e].rowHeight};if(t)return t=>{let a=Vr(t);return vr(t)?Cr(a,n.rowDetailPanel):r?typeof r==`number`?r:r(a,i):B[e].rowHeight};if(r)return typeof r==`number`?r:e=>r(e,i)},[r,t,e,i])}}})))()}var eg,tg;function ng(){return(ng=e((()=>{eg=a(),tg=e=>{let[t,n]=(0,eg.useState)(e?.defaultOpened??!1);return{showRowInstruments:e?.openedState?.[0]===void 0?t:e.openedState[0],setShowRowInstruments:t=>e?.openedState?.[1]?e.openedState?.[1](t):n(t),getRowDropdownConfig:e?.getRowDropdownConfig??null}}})))()}var rg;function ig(){return(ig=e((()=>{rg=e=>Array.from({length:e},(e,t)=>t)})))()}var ag,og;function sg(){return(sg=e((()=>{ag=a(),Hc(),ig(),og=({isLoadingTable:e,skeletonRowsCount:t,rows:n,infinityScrollActiveInConfig:r,infinityScrollHasMore:i})=>({rowsWithSkeletonsOrNot:(0,ag.useMemo)(()=>e?rg(t).map(()=>Rc):r&&i?[...n,...rg(5).map(()=>Rc)]:n,[t,n,i,r,e])})})))()}var cg,lg;function ug(){return(ug=e((()=>{cg=a(),lg=({tableConfig:e})=>{let t=e?.searching?.enabled??!1,n=e?.searching?.manualSearching??!1,r=e?.searching?.searchQueryState,[i,a]=(0,cg.useState)(e?.searching?.showSearchBlock??!0),o=(0,cg.useState)(e?.searching?.defaultSearchQuery??``),[s,c]=r||o,[l,u]=(0,cg.useState)(s||``),{onDebouncedChange:d,onChange:f,debounceDelay:p=300,isDebounceActive:m=!0,searchClasses:h,placeholder:g=`Поиск`}=e?.searching||{};return{searchQuery:s,setSearchQuery:c,clearSearch:()=>{u(``)},showSearchBlock:i,setShowSearchBlock:a,onDebouncedChange:d,onChange:f,debounceDelay:p,isDebounceActive:m,enabled:t,searchClasses:h,placeholder:g,internalLocalValue:l,setInternalLocalValue:u,isManualSearching:n,domMetadata:e.searching?.domMetadata,searchOnType:e.searching?.searchOnType??!0,autocomplete:e.searching?.autocomplete}}})))()}var dg,fg,pg;function mg(){return(mg=e((()=>{Ct(),dg=a(),ji(),di(),fg=100,pg=({tableConfig:e,refTableContainer:t})=>{let n=(0,dg.useState)(e.sidebarConfig?.defaultOpen??!1),[r,i]=e.sidebarConfig?.openState??n,[a,o]=(0,dg.useState)(400);return{isOpen:r,width:a,toggle:()=>{i(!r),setTimeout(()=>{t?.current&&pt(t?.current,Ai.recalculateWidth)},ui*1e3+fg)},setWidth:o}}})))()}var hg,gg;function _g(){return(_g=e((()=>{hg=a(),gg=({tableConfig:e})=>{let{enableCollapse:t=!1,defaultCollapsed:n=!1,collapseText:r=`Свернуть`,expandText:i=`Развернуть`,onToggleCollapse:a,collapsedState:o}=e.collapsing||{},[s,c]=(0,hg.useState)(n),[l,u]=o??[s,c];(0,hg.useEffect)(()=>{a&&a(l)},[l,a]);let d=(0,hg.useCallback)(()=>{u(e=>!e)},[u]);return(0,hg.useMemo)(()=>({isCollapsed:l,toggleCollapse:d,collapseText:r,expandText:i,enableCollapse:t,domMetadata:e.collapsing?.domMetadata,collapseButtonPlacement:e.collapsing?.collapseButtonPlacement,collapseButtonAboveRightSlot:e.collapsing?.collapseButtonAboveRightSlot}),[l,d,r,i,t,e.collapsing?.domMetadata,e.collapsing?.collapseButtonPlacement,e.collapsing?.collapseButtonAboveRightSlot])}})))()}var vg,yg;function bg(){return(bg=e((()=>{A(),S(),y(),u(),vg={small:{padding:`8px 8px`,labelMargin:`4px`,...b.bodyXS},medium:{padding:`8px 12px`,labelMargin:`6px`,...b.bodyS},big:{padding:`12px 14px`,labelMargin:`6px`,...b.bodyM}},yg=p(E)`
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
`})))()}var xg,Sg;function Cg(){return(Cg=e((()=>{Pt(),Xt(),a(),H(),bc(),bg(),xg=o(),Sg=()=>({renderFilter:(e,t,n)=>{let{columnConfig:r,headerContextState:i}=e,{filters:a,setFilters:o,rowSize:s}=i;if(t)return(0,xg.jsx)(yc,{render:t});let c=r.filtering;if(!c)return null;if(c.component===`custom`)return(0,xg.jsx)(yc,{render:()=>c.customRender(e)});if(c.component===`input`){let e=c.keyInFilterState||r.key;return(0,xg.jsx)(Qt,{size:B[s].input,autoComplete:`off`,value:a?.[e],onChange:t=>{let n=t.target.value;o?.(t=>t[e]===n?t:{...t,[e]:n})}})}if(c.component===`select`){let t=c.keyInFilterState,r=a?.[t],l=c.filter.typeOfValue,u=(()=>{if(c.selectOptions.type===`constant`)return c.selectOptions.options;let e=c.selectOptions.optionsKeyInHeaderContext;return e in i?i?.[e]??[]:[]})().map(e=>({value:String(e.value),label:String(e.text)})),d=c?.beforeList??(()=>void 0),f=c?.afterList??(()=>void 0),p=()=>{if(l!==`multiple`)return null;let e=Array.isArray(r)&&r.length===u.length;return(0,xg.jsx)(yg,{checked:e,indeterminate:Array.isArray(r)&&r.length>0&&r.length<u.length,onChange:()=>{e?o?.(e=>({...e,[t]:[]})):o?.(e=>({...e,[t]:u.map(e=>e.value)}))},label:`Выбрать всё`,size:B[s].checkboxOfCombobox,$rowSize:s})};return l===`multiple`?(0,xg.jsx)(Ft,{multiple:!0,size:B[s].input,items:u,value:r,onChange:e=>{o?.(n=>({...n,[t]:e}))},beforeList:(0,xg.jsxs)(xg.Fragment,{children:[d&&(0,xg.jsx)(d,{...e}),p()]}),afterList:(0,xg.jsx)(f,{...e}),filter:(e,t)=>e.label.toLowerCase().includes(t.toLowerCase()),closeAfterSelect:!1,placeholder:`Выберите ${n??`значение`}`,listMaxHeight:c.listMaxHeight??`360px`}):(0,xg.jsx)(Ft,{size:B[s].input,items:u,value:r,onChange:e=>{o?.(n=>({...n,[t]:e}))},beforeList:(0,xg.jsxs)(xg.Fragment,{children:[d&&(0,xg.jsx)(d,{...e}),p()]}),afterList:(0,xg.jsx)(f,{...e}),filter:(e,t)=>e.label.toLowerCase().includes(t.toLowerCase()),closeAfterSelect:!0,placeholder:`Выберите ${n??`значение`}`,listMaxHeight:c.listMaxHeight??`360px`})}return null}})})))()}var wg,Tg,Eg,Dg,Og;function kg(){return(kg=e((()=>{A(),at(),u(),Kr(),wg={spaceX8:()=>st.x8,spaceX4:()=>st.x4},Tg=p.div`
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

  & .${Gr.tableSidebarFilterSearchBlock} {
    margin-bottom: ${wg.spaceX8};
  }

  & .${Gr.tableSidebarFilterItem} {
    display: flex;
    flex-direction: column;
    gap: ${wg.spaceX4};
    min-width: 0;
  }

  && .${Gr.tableSidebarFilterLabel} {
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
`,p(E)})))()}var Ag,jg;function Mg(){return(Mg=e((()=>{T(),a(),kg(),Ag=o(),jg=({clear:e,apply:t,reset:n,isDirty:r})=>(0,Ag.jsxs)(Dg,{children:[(0,Ag.jsx)(me,{size:`xs`,view:`clear`,onClick:()=>e(),children:`Очистить`}),(0,Ag.jsxs)(Og,{children:[(0,Ag.jsx)(me,{size:`xs`,view:`secondary`,onClick:()=>n(),children:`Отменить`}),(0,Ag.jsx)(me,{size:`xs`,view:`accent`,onClick:()=>t(),children:`Применить`})]})]})})))()}var Ng,Pg,Fg,Ig,Lg;function Rg(){return(Rg=e((()=>{sn(),be(),P(),mn(),_n(),S(),Ng=t(xn(),1),Pg=t(a(),1),R(),oc(),Cg(),bc(),Kr(),Mg(),kg(),Fg=o(),Ig={},Lg=({tableConfig:e,columnConfig:t})=>{let n=In(),[r,i]=(0,Pg.useState)(n.filters||Ig),a=(0,Pg.useCallback)(e=>{i(t=>typeof e==`function`?e(t):e)},[]);(0,Pg.useEffect)(()=>{i(n.filters||Ig)},[n.filters]);let o=(0,Pg.useCallback)(()=>{n.setFilters?.(r)},[r,n]),{renderFilter:s}=Sg(),[c,l]=(0,Pg.useState)(``),u=(0,Pg.useCallback)(e=>{l(e.target.value.toLowerCase())},[]),d=(0,Pg.useCallback)(()=>{l(``)},[]),f=e.filtering?.sidebarConfig,{columnFilters:p,globalFilters:h}=(0,Pg.useMemo)(()=>{let e=[],o=[];return t.forEach(t=>{if(!t.filtering)return;let o=t.filtering.keyInFilterState||t.key,c=f?.items?.[o]?.customRenderFn,l=f?.items?.[o]?.label||(typeof t.name==`string`?t.name:t.nameAsString)||o;e.push({key:o,label:l,render:()=>s({columnConfig:t,headerContextState:{...n,filters:r,setFilters:a},popoverIsOpen:!0,setPopoverIsOpen:()=>{},tabIndex:0,filterSource:`sidebar`},c?.bind(void 0,r,i),l)})}),f?.items&&Object.entries(f.items).forEach(([t,n])=>{e.some(e=>e.key===t)||o.push({key:t,label:n?.label||t,render:()=>(0,Fg.jsx)(yc,{render:()=>n?.customRenderFn?.(r,i)||null})})}),{columnFilters:e,globalFilters:o}},[t,f,s,n,r,a]),{options:g,filtersInfo:_,filtersOrder:v}=ac({columnConfig:t,filters:r,tableConfig:e,headerContextValue:n}),y=(0,Pg.useMemo)(()=>{let e=new Map;return[...p,...h].forEach(t=>{e.set(t.key,t)}),v.map(t=>e.get(t)).filter(e=>e?e.key.toLowerCase().includes(c.toLowerCase())||e.label.toLowerCase().includes(c.toLowerCase()):!1)},[v,p,h,c]),{clearAll:b}=on({filters:r??Ig,options:g,updateFilters:(e,t)=>{i&&i(n=>({...n??Ig,[e]:t}))},filtersInfo:_}),x=(0,Pg.useCallback)(()=>{i(n.filters||Ig)},[n.filters]),S=(0,Pg.useMemo)(()=>!(0,Ng.default)(r,n.filters||Ig),[r,n.filters]),C=!!(y.length===0&&c),w=p.length+h.length;return(0,Fg.jsxs)(Eg,{$isEmptySearch:C,children:[w>=1&&(0,Fg.jsx)(`div`,{className:Gr.tableSidebarFilterSearchBlock,children:(0,Fg.jsx)(gn,{placeholder:`Поиск по фильтрам`,value:c,onChange:u,contentLeft:(0,Fg.jsx)(`span`,{style:{marginRight:`2px`},children:(0,Fg.jsx)(Fe,{})}),contentRight:c?(0,Fg.jsx)(vn,{onClick:d,"aria-label":`Очистить поиск`,children:(0,Fg.jsx)(Le,{})}):void 0,appearance:`clear`})}),(0,Fg.jsxs)(Tg,{$isEmptySearch:C,children:[C&&(0,Fg.jsx)(hn,{icon:(0,Fg.jsx)(Ue,{size:`m`})}),y.map(e=>(0,Fg.jsxs)(`div`,{className:Gr.tableSidebarFilterItem,children:[(0,Fg.jsx)(O,{className:Gr.tableSidebarFilterLabel,color:m.textPrimary,children:e.label}),(0,Fg.jsx)(`div`,{className:Gr.tableSidebarFilterControl,children:e.render()})]},e.key))]}),(0,Fg.jsx)(jg,{clear:b,apply:o,reset:x,isDirty:S})]})}})))()}var zg,Bg,Vg,Hg,Ug,Wg,Gg,Kg,qg,Jg;function Yg(){return(Yg=e((()=>{F(),S(),u(),zg=()=>({whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`}),Bg=p(I)({height:`40px`,boxSizing:`border-box`,display:`flex`,alignItems:`center`,justifyContent:`space-between`,padding:`10px 12px`,borderRadius:`8px`,background:m.surfaceTransparentPrimary,"& label":{width:`100%`,"& *":{fontSize:`14px`}}}),Vg=p(I)({background:m.surfaceTransparentPrimary,height:`40px`,display:`flex`,alignItems:`center`,boxSizing:`border-box`,justifyContent:`space-between`,gap:`6px`,position:`relative`,width:`100%`,padding:`8px 12px`,borderRadius:`8px`,flexWrap:`nowrap`}),Hg=p(I)(({$isFullWidthTarget:e=!1})=>({cursor:`pointer`,flexGrow:1,display:`flex`,justifyContent:`flex-end`,marginLeft:`auto`,...zg(),"& > div":{width:e?`100%`:`auto`}})),Ug=p.button({appearance:`none`,background:`transparent`,border:`none`,marginLeft:`auto`,width:`100%`,textAlign:`right`,paddingInline:`0`,cursor:`pointer`,color:m.textSecondary,...zg()}),p(I)({fontSize:`14px`,fontWeight:`400`,lineHeight:`20px`,letterSpacing:`-2%`}),Wg=p(I)({display:`flex`,flexDirection:`column`,gap:`8px`,overflowY:`auto`,overflowX:`hidden`,height:`100%`}),Gg=p.div`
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
`,Kg=p(I)({marginBottom:`16px`,width:`100%`}),qg=d`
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
`})))()}var Xg,Q,Zg,Qg,$g;function e_(){return(e_=e((()=>{F(),T(),oe(),un(),be(),P(),S(),Xg=t(a(),1),Zc(),R(),H(),yf(),Yg(),Q=o(),Zg=[0,5],Qg=({feature:e})=>{let{rowSize:t}=In(),n=(0,Xg.useRef)(null),r=(0,Xg.useRef)(null),i=(0,Xg.useRef)(null),[a,o]=(0,Xg.useState)(!1);if((0,Xg.useEffect)(()=>{let e=n.current?.offsetWidth,t=r.current?.offsetWidth,a=i.current?.offsetWidth;e&&t&&a&&o(e<t+a)},[t,e.details]),!e.details)return null;switch(e.details.type){case`button`:return(0,Q.jsx)(me,{onClick:e.details.onClick,stretching:`filled`,view:`secondary`,className:e.details.className,size:`s`,...vf(e.details),children:(0,Q.jsxs)(de,{orientation:`horizontal`,mainAxisGap:6,alignment:`center`,children:[e.details.icon,e.details.label]})});case`switch`:return(0,Q.jsx)(Bg,{title:e.details.checked?`Выключить`:`Включить`,className:e.details?.className,...vf(e.details),children:(0,Q.jsx)(dn,{label:e.details.label,checked:e.details.checked,onChange:e.details.onChange,toggleSize:`s`})});case`select`:{let o=e.details;return(0,Q.jsxs)(Vg,{className:e.details.className,...vf(e.details),children:[(0,Q.jsxs)(de,{mainAxisGap:8,alignment:`center`,style:{maxWidth:`230px`,flexShrink:0,flexWrap:`nowrap`},children:[(0,Q.jsx)(de,{alignment:`center`,children:o.icon}),(0,Q.jsx)(O,{style:{marginLeft:`auto`,...zg()},children:e.details.label})]}),(0,Q.jsx)(Hg,{ref:n,$isFullWidthTarget:a,children:(0,Q.jsx)(Yc,{offset:Zg,items:e.details.options.map(e=>({value:e.value,label:e.label,contentLeft:(0,Q.jsx)(I,{$css:{visibility:e.value===o.value?`visible`:`hidden`},children:(0,Q.jsx)(Ye,{size:t?B[t].icon:`s`,color:m.textInfo})})})),onItemSelect:t=>`details`in e&&e.details!==void 0&&e.details.type===`select`&&e.details.onChange(String(t.value)),trigger:`click`,closeOnSelect:!0,children:(0,Q.jsxs)(de,{orientation:`horizontal`,alignment:`center`,style:{flexWrap:`nowrap`},children:[(0,Q.jsx)(Ug,{children:(0,Q.jsx)(ne,{style:{...zg()},ref:r,children:`${e.details.options.find(e=>e.value===o?.value)?.label}`})}),(0,Q.jsx)(`div`,{ref:i,children:(0,Q.jsx)(Ie,{size:`xs`,color:m.textSecondary})})]})})})]})}case`custom`:return e.details.render();default:return null}},$g=({features:e})=>(0,Q.jsx)(Q.Fragment,{children:e.map((e,t)=>(0,Q.jsx)(Qg,{feature:e},`${e.value}-${e?.details?.type}-${t}`))})})))()}var t_,n_;function r_(){return(r_=e((()=>{a(),Yg(),e_(),t_=o(),n_=({defaultSettings:e=[],features:t=[],customGeneralSettingsSlot:n})=>{let r=[],i=[],a=[];return[...e,...t].forEach(e=>{switch(e.details?.type){case`button`:r.push(e);break;case`switch`:i.push(e);break;default:a.push(e)}}),(0,t_.jsxs)(Wg,{children:[r.length>0&&(0,t_.jsx)(Gg,{$count:r.length,children:(0,t_.jsx)($g,{features:r})}),i.length>0&&(0,t_.jsx)($g,{features:i}),a.length>0&&(0,t_.jsx)($g,{features:a}),n]})}})))()}var i_,a_,o_;function s_(){return(s_=e((()=>{ie(),xe(),i_=t(a(),1),Yg(),r_(),a_=o(),o_=({generalSettings:e=[],customFeatures:t=[],filteringContent:n,columnsContent:r,showFiltering:i,showColumns:a,filteringDomMetadata:o,columnsDomMetadata:s,customGeneralSettingsSlot:c,activeSettingsTabId:l,setActiveSettingsTabId:u})=>{let d=[{id:`general`,label:`Общие`,content:(0,a_.jsx)(n_,{defaultSettings:e,features:t,customGeneralSettingsSlot:c}),show:e.length>0||t.length>0||!!c},{id:`filtering`,label:`Фильтры`,content:n,show:i,domMetadata:o},{id:`columns`,label:`Столбцы`,content:r,show:a,domMetadata:s}].filter(e=>e.show),[f,p]=[l,u],m=d.some(e=>e.id===f),h=m&&f?f:d.length>0&&d[0]?d[0].id:null;if((0,i_.useEffect)(()=>{h!==f&&h!==null&&p(h)},[h,f,p]),d.length===0)return null;if(d.length===1)return(0,a_.jsx)(a_.Fragment,{children:d[0]&&d[0].content});let g=d.find(e=>e.id===h);return(0,a_.jsxs)(a_.Fragment,{children:[(0,a_.jsx)(Kg,{children:(0,a_.jsx)(se,{view:`divider`,orientation:`horizontal`,size:`s`,stretch:!0,children:d.map(e=>(0,a_.jsx)(ue,{view:`divider`,size:`s`,selected:e.id===(m&&f?f:h),onClick:()=>p(e.id),tabIndex:0,style:{flexGrow:`1`},className:e?.domMetadata?.className,...e?.domMetadata?.dataAttributes||{},children:e.label},e.id))})}),(0,a_.jsx)(Jg,{children:g?.content},h)]})}})))()}var c_,l_,u_,d_,f_;function p_(){return(p_=e((()=>{P(),c_=t(a(),1),Mu(),Rs(),Rg(),gl(),El(),Cl(),Sd(),Ha(),s_(),Jr(),l_=o(),u_=(e,t)=>e?[t]:[],d_=(e,t)=>e?[t]:[],f_=({tableConfig:e,activeView:t,setActiveView:n,summaryRowsIsActive:r,setSummaryRowsIsActive:i,selectingRowsIsActive:a,setSelectingRowsIsActive:o,rowSize:s,setRowSize:c,columnsControlEnable:l,fullScreened:u,setFullScreened:d,showRowInstruments:f,setShowRowInstruments:p,keyText:m,setKeyText:h,rowsGroupingIsActiveInConfig:g,groupedCols:_,setGroupedCols:v,columnConfig:y,editModeEnabled:b,setEditModeEnabled:x,showSearchBlock:S,setShowSearchBlock:C,searchQueryLocalValue:w,placeholderSearchBlock:T,openControlModal:E,setOpenControlModal:D,setColumnsOrder:O,columnsOrder:k,pinnedCols:ee,setPinnedCols:A,hiddenCols:j,setHiddenCols:te,getDefaultColumnsOrder:ne,columnsControlConfig:re,colsWithKeyTextMap:ie,tableConfigKeyTextBoolean:ae,compressionVisibility:oe,enableAdaptiveCompress:se})=>{let M=t===`rows`,[ce,le]=(0,c_.useState)(`general`),N={viewChanging:e?.view?.type===`both-types`,rowSize:M&&gd(e.rowSize),columnsControl:M&&l,summaryRows:M&&!!e.summaryRows?.showInControl,selectingRows:M&&!!e.selecting&&(e.selecting?.showInControl??!0),fullScreen:M&&!!e.fullScreenEnabled&&(typeof e.fullScreenEnabled==`object`?e.fullScreenEnabled.showInControl??!0:!0),rowInstruments:M&&!!e.rowInstruments&&(e.rowInstruments.showInControl??!0),keyText:M&&vl(e.keyText),rowsGrouping:g&&(e.rowsGrouping?.showInControl??!0),editingMode:!!e.editing&&e.editing?.showToggleEnabledButton!==!1&&typeof e.editing.enabled!=`boolean`,searching:M&&!!e?.searching?.enabled,filtering:Ls({tableConfig:e,columnConfig:y}),collapsing:e.collapsing?.enableCollapse},{rowsGroupingButtonProps:ue}=Va({tableConfig:e,columnConfig:y,groupedCols:_,setGroupedCols:v,isActivatedRowsGrouping:N.rowsGrouping}),de=[...d_(N.editingMode,{text:b?`Просмотреть`:`Редактировать`,contentLeft:(0,l_.jsx)(Te,{}),onClick:()=>{x&&x(t=>{let n=!t;return e.editing?.onToggleEnableEditing?.(n),n})},className:e?.editing?.domMetadata?.className,...e.editing?.domMetadata?.dataAttributes})],fe=[...d_(N.rowsGrouping,ue)],pe={isActiveSearching:N.searching,showSearchBlock:S,setShowSearchBlock:C,searchQueryLocalValue:w,placeholderSearchBlock:T},{all:me,icons:he,featureItems:ge,mandatoryFeatures:_e}=(()=>{let r=[...u_(N.fullScreen,{value:`full-screen`,label:u?`Выйти из полноэкранного режима`:`На весь экран`,dividerLeft:!0,onClick:()=>d(e=>!e),Icon:u?Ge:qe,mandatory:!0,canBeCompressedInToolsMenu:!1,className:typeof e?.fullScreenEnabled==`boolean`?``:e.fullScreenEnabled?.domMetadata?.className,...typeof e?.fullScreenEnabled==`boolean`?{}:e.fullScreenEnabled?.domMetadata?.dataAttributes||{}}),...u_(N.rowSize,{value:`rowSize`,label:xd(s),onClick:()=>{let t;c(n=>{let r=vd(n,e.rowSize);return e.rowSize?.onRowSizeChange?.(r),t=r,r}),e.rowSize?.domMetadata?.onClick?.(void 0,{action:qr.CHANGE_ROW_SIZE,size:t})},Icon:bd(s),mandatory:!0,canBeCompressedInToolsMenu:!0,dividerLeft:!N.viewChanging&&e.controlBlock?.customFeatures&&e.controlBlock?.customFeatures?.length>0,className:e.rowSize?.domMetadata?.className,...e?.rowSize?.domMetadata?.dataAttributes}),...u_(N.viewChanging,{value:`view-mode`,label:`Изменить вид отображения`,onClick:()=>{n(e=>e===`cards`&&`rows`||`cards`)},Icon:t===`rows`&&je||Ae,mandatory:!0,canBeCompressedInToolsMenu:!0,dividerLeft:e.controlBlock?.customFeatures&&e.controlBlock?.customFeatures?.length>0,className:e?.view?.domMetadata?.className,...e?.view?.domMetadata?.dataAttributes})],i=[...u_(N.keyText,{value:`key-text-wrapper`,CustomIconRender:()=>(0,l_.jsx)(Tl,{keyText:m,setKeyText:h,className:typeof e?.keyText==`boolean`?``:e.keyText?.controlBlock.domMetadata?.className,...typeof e?.keyText==`boolean`?{}:e.keyText?.controlBlock.domMetadata?.dataAttributes||{}}),details:{type:`select`,label:`Ключ и текст`,icon:(0,l_.jsx)(Je,{color:`inherit`,size:`s`}),value:m,options:hl,onChange:e=>h(e),className:typeof e?.keyText==`boolean`?``:e.keyText?.sidebar.domMetadata?.className,...typeof e?.keyText==`boolean`?{}:e.keyText?.sidebar.domMetadata?.dataAttributes||{}}}),...(e.controlBlock?.customFeatures??[]).map(e=>({...e,mandatory:e.mandatory||!1,canBeCompressedInToolsMenu:!0}))],a=[...r,...i.filter(e=>e.mandatory)],o=i.filter(e=>!e.mandatory),l;if(a.length>=5)l=a.slice(0,5);else{let e=Math.min(o.length,5-a.length);l=[...a,...o.slice(0,e)]}let f=se&&oe?o.filter((e,t)=>{let n=l.some(t=>t.value===e.value),r=a.length+t,i=oe?.rightSide.customFeatures[r]?.isMovedToRightSidebar??!1;return!n||i}):o.filter(e=>!l.some(t=>t.value===e.value));return{all:[...a,...o],icons:l,featureItems:f,mandatoryFeatures:a}})(),ve=me.length>0||de.length>0||fe.length>0||pe.isActiveSearching||N.collapsing,ye=se?oe?oe.rightSide.customFeatures.slice(_e.length).some(e=>e.isMovedToRightSidebar):!1:ge.length>0,be=(0,c_.useCallback)(t=>e?.sidebarConfig?.defaultTabs?.find(e=>e.id===t),[e?.sidebarConfig?.defaultTabs]),xe=be(`tableSettings`),Se=be(`filtering`),Ce=be(`columns`),we=[...N.summaryRows?[{value:`summary-rows`,label:`Итоговые строки`,onClick:()=>{},Icon:()=>null,details:{type:`switch`,label:`Итоговые строки`,checked:r,className:e.summaryRows?.domMetadata?.className,onChange:t=>{i(t.target.checked),e.summaryRows?.onChange?.(t.target.checked)},...e.summaryRows?.domMetadata?.dataAttributes}}]:[],...N.selectingRows?[{value:`selecting-rows`,label:`Выбор строк`,onClick:()=>{},Icon:()=>null,details:{type:`switch`,label:`Выбор строк`,checked:a,onChange:e=>o(e.target.checked),className:e.selecting?.sidebar?.domMetadata?.className,...e.selecting?.sidebar?.domMetadata?.dataAttributes}}]:[],...N.rowInstruments?[{value:`row-instruments`,label:`Инструменты в строках`,onClick:()=>{},Icon:()=>null,details:{type:`switch`,label:`Инструменты в строках`,checked:f,onChange:e=>p(e.target.checked)}}]:[]],Ee=xe&&`customGeneralSettingsSlot`in xe&&!!xe?.customGeneralSettingsSlot,De=we.length>0||ge.length>0||Ee,Oe=N.filtering,ke=N.columnsControl,Me=[De,Oe,ke].filter(Boolean).length,Ne=xe?.title??`Настройки`;Me===1&&(De?Ne=`Общие настройки`:Oe?Ne=`Фильтры`:ke&&(Ne=`Настройки столбцов`));let Pe=[{id:`tableSettings`,label:xe?.label??`Настройки`,icon:(0,l_.jsx)($e,{size:`s`}),showInSidebar:N.summaryRows||N.selectingRows||N.rowInstruments||ye||N.filtering||N.columnsControl||Ee,title:Ne,titleRightSlot:xe?.titleRightSlot,content:(0,l_.jsx)(o_,{generalSettings:we,customFeatures:ge,filteringContent:(0,l_.jsx)(Lg,{tableConfig:e,columnConfig:y}),columnsContent:(0,l_.jsx)(ju,{opened:E,onClose:()=>D(!1),setColumnsOrder:O,columnsOrder:k,pinnedCols:ee,setPinnedCols:A,hiddenCols:j,setHiddenCols:te,getDefaultColumnsOrder:ne,columnConfig:y,columnsControlConfig:re,colsWithKeyTextMap:ie,keyText:m,tableConfigKeyTextBoolean:ae}),showFiltering:N.filtering,showColumns:N.columnsControl,activeSettingsTabId:ce,setActiveSettingsTabId:le,filteringDomMetadata:Se?.domMetadata,columnsDomMetadata:Ce?.domMetadata,customGeneralSettingsSlot:Ee?xe?.customGeneralSettingsSlot:null}),domMetadata:xe?.domMetadata}],Fe=(()=>{let t=[...Pe];if(e.sidebarConfig?.customTabs){let{customTabs:n,customTabsOrder:r}=e.sidebarConfig;if(r){let e=r.map(e=>n.find(t=>t.id===e)).filter(Boolean),i=n.filter(e=>!r.includes(e.id));t.push(...e,...i)}else t.push(...n)}return t})(),Ie=(()=>{let e=Fe.find(e=>e.showInSidebar);return e?e.id:null})();return{icons:he,featureItems:ge,all:me,featureRightButtons:fe,featureLeftButtons:de,isHaveSomeFeature:ve,featureSearching:pe,isHaveSomeFeatureInSidebar:(e.sidebarConfig?.enabled??!0)&&Fe.some(e=>e.showInSidebar),activeSidebarTabId:Ie,sidebarTabs:Fe,isActivated:N}}})))()}function m_({tableConfig:e={},columnConfig:t,rows:n,topSummaryRows:r,bottomSummaryRows:i,headerContextValue:a,rowContextValue:o,refTable:s,refTableContainer:c}){let l=(0,h_.useRef)(null),u=(0,h_.useRef)(null),d=(0,h_.useMemo)(()=>ft(u,c),[c]),f=(0,h_.useRef)(null),p=(0,h_.useMemo)(()=>s?ft(s,f):f,[s]),{tableConfig:m}=Kh({tableConfigExternal:e}),{columnConfig:h,allColsFlattened:g,columnsGroupingIsActive:_}=Ju(t),{isLoadingTable:v,skeletonRowsCount:y}=jh({tableConfig:m}),{infinityScrollHandler:b,infinityScrollHasMore:x,infinityScrollActiveInConfig:S,isHaveActiveInfinityScroll:C}=td({tableConfig:m,rows:n}),{pagination:w}=m,T=!!w,[E,D]=(0,h_.useState)(0),O=!!m.keyText,{keyText:k,setKeyText:ee}=Ml(m.keyText),A=Ol({keyText:k,columnConfig:h,tableConfigKeyTextBoolean:O}),{showRowInstruments:j,setShowRowInstruments:te,getRowDropdownConfig:ne}=tg(m.rowInstruments),{selectingRowsIsActive:re,setSelectingRowsIsActive:ie,selectedRows:ae,setSelectedRows:oe,selectingRowConfig:se,flattenedRowsArrAndMap:M,isSelectingRowCounterVisible:ce,setIsSelectingRowCounterVisible:le,isSelectingRowLabelVisible:N,setIsSelectingRowLabelVisible:ue,controlBlock:de,sidebar:fe}=Cd({tableConfig:m,rows:n}),{columnsControlConfig:pe,columnsControlEnable:me,reorderInHeaderIsActive:he,reorderIsActive:ge,pinnedCols:_e,setPinnedCols:ve,hiddenCols:ye,setHiddenCols:be,openControlModal:xe,setOpenControlModal:Se}=Pu({tableConfigColumnsControl:m.columnsControl,tableConfigKeyTextBoolean:O,colsWithKeyTextMap:A,columnsGroupingIsActive:_}),Ce=(0,h_.useState)(!!m.editing&&!!m?.editing?.defaultEnabled),[we,Te]=Ur(m.editing?.enabled,Ce),{columns:Ee,reorderedColumns:De,columnsOrder:Oe,getDefaultColumnsOrder:ke,setColumnsOrder:Ae,onColumnsReorder:je}=ch({tableConfig:m,columnConfig:h,selectingRowsIsActive:re,isLoadingTable:v,pinnedCols:_e,hiddenCols:ye,reorderIsActive:ge,reorderInHeaderIsActive:he,showRowInstruments:j,keyText:k,tableConfigKeyTextBoolean:O,colsWithKeyTextMap:A,editModeEnabled:we}),{columnsWithParentGroups:Me}=Gu(De,g,_),Ne=m.view??{type:`rows`},[Pe,Fe]=(0,h_.useState)(()=>Ne.type===`both-types`?Ne.default??`rows`:Ne.type),[Ie,Le]=(0,h_.useState)(()=>_d(m.rowSize)),[Re,ze]=(0,h_.useState)(!!m.summaryRows?.showDefault),Be=lg({tableConfig:m}),{enabled:Ve,searchQuery:He,internalLocalValue:Ue,showSearchBlock:We,setShowSearchBlock:Ge,placeholder:Ke,isManualSearching:qe}=Be,Je=ph({tableConfig:m,refTableX:f}),Ye=Ud(Je),Xe=pg({tableConfig:m,refTableContainer:u}),Ze=gg({tableConfig:m}),{filters:Qe,setFilters:$e,filteredRows:et,filtersAreVisible:tt,clearedFiltersValue:nt}=yh({rows:n,tableConfig:m,columnConfig:h,infinityScrollActiveInConfig:S,paginationActiveInConfig:T,searchingActiveInConfig:Ve,searchQuery:He,isManualSearching:qe}),{sortColumns:rt,setSortColumns:P,sortedRows:it,sortIsVisible:at,setSortIsVisible:ot}=Bd({rows:et,columns:Ee,tableConfig:m,infinityScrollActiveInConfig:S,paginationActiveInConfig:T}),{groupedRows:st,groupedCols:ct,setGroupedCols:lt,rowsGroupingIsActiveInConfig:ut,isRowsGroupingCounterVisible:dt,setIsRowsGroupingCounterVisible:pt,isRowsGroupingLabelVisible:mt,setIsRowsGroupingLabelVisible:ht}=Ka({tableConfig:m,rows:it}),{flattenedRows:gt,expandedRowsIdsStateAndSetter:_t,isExpandedAllRows:vt,toggleExpandAllButton:yt}=Ch({rows:st,tableConfig:m,groupedCols:ct}),{onRowsChangeLastVersion:bt}=zh({tableConfig:m,rows:n}),{containerCss:xt,style:St,summaryRowHeight:Ct,onFill:wt,onCopy:Tt,onPaste:Et,onCellClick:Dt,onCellDoubleClick:Ot,onCellContextMenu:kt,onCellKeyDown:F,onSelectedCellChange:I,onColumnResize:At,enableVirtualization:jt,onScroll:Mt,rowClass:Nt,headerRowHeight:Pt}=m,Ft=Ph({onCellClickExternal:Dt}),{onScroll:Lt}=Wh({onScrollExternal:Mt,infinityScrollHandler:b,isHaveActiveInfinityScroll:C,onScrollInternal:Ye}),{rowClass:Rt}=Yh({rowClassExternal:Nt,tableConfigSubRowsBoolean:!!m.subRows,tableConfigRowDetailBoolean:!!m.rowDetailPanel}),{rowsWithExpDetails:zt,rowDetailContextValue:Bt,rowDetailIsActiveInConfig:Vt}=sd({tableConfigRowDetail:m.rowDetailPanel,rows:gt}),{rowsWithSkeletonsOrNot:Ht}=og({isLoadingTable:v,infinityScrollActiveInConfig:S,infinityScrollHasMore:x,skeletonRowsCount:y,rows:zt}),{isInTabs:Ut}=It(),{state:[Wt,Gt],fullScreenPortal:Kt}=Qu(m.fullScreenEnabled),[qt,Jt]=(0,h_.useState)(),Yt=m.controlBlock?.enableAdaptiveCompress??!0,Xt=f_({tableConfig:m,activeView:Pe,setActiveView:Fe,summaryRowsIsActive:Re,setSummaryRowsIsActive:ze,selectingRowsIsActive:re,setSelectingRowsIsActive:ie,rowSize:Ie,setRowSize:Le,clearedFiltersValue:nt,columnsControlEnable:me,fullScreened:Wt,setFullScreened:Gt,showRowInstruments:j,setShowRowInstruments:te,keyText:k,setKeyText:ee,rowsGroupingIsActiveInConfig:ut,groupedCols:ct,setGroupedCols:lt,columnConfig:h,editModeEnabled:we,setEditModeEnabled:Te,showSearchBlock:We,setShowSearchBlock:Ge,searchQueryLocalValue:Ue,placeholderSearchBlock:Ke,openControlModal:xe,setOpenControlModal:Se,setColumnsOrder:Ae,columnsOrder:Oe,pinnedCols:_e,setPinnedCols:ve,hiddenCols:ye,setHiddenCols:be,getDefaultColumnsOrder:ke,columnsControlConfig:pe,colsWithKeyTextMap:A,tableConfigKeyTextBoolean:O,compressionVisibility:qt,enableAdaptiveCompress:Yt}),{controlBlock:Zt={show:!0,leftSideDropdownProps:{},rightSideDropdownProps:{}}}=m,Qt=!!Zt.leftSideInner?.length||!!Zt.rightSideInner,$t=(Zt.show??!0)&&(!!Xt.isHaveSomeFeature||Qt),{styleMemo:en,containerStyleResult:tn,tableAndSidebarContainerHeightStyle:nn}=kh({style:St,tableConfig:m,reorderedColumns:De,filtersAreVisible:tt,controlBlockIsHave:$t,isSearchingBellow:qt?.middle.searchingFeature.searchPosition===`below`,fullScreened:Wt,paginationActiveInConfig:T,paginationCustomSize:w?.size,tableCollapsingValue:Ze,paginationHeight:E,refTableContainer:u,collapseButtonPlacement:m.collapsing?.collapseButtonPlacement}),{resultRowHeight:rn}=Qh({rowDetailIsActiveInConfig:Vt,rowSize:Ie,tableConfig:m}),{noRowsFallback:an}=m,on=typeof an==`object`,{headerContextValueTotal:sn,rowContextValueTotal:cn}=gh({filters:Qe,setFilters:$e,sortColumns:rt,setSortColumns:P,sortIsVisible:at,setSortIsVisible:ot,rowSize:Ie,setRowSize:Le,tableConfig:m,isExpandedAllRows:vt,toggleExpandAllButton:yt,headerContextValue:a,rowContextValue:o,setActiveView:Fe,activeView:Pe}),ln=sn;return(0,$.jsx)(Jn.Provider,{value:l,children:(0,$.jsx)(Xn.Provider,{value:u,children:(0,$.jsx)(Kn.Provider,{value:f,children:(0,$.jsx)(Gn,{headerCtxV:ln,rowCtxV:cn,expandedRowCtxV:_t,searchCtxV:Be,contextMenuCtxV:Je,sideBarCtxV:Xe,tableCollapseCtxV:Ze,massActionsDropdown:Yc,children:(0,$.jsx)(nl,{value:ne,children:(0,$.jsx)(ro,{selectingRowConfig:se,rows:n,flattenedRowsArrAndMap:M,selectedRows:ae,setSelectedRows:oe,rowKeyGetter:m?.selecting?.rowKeyGetter,rowsGroupingIsActive:ut&&!!ct?.length,isRowsGroupingCounterVisible:dt,setIsRowsGroupingCounterVisible:pt,setIsRowsGroupingLabelVisible:ht,isRowsGroupingLabelVisible:mt,isSelectingRowCounterVisible:ce,setIsSelectingRowCounterVisible:le,isSelectingRowLabelVisible:N,setIsSelectingRowLabelVisible:ue,controlBlock:de,sidebar:fe,children:(0,$.jsx)(fd,{value:Bt,children:(0,$.jsx)(Dn,{refTableContainer:l,children:(0,$.jsx)(ih,{containerProps:{controlBlock:(0,$.jsxs)(`div`,{className:U.rootControlBlock,children:[Yt?(0,$.jsx)(h_.Suspense,{fallback:$t?(0,$.jsx)(Yp,{$isVisibleSearching:!1,$activeView:`rows`,$borderTopRounded:!Ut||Wt,$placeholderSearchBlock:Ke,$calculatedSearchQuery:``,$collapsedTable:Ze.isCollapsed,children:(0,$.jsx)(`p`,{children:`Загрузка панели управления...`})}):null,children:(0,$.jsx)(sm,{isHaveControlBlock:$t,leftSideInner:Zt?.leftSideInner,rightSideInner:Zt?.rightSideInner,activeView:Pe,featuresObj:Xt,$borderTopRounded:!Ut||Wt,setCompressionVisibility:Jt,editModeEnabled:we,fullScreened:Wt,controlBlockLeftSideDropdownProps:Zt.leftSideDropdownProps,controlBlockRightSideDropdownProps:Zt.rightSideDropdownProps,collapseButtonPlacement:Ze.collapseButtonPlacement})}):(0,$.jsx)(um,{isHaveControlBlock:$t,leftSideInner:Zt?.leftSideInner,rightSideInner:Zt?.rightSideInner,activeView:Pe,featuresObj:Xt,$borderTopRounded:!Ut||Wt,collapseButtonPlacement:Ze.collapseButtonPlacement}),(0,$.jsx)(h_.Suspense,{fallback:null,children:(0,$.jsx)(fc,{isOpened:tt&&!Ze.isCollapsed,activeView:Pe,tableConfig:m,columnConfig:h,headerContextValue:a,$borderLeftTopRadiusRounded:!Ut&&!$t,$borderRightTopRadiusRounded:!Ut&&!$t})})]}),sidebarBlock:(m.sidebarConfig?.enabled??!0)&&Xt.isHaveSomeFeatureInSidebar?(0,$.jsx)(Vi,{$borderRightBottomRadiusRounded:!T,$borderRightTopRadiusRounded:!Ut&&!$t,activeTabId:Xt.activeSidebarTabId,sidebarTabs:Xt.sidebarTabs,defaultActiveTabId:m.sidebarConfig?.defaultActiveTabId,activeTabState:m.sidebarConfig?.activeTabState,onActiveTabChange:m.sidebarConfig?.onActiveTabChange}):null,refTableGlobalContainer:l,refTableContainer:d,$tableAndSidebarContainerHeightStyle:nn,viewProp:{activeView:Pe,view:Ne},containerId:m.containerId,$borderLeftTopRadiusRounded:!Ut&&!$t&&!tt,$borderRightTopRadiusRounded:!Ut&&!$t&&!tt&&!Xt.isHaveSomeFeatureInSidebar,$borderLeftBottomRadiusRounded:!T,$borderRightBottomRadiusRounded:!T&&!Xt.isHaveSomeFeatureInSidebar,$columnsGroupingIsActive:_,$containerStyle:tn,$containerCss:xt,$fullScreened:Wt,fullScreenPortal:Kt,$css:m.css,$highlightActiveType:m.highlightActiveType??`cell`,collapseButtonPlacement:Ze.collapseButtonPlacement,isHaveSomeFeatureInSidebar:Xt.isHaveSomeFeatureInSidebar,collapseButtonAboveRightSlot:Ze.collapseButtonAboveRightSlot,$borderTopRounded:!Ut||Wt},dataGridProps:{refTable:p,rows:Ht,rowSize:Ie,...rn&&{rowHeight:rn},headerRowHeight:Pt??33,...m.editing&&!v&&{onRowsChange:bt},columns:Me,...he&&{onColumnsReorder:je},...Re&&!v&&{topSummaryRows:r,bottomSummaryRows:i},...an&&{renderers:{noRowsFallback:on?an.custom:(0,$.jsx)(Tm,{})}},rowClass:Rt,style:en,onScroll:Lt,onCellClick:Ft,...bf({"data-testid":m[`data-testid`],summaryRowHeight:Ct,onFill:wt,onCopy:Tt,onPaste:Et,onCellDoubleClick:Ot,onCellContextMenu:kt,onCellKeyDown:F,onSelectedCellChange:I,onColumnResize:At,enableVirtualization:jt})},pagination:w,setPaginationHeight:D,loadingOverlayConfig:m.loadingOverlay,containerStyle:m.containerStyle,massActionPanel:m?.controlBlock?.massActionPanel})})})})})})})})})}var h_,$;function g_(){return(g_=e((()=>{Ct(),h_=t(a(),1),Zc(),R(),Fu(),Ku(),Yu(),Wr(),pc(),$u(),nd(),kl(),Nl(),Hi(),cd(),md(),rl(),Sd(),Ja(),co(),Td(),Vd(),Lt(),Gi(),Wd(),lh(),mh(),_h(),bh(),wh(),Ah(),Mh(),Fh(),Bh(),Gh(),qh(),Xh(),$h(),ng(),sg(),ug(),mg(),_g(),xf(),cm(),Em(),ah(),dm(),Zp(),p_(),$=o()})))()}export{Jr as $,as as A,ai as B,bs as C,fs as D,ls as E,Gi as F,ii as G,li as H,U as I,ei as J,oi as K,V as L,wa as M,Sa as N,ps as O,Ca as P,qr as Q,ni as R,Ps as S,us as T,si as U,ri as V,ci as W,Qr as X,$r as Y,H as Z,Hs as _,tp as a,Yn as at,Ws as b,Uc as c,Bc as d,Vr as et,Vc as f,Vs as g,Zs as h,Em as i,qn as it,es as j,ss as k,Wc as l,Xs as m,g_ as n,R as nt,np as o,jn as ot,Hc as p,B as q,Tm as r,In as rt,Gc as s,Hn as st,m_ as t,Hr as tt,zc as u,Us as v,ws as w,Rs as x,zs as y,ti as z};