const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ListOfFilters-DHBQfesJ.js","assets/rolldown-runtime-DUjHZjTj.js","assets/react-Gwvb4P4p.js","assets/vendor-BW9MNfFy.js","assets/preload-helper-DoSQuW8_.js","assets/react-is-D4qLQ1E3.js","assets/styled-components-Bjgjcwps.js","assets/@salutejs/plasma-typo-CrZkapzN.js","assets/@tanstack/react-virtual-bpDxGj5E.js","assets/@salutejs/plasma-icons-CbvY0Td7.js","assets/vendor-pvb8t6Sa.css","assets/@sddsjs/sdds_finai-CKJNr741.js","assets/@sddsjs/sdds_finai-B3FXSbkX.css","assets/@salutejs/sdds-finai-kbLcfHy0.js","assets/@salutejs/sdds-finai-B-8T_pDT.css","assets/icons-CgGdryk1.js","assets/constants-BE2HiUrz.js","assets/border-C4YDvKZV.js","assets/color-C4YDvKZV.js","assets/spacing-C4YDvKZV.js","assets/typography-C4YDvKZV.js","assets/utils-QyofF1to.js","assets/sharedUtilsDebug-3zcnAZOg.js","assets/Box-eVwSWqfh.js","assets/Collapse-nudfrciT.js"])))=>i.map(i=>d[i]);
import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./preload-helper-DoSQuW8_.js";import{n as i,t as a}from"./react-Gwvb4P4p.js";import{a as o,n as s,o as c}from"./styled-components-Bjgjcwps.js";import{C as l,E as u,T as d,b as f,g as p,h as m,w as h,y as ee}from"./@sddsjs/sdds_finai-CKJNr741.js";import{$r as te,$t as ne,Gr as g,Na as re,Pa as ie,Tn as _,Tr as v,Wr as ae,Xn as oe,Zn as se,Zr as ce,at as y,bn as le,en as ue,gi as de,hi as fe,mi as pe,ot as me,wn as he,wr as ge,xn as _e}from"./@salutejs/sdds-finai-kbLcfHy0.js";import{YB as b,_P as ve,dd as ye,kg as be}from"./@salutejs/plasma-icons-CbvY0Td7.js";import{n as x}from"./icons-CgGdryk1.js";import{a as xe,i as Se}from"./IconButton-BkVWaWaV.js";import{r as Ce,t as we}from"./constants-BE2HiUrz.js";import"./border-C4YDvKZV.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{P as Te,p as Ee,xt as De}from"./utils-QyofF1to.js";import{n as Oe,t as S}from"./Box-eVwSWqfh.js";import{n as ke,t as C}from"./Tooltip-BZLl96uo.js";import{n as w,t as T}from"./TextField-DsFxiITo.js";import{n as Ae,t as je}from"./UsefulKnowledgeButton-BSALDhGm.js";import{n as Me,t as Ne}from"./Switch-DZloybeZ.js";var E,D,O,Pe,Fe,Ie;function Le(){return(Le=e((()=>{ue(),h(),p(),E=t(i(),1),o(),D=a(),O=()=>s(m.bodyXS),Pe=c.div`
  color: ${()=>l.inverseTextPrimary};
  ${()=>O()}

  & > ul {
    padding-top: 1px;
    display: flex;
    flex-direction: column;
    gap: 1px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  & li {
    padding-left: 12px;
    position: relative;

    &::before {
      content: '•';
      position: absolute;
      left: 2px;
    }
  }
`,Fe=({groupLabel:e,items:t})=>(0,D.jsxs)(Pe,{children:[(0,D.jsx)(`span`,{children:e}),(0,D.jsx)(`ul`,{children:t.map((e,t)=>(0,D.jsx)(`li`,{children:e},t))})]}),Ie=({groupLabel:e,items:t,children:n,...r})=>{let[i,a]=(0,E.useState)(!1),o=t.length>0;return(0,E.useEffect)(()=>{if(!o){a(!0);let e=setTimeout(()=>{a(!1)},0);return()=>clearTimeout(e)}},[o]),(0,D.jsx)(ne,{usePortal:!0,trigger:o?r?.trigger??`hover`:`none`,text:(0,D.jsx)(Fe,{groupLabel:e,items:t}),size:`s`,...r,children:n},`tooltip-${i}`)}})))()}var k,Re;function ze(){return(ze=e((()=>{de(),g(),x(),i(),k=a(),Re=({dropdownProps:e,iconSize:t,...n})=>{let r=(0,k.jsx)(ae,{view:`secondary`,size:`s`,...n,children:(0,k.jsx)(ve,{size:t??`s`})});return e?(0,k.jsx)(fe,{...e,children:r}):r}})))()}var Be,A;function j(){return(j=e((()=>{Oe(),Ce(),h(),i(),Be=a(),A=({visible:e,topLeft:t})=>(0,Be.jsx)(S,{$css:{position:`absolute`,top:t??0,right:t??0,width:`8px`,aspectRatio:`1`,borderRadius:`50%`,transition:we,backgroundColor:`transparent`,transform:`scale(0)`,...e&&{backgroundColor:l.surfaceNegative,transform:`scale(1)`}}})})))()}var M,N;function P(){return(P=e((()=>{ie(),x(),i(),o(),j(),M=a(),N=c(re).attrs(({redSquare:e,hideLabel:t=!1,size:n,iconSize:r,children:i,...a})=>({view:`secondary`,size:n??`s`,type:`button`,contentLeft:!t&&(0,M.jsx)(ye,{size:r??`s`}),children:(0,M.jsxs)(M.Fragment,{children:[i??(!t&&(a.text??`Ещё фильтры`)),t&&(0,M.jsx)(ye,{size:r??`s`}),(0,M.jsx)(A,{visible:e})]}),...a}))`
  position: relative;
  white-space: nowrap;
`})))()}var F,Ve,I,He;function L(){return(L=e((()=>{F=i(),o(),n(),Ve=(0,F.lazy)(()=>r(()=>import(`./ListOfFilters-DHBQfesJ.js`).then(e=>(e.n(),e.t)),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]))),I=c(Ve).attrs(({paddingTop:e,...t})=>({paddingTop:8,...t}))``,He=(0,F.lazy)(()=>r(()=>import(`./ListOfFilters-DHBQfesJ.js`).then(e=>(e.n(),e.t)).then(e=>({default:e.ListOfFiltersInternal})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24])))})))()}var Ue,R;function z(){return(z=e((()=>{i(),j(),Ue=a(),R=({visible:e,offset:t})=>(0,Ue.jsx)(A,{visible:e,topLeft:t})})))()}var We,B,V;function H(){return(H=e((()=>{_e(),_(),o(),We=he,B=c(We).attrs(e=>({size:`xs`,view:`filled`,...e}))`
  & {
    margin: -2px;
    ${({$css:e})=>e}
  }
`,V=c(le).attrs(e=>({size:`s`,view:`default`,...e}))`
  & {
    ${({$css:e})=>e}
  }
`})))()}var U;function W(){return(W=e((()=>{U={minWidth:360,maxWidth:700,minHeight:430,defaultWidth:360,defaultHeight:430,maxHeightViewportRatio:.8,fallbackMaxHeight:600}})))()}var Ge,Ke,qe,Je;function Ye(){return(Ye=e((()=>{x(),h(),i(),W(),Ge=a(),Ke=()=>typeof window<`u`?window.innerHeight*U.maxHeightViewportRatio:U.fallbackMaxHeight,qe=()=>({minHeight:U.minHeight,minWidth:U.minWidth,maxWidth:U.maxWidth,maxHeight:Ke(),defaultSize:{width:U.defaultWidth,height:U.defaultHeight},directions:[`bottom-right`],icons:{topRight:null,bottomRight:(0,Ge.jsx)(be,{color:l.textTertiary}),bottomLeft:null,topLeft:null},hiddenIcons:[`bottom-left`,`top-left`,`top-right`]}),Je=e=>{if(e===!1)return!1;let t=qe();return typeof e==`object`&&e?{...t,...e}:t}})))()}var G,K,q,Xe,Ze,Qe,$e,et,tt,nt,J;function rt(){return(rt=e((()=>{g(),v(),w(),pe(),x(),u(),h(),f(),G=t(i(),1),o(),P(),W(),Ye(),z(),K=a(),q={backgroundPrimary:()=>l.backgroundPrimary,borderRadiusM:()=>d.borderRadiusM,shadowDownHardS:()=>ee.shadowDownHardS,textTertiary:()=>l.textTertiary,surfaceSolidCard:()=>l.surfaceSolidCard},Xe=c(ge)`
  & .popover-root {
    box-shadow: none;
  }

  & .resizable-container {
    /* background-color: ${q.backgroundPrimary}; */
  }
`,Ze=c.div`
  background-color: ${q.surfaceSolidCard};
  border-radius: ${q.borderRadiusM};
  box-shadow: ${q.shadowDownHardS};
  ${({$resizable:e})=>e?``:`
    min-width: ${U.minWidth}px;
    max-width: ${U.maxWidth}px;
    max-height: ${U.maxHeightViewportRatio*100}dvh;
  `}
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
`,Qe=c.div`
  display: flex;
  flex-direction: column;
  padding: 16px 16px 12px 16px;
  flex-shrink: 0;
`,$e=c.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-shrink: 0;
`,et=c.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  /* Зазор до строки поиска нужен только когда поиск включён */
  margin-bottom: ${({$searchable:e})=>e?`8px`:`0`};
`,tt=c.div`
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 40px;
  margin: 12px 16px 16px 16px;
`,nt=c.div`
  box-sizing: border-box;
  min-height: 60px;
  padding: 12px 16px 16px 16px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
`,J=({title:e,subtitle:t,content:n,state:r,onClose:i,footer:a,redSquare:o=!1,popoverProps:s={},buttonProps:c,renderTarget:u,searchable:d,searchValue:f,onSearchChange:p,searchingProps:m,emptySearchContent:h})=>{let{resizable:ee,...ne}=s,g=Je(ee),[re,ie]=(0,G.useState)(!1),[_,v]=r??[re,ie],oe=(0,G.useCallback)(()=>{v(!1),i?.()},[i,v]),se=(0,G.useCallback)(e=>{v(e),e||i?.()},[i,v]),y=(0,G.useCallback)(()=>{v(!_)},[_,v]);return(0,K.jsx)(Xe,{opened:_,onToggle:se,target:u?u({onClick:y,isOpen:_,isRedDotVisible:o,RedDot:R}):(0,K.jsx)(N,{redSquare:o,hideLabel:!1,iconSize:`s`,...c,onClick:e=>{c?.onClick?.(e),y()}}),placement:`bottom-start`,offset:[0,2],trigger:`click`,hasArrow:!1,closeOnOverlayClick:!0,closeOnEsc:!0,isFocusTrapped:!0,usePortal:!0,animated:!0,resizable:g,...ne,children:(0,K.jsxs)(Ze,{$resizable:g!==!1,children:[(0,K.jsxs)(Qe,{children:[(0,K.jsxs)($e,{children:[(0,K.jsxs)(et,{$searchable:d,children:[(0,K.jsx)(ce,{bold:!0,children:e}),t&&(0,K.jsx)(te,{color:l.textSecondary,children:t})]}),(0,K.jsx)(ae,{onClick:oe,size:`xs`,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,style:{marginBottom:d?`8px`:void 0},children:(0,K.jsx)(b,{size:`xs`})})]}),d&&(0,K.jsx)(T,{value:f,onChange:e=>p?.(e.target.value),placeholder:`Поиск`,...m})]}),(0,K.jsx)(tt,{children:h||n}),a&&(0,K.jsx)(nt,{children:a})]})})}})))()}var it,at;function ot(){return(ot=e((()=>{me(),x(),i(),o(),it=a(),at=c(y).attrs(e=>{let t={...e.style,visibility:e.isVisible?`visible`:`hidden`,pointerEvents:e.isVisible?`auto`:`none`};return{view:`default`,size:`s`,text:`Сбросить фильтры`,contentLeft:(0,it.jsx)(b,{size:`xs`,color:`inherit`}),style:t}})`
  ${({$css:e})=>e}
`})))()}var st;function ct(){return(ct=e((()=>{se(),o(),st=c(oe).attrs(e=>({size:`s`,view:`primary`,...e}))`
  & {
    ${({$css:e})=>e}
  }
`})))()}var lt,ut;function dt(){return(dt=e((()=>{Me(),lt=a(),ut=({...e})=>(0,lt.jsx)(Ne,{size:`m`,toggleSize:`s`,hasBackground:!0,...e})})))()}var ft;function pt(){return(pt=e((()=>{o(),ft=(e,t)=>{if(!e&&!t)return;let n=e&&{$css:e.split(` `).map((e,t)=>({[`& > *:nth-child(${t+1})`]:{width:e}})).reduce((e,t)=>({...e,...t}),{})};return s`
    ${()=>n&&n.$css};
    ${()=>t&&t};
  `}})))()}var mt,Y,ht,gt;function _t(){return(_t=e((()=>{Oe(),u(),o(),mt=c(S)`
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  & > div:first-child {
    width: 100%;
  }
`,Y=c.div`
  padding-block: 8px;
  border-radius: ${()=>d.borderRadiusL};
`,ht=c(Y)`
  &:empty {
    display: none;
  }

  display: flex;
  column-gap: 8px;
  flex-shrink: 0;
  margin-left: auto;
  padding-left: 24px;
`,gt=c(S)`
  display: flex;
  gap: 8px;
  align-items: center;
  max-height: 40px;
`})))()}var X,Z,vt,Q;function yt(){return(yt=e((()=>{xe(),w(),ke(),Ae(),Ee(),X=t(i(),1),P(),rt(),L(),z(),ot(),ct(),dt(),H(),pt(),_t(),Z=a(),vt=({mainBlock:e,listOfFilters:t,activeButtonsBlock:n,mainBlockElementsWidth:r,containerProps:i,mainBlockProps:{$css:a,ref:o,...s}={},onResize:c})=>{let l=(0,X.useRef)(null),u=(0,X.useRef)(null),d=(0,X.useRef)(null);return(0,X.useLayoutEffect)(()=>{if(!c)return;let e=l.current,t=u.current,n=d.current;if(!e||!t)return;let r={containerWidth:0,mainBlockWidth:0,buttonsBlockWidth:0,availableMainBlockWidth:0},i=()=>{let i=e.getBoundingClientRect().width,a=t.getBoundingClientRect().width,o=n?n.getBoundingClientRect().width:0,s=a;r.containerWidth=i,r.mainBlockWidth=a,r.buttonsBlockWidth=o,r.availableMainBlockWidth=s,c({...r})},a=De(()=>{i()});return a.observe(e),a.observe(t),n&&a.observe(n),i(),()=>{a.disconnect()}},[c]),(0,Z.jsx)(mt,{ref:l,...i,children:(0,Z.jsxs)(Y,{children:[(0,Z.jsxs)(gt,{$css:ft(r,a),...s,ref:Te(o,u),children:[e,n&&(0,Z.jsx)(ht,{ref:d,children:n})]}),t]})})},Q=Object.assign(vt,{FiltersButton:N,DotsIconButton:Se,ListOfFilters:I,TextFieldSearch:T,Tabs:B,TabItem:V,SegmentItem:st,Tooltip:C,TooltipList:C,FilterPopover:J,FiltersButtonWithPopover:J,ResetAllFiltersButton:at,SwitcherFilter:ut,RedDot:R,UsefulKnowledgeButton:je})})))()}function bt(e,t,n){let{visible:r=[],inOverlay:i=[],hidden:a=[],modifications:o={},customActions:s={}}=n,c=new Set(r),l=new Set(i),u=new Set(a),d=e.filter(e=>c.has(e.id)),f=e.filter(e=>l.has(e.id)),p=e.filter(e=>u.has(e.id)),m=[];return r.forEach(e=>{m.push({type:`show`,targetId:e,payload:null})}),i.forEach(e=>{m.push({type:`moveToOverlay`,targetId:e,payload:null})}),a.forEach(e=>{m.push({type:`hide`,targetId:e,payload:null})}),Object.entries(o).forEach(([e,t])=>{m.push({type:`modify`,targetId:e,payload:t})}),{visibleItems:d,overlayItems:f,hiddenItems:p,modifications:o,actions:m,activeBreakpoint:t,hasOverlayItems:f.length>0,hasModifications:Object.keys(o).length>0,customActions:s}}var $,xt;function St(){return(St=e((()=>{$=i(),xt=({items:e,width:t,breakpoints:n})=>{let r=(0,$.useMemo)(()=>{let r=Object.entries(n).map(([e,t])=>({breakpoint:Number(e),config:t})).sort((e,t)=>t.breakpoint-e.breakpoint),i=r.find(({breakpoint:e})=>t>=e);if(!i){let t=r[r.length-1];return bt(e,t?.breakpoint||0,t?.config||{visible:[],inOverlay:[],hidden:[]})}return bt(e,i.breakpoint,i.config)},[e,t,n]),i=(0,$.useCallback)((e,t)=>{if(!e)return{};let n={...e.style};return e.width?n.width=e.width:e.widthPercent&&t?n.width=`${t*e.widthPercent/100}px`:e.widthPercent&&(n.width=`${e.widthPercent}%`),n},[]),a=(0,$.useCallback)((e,t)=>e.some(e=>{let n=t[e.id];return n===void 0?!1:Array.isArray(n)?n.length>0:typeof n==`boolean`?n===!0:typeof n==`string`?n!==``:typeof n==`number`?n!==0:!!n}),[]);return{...r,getItemStyle:i,hasActiveFilters:a}}})))()}export{Ie as _,V as a,R as c,He as d,L as f,ze as g,Re as h,yt as i,z as l,P as m,xt as n,B as o,N as p,Q as r,H as s,St as t,I as u,Le as v};