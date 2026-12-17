const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ListOfFilters-DvaBJVeI.js","assets/rolldown-runtime-DUjHZjTj.js","assets/react-Gwvb4P4p.js","assets/vendor-BCPNEE5S.js","assets/preload-helper-BkuJafJS.js","assets/react-is-D4qLQ1E3.js","assets/styled-components-DSPMFXKs.js","assets/@salutejs/plasma-typo-zZSY_Yii.js","assets/@tanstack/react-virtual-CeO4EoTi.js","assets/@salutejs/plasma-icons-D9gcGlNt.js","assets/vendor-pvb8t6Sa.css","assets/@sddsjs/sdds_finai-CKJNr741.js","assets/@sddsjs/sdds_finai-B3FXSbkX.css","assets/@salutejs/sdds-finai-DPyjS4Kg.js","assets/@salutejs/sdds-finai-B-8T_pDT.css","assets/icons-CcVjaMv8.js","assets/constants-BE2HiUrz.js","assets/border-C4YDvKZV.js","assets/color-C4YDvKZV.js","assets/spacing-C4YDvKZV.js","assets/typography-C4YDvKZV.js","assets/utils-B9ncJndI.js","assets/sharedUtilsDebug-3zcnAZOg.js","assets/Box-Df1vEh8m.js","assets/Collapse-CHIwre9p.js"])))=>i.map(i=>d[i]);
import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./preload-helper-BkuJafJS.js";import{n as i,t as a}from"./react-Gwvb4P4p.js";import{a as o,n as s,o as c}from"./styled-components-DSPMFXKs.js";import{C as l,E as u,T as d,b as f,g as p,h as m,w as h,y as ee}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as te,Br as ne,Kn as g,Vr as _,Xt as re,Yr as ie,Yt as v,_n as y,bn as ae,br as b,di as x,fi as oe,gn as se,it as ce,ka as le,qn as ue,qr as de,rt as fe,ui as pe,xn as me,xr as he}from"./@salutejs/sdds-finai-DPyjS4Kg.js";import{YB as ge,_P as _e,dd as ve,kg as ye}from"./@salutejs/plasma-icons-D9gcGlNt.js";import{n as S}from"./icons-CcVjaMv8.js";import{a as be,i as xe}from"./IconButton-rQVBnJum.js";import{r as Se,t as Ce}from"./constants-BE2HiUrz.js";import"./border-C4YDvKZV.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{P as we,p as Te,xt as Ee}from"./utils-B9ncJndI.js";import{n as De,t as C}from"./Box-Df1vEh8m.js";import{n as Oe,t as w}from"./Tooltip-DZRLwOS7.js";import{n as T,t as E}from"./TextField-DTxX_Pya.js";import{n as ke,t as Ae}from"./UsefulKnowledgeButton-CxNDpqZd.js";import{n as je,t as Me}from"./Switch-CLs8CNLw.js";var D,O,Ne,Pe,Fe,Ie;function Le(){return(Le=e((()=>{re(),h(),p(),D=t(i(),1),o(),O=a(),Ne=()=>s(m.bodyXS),Pe=c.div`
  color: ${()=>l.inverseTextPrimary};
  ${()=>Ne()}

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
`,Fe=({groupLabel:e,items:t})=>(0,O.jsxs)(Pe,{children:[(0,O.jsx)(`span`,{children:e}),(0,O.jsx)(`ul`,{children:t.map((e,t)=>(0,O.jsx)(`li`,{children:e},t))})]}),Ie=({groupLabel:e,items:t,children:n,...r})=>{let[i,a]=(0,D.useState)(!1),o=t.length>0;return(0,D.useEffect)(()=>{if(!o){a(!0);let e=setTimeout(()=>{a(!1)},0);return()=>clearTimeout(e)}},[o]),(0,O.jsx)(v,{usePortal:!0,trigger:o?r?.trigger??`hover`:`none`,text:(0,O.jsx)(Fe,{groupLabel:e,items:t}),size:`s`,...r,children:n},`tooltip-${i}`)}})))()}var k,Re;function ze(){return(ze=e((()=>{oe(),_(),S(),i(),k=a(),Re=({dropdownProps:e,iconSize:t,...n})=>{let r=(0,k.jsx)(ne,{view:`secondary`,size:`s`,...n,children:(0,k.jsx)(_e,{size:t??`s`})});return e?(0,k.jsx)(x,{...e,children:r}):r}})))()}var Be,A;function j(){return(j=e((()=>{De(),Se(),h(),i(),Be=a(),A=({visible:e,topLeft:t})=>(0,Be.jsx)(C,{$css:{position:`absolute`,top:t??0,right:t??0,width:`8px`,aspectRatio:`1`,borderRadius:`50%`,transition:Ce,backgroundColor:`transparent`,transform:`scale(0)`,...e&&{backgroundColor:l.surfaceNegative,transform:`scale(1)`}}})})))()}var M,N;function P(){return(P=e((()=>{te(),S(),i(),o(),j(),M=a(),N=c(le).attrs(({redSquare:e,hideLabel:t=!1,size:n,iconSize:r,children:i,...a})=>({view:`secondary`,size:n??`s`,type:`button`,contentLeft:!t&&(0,M.jsx)(ve,{size:r??`s`}),children:(0,M.jsxs)(M.Fragment,{children:[i??(!t&&(a.text??`Ещё фильтры`)),t&&(0,M.jsx)(ve,{size:r??`s`}),(0,M.jsx)(A,{visible:e})]}),...a}))`
  position: relative;
  white-space: nowrap;
`})))()}var F,Ve,I,He;function L(){return(L=e((()=>{F=i(),o(),n(),Ve=(0,F.lazy)(()=>r(()=>import(`./ListOfFilters-DvaBJVeI.js`).then(e=>(e.n(),e.t)),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]))),I=c(Ve).attrs(({paddingTop:e,...t})=>({paddingTop:8,...t}))``,He=(0,F.lazy)(()=>r(()=>import(`./ListOfFilters-DvaBJVeI.js`).then(e=>(e.n(),e.t)).then(e=>({default:e.ListOfFiltersInternal})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24])))})))()}var Ue,R;function z(){return(z=e((()=>{i(),j(),Ue=a(),R=({visible:e,offset:t})=>(0,Ue.jsx)(A,{visible:e,topLeft:t})})))()}var We,B,V;function H(){return(H=e((()=>{y(),me(),o(),We=ae,B=c(We).attrs(e=>({size:`xs`,view:`filled`,...e}))`
  & {
    margin: -2px;
    ${({$css:e})=>e}
  }
`,V=c(se).attrs(e=>({size:`s`,view:`default`,...e}))`
  & {
    ${({$css:e})=>e}
  }
`})))()}var U;function W(){return(W=e((()=>{U={minWidth:360,maxWidth:700,minHeight:430,defaultWidth:360,defaultHeight:430,maxHeightViewportRatio:.8,fallbackMaxHeight:600}})))()}var Ge,Ke,qe,Je;function Ye(){return(Ye=e((()=>{S(),h(),i(),W(),Ge=a(),Ke=()=>typeof window<`u`?window.innerHeight*U.maxHeightViewportRatio:U.fallbackMaxHeight,qe=()=>({minHeight:U.minHeight,minWidth:U.minWidth,maxWidth:U.maxWidth,maxHeight:Ke(),defaultSize:{width:U.defaultWidth,height:U.defaultHeight},directions:[`bottom-right`],icons:{topRight:null,bottomRight:(0,Ge.jsx)(ye,{color:l.textTertiary}),bottomLeft:null,topLeft:null},hiddenIcons:[`bottom-left`,`top-left`,`top-right`]}),Je=e=>{if(e===!1)return!1;let t=qe();return typeof e==`object`&&e?{...t,...e}:t}})))()}var G,K,q,Xe,Ze,Qe,$e,et,tt,nt,J;function rt(){return(rt=e((()=>{_(),he(),T(),pe(),S(),u(),h(),f(),G=t(i(),1),o(),P(),W(),Ye(),z(),K=a(),q={backgroundPrimary:()=>l.backgroundPrimary,borderRadiusM:()=>d.borderRadiusM,shadowDownHardS:()=>ee.shadowDownHardS,textTertiary:()=>l.textTertiary,surfaceSolidCard:()=>l.surfaceSolidCard},Xe=c(b)`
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
`,J=({title:e,subtitle:t,content:n,state:r,onClose:i,footer:a,redSquare:o=!1,popoverProps:s={},buttonProps:c,renderTarget:u,searchable:d,searchValue:f,onSearchChange:p,searchingProps:m,emptySearchContent:h})=>{let{resizable:ee,...te}=s,g=Je(ee),[_,re]=(0,G.useState)(!1),[v,y]=r??[_,re],ae=(0,G.useCallback)(()=>{y(!1),i?.()},[i,y]),b=(0,G.useCallback)(e=>{y(e),e||i?.()},[i,y]),x=(0,G.useCallback)(()=>{y(!v)},[v,y]);return(0,K.jsx)(Xe,{opened:v,onToggle:b,target:u?u({onClick:x,isOpen:v,isRedDotVisible:o,RedDot:R}):(0,K.jsx)(N,{redSquare:o,hideLabel:!1,iconSize:`s`,...c,onClick:e=>{c?.onClick?.(e),x()}}),placement:`bottom-start`,offset:[0,2],trigger:`click`,hasArrow:!1,closeOnOverlayClick:!0,closeOnEsc:!0,isFocusTrapped:!0,usePortal:!0,animated:!0,resizable:g,...te,children:(0,K.jsxs)(Ze,{$resizable:g!==!1,children:[(0,K.jsxs)(Qe,{children:[(0,K.jsxs)($e,{children:[(0,K.jsxs)(et,{$searchable:d,children:[(0,K.jsx)(de,{bold:!0,children:e}),t&&(0,K.jsx)(ie,{color:l.textSecondary,children:t})]}),(0,K.jsx)(ne,{onClick:ae,size:`xs`,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,style:{marginBottom:d?`8px`:void 0},children:(0,K.jsx)(ge,{size:`xs`})})]}),d&&(0,K.jsx)(E,{value:f,onChange:e=>p?.(e.target.value),placeholder:`Поиск`,...m})]}),(0,K.jsx)(tt,{children:h||n}),a&&(0,K.jsx)(nt,{children:a})]})})}})))()}var it,at;function ot(){return(ot=e((()=>{ce(),S(),i(),o(),it=a(),at=c(fe).attrs(e=>{let t={...e.style,visibility:e.isVisible?`visible`:`hidden`,pointerEvents:e.isVisible?`auto`:`none`};return{view:`default`,size:`s`,text:`Сбросить фильтры`,contentLeft:(0,it.jsx)(ge,{size:`xs`,color:`inherit`}),style:t}})`
  ${({$css:e})=>e}
`})))()}var st;function ct(){return(ct=e((()=>{ue(),o(),st=c(g).attrs(e=>({size:`s`,view:`primary`,...e}))`
  & {
    ${({$css:e})=>e}
  }
`})))()}var lt,ut;function dt(){return(dt=e((()=>{je(),lt=a(),ut=({...e})=>(0,lt.jsx)(Me,{size:`m`,toggleSize:`s`,hasBackground:!0,...e})})))()}var ft;function pt(){return(pt=e((()=>{o(),ft=(e,t)=>{if(!e&&!t)return;let n=e&&{$css:e.split(` `).map((e,t)=>({[`& > *:nth-child(${t+1})`]:{width:e}})).reduce((e,t)=>({...e,...t}),{})};return s`
    ${()=>n&&n.$css};
    ${()=>t&&t};
  `}})))()}var mt,Y,ht,gt;function _t(){return(_t=e((()=>{De(),u(),o(),mt=c(C)`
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
`,gt=c(C)`
  display: flex;
  gap: 8px;
  align-items: center;
  max-height: 40px;
`})))()}var X,Z,vt,yt;function bt(){return(bt=e((()=>{be(),T(),Oe(),ke(),Te(),X=t(i(),1),P(),rt(),L(),z(),ot(),ct(),dt(),H(),pt(),_t(),Z=a(),vt=({mainBlock:e,listOfFilters:t,activeButtonsBlock:n,mainBlockElementsWidth:r,containerProps:i,mainBlockProps:{$css:a,ref:o,...s}={},onResize:c})=>{let l=(0,X.useRef)(null),u=(0,X.useRef)(null),d=(0,X.useRef)(null);return(0,X.useLayoutEffect)(()=>{if(!c)return;let e=l.current,t=u.current,n=d.current;if(!e||!t)return;let r={containerWidth:0,mainBlockWidth:0,buttonsBlockWidth:0,availableMainBlockWidth:0},i=()=>{let i=e.getBoundingClientRect().width,a=t.getBoundingClientRect().width,o=n?n.getBoundingClientRect().width:0,s=a;r.containerWidth=i,r.mainBlockWidth=a,r.buttonsBlockWidth=o,r.availableMainBlockWidth=s,c({...r})},a=Ee(()=>{i()});return a.observe(e),a.observe(t),n&&a.observe(n),i(),()=>{a.disconnect()}},[c]),(0,Z.jsx)(mt,{ref:l,...i,children:(0,Z.jsxs)(Y,{children:[(0,Z.jsxs)(gt,{$css:ft(r,a),...s,ref:we(o,u),children:[e,n&&(0,Z.jsx)(ht,{ref:d,children:n})]}),t]})})},yt=Object.assign(vt,{FiltersButton:N,DotsIconButton:xe,ListOfFilters:I,TextFieldSearch:E,Tabs:B,TabItem:V,SegmentItem:st,Tooltip:w,TooltipList:w,FilterPopover:J,FiltersButtonWithPopover:J,ResetAllFiltersButton:at,SwitcherFilter:ut,RedDot:R,UsefulKnowledgeButton:Ae})})))()}function xt(e,t,n){let{visible:r=[],inOverlay:i=[],hidden:a=[],modifications:o={},customActions:s={}}=n,c=new Set(r),l=new Set(i),u=new Set(a),d=e.filter(e=>c.has(e.id)),f=e.filter(e=>l.has(e.id)),p=e.filter(e=>u.has(e.id)),m=[];return r.forEach(e=>{m.push({type:`show`,targetId:e,payload:null})}),i.forEach(e=>{m.push({type:`moveToOverlay`,targetId:e,payload:null})}),a.forEach(e=>{m.push({type:`hide`,targetId:e,payload:null})}),Object.entries(o).forEach(([e,t])=>{m.push({type:`modify`,targetId:e,payload:t})}),{visibleItems:d,overlayItems:f,hiddenItems:p,modifications:o,actions:m,activeBreakpoint:t,hasOverlayItems:f.length>0,hasModifications:Object.keys(o).length>0,customActions:s}}var Q,St;function $(){return($=e((()=>{Q=i(),St=({items:e,width:t,breakpoints:n})=>{let r=(0,Q.useMemo)(()=>{let r=Object.entries(n).map(([e,t])=>({breakpoint:Number(e),config:t})).sort((e,t)=>t.breakpoint-e.breakpoint),i=r.find(({breakpoint:e})=>t>=e);if(!i){let t=r[r.length-1];return xt(e,t?.breakpoint||0,t?.config||{visible:[],inOverlay:[],hidden:[]})}return xt(e,i.breakpoint,i.config)},[e,t,n]),i=(0,Q.useCallback)((e,t)=>{if(!e)return{};let n={...e.style};return e.width?n.width=e.width:e.widthPercent&&t?n.width=`${t*e.widthPercent/100}px`:e.widthPercent&&(n.width=`${e.widthPercent}%`),n},[]),a=(0,Q.useCallback)((e,t)=>e.some(e=>{let n=t[e.id];return n===void 0?!1:Array.isArray(n)?n.length>0:typeof n==`boolean`?n===!0:typeof n==`string`?n!==``:typeof n==`number`?n!==0:!!n}),[]);return{...r,getItemStyle:i,hasActiveFilters:a}}})))()}export{Ie as _,V as a,R as c,He as d,L as f,ze as g,Re as h,bt as i,z as l,P as m,St as n,B as o,N as p,yt as r,H as s,$ as t,I as u,Le as v};