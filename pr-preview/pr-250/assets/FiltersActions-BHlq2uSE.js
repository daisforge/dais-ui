import{r as p,b as u}from"./react-UEdzNlUe.js";import{cJ as te,cK as ie,cI as se,z as ne,E as oe,de as re,G as ae,o as le,d1 as de,n as ce}from"./@sddsjs/sdds_finai-CepF4cr1.js";import{q as d,A as J}from"./styled-components-BPgNlLKU.js";import{o as me,I as K,D as pe,t as fe,z as he,y as ye,m as Fe,k as ge,P as be,A as Ee,S as ke}from"./@salutejs/sdds-finai-Dacuv2JO.js";import{b as xe,d as O,a as Be,e as U}from"./@salutejs/plasma-icons-6IHu7Q6a.js";import{a as Ae}from"./IconButton-BnTeo4fv.js";import{T as Z}from"./TextField-CWkckAX7.js";import{T as $}from"./Tooltip-BwYdRQ7n.js";import{c as ve,k as De}from"./utils-BBCx11cn.js";import{B as W}from"./Box-BoXglW4y.js";import{D as Ne}from"./constants-HIhwMQet.js";import{_ as Q}from"./preload-helper-BYa1eQWS.js";import{S as _e}from"./Switch-DwdlSVZv.js";const we=()=>J(ie),Ve=d.div`
  color: ${()=>te};
  ${()=>we()}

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
`,Ce=({groupLabel:e,items:t})=>u.jsxDEV(Ve,{children:[u.jsxDEV("span",{children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",lineNumber:40,columnNumber:5},void 0),u.jsxDEV("ul",{children:t.map(l=>u.jsxDEV("li",{children:l},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",lineNumber:43,columnNumber:9},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",lineNumber:41,columnNumber:5},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",lineNumber:39,columnNumber:3},void 0),L=({groupLabel:e,items:t,children:l,...n})=>{const[o,m]=p.useState(!1),s=t.length>0;return p.useEffect(()=>{if(!s){m(!0);const c=setTimeout(()=>{m(!1)},0);return()=>clearTimeout(c)}},[s]),u.jsxDEV(me,{usePortal:!0,trigger:s?(n==null?void 0:n.trigger)??"hover":"none",text:u.jsxDEV(Ce,{groupLabel:e,items:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",lineNumber:92,columnNumber:13},void 0),size:"s",...n,children:l},`tooltip-${o}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",lineNumber:88,columnNumber:5},void 0)};try{L.displayName="FiltersActionsTooltip",L.__docgenInfo={description:"",displayName:"FiltersActionsTooltip",props:{groupLabel:{defaultValue:null,description:"",name:"groupLabel",required:!1,type:{name:"string"}},items:{defaultValue:null,description:"",name:"items",required:!0,type:{name:"string[]"}}}}}catch{}const H=({dropdownProps:e,iconSize:t,...l})=>{const n=u.jsxDEV(K,{view:"secondary",size:"s",...l,children:u.jsxDEV(xe,{size:t??"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/DotsIconButton.tsx",lineNumber:22,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/DotsIconButton.tsx",lineNumber:21,columnNumber:5},void 0);return e?u.jsxDEV(pe,{...e,children:n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/DotsIconButton.tsx",lineNumber:30,columnNumber:10},void 0):n};try{H.displayName="FiltersActionsDotsIconButton",H.__docgenInfo={description:"",displayName:"FiltersActionsDotsIconButton",props:{}}}catch{}const N=({visible:e,topLeft:t})=>u.jsxDEV(W,{$css:{position:"absolute",top:t??0,right:t??0,width:"8px",aspectRatio:"1",borderRadius:"50%",transition:Ne,backgroundColor:"transparent",transform:"scale(0)",...e&&{backgroundColor:se,transform:"scale(1)"}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Circle.tsx",lineNumber:13,columnNumber:3},void 0);try{N.displayName="Circle",N.__docgenInfo={description:"",displayName:"Circle",props:{visible:{defaultValue:null,description:"",name:"visible",required:!1,type:{name:"boolean"}},topLeft:{defaultValue:null,description:"",name:"topLeft",required:!1,type:{name:"string | number"}}}}}catch{}const _=d(fe).attrs(({redSquare:e,hideLabel:t=!1,size:l,iconSize:n,children:o,...m})=>({view:"secondary",size:l??"s",type:"button",contentLeft:!t&&u.jsxDEV(O,{size:n??"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButton.tsx",lineNumber:26,columnNumber:32},void 0),children:u.jsxDEV(u.Fragment,{children:[o??(!t&&(m.text??"Ещё фильтры")),t&&u.jsxDEV(O,{size:n??"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButton.tsx",lineNumber:30,columnNumber:23},void 0),u.jsxDEV(N,{visible:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButton.tsx",lineNumber:31,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButton.tsx",lineNumber:28,columnNumber:7},void 0),...m}))`
  position: relative;
  white-space: nowrap;
`;try{_.displayName="FiltersActionsFiltersButton",_.__docgenInfo={description:"",displayName:"FiltersActionsFiltersButton",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}const Ie=p.lazy(()=>Q(()=>import("./ListOfFilters-CPiqg1Zk.js").then(e=>e.b),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]))),Te=d(Ie).attrs(({paddingTop:e,...t})=>({paddingTop:8,...t}))``,ru=p.lazy(()=>Q(()=>import("./ListOfFilters-CPiqg1Zk.js").then(e=>e.b),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])).then(e=>({default:e.ListOfFiltersInternal}))),w=({visible:e,offset:t})=>u.jsxDEV(N,{visible:e,topLeft:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/RedDot.tsx",lineNumber:24,columnNumber:3},void 0);try{w.displayName="RedDot",w.__docgenInfo={description:"Красная точка-индикатор («есть активные фильтры»).\n\nПозиционируется абсолютно в правом верхнем углу, поэтому контейнер-родитель\nдолжен иметь `position: relative`. Экспортируется публично, чтобы её можно\nбыло использовать на кастомном таргете `FiltersActions.FiltersButtonWithPopover`\n(проп `renderTarget`) и сохранить единый вид индикатора.",displayName:"RedDot",props:{visible:{defaultValue:null,description:"Показывать ли точку. Обычно прокидывается из `isRedDotVisible` рендер-API.",name:"visible",required:!1,type:{name:"boolean"}},offset:{defaultValue:null,description:"Смещение точки от правого верхнего угла контейнера (top/right).\nПо умолчанию `0` — точка прижата к углу.",name:"offset",required:!1,type:{name:"string | number"}}}}}catch{}const I=d(he).attrs(e=>({size:"xs",view:"filled",...e}))`
  & {
    margin: -2px;
    ${({$css:e})=>e}
  }
`,T=d(ye).attrs(e=>({size:"s",view:"default",...e}))`
  & {
    ${({$css:e})=>e}
  }
`;try{I.displayName="FiltersActionsTabs",I.__docgenInfo={description:"",displayName:"FiltersActionsTabs",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{T.displayName="FiltersActionsTabItem",T.__docgenInfo={description:"",displayName:"FiltersActionsTabItem",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}const y={minWidth:360,maxWidth:700,minHeight:430,defaultWidth:360,defaultHeight:430,maxHeightViewportRatio:.8,fallbackMaxHeight:600},Re=()=>typeof window<"u"?window.innerHeight*y.maxHeightViewportRatio:y.fallbackMaxHeight,Pe=()=>({minHeight:y.minHeight,minWidth:y.minWidth,maxWidth:y.maxWidth,maxHeight:Re(),defaultSize:{width:y.defaultWidth,height:y.defaultHeight},directions:["bottom-right"],icons:{topRight:null,bottomRight:u.jsxDEV(Be,{color:ne},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.utils.tsx",lineNumber:30,columnNumber:18},void 0),bottomLeft:null,topLeft:null},hiddenIcons:["bottom-left","top-left","top-right"]}),R=e=>{if(e===!1)return!1;const t=Pe();return typeof e=="object"&&e!==null?{...t,...e}:t};try{R.displayName="getFiltersPopoverResizable",R.__docgenInfo={description:"Итоговый resizable для Popover фильтров: `false` выключает ресайз,\n`true` или отсутствие пропа дают настройки по умолчанию, объект\nнакладывается поверх настроек по умолчанию.",displayName:"getFiltersPopoverResizable",props:{}}}catch{}const D={backgroundPrimary:()=>re,borderRadiusM:()=>le,shadowDownHardS:()=>de,surfaceSolidCard:()=>ae},je=d(be)`
  & .popover-root {
    box-shadow: none;
  }

  & .resizable-container {
    /* background-color: ${D.backgroundPrimary}; */
  }
`,Se=d.div`
  background-color: ${D.surfaceSolidCard};
  border-radius: ${D.borderRadiusM};
  box-shadow: ${D.shadowDownHardS};
  ${({$resizable:e})=>e?"":`
    min-width: ${y.minWidth}px;
    max-width: ${y.maxWidth}px;
    max-height: ${y.maxHeightViewportRatio*100}dvh;
  `}
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
`,We=d.div`
  display: flex;
  flex-direction: column;
  padding: 16px 16px 12px 16px;
  flex-shrink: 0;
`,ze=d.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-shrink: 0;
`,qe=d.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  /* Зазор до строки поиска нужен только когда поиск включён */
  margin-bottom: ${({$searchable:e})=>e?"8px":"0"};
`,Oe=d.div`
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 40px;
  margin: 12px 16px 16px 16px;
`,$e=d.div`
  box-sizing: border-box;
  min-height: 60px;
  padding: 12px 16px 16px 16px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
`,V=({title:e,subtitle:t,content:l,state:n,onClose:o,footer:m,redSquare:s=!1,popoverProps:c={},buttonProps:i,renderTarget:r,searchable:F,searchValue:k,onSearchChange:h,searchingProps:b,emptySearchContent:f})=>{const{resizable:a,...x}=c,E=R(a),[C,v]=p.useState(!1),[B,g]=n??[C,v],ee=p.useCallback(()=>{g(!1),o==null||o()},[o,g]),ue=p.useCallback(A=>{g(A),A||o==null||o()},[o,g]),z=p.useCallback(()=>{g(!B)},[B,g]);return u.jsxDEV(je,{opened:B,onToggle:ue,target:r?r({onClick:z,isOpen:B,isRedDotVisible:s,RedDot:w}):u.jsxDEV(_,{redSquare:s,hideLabel:!1,iconSize:"s",...i,onClick:A=>{var q;(q=i==null?void 0:i.onClick)==null||q.call(i,A),z()}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:299,columnNumber:11},void 0),placement:"bottom-start",offset:[0,2],trigger:"click",hasArrow:!1,closeOnOverlayClick:!0,closeOnEsc:!0,isFocusTrapped:!0,usePortal:!0,animated:!0,resizable:E,...x,children:u.jsxDEV(Se,{$resizable:E!==!1,children:[u.jsxDEV(We,{children:[u.jsxDEV(ze,{children:[u.jsxDEV(qe,{$searchable:F,children:[u.jsxDEV(Fe,{bold:!0,children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:329,columnNumber:15},void 0),t&&u.jsxDEV(ge,{color:oe,children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:330,columnNumber:28},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:328,columnNumber:13},void 0),u.jsxDEV(K,{onClick:ee,size:"xs",view:"secondary",pin:"circle-circle",title:"Закрыть",style:{marginBottom:F?"8px":void 0},children:u.jsxDEV(U,{size:"xs"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:342,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:332,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:327,columnNumber:11},void 0),F&&u.jsxDEV(Z,{value:k,onChange:A=>h==null?void 0:h(A.target.value),placeholder:"Поиск",...b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:346,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:326,columnNumber:9},void 0),u.jsxDEV(Oe,{children:f||l},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:356,columnNumber:9},void 0),m&&u.jsxDEV($e,{children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:359,columnNumber:20},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:324,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:287,columnNumber:5},void 0)};try{V.displayName="FiltersActionsFiltersButtonWithPopover",V.__docgenInfo={description:`Компонент FiltersActionsPopup
- Использует Popover (вместо Popup)
- Кнопка фильтров является target для Popover
- Структура: header, content, опциональный footer
- Контент передается извне как ReactNode
- Ресайз включён по умолчанию, размеры задаются через \`popoverProps.resizable\``,displayName:"FiltersActionsFiltersButtonWithPopover",props:{}}}catch{}const P=d(Ee).attrs(e=>({view:"default",size:"s",text:"Сбросить фильтры",contentLeft:u.jsxDEV(U,{size:"xs",color:"inherit"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/ResetAllFiltersButton.tsx",lineNumber:18,columnNumber:18},void 0),style:{...e.style,visibility:e.isVisible?"visible":"hidden",pointerEvents:e.isVisible?"auto":"none"}}))`
  ${({$css:e})=>e}
`;try{P.displayName="ResetAllFiltersButton",P.__docgenInfo={description:"",displayName:"ResetAllFiltersButton",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}const j=d(ke).attrs(e=>({size:"s",view:"primary",...e}))`
  & {
    ${({$css:e})=>e}
  }
`;try{j.displayName="FiltersActionsSegmentItem",j.__docgenInfo={description:"",displayName:"FiltersActionsSegmentItem",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}const S=({...e})=>u.jsxDEV(_e,{size:"m",toggleSize:"s",hasBackground:!0,...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/SwitcherFilter.tsx",lineNumber:6,columnNumber:3},void 0);try{S.displayName="SwitcherFilter",S.__docgenInfo={description:"",displayName:"SwitcherFilter",props:{}}}catch{}const Le=(e,t)=>{if(!e&&!t)return;const l=e&&{$css:e.split(" ").map((n,o)=>({[`& > *:nth-child(${o+1})`]:{width:n}})).reduce((n,o)=>({...n,...o}),{})};return J`
    ${()=>l&&l.$css};
    ${()=>t&&t};
  `},He=d(W)`
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  & > div:first-child {
    width: 100%;
  }
`,Y=d.div`
  padding-block: 8px;
  border-radius: ${()=>ce};
`,Me=d(Y)`
  display: flex;
  column-gap: 8px;
  flex-shrink: 0;
  margin-left: auto;
  padding-left: 24px;
`,Xe=d(W)`
  display: flex;
  gap: 8px;
  align-items: center;
  max-height: 40px;
`,Ge=({mainBlock:e,listOfFilters:t,activeButtonsBlock:l,mainBlockElementsWidth:n,containerProps:o,mainBlockProps:{$css:m,ref:s,...c}={},onResize:i})=>{const r=p.useRef(null),F=p.useRef(null),k=p.useRef(null);return p.useLayoutEffect(()=>{if(!i)return;const h=r.current,b=F.current,f=k.current;if(!h||!b)return;const a={containerWidth:0,mainBlockWidth:0,buttonsBlockWidth:0,availableMainBlockWidth:0},x=()=>{const C=h.getBoundingClientRect().width,v=b.getBoundingClientRect().width,B=f?f.getBoundingClientRect().width:0,g=v;a.containerWidth=C,a.mainBlockWidth=v,a.buttonsBlockWidth=B,a.availableMainBlockWidth=g,i({...a})},E=ve(()=>{x()});return E.observe(h),E.observe(b),f&&E.observe(f),x(),()=>{E.disconnect()}},[i]),u.jsxDEV(He,{ref:r,...o,children:u.jsxDEV(Y,{children:[u.jsxDEV(Xe,{$css:Le(n,m),...c,ref:De(s,F),children:[e,l&&u.jsxDEV(Me,{ref:k,children:l},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx",lineNumber:153,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx",lineNumber:146,columnNumber:9},void 0),t]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx",lineNumber:145,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx",lineNumber:144,columnNumber:5},void 0)},M=Object.assign(Ge,{FiltersButton:_,DotsIconButton:Ae,ListOfFilters:Te,TextFieldSearch:Z,Tabs:I,TabItem:T,SegmentItem:j,Tooltip:$,TooltipList:$,FilterPopover:V,FiltersButtonWithPopover:V,ResetAllFiltersButton:P,SwitcherFilter:S,RedDot:w});try{M.displayName="FiltersActions",M.__docgenInfo={description:"",displayName:"FiltersActions",props:{mainBlock:{defaultValue:null,description:"блок фильтров и табов",name:"mainBlock",required:!1,type:{name:"React.ReactNode"}},activeButtonsBlock:{defaultValue:null,description:"блок активных действий",name:"activeButtonsBlock",required:!1,type:{name:"React.ReactNode"}},listOfFilters:{defaultValue:null,description:"блок списка примененных фильтров",name:"listOfFilters",required:!1,type:{name:"React.ReactNode"}},mainBlockElementsWidth:{defaultValue:null,description:'пропс для ширины для дочерних элементов - слева направо (Например, "auto 30% 30%")',name:"mainBlockElementsWidth",required:!1,type:{name:"string"}},containerProps:{defaultValue:null,description:"пропсы для контейнера всего компонента",name:"containerProps",required:!1,type:{name:"BoxProps"}},mainBlockProps:{defaultValue:{value:"{}"},description:"пропсы для контейнера блока фильтров и табов",name:"mainBlockProps",required:!1,type:{name:"BoxProps"}},onResize:{defaultValue:null,description:`Колбэк, вызываемый при изменении размеров блоков
Получает актуальные размеры контейнера, mainBlock и buttonsBlock`,name:"onResize",required:!1,type:{name:"(dimensions: FiltersActionsResizeDimensions) => void"}}}}}catch{}function X(e,t,l){const{visible:n=[],inOverlay:o=[],hidden:m=[],modifications:s={},customActions:c={}}=l,i=new Set(n),r=new Set(o),F=new Set(m),k=e.filter(a=>i.has(a.id)),h=e.filter(a=>r.has(a.id)),b=e.filter(a=>F.has(a.id)),f=[];return n.forEach(a=>{f.push({type:"show",targetId:a,payload:null})}),o.forEach(a=>{f.push({type:"moveToOverlay",targetId:a,payload:null})}),m.forEach(a=>{f.push({type:"hide",targetId:a,payload:null})}),Object.entries(s).forEach(([a,x])=>{f.push({type:"modify",targetId:a,payload:x})}),{visibleItems:k,overlayItems:h,hiddenItems:b,modifications:s,actions:f,activeBreakpoint:t,hasOverlayItems:h.length>0,hasModifications:Object.keys(s).length>0,customActions:c}}const G=({items:e,width:t,breakpoints:l})=>{const n=p.useMemo(()=>{const s=Object.entries(l).map(([i,r])=>({breakpoint:Number(i),config:r})).sort((i,r)=>r.breakpoint-i.breakpoint),c=s.find(({breakpoint:i})=>t>=i);if(!c){const i=s[s.length-1];return X(e,(i==null?void 0:i.breakpoint)||0,(i==null?void 0:i.config)||{visible:[],inOverlay:[],hidden:[]})}return X(e,c.breakpoint,c.config)},[e,t,l]),o=p.useCallback((s,c)=>{if(!s)return{};const i={...s.style};return s.width?i.width=s.width:s.widthPercent&&c?i.width=`${c*s.widthPercent/100}px`:s.widthPercent&&(i.width=`${s.widthPercent}%`),i},[]),m=p.useCallback((s,c)=>s.some(i=>{const r=c[i.id];return r===void 0?!1:Array.isArray(r)?r.length>0:typeof r=="boolean"?r===!0:typeof r=="string"?r!=="":typeof r=="number"?r!==0:!!r}),[]);return{...n,getItemStyle:o,hasActiveFilters:m}};try{G.displayName="useAdaptiveFilters",G.__docgenInfo={description:"Хук для адаптивного управления элементами фильтров на основе брейкпоинтов",displayName:"useAdaptiveFilters",props:{items:{defaultValue:null,description:"Массив всех элементов",name:"items",required:!0,type:{name:"FilterItem[]"}},width:{defaultValue:null,description:"Текущая ширина",name:"width",required:!0,type:{name:"number"}},breakpoints:{defaultValue:null,description:"Конфигурация брейкпоинтов",name:"breakpoints",required:!0,type:{name:"Record<number, AdaptiveFiltersBreakpointConfig>"}}}}}catch{}export{L as F,w as R,ru as T,Te as a,M as b,H as c,_ as d,T as e,I as f,G as u};
function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = ["assets/ListOfFilters-CPiqg1Zk.js","assets/react-UEdzNlUe.js","assets/_commonjsHelpers-BosuxZz1.js","assets/utils-BBCx11cn.js","assets/styled-components-BPgNlLKU.js","assets/react-is-CJ4CjPIR.js","assets/vendor-CZrWEE8O.js","assets/tslib-DoU9Jm1N.js","assets/_commonjs-dynamic-modules-TDtrdbi3.js","assets/@tanstack/react-virtual-DBefStrK.js","assets/vendor-CwzC1fIw.css","assets/constants-HIhwMQet.js","assets/@sddsjs/sdds_finai-CepF4cr1.js","assets/@sddsjs/sdds_finai-CvKT8RgX.css","assets/sharedUtilsDebug-BX_KjCjW.js","assets/Box-BoXglW4y.js","assets/Collapse-Dd0a6Jh1.js","assets/@salutejs/sdds-finai-Dacuv2JO.js","assets/@salutejs/sdds-finai-DVhmKpIx.css","assets/@salutejs/plasma-icons-6IHu7Q6a.js"]
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}
