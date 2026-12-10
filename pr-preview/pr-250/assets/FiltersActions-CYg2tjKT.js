const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ListOfFilters-DFr-8x4Y.js","assets/rolldown-runtime-DUjHZjTj.js","assets/react-Gwvb4P4p.js","assets/styled-components-BwcBhU0M.js","assets/vendor-ByV3uNCx.js","assets/preload-helper-DOmJdXGy.js","assets/react-is-D4qLQ1E3.js","assets/@tanstack/react-virtual-CbLRFSq6.js","assets/vendor-pvb8t6Sa.css","assets/@sddsjs/sdds_finai-C-suIYZJ.js","assets/@sddsjs/sdds_finai-B3FXSbkX.css","assets/@salutejs/sdds-finai-VcG-K-xy.js","assets/@salutejs/sdds-finai-B-8T_pDT.css","assets/@salutejs/plasma-icons-B_3osNH7.js","assets/icons-Bnjzb0X9.js","assets/constants-CxkdQyal.js","assets/border-C4YDvKZV.js","assets/color-C4YDvKZV.js","assets/spacing-C4YDvKZV.js","assets/typography-C4YDvKZV.js","assets/utils-4Fh_aieR.js","assets/sharedUtilsDebug-3zcnAZOg.js","assets/Box-Cd7YUy3q.js","assets/Collapse-CehWNtNx.js"])))=>i.map(i=>d[i]);
import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./preload-helper-DOmJdXGy.js";import{n as i,t as a}from"./react-Gwvb4P4p.js";import{a as o,n as s,o as c}from"./styled-components-BwcBhU0M.js";import{C as l,E as u,T as d,b as f,g as p,h as m,w as h,y as ee}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{An as g,It as _,Lt as te,N as ne,P as v,Xt as y,Zt as re,_r as ie,at as b,bt as ae,dn as oe,gr as se,hn as ce,jn as le,kn as ue,ot as de,pn as fe,un as pe,vt as me,xt as he,yt as ge}from"./@salutejs/sdds-finai-VcG-K-xy.js";import{YB as _e,_P as ve,dd as ye,kg as be}from"./@salutejs/plasma-icons-B_3osNH7.js";import{n as x}from"./icons-Bnjzb0X9.js";import{a as xe,i as Se}from"./IconButton-Dv_A014a.js";import{r as Ce,t as we}from"./constants-CxkdQyal.js";import"./border-C4YDvKZV.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{N as Te,f as Ee,vt as De}from"./utils-4Fh_aieR.js";import{n as S,t as C}from"./Box-Cd7YUy3q.js";import{n as Oe,t as w}from"./Tooltip-C_fe2zQY.js";import{n as T,t as E}from"./TextField-B2Bv2UBW.js";import{n as ke,t as Ae}from"./Switch-BpDJGLSE.js";var D,O,je,Me,Ne,Pe;function Fe(){return(Fe=e((()=>{de(),h(),p(),D=t(i(),1),o(),O=a(),je=()=>s(m.bodyXS),Me=c.div`
  color: ${()=>l.inverseTextPrimary};
  ${()=>je()}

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
`,Ne=({groupLabel:e,items:t})=>(0,O.jsxs)(Me,{children:[(0,O.jsx)(`span`,{children:e}),(0,O.jsx)(`ul`,{children:t.map((e,t)=>(0,O.jsx)(`li`,{children:e},t))})]}),Pe=({groupLabel:e,items:t,children:n,...r})=>{let[i,a]=(0,D.useState)(!1),o=t.length>0;return(0,D.useEffect)(()=>{if(!o){a(!0);let e=setTimeout(()=>{a(!1)},0);return()=>clearTimeout(e)}},[o]),(0,O.jsx)(b,{usePortal:!0,trigger:o?r?.trigger??`hover`:`none`,text:(0,O.jsx)(Ne,{groupLabel:e,items:t}),size:`s`,...r,children:n},`tooltip-${i}`)}})))()}var k,Ie;function Le(){return(Le=e((()=>{le(),oe(),x(),i(),k=a(),Ie=({dropdownProps:e,iconSize:t,...n})=>{let r=(0,k.jsx)(pe,{view:`secondary`,size:`s`,...n,children:(0,k.jsx)(ve,{size:t??`s`})});return e?(0,k.jsx)(g,{...e,children:r}):r}})))()}var Re,A;function j(){return(j=e((()=>{S(),Ce(),h(),i(),Re=a(),A=({visible:e,topLeft:t})=>(0,Re.jsx)(C,{$css:{position:`absolute`,top:t??0,right:t??0,width:`8px`,aspectRatio:`1`,borderRadius:`50%`,transition:we,backgroundColor:`transparent`,transform:`scale(0)`,...e&&{backgroundColor:l.surfaceNegative,transform:`scale(1)`}}})})))()}var M,N;function P(){return(P=e((()=>{ie(),x(),i(),o(),j(),M=a(),N=c(se).attrs(({redSquare:e,hideLabel:t=!1,size:n,iconSize:r,children:i,...a})=>({view:`secondary`,size:n??`s`,type:`button`,contentLeft:!t&&(0,M.jsx)(ye,{size:r??`s`}),children:(0,M.jsxs)(M.Fragment,{children:[i??(!t&&(a.text??`Ещё фильтры`)),t&&(0,M.jsx)(ye,{size:r??`s`}),(0,M.jsx)(A,{visible:e})]}),...a}))`
  position: relative;
  white-space: nowrap;
`})))()}var F,ze,I,Be;function L(){return(L=e((()=>{F=i(),o(),n(),ze=(0,F.lazy)(()=>r(()=>import(`./ListOfFilters-DFr-8x4Y.js`).then(e=>(e.n(),e.t)),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]))),I=c(ze).attrs(({paddingTop:e,...t})=>({paddingTop:8,...t}))``,Be=(0,F.lazy)(()=>r(()=>import(`./ListOfFilters-DFr-8x4Y.js`).then(e=>(e.n(),e.t)).then(e=>({default:e.ListOfFiltersInternal})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23])))})))()}var Ve,R;function z(){return(z=e((()=>{i(),j(),Ve=a(),R=({visible:e,offset:t})=>(0,Ve.jsx)(A,{visible:e,topLeft:t})})))()}var He,B,V;function H(){return(H=e((()=>{ge(),he(),o(),He=ae,B=c(He).attrs(e=>({size:`xs`,view:`filled`,...e}))`
  & {
    margin: -2px;
    ${({$css:e})=>e}
  }
`,V=c(me).attrs(e=>({size:`s`,view:`default`,...e}))`
  & {
    ${({$css:e})=>e}
  }
`})))()}var U;function W(){return(W=e((()=>{U={minWidth:360,maxWidth:700,minHeight:430,defaultWidth:360,defaultHeight:430,maxHeightViewportRatio:.8,fallbackMaxHeight:600}})))()}var Ue,We,Ge,Ke;function qe(){return(qe=e((()=>{x(),h(),i(),W(),Ue=a(),We=()=>typeof window<`u`?window.innerHeight*U.maxHeightViewportRatio:U.fallbackMaxHeight,Ge=()=>({minHeight:U.minHeight,minWidth:U.minWidth,maxWidth:U.maxWidth,maxHeight:We(),defaultSize:{width:U.defaultWidth,height:U.defaultHeight},directions:[`bottom-right`],icons:{topRight:null,bottomRight:(0,Ue.jsx)(be,{color:l.textTertiary}),bottomLeft:null,topLeft:null},hiddenIcons:[`bottom-left`,`top-left`,`top-right`]}),Ke=e=>{if(e===!1)return!1;let t=Ge();return typeof e==`object`&&e?{...t,...e}:t}})))()}var G,K,q,Je,Ye,Xe,Ze,Qe,$e,et,J;function tt(){return(tt=e((()=>{oe(),re(),T(),ue(),x(),u(),h(),f(),G=t(i(),1),o(),P(),W(),qe(),z(),K=a(),q={backgroundPrimary:()=>l.backgroundPrimary,borderRadiusM:()=>d.borderRadiusM,shadowDownHardS:()=>ee.shadowDownHardS,textTertiary:()=>l.textTertiary,surfaceSolidCard:()=>l.surfaceSolidCard},Je=c(y)`
  & .popover-root {
    box-shadow: none;
  }

  & .resizable-container {
    /* background-color: ${q.backgroundPrimary}; */
  }
`,Ye=c.div`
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
`,Xe=c.div`
  display: flex;
  flex-direction: column;
  padding: 16px 16px 12px 16px;
  flex-shrink: 0;
`,Ze=c.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-shrink: 0;
`,Qe=c.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  /* Зазор до строки поиска нужен только когда поиск включён */
  margin-bottom: ${({$searchable:e})=>e?`8px`:`0`};
`,$e=c.div`
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 40px;
  margin: 12px 16px 16px 16px;
`,et=c.div`
  box-sizing: border-box;
  min-height: 60px;
  padding: 12px 16px 16px 16px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
`,J=({title:e,subtitle:t,content:n,state:r,onClose:i,footer:a,redSquare:o=!1,popoverProps:s={},buttonProps:c,renderTarget:u,searchable:d,searchValue:f,onSearchChange:p,searchingProps:m,emptySearchContent:h})=>{let{resizable:ee,...g}=s,_=Ke(ee),[te,ne]=(0,G.useState)(!1),[v,y]=r??[te,ne],re=(0,G.useCallback)(()=>{y(!1),i?.()},[i,y]),ie=(0,G.useCallback)(e=>{y(e),e||i?.()},[i,y]),b=(0,G.useCallback)(()=>{y(!v)},[v,y]);return(0,K.jsx)(Je,{opened:v,onToggle:ie,target:u?u({onClick:b,isOpen:v,isRedDotVisible:o,RedDot:R}):(0,K.jsx)(N,{redSquare:o,hideLabel:!1,iconSize:`s`,...c,onClick:e=>{c?.onClick?.(e),b()}}),placement:`bottom-start`,offset:[0,2],trigger:`click`,hasArrow:!1,closeOnOverlayClick:!0,closeOnEsc:!0,isFocusTrapped:!0,usePortal:!0,animated:!0,resizable:_,...g,children:(0,K.jsxs)(Ye,{$resizable:_!==!1,children:[(0,K.jsxs)(Xe,{children:[(0,K.jsxs)(Ze,{children:[(0,K.jsxs)(Qe,{$searchable:d,children:[(0,K.jsx)(fe,{bold:!0,children:e}),t&&(0,K.jsx)(ce,{color:l.textSecondary,children:t})]}),(0,K.jsx)(pe,{onClick:re,size:`xs`,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,style:{marginBottom:d?`8px`:void 0},children:(0,K.jsx)(_e,{size:`xs`})})]}),d&&(0,K.jsx)(E,{value:f,onChange:e=>p?.(e.target.value),placeholder:`Поиск`,...m})]}),(0,K.jsx)($e,{children:h||n}),a&&(0,K.jsx)(et,{children:a})]})})}})))()}var nt,rt;function it(){return(it=e((()=>{v(),x(),i(),o(),nt=a(),rt=c(ne).attrs(e=>{let t={...e.style,visibility:e.isVisible?`visible`:`hidden`,pointerEvents:e.isVisible?`auto`:`none`};return{view:`default`,size:`s`,text:`Сбросить фильтры`,contentLeft:(0,nt.jsx)(_e,{size:`xs`,color:`inherit`}),style:t}})`
  ${({$css:e})=>e}
`})))()}var at;function ot(){return(ot=e((()=>{te(),o(),at=c(_).attrs(e=>({size:`s`,view:`primary`,...e}))`
  & {
    ${({$css:e})=>e}
  }
`})))()}var st,ct;function lt(){return(lt=e((()=>{ke(),st=a(),ct=({...e})=>(0,st.jsx)(Ae,{size:`m`,toggleSize:`s`,hasBackground:!0,...e})})))()}var ut;function Y(){return(Y=e((()=>{o(),ut=(e,t)=>{if(!e&&!t)return;let n=e&&{$css:e.split(` `).map((e,t)=>({[`& > *:nth-child(${t+1})`]:{width:e}})).reduce((e,t)=>({...e,...t}),{})};return s`
    ${()=>n&&n.$css};
    ${()=>t&&t};
  `}})))()}var dt,X,ft,pt;function mt(){return(mt=e((()=>{S(),u(),o(),dt=c(C)`
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  & > div:first-child {
    width: 100%;
  }
`,X=c.div`
  padding-block: 8px;
  border-radius: ${()=>d.borderRadiusL};
`,ft=c(X)`
  display: flex;
  column-gap: 8px;
  flex-shrink: 0;
  margin-left: auto;
  padding-left: 24px;
`,pt=c(C)`
  display: flex;
  gap: 8px;
  align-items: center;
  max-height: 40px;
`})))()}var Z,Q,ht,gt;function _t(){return(_t=e((()=>{xe(),T(),Oe(),Ee(),Z=t(i(),1),P(),tt(),L(),z(),it(),ot(),lt(),H(),Y(),mt(),Q=a(),ht=({mainBlock:e,listOfFilters:t,activeButtonsBlock:n,mainBlockElementsWidth:r,containerProps:i,mainBlockProps:{$css:a,ref:o,...s}={},onResize:c})=>{let l=(0,Z.useRef)(null),u=(0,Z.useRef)(null),d=(0,Z.useRef)(null);return(0,Z.useLayoutEffect)(()=>{if(!c)return;let e=l.current,t=u.current,n=d.current;if(!e||!t)return;let r={containerWidth:0,mainBlockWidth:0,buttonsBlockWidth:0,availableMainBlockWidth:0},i=()=>{let i=e.getBoundingClientRect().width,a=t.getBoundingClientRect().width,o=n?n.getBoundingClientRect().width:0,s=a;r.containerWidth=i,r.mainBlockWidth=a,r.buttonsBlockWidth=o,r.availableMainBlockWidth=s,c({...r})},a=De(()=>{i()});return a.observe(e),a.observe(t),n&&a.observe(n),i(),()=>{a.disconnect()}},[c]),(0,Q.jsx)(dt,{ref:l,...i,children:(0,Q.jsxs)(X,{children:[(0,Q.jsxs)(pt,{$css:ut(r,a),...s,ref:Te(o,u),children:[e,n&&(0,Q.jsx)(ft,{ref:d,children:n})]}),t]})})},gt=Object.assign(ht,{FiltersButton:N,DotsIconButton:Se,ListOfFilters:I,TextFieldSearch:E,Tabs:B,TabItem:V,SegmentItem:at,Tooltip:w,TooltipList:w,FilterPopover:J,FiltersButtonWithPopover:J,ResetAllFiltersButton:rt,SwitcherFilter:ct,RedDot:R})})))()}function vt(e,t,n){let{visible:r=[],inOverlay:i=[],hidden:a=[],modifications:o={},customActions:s={}}=n,c=new Set(r),l=new Set(i),u=new Set(a),d=e.filter(e=>c.has(e.id)),f=e.filter(e=>l.has(e.id)),p=e.filter(e=>u.has(e.id)),m=[];return r.forEach(e=>{m.push({type:`show`,targetId:e,payload:null})}),i.forEach(e=>{m.push({type:`moveToOverlay`,targetId:e,payload:null})}),a.forEach(e=>{m.push({type:`hide`,targetId:e,payload:null})}),Object.entries(o).forEach(([e,t])=>{m.push({type:`modify`,targetId:e,payload:t})}),{visibleItems:d,overlayItems:f,hiddenItems:p,modifications:o,actions:m,activeBreakpoint:t,hasOverlayItems:f.length>0,hasModifications:Object.keys(o).length>0,customActions:s}}var $,yt;function bt(){return(bt=e((()=>{$=i(),yt=({items:e,width:t,breakpoints:n})=>{let r=(0,$.useMemo)(()=>{let r=Object.entries(n).map(([e,t])=>({breakpoint:Number(e),config:t})).sort((e,t)=>t.breakpoint-e.breakpoint),i=r.find(({breakpoint:e})=>t>=e);if(!i){let t=r[r.length-1];return vt(e,t?.breakpoint||0,t?.config||{visible:[],inOverlay:[],hidden:[]})}return vt(e,i.breakpoint,i.config)},[e,t,n]),i=(0,$.useCallback)((e,t)=>{if(!e)return{};let n={...e.style};return e.width?n.width=e.width:e.widthPercent&&t?n.width=`${t*e.widthPercent/100}px`:e.widthPercent&&(n.width=`${e.widthPercent}%`),n},[]),a=(0,$.useCallback)((e,t)=>e.some(e=>{let n=t[e.id];return n===void 0?!1:Array.isArray(n)?n.length>0:typeof n==`boolean`?n===!0:typeof n==`string`?n!==``:typeof n==`number`?n!==0:!!n}),[]);return{...r,getItemStyle:i,hasActiveFilters:a}}})))()}export{Pe as _,V as a,R as c,Be as d,L as f,Le as g,Ie as h,_t as i,z as l,P as m,yt as n,B as o,N as p,gt as r,H as s,bt as t,I as u,Fe as v};