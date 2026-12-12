const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ListOfFilters-CcrhUgSg.js","assets/rolldown-runtime-DUjHZjTj.js","assets/react-Gwvb4P4p.js","assets/vendor-B0eZlUT-.js","assets/preload-helper-ZSoA5nI7.js","assets/react-is-D4qLQ1E3.js","assets/styled-components-CP4U3poo.js","assets/@tanstack/react-virtual-B1AvQ3Sg.js","assets/vendor-UF39SMB7.css","assets/@sddsjs/sdds_finai-C-suIYZJ.js","assets/@sddsjs/sdds_finai-B3FXSbkX.css","assets/@salutejs/sdds-finai-D-dERdoI.js","assets/@salutejs/sdds-finai-B-8T_pDT.css","assets/@salutejs/plasma-icons-BP_VGhwK.js","assets/icons-C3MAYLVt.js","assets/constants-CxkdQyal.js","assets/border-C4YDvKZV.js","assets/color-C4YDvKZV.js","assets/spacing-C4YDvKZV.js","assets/typography-C4YDvKZV.js","assets/utils-CW2Q-F-R.js","assets/sharedUtilsDebug-3zcnAZOg.js","assets/Box-BqAZ9lNN.js","assets/Collapse-xWSr-S0r.js","assets/PopoverBeta-WjgD4HDb.js"])))=>i.map(i=>d[i]);
import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./preload-helper-ZSoA5nI7.js";import{n as i,t as a}from"./react-Gwvb4P4p.js";import{a as o,n as s,o as c}from"./styled-components-CP4U3poo.js";import{C as l,E as u,T as d,b as f,g as p,h as m,w as h,y as ee}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{An as te,It as g,Lt as ne,N as re,P as _,Xt as v,Zt as ie,_r as ae,at as y,bt as oe,dn as se,gr as ce,hn as le,jn as ue,kn as de,ot as fe,pn as pe,un as me,vt as he,xt as ge,yt as _e}from"./@salutejs/sdds-finai-D-dERdoI.js";import{$P as ve,NV as ye,Yg as be,jd as xe}from"./@salutejs/plasma-icons-BP_VGhwK.js";import{n as b}from"./icons-C3MAYLVt.js";import{a as Se,i as Ce}from"./IconButton-OGTdiAW4.js";import{r as we,t as Te}from"./constants-CxkdQyal.js";import"./border-C4YDvKZV.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{P as Ee,p as De,xt as Oe}from"./utils-CW2Q-F-R.js";import{n as x,t as S}from"./Box-BqAZ9lNN.js";import{n as ke,t as C}from"./Tooltip-DF80fpya.js";import{n as w,t as T}from"./TextField-DNKIWBjt.js";import{n as Ae,t as je}from"./UsefulKnowledgeButton-VZc0lf_k.js";import{n as Me,t as Ne}from"./Switch-R07Qvg26.js";var E,D,O,Pe,Fe,Ie;function Le(){return(Le=e((()=>{fe(),h(),p(),E=t(i(),1),o(),D=a(),O=()=>s(m.bodyXS),Pe=c.div`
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
`,Fe=({groupLabel:e,items:t})=>(0,D.jsxs)(Pe,{children:[(0,D.jsx)(`span`,{children:e}),(0,D.jsx)(`ul`,{children:t.map((e,t)=>(0,D.jsx)(`li`,{children:e},t))})]}),Ie=({groupLabel:e,items:t,children:n,...r})=>{let[i,a]=(0,E.useState)(!1),o=t.length>0;return(0,E.useEffect)(()=>{if(!o){a(!0);let e=setTimeout(()=>{a(!1)},0);return()=>clearTimeout(e)}},[o]),(0,D.jsx)(y,{usePortal:!0,trigger:o?r?.trigger??`hover`:`none`,text:(0,D.jsx)(Fe,{groupLabel:e,items:t}),size:`s`,...r,children:n},`tooltip-${i}`)}})))()}var k,Re;function ze(){return(ze=e((()=>{ue(),se(),b(),i(),k=a(),Re=({dropdownProps:e,iconSize:t,...n})=>{let r=(0,k.jsx)(me,{view:`secondary`,size:`s`,...n,children:(0,k.jsx)(ve,{size:t??`s`})});return e?(0,k.jsx)(te,{...e,children:r}):r}})))()}var Be,A;function j(){return(j=e((()=>{x(),we(),h(),i(),Be=a(),A=({visible:e,topLeft:t})=>(0,Be.jsx)(S,{$css:{position:`absolute`,top:t??0,right:t??0,width:`8px`,aspectRatio:`1`,borderRadius:`50%`,transition:Te,backgroundColor:`transparent`,transform:`scale(0)`,...e&&{backgroundColor:l.surfaceNegative,transform:`scale(1)`}}})})))()}var M,N;function P(){return(P=e((()=>{ae(),b(),i(),o(),j(),M=a(),N=c(ce).attrs(({redSquare:e,hideLabel:t=!1,size:n,iconSize:r,children:i,...a})=>({view:`secondary`,size:n??`s`,type:`button`,contentLeft:!t&&(0,M.jsx)(xe,{size:r??`s`}),children:(0,M.jsxs)(M.Fragment,{children:[i??(!t&&(a.text??`Ещё фильтры`)),t&&(0,M.jsx)(xe,{size:r??`s`}),(0,M.jsx)(A,{visible:e})]}),...a}))`
  position: relative;
  white-space: nowrap;
`})))()}var F,Ve,I,He;function L(){return(L=e((()=>{F=i(),o(),n(),Ve=(0,F.lazy)(()=>r(()=>import(`./ListOfFilters-CcrhUgSg.js`).then(e=>(e.n(),e.t)),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]))),I=c(Ve).attrs(({paddingTop:e,...t})=>({paddingTop:8,...t}))``,He=(0,F.lazy)(()=>r(()=>import(`./ListOfFilters-CcrhUgSg.js`).then(e=>(e.n(),e.t)).then(e=>({default:e.ListOfFiltersInternal})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24])))})))()}var R,z;function B(){return(B=e((()=>{i(),j(),R=a(),z=({visible:e,offset:t})=>(0,R.jsx)(A,{visible:e,topLeft:t})})))()}var Ue,V,H;function U(){return(U=e((()=>{_e(),ge(),o(),Ue=oe,V=c(Ue).attrs(e=>({size:`xs`,view:`filled`,...e}))`
  & {
    margin: -2px;
    ${({$css:e})=>e}
  }
`,H=c(he).attrs(e=>({size:`s`,view:`default`,...e}))`
  & {
    ${({$css:e})=>e}
  }
`})))()}var W;function G(){return(G=e((()=>{W={minWidth:360,maxWidth:700,minHeight:430,defaultWidth:360,defaultHeight:430,maxHeightViewportRatio:.8,fallbackMaxHeight:600}})))()}var We,Ge,Ke,qe;function Je(){return(Je=e((()=>{b(),h(),i(),G(),We=a(),Ge=()=>typeof window<`u`?window.innerHeight*W.maxHeightViewportRatio:W.fallbackMaxHeight,Ke=()=>({minHeight:W.minHeight,minWidth:W.minWidth,maxWidth:W.maxWidth,maxHeight:Ge(),defaultSize:{width:W.defaultWidth,height:W.defaultHeight},directions:[`bottom-right`],icons:{topRight:null,bottomRight:(0,We.jsx)(be,{color:l.textTertiary}),bottomLeft:null,topLeft:null},hiddenIcons:[`bottom-left`,`top-left`,`top-right`]}),qe=e=>{if(e===!1)return!1;let t=Ke();return typeof e==`object`&&e?{...t,...e}:t}})))()}var K,q,J,Ye,Xe,Ze,Qe,$e,et,tt,Y;function nt(){return(nt=e((()=>{se(),ie(),w(),de(),b(),u(),h(),f(),K=t(i(),1),o(),P(),G(),Je(),B(),q=a(),J={backgroundPrimary:()=>l.backgroundPrimary,borderRadiusM:()=>d.borderRadiusM,shadowDownHardS:()=>ee.shadowDownHardS,textTertiary:()=>l.textTertiary,surfaceSolidCard:()=>l.surfaceSolidCard},Ye=c(v)`
  & .popover-root {
    box-shadow: none;
  }

  & .resizable-container {
    /* background-color: ${J.backgroundPrimary}; */
  }
`,Xe=c.div`
  background-color: ${J.surfaceSolidCard};
  border-radius: ${J.borderRadiusM};
  box-shadow: ${J.shadowDownHardS};
  ${({$resizable:e})=>e?``:`
    min-width: ${W.minWidth}px;
    max-width: ${W.maxWidth}px;
    max-height: ${W.maxHeightViewportRatio*100}dvh;
  `}
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
`,Ze=c.div`
  display: flex;
  flex-direction: column;
  padding: 16px 16px 12px 16px;
  flex-shrink: 0;
`,Qe=c.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-shrink: 0;
`,$e=c.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  /* Зазор до строки поиска нужен только когда поиск включён */
  margin-bottom: ${({$searchable:e})=>e?`8px`:`0`};
`,et=c.div`
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 40px;
  margin: 12px 16px 16px 16px;
`,tt=c.div`
  box-sizing: border-box;
  min-height: 60px;
  padding: 12px 16px 16px 16px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
`,Y=({title:e,subtitle:t,content:n,state:r,onClose:i,footer:a,redSquare:o=!1,popoverProps:s={},buttonProps:c,renderTarget:u,searchable:d,searchValue:f,onSearchChange:p,searchingProps:m,emptySearchContent:h})=>{let{resizable:ee,...te}=s,g=qe(ee),[ne,re]=(0,K.useState)(!1),[_,v]=r??[ne,re],ie=(0,K.useCallback)(()=>{v(!1),i?.()},[i,v]),ae=(0,K.useCallback)(e=>{v(e),e||i?.()},[i,v]),y=(0,K.useCallback)(()=>{v(!_)},[_,v]);return(0,q.jsx)(Ye,{opened:_,onToggle:ae,target:u?u({onClick:y,isOpen:_,isRedDotVisible:o,RedDot:z}):(0,q.jsx)(N,{redSquare:o,hideLabel:!1,iconSize:`s`,...c,onClick:e=>{c?.onClick?.(e),y()}}),placement:`bottom-start`,offset:[0,2],trigger:`click`,hasArrow:!1,closeOnOverlayClick:!0,closeOnEsc:!0,isFocusTrapped:!0,usePortal:!0,animated:!0,resizable:g,...te,children:(0,q.jsxs)(Xe,{$resizable:g!==!1,children:[(0,q.jsxs)(Ze,{children:[(0,q.jsxs)(Qe,{children:[(0,q.jsxs)($e,{$searchable:d,children:[(0,q.jsx)(pe,{bold:!0,children:e}),t&&(0,q.jsx)(le,{color:l.textSecondary,children:t})]}),(0,q.jsx)(me,{onClick:ie,size:`xs`,view:`secondary`,pin:`circle-circle`,title:`Закрыть`,style:{marginBottom:d?`8px`:void 0},children:(0,q.jsx)(ye,{size:`xs`})})]}),d&&(0,q.jsx)(T,{value:f,onChange:e=>p?.(e.target.value),placeholder:`Поиск`,...m})]}),(0,q.jsx)(et,{children:h||n}),a&&(0,q.jsx)(tt,{children:a})]})})}})))()}var rt,it;function at(){return(at=e((()=>{_(),b(),i(),o(),rt=a(),it=c(re).attrs(e=>{let t={...e.style,visibility:e.isVisible?`visible`:`hidden`,pointerEvents:e.isVisible?`auto`:`none`};return{view:`default`,size:`s`,text:`Сбросить фильтры`,contentLeft:(0,rt.jsx)(ye,{size:`xs`,color:`inherit`}),style:t}})`
  ${({$css:e})=>e}
`})))()}var ot;function st(){return(st=e((()=>{ne(),o(),ot=c(g).attrs(e=>({size:`s`,view:`primary`,...e}))`
  & {
    ${({$css:e})=>e}
  }
`})))()}var ct,lt;function ut(){return(ut=e((()=>{Me(),ct=a(),lt=({...e})=>(0,ct.jsx)(Ne,{size:`m`,toggleSize:`s`,hasBackground:!0,...e})})))()}var dt;function ft(){return(ft=e((()=>{o(),dt=(e,t)=>{if(!e&&!t)return;let n=e&&{$css:e.split(` `).map((e,t)=>({[`& > *:nth-child(${t+1})`]:{width:e}})).reduce((e,t)=>({...e,...t}),{})};return s`
    ${()=>n&&n.$css};
    ${()=>t&&t};
  `}})))()}var pt,X,mt,ht;function gt(){return(gt=e((()=>{x(),u(),o(),pt=c(S)`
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
`,mt=c(X)`
  &:empty {
    display: none;
  }

  display: flex;
  column-gap: 8px;
  flex-shrink: 0;
  margin-left: auto;
  padding-left: 24px;
`,ht=c(S)`
  display: flex;
  gap: 8px;
  align-items: center;
  max-height: 40px;
`})))()}var Z,Q,_t,vt;function yt(){return(yt=e((()=>{Se(),w(),ke(),Ae(),De(),Z=t(i(),1),P(),nt(),L(),B(),at(),st(),ut(),U(),ft(),gt(),Q=a(),_t=({mainBlock:e,listOfFilters:t,activeButtonsBlock:n,mainBlockElementsWidth:r,containerProps:i,mainBlockProps:{$css:a,ref:o,...s}={},onResize:c})=>{let l=(0,Z.useRef)(null),u=(0,Z.useRef)(null),d=(0,Z.useRef)(null);return(0,Z.useLayoutEffect)(()=>{if(!c)return;let e=l.current,t=u.current,n=d.current;if(!e||!t)return;let r={containerWidth:0,mainBlockWidth:0,buttonsBlockWidth:0,availableMainBlockWidth:0},i=()=>{let i=e.getBoundingClientRect().width,a=t.getBoundingClientRect().width,o=n?n.getBoundingClientRect().width:0,s=a;r.containerWidth=i,r.mainBlockWidth=a,r.buttonsBlockWidth=o,r.availableMainBlockWidth=s,c({...r})},a=Oe(()=>{i()});return a.observe(e),a.observe(t),n&&a.observe(n),i(),()=>{a.disconnect()}},[c]),(0,Q.jsx)(pt,{ref:l,...i,children:(0,Q.jsxs)(X,{children:[(0,Q.jsxs)(ht,{$css:dt(r,a),...s,ref:Ee(o,u),children:[e,n&&(0,Q.jsx)(mt,{ref:d,children:n})]}),t]})})},vt=Object.assign(_t,{FiltersButton:N,DotsIconButton:Ce,ListOfFilters:I,TextFieldSearch:T,Tabs:V,TabItem:H,SegmentItem:ot,Tooltip:C,TooltipList:C,FilterPopover:Y,FiltersButtonWithPopover:Y,ResetAllFiltersButton:it,SwitcherFilter:lt,RedDot:z,UsefulKnowledgeButton:je})})))()}function bt(e,t,n){let{visible:r=[],inOverlay:i=[],hidden:a=[],modifications:o={},customActions:s={}}=n,c=new Set(r),l=new Set(i),u=new Set(a),d=e.filter(e=>c.has(e.id)),f=e.filter(e=>l.has(e.id)),p=e.filter(e=>u.has(e.id)),m=[];return r.forEach(e=>{m.push({type:`show`,targetId:e,payload:null})}),i.forEach(e=>{m.push({type:`moveToOverlay`,targetId:e,payload:null})}),a.forEach(e=>{m.push({type:`hide`,targetId:e,payload:null})}),Object.entries(o).forEach(([e,t])=>{m.push({type:`modify`,targetId:e,payload:t})}),{visibleItems:d,overlayItems:f,hiddenItems:p,modifications:o,actions:m,activeBreakpoint:t,hasOverlayItems:f.length>0,hasModifications:Object.keys(o).length>0,customActions:s}}var $,xt;function St(){return(St=e((()=>{$=i(),xt=({items:e,width:t,breakpoints:n})=>{let r=(0,$.useMemo)(()=>{let r=Object.entries(n).map(([e,t])=>({breakpoint:Number(e),config:t})).sort((e,t)=>t.breakpoint-e.breakpoint),i=r.find(({breakpoint:e})=>t>=e);if(!i){let t=r[r.length-1];return bt(e,t?.breakpoint||0,t?.config||{visible:[],inOverlay:[],hidden:[]})}return bt(e,i.breakpoint,i.config)},[e,t,n]),i=(0,$.useCallback)((e,t)=>{if(!e)return{};let n={...e.style};return e.width?n.width=e.width:e.widthPercent&&t?n.width=`${t*e.widthPercent/100}px`:e.widthPercent&&(n.width=`${e.widthPercent}%`),n},[]),a=(0,$.useCallback)((e,t)=>e.some(e=>{let n=t[e.id];return n===void 0?!1:Array.isArray(n)?n.length>0:typeof n==`boolean`?n===!0:typeof n==`string`?n!==``:typeof n==`number`?n!==0:!!n}),[]);return{...r,getItemStyle:i,hasActiveFilters:a}}})))()}export{Ie as _,H as a,z as c,He as d,L as f,ze as g,Re as h,yt as i,B as l,P as m,xt as n,V as o,N as p,vt as r,U as s,St as t,I as u,Le as v};