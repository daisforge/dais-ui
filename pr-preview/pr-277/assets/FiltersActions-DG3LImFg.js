const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ListOfFilters-DvUP6WR4.js","assets/rolldown-runtime-DUjHZjTj.js","assets/react-Gwvb4P4p.js","assets/vendor-BkL9tTI9.js","assets/preload-helper-BElaLaIQ.js","assets/react-is-D4qLQ1E3.js","assets/styled-components-Ld94tcEN.js","assets/@salutejs/plasma-typo-BjvlAeP5.js","assets/@tanstack/react-virtual-ChJDU4z7.js","assets/@salutejs/plasma-icons-DoO0V_wL.js","assets/vendor-TOf7SfSX.css","assets/@salutejs/sdds-finai-bNyL-VdZ.js","assets/@sddsjs/sdds_finai-udfAlXuc.js","assets/@sddsjs/sdds_finai-B3FXSbkX.css","assets/@salutejs/sdds-finai-DHjz3ZQ4.css","assets/icons-CTBMd2U2.js","assets/constants-k-vhEGuj.js","assets/spacing-DWL0eP9v.js","assets/color-C4YDvKZV.js","assets/typography-C4YDvKZV.js","assets/utils-_JiChZG3.js","assets/sharedUtilsDebug-3zcnAZOg.js","assets/Box-DcxK8lxb.js","assets/Collapse-DTEk8K2U.js","assets/Collapse-CN8Iia_Z.css"])))=>i.map(i=>d[i]);
import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./preload-helper-BElaLaIQ.js";import{n as i,t as a}from"./react-Gwvb4P4p.js";import{a as o,n as s,o as c}from"./styled-components-Ld94tcEN.js";import{Ar as l,Ci as u,Nn as d,Pn as f,Si as p,Xn as m,Xr as ee,Yn as te,Zr as h,_a as ne,da as re,di as ie,fi as ae,ha as oe,ja as g,kr as _,mr as se,pi as v,pr as y,ua as ce,ui as le}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{YB as ue,_P as de,dd as fe,kg as pe}from"./@salutejs/plasma-icons-DoO0V_wL.js";import{n as b}from"./icons-CTBMd2U2.js";import{a as me,i as he}from"./IconButton-DzjZ-84G.js";import{a as ge,r as _e}from"./constants-k-vhEGuj.js";import{di as x,fi as ve,ni as ye,oi as be,pi as xe,ri as Se,si as Ce,ui as S}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./spacing-DWL0eP9v.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{N as we,bt as Te,f as Ee}from"./utils-_JiChZG3.js";import{n as De,t as C}from"./Box-DcxK8lxb.js";import{n as Oe,t as w}from"./Tooltip-B_jvNm5F.js";import{n as T,t as ke}from"./TextField-DDPIiTI3.js";import{n as Ae,t as je}from"./UsefulKnowledgeButton-QeN8iNEk.js";import{n as Me,t as Ne}from"./Switch-DksVwPYN.js";var E,D,Pe,Fe,Ie,Le;function Re(){return(Re=e((()=>{f(),x(),Se(),E=t(i(),1),o(),D=a(),Pe=()=>s(ye.bodyXS),Fe=c.div`
  color: ${()=>S.inverseTextPrimary};
  ${()=>Pe()}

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
`,Ie=({groupLabel:e,items:t})=>(0,D.jsxs)(Fe,{children:[(0,D.jsx)(`span`,{children:e}),(0,D.jsx)(`ul`,{children:t.map((e,t)=>(0,D.jsx)(`li`,{children:e},t))})]}),Le=({groupLabel:e,items:t,children:n,...r})=>{let[i,a]=(0,E.useState)(!1),o=t.length>0;return(0,E.useEffect)(()=>{if(!o){a(!0);let e=setTimeout(()=>{a(!1)},0);return()=>clearTimeout(e)}},[o]),(0,D.jsx)(d,{usePortal:!0,trigger:o?r?.trigger??`hover`:`none`,text:(0,D.jsx)(Ie,{groupLabel:e,items:t}),size:`s`,...r,children:n},`tooltip-${i}`)}})))()}var O,ze;function Be(){return(Be=e((()=>{u(),v(),b(),i(),O=a(),ze=({dropdownProps:e,iconSize:t,...n})=>{let r=(0,O.jsx)(ae,{view:`secondary`,size:`s`,...n,children:(0,O.jsx)(de,{size:t??`s`})});return e?(0,O.jsx)(p,{...e,children:r}):r}})))()}var Ve,k;function A(){return(A=e((()=>{De(),ge(),x(),i(),Ve=a(),k=({visible:e,topLeft:t})=>(0,Ve.jsx)(C,{$css:{position:`absolute`,top:t??0,right:t??0,width:`8px`,aspectRatio:`1`,borderRadius:`50%`,transition:_e,backgroundColor:`transparent`,transform:`scale(0)`,...e&&{backgroundColor:S.surfaceNegative,transform:`scale(1)`}}})})))()}var j,M;function N(){return(N=e((()=>{re(),b(),i(),o(),A(),j=a(),M=c(ce).attrs(({redSquare:e,hideLabel:t=!1,size:n,iconSize:r,children:i,...a})=>({view:`secondary`,size:n??`s`,type:`button`,contentLeft:!t&&(0,j.jsx)(fe,{size:r??`s`}),children:(0,j.jsxs)(j.Fragment,{children:[i??(!t&&(a.text??`Ещё фильтры`)),t&&(0,j.jsx)(fe,{size:r??`s`}),(0,j.jsx)(k,{visible:e})]}),...a}))`
  position: relative;
  white-space: nowrap;
`})))()}var P,He,F,Ue;function I(){return(I=e((()=>{P=i(),o(),n(),He=(0,P.lazy)(()=>r(()=>import(`./ListOfFilters-DvUP6WR4.js`).then(e=>(e.n(),e.t)),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]))),F=c(He).attrs(({paddingTop:e,...t})=>({paddingTop:8,...t}))``,Ue=(0,P.lazy)(()=>r(()=>import(`./ListOfFilters-DvUP6WR4.js`).then(e=>(e.n(),e.t)).then(e=>({default:e.ListOfFiltersInternal})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24])))})))()}var We,L;function R(){return(R=e((()=>{i(),A(),We=a(),L=({visible:e,offset:t})=>(0,We.jsx)(k,{visible:e,topLeft:t})})))()}var Ge,z,B;function V(){return(V=e((()=>{ie(),m(),o(),Ge=te,z=c(Ge).attrs(e=>({size:`xs`,view:`filled`,...e}))`
  & {
    margin: -2px;
    ${({$css:e})=>e}
  }
`,B=c(le).attrs(e=>({size:`s`,view:`default`,...e}))`
  & {
    ${({$css:e})=>e}
  }
`})))()}var H;function U(){return(U=e((()=>{H={minWidth:360,maxWidth:700,minHeight:430,defaultWidth:360,defaultHeight:430,maxHeightViewportRatio:.8,fallbackMaxHeight:600}})))()}var Ke,qe,Je,Ye;function Xe(){return(Xe=e((()=>{b(),x(),i(),U(),Ke=a(),qe=()=>typeof window<`u`?window.innerHeight*H.maxHeightViewportRatio:H.fallbackMaxHeight,Je=()=>({minHeight:H.minHeight,minWidth:H.minWidth,maxWidth:H.maxWidth,maxHeight:qe(),defaultSize:{width:H.defaultWidth,height:H.defaultHeight},directions:[`bottom-right`],icons:{topRight:null,bottomRight:(0,Ke.jsx)(pe,{color:S.textTertiary}),bottomLeft:null,topLeft:null},hiddenIcons:[`bottom-left`,`top-left`,`top-right`]}),Ye=e=>{if(e===!1)return!1;let t=Je();return typeof e==`object`&&e?{...t,...e}:t}})))()}var W,G,K,Ze,Qe,$e,et,tt,nt,rt,q;function it(){return(it=e((()=>{v(),l(),T(),g(),b(),xe(),x(),Ce(),W=t(i(),1),o(),N(),U(),Xe(),R(),G=a(),K={backgroundPrimary:()=>S.backgroundPrimary,borderRadiusM:()=>ve.borderRadiusM,shadowDownHardS:()=>be.shadowDownHardS,textTertiary:()=>S.textTertiary,surfaceSolidCard:()=>S.surfaceSolidCard},Ze=c(_)`
  & .popover-root {
    box-shadow: none;
  }

  & .resizable-container {
    /* background-color: ${K.backgroundPrimary}; */
  }
`,Qe=c.div`
  background-color: ${K.surfaceSolidCard};
  border-radius: ${K.borderRadiusM};
  box-shadow: ${K.shadowDownHardS};
  ${({$resizable:e})=>e?``:`
    min-width: ${H.minWidth}px;
    max-width: ${H.maxWidth}px;
    max-height: ${H.maxHeightViewportRatio*100}dvh;
  `}
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
`,$e=c.div`
  display: flex;
  flex-direction: column;
  padding: 16px 16px 12px 16px;
  flex-shrink: 0;
`,et=c.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-shrink: 0;
`,tt=c.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  /* Зазор до строки поиска нужен только когда поиск включён */
  margin-bottom: ${({$searchable:e})=>e?`8px`:`0`};
`,nt=c.div`
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 40px;
  margin: 12px 16px 16px 16px;
`,rt=c.div`
  box-sizing: border-box;
  min-height: 60px;
  padding: 12px 16px 16px 16px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
`,q=({title:e,subtitle:t,content:n,state:r,onClose:i,footer:a,redSquare:o=!1,popoverProps:s={},buttonProps:c,renderTarget:l,searchable:u,searchValue:d,onSearchChange:f,searchingProps:p,emptySearchContent:m})=>{let{resizable:ee,...te}=s,h=Ye(ee),[re,ie]=(0,W.useState)(!1),[g,_]=r??[re,ie],se=(0,W.useCallback)(()=>{_(!1),i?.()},[i,_]),v=(0,W.useCallback)(e=>{_(e),e||i?.()},[i,_]),y=(0,W.useCallback)(()=>{_(!g)},[g,_]);return(0,G.jsx)(Ze,{opened:g,onToggle:v,target:l?l({onClick:y,isOpen:g,isRedDotVisible:o,RedDot:L}):(0,G.jsx)(M,{redSquare:o,hideLabel:!1,iconSize:`s`,...c,onClick:e=>{c?.onClick?.(e),y()}}),placement:`bottom-start`,offset:[0,2],trigger:`click`,hasArrow:!1,closeOnOverlayClick:!0,closeOnEsc:!0,isFocusTrapped:!0,usePortal:!0,animated:!0,resizable:h,...te,children:(0,G.jsxs)(Qe,{$resizable:h!==!1,children:[(0,G.jsxs)($e,{children:[(0,G.jsxs)(et,{children:[(0,G.jsxs)(tt,{$searchable:u,children:[(0,G.jsx)(oe,{bold:!0,children:e}),t&&(0,G.jsx)(ne,{color:S.textSecondary,children:t})]}),(0,G.jsx)(ae,{onClick:se,size:`xs`,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,style:{marginBottom:u?`8px`:void 0},children:(0,G.jsx)(ue,{size:`xs`})})]}),u&&(0,G.jsx)(ke,{value:d,onChange:e=>f?.(e.target.value),placeholder:`Поиск`,...p})]}),(0,G.jsx)(nt,{children:m||n}),a&&(0,G.jsx)(rt,{children:a})]})})}})))()}var at,ot;function st(){return(st=e((()=>{h(),b(),i(),o(),at=a(),ot=c(ee).attrs(e=>{let t={...e.style,visibility:e.isVisible?`visible`:`hidden`,pointerEvents:e.isVisible?`auto`:`none`};return{view:`default`,size:`s`,text:`Сбросить фильтры`,contentLeft:(0,at.jsx)(ue,{size:`xs`,color:`inherit`}),style:t}})`
  ${({$css:e})=>e}
`})))()}var ct;function lt(){return(lt=e((()=>{se(),o(),ct=c(y).attrs(e=>({size:`s`,view:`primary`,...e}))`
  & {
    ${({$css:e})=>e}
  }
`})))()}var ut,dt;function ft(){return(ft=e((()=>{Me(),ut=a(),dt=({...e})=>(0,ut.jsx)(Ne,{size:`m`,toggleSize:`s`,hasBackground:!0,...e})})))()}var pt;function mt(){return(mt=e((()=>{o(),pt=(e,t)=>{if(!e&&!t)return;let n=e&&{$css:e.split(` `).map((e,t)=>({[`& > *:nth-child(${t+1})`]:{width:e}})).reduce((e,t)=>({...e,...t}),{})};return s`
    ${()=>n&&n.$css};
    ${()=>t&&t};
  `}})))()}var ht,J,gt,_t;function vt(){return(vt=e((()=>{De(),xe(),o(),ht=c(C)`
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  & > div:first-child {
    width: 100%;
  }
`,J=c.div`
  padding-block: 8px;
  border-radius: ${()=>ve.borderRadiusL};
`,gt=c(J)`
  &:empty {
    display: none;
  }

  display: flex;
  column-gap: 8px;
  flex-shrink: 0;
  margin-left: auto;
  padding-left: 24px;
`,_t=c(C)`
  display: flex;
  gap: 8px;
  align-items: center;
  max-height: 40px;
`})))()}var Y,X,yt,Z;function bt(){return(bt=e((()=>{me(),T(),Oe(),Ae(),Ee(),Y=t(i(),1),N(),it(),I(),R(),st(),lt(),ft(),V(),mt(),vt(),X=a(),yt=({mainBlock:e,listOfFilters:t,activeButtonsBlock:n,mainBlockElementsWidth:r,containerProps:i,mainBlockProps:{$css:a,ref:o,...s}={},onResize:c})=>{let l=(0,Y.useRef)(null),u=(0,Y.useRef)(null),d=(0,Y.useRef)(null);return(0,Y.useLayoutEffect)(()=>{if(!c)return;let e=l.current,t=u.current,n=d.current;if(!e||!t)return;let r={containerWidth:0,mainBlockWidth:0,buttonsBlockWidth:0,availableMainBlockWidth:0},i=()=>{let i=e.getBoundingClientRect().width,a=t.getBoundingClientRect().width,o=n?n.getBoundingClientRect().width:0,s=a;r.containerWidth=i,r.mainBlockWidth=a,r.buttonsBlockWidth=o,r.availableMainBlockWidth=s,c({...r})},a=Te(()=>{i()});return a.observe(e),a.observe(t),n&&a.observe(n),i(),()=>{a.disconnect()}},[c]),(0,X.jsx)(ht,{ref:l,...i,children:(0,X.jsxs)(J,{children:[(0,X.jsxs)(_t,{$css:pt(r,a),...s,ref:we(o,u),children:[e,n&&(0,X.jsx)(gt,{ref:d,children:n})]}),t]})})},Z=Object.assign(yt,{FiltersButton:M,DotsIconButton:he,ListOfFilters:F,TextFieldSearch:ke,Tabs:z,TabItem:B,SegmentItem:ct,Tooltip:w,TooltipList:w,FilterPopover:q,FiltersButtonWithPopover:q,ResetAllFiltersButton:ot,SwitcherFilter:dt,RedDot:L,UsefulKnowledgeButton:je})})))()}function xt(e,t,n){let{visible:r=[],inOverlay:i=[],hidden:a=[],modifications:o={},customActions:s={}}=n,c=new Set(r),l=new Set(i),u=new Set(a),d=e.filter(e=>c.has(e.id)),f=e.filter(e=>l.has(e.id)),p=e.filter(e=>u.has(e.id)),m=[];return r.forEach(e=>{m.push({type:`show`,targetId:e,payload:null})}),i.forEach(e=>{m.push({type:`moveToOverlay`,targetId:e,payload:null})}),a.forEach(e=>{m.push({type:`hide`,targetId:e,payload:null})}),Object.entries(o).forEach(([e,t])=>{m.push({type:`modify`,targetId:e,payload:t})}),{visibleItems:d,overlayItems:f,hiddenItems:p,modifications:o,actions:m,activeBreakpoint:t,hasOverlayItems:f.length>0,hasModifications:Object.keys(o).length>0,customActions:s}}var Q,St;function $(){return($=e((()=>{Q=i(),St=({items:e,width:t,breakpoints:n})=>{let r=(0,Q.useMemo)(()=>{let r=Object.entries(n).map(([e,t])=>({breakpoint:Number(e),config:t})).sort((e,t)=>t.breakpoint-e.breakpoint),i=r.find(({breakpoint:e})=>t>=e);if(!i){let t=r[r.length-1];return xt(e,t?.breakpoint||0,t?.config||{visible:[],inOverlay:[],hidden:[]})}return xt(e,i.breakpoint,i.config)},[e,t,n]),i=(0,Q.useCallback)((e,t)=>{if(!e)return{};let n={...e.style};return e.width?n.width=e.width:e.widthPercent&&t?n.width=`${t*e.widthPercent/100}px`:e.widthPercent&&(n.width=`${e.widthPercent}%`),n},[]),a=(0,Q.useCallback)((e,t)=>e.some(e=>{let n=t[e.id];return n===void 0?!1:Array.isArray(n)?n.length>0:typeof n==`boolean`?n===!0:typeof n==`string`?n!==``:typeof n==`number`?n!==0:!!n}),[]);return{...r,getItemStyle:i,hasActiveFilters:a}}})))()}export{Le as _,B as a,L as c,Ue as d,I as f,Be as g,ze as h,bt as i,R as l,N as m,St as n,z as o,M as p,Z as r,V as s,$ as t,F as u,Re as v};