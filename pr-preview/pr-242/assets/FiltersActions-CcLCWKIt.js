import{r as p,b as e}from"./react-UEdzNlUe.js";import{cJ as eu,cK as tu,cI as iu,z as su,E as nu,db as ou,G as ru,o as au,d1 as lu,n as du}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{q as d,A as J}from"./styled-components-BPgNlLKU.js";import{o as cu,I as Z,D as mu,t as pu,x as fu,w as hu,m as Fu,k as yu,P as Eu,y as gu,S as bu}from"./@salutejs/sdds-finai-DcpuUoX7.js";import{b as Bu,d as H,a as xu,e as Q}from"./@salutejs/plasma-icons-CnF5H68z.js";import{a as ku}from"./IconButton-B_Hs7R0A.js";import{T as Y}from"./TextField-DMZSD2Aa.js";import{T as L}from"./Tooltip-DXBr5zpC.js";import{U as Au}from"./UsefulKnowledgeButton-BG1tHEqj.js";import{c as Du,h as vu}from"./utils-B7bmSnyV.js";import{B as q}from"./Box-BoXglW4y.js";import{D as Nu}from"./constants-l3qHCBZY.js";import{_ as _u}from"./preload-helper-CJcH1IIV.js";import{S as wu}from"./Switch-l7JCb81r.js";const Vu=()=>J(tu),Cu=d.div`
  color: ${()=>eu};
  ${()=>Vu()}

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
`,Iu=({groupLabel:u,items:t})=>e.jsxDEV(Cu,{children:[e.jsxDEV("span",{children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",lineNumber:40,columnNumber:5},void 0),e.jsxDEV("ul",{children:t.map(a=>e.jsxDEV("li",{children:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",lineNumber:43,columnNumber:9},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",lineNumber:41,columnNumber:5},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",lineNumber:39,columnNumber:3},void 0),M=({groupLabel:u,items:t,children:a,...s})=>{const[o,m]=p.useState(!1),n=t.length>0;return p.useEffect(()=>{if(!n){m(!0);const c=setTimeout(()=>{m(!1)},0);return()=>clearTimeout(c)}},[n]),e.jsxDEV(cu,{usePortal:!0,trigger:n?(s==null?void 0:s.trigger)??"hover":"none",text:e.jsxDEV(Iu,{groupLabel:u,items:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",lineNumber:92,columnNumber:13},void 0),size:"s",...s,children:a},`tooltip-${o}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",lineNumber:88,columnNumber:5},void 0)};try{M.displayName="FiltersActionsTooltip",M.__docgenInfo={description:"",displayName:"FiltersActionsTooltip",props:{groupLabel:{defaultValue:null,description:"",name:"groupLabel",required:!1,type:{name:"string"}},items:{defaultValue:null,description:"",name:"items",required:!0,type:{name:"string[]"}}}}}catch{}const U=({dropdownProps:u,iconSize:t,...a})=>{const s=e.jsxDEV(Z,{view:"secondary",size:"s",...a,children:e.jsxDEV(Bu,{size:t??"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/DotsIconButton.tsx",lineNumber:22,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/DotsIconButton.tsx",lineNumber:21,columnNumber:5},void 0);return u?e.jsxDEV(mu,{...u,children:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/DotsIconButton.tsx",lineNumber:30,columnNumber:10},void 0):s};try{U.displayName="FiltersActionsDotsIconButton",U.__docgenInfo={description:"",displayName:"FiltersActionsDotsIconButton",props:{}}}catch{}const _=({visible:u,topLeft:t})=>e.jsxDEV(q,{$css:{position:"absolute",top:t??0,right:t??0,width:"8px",aspectRatio:"1",borderRadius:"50%",transition:Nu,backgroundColor:"transparent",transform:"scale(0)",...u&&{backgroundColor:iu,transform:"scale(1)"}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/Circle.tsx",lineNumber:13,columnNumber:3},void 0);try{_.displayName="Circle",_.__docgenInfo={description:"",displayName:"Circle",props:{visible:{defaultValue:null,description:"",name:"visible",required:!1,type:{name:"boolean"}},topLeft:{defaultValue:null,description:"",name:"topLeft",required:!1,type:{name:"string | number"}}}}}catch{}const w=d(pu).attrs(({redSquare:u,hideLabel:t=!1,size:a,iconSize:s,children:o,...m})=>({view:"secondary",size:a??"s",type:"button",contentLeft:!t&&e.jsxDEV(H,{size:s??"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButton.tsx",lineNumber:26,columnNumber:32},void 0),children:e.jsxDEV(e.Fragment,{children:[o??(!t&&(m.text??"Ещё фильтры")),t&&e.jsxDEV(H,{size:s??"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButton.tsx",lineNumber:30,columnNumber:23},void 0),e.jsxDEV(_,{visible:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButton.tsx",lineNumber:31,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButton.tsx",lineNumber:28,columnNumber:7},void 0),...m}))`
  position: relative;
  white-space: nowrap;
`;try{w.displayName="FiltersActionsFiltersButton",w.__docgenInfo={description:"",displayName:"FiltersActionsFiltersButton",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}const Ru=p.lazy(()=>_u(()=>import("./ListOfFilters-CBbxElsa.js").then(u=>u.a),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]))),Tu=d(Ru).attrs(({paddingTop:u,...t})=>({paddingTop:8,...t}))``,V=({visible:u,offset:t})=>e.jsxDEV(_,{visible:u,topLeft:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/RedDot.tsx",lineNumber:24,columnNumber:3},void 0);try{V.displayName="RedDot",V.__docgenInfo={description:"Красная точка-индикатор («есть активные фильтры»).\n\nПозиционируется абсолютно в правом верхнем углу, поэтому контейнер-родитель\nдолжен иметь `position: relative`. Экспортируется публично, чтобы её можно\nбыло использовать на кастомном таргете `FiltersActions.FiltersButtonWithPopover`\n(проп `renderTarget`) и сохранить единый вид индикатора.",displayName:"RedDot",props:{visible:{defaultValue:null,description:"Показывать ли точку. Обычно прокидывается из `isRedDotVisible` рендер-API.",name:"visible",required:!1,type:{name:"boolean"}},offset:{defaultValue:null,description:"Смещение точки от правого верхнего угла контейнера (top/right).\nПо умолчанию `0` — точка прижата к углу.",name:"offset",required:!1,type:{name:"string | number"}}}}}catch{}const T=d(fu).attrs(u=>({size:"xs",view:"filled",...u}))`
  & {
    margin: -2px;
    ${({$css:u})=>u}
  }
`,P=d(hu).attrs(u=>({size:"s",view:"default",...u}))`
  & {
    ${({$css:u})=>u}
  }
`;try{T.displayName="FiltersActionsTabs",T.__docgenInfo={description:"",displayName:"FiltersActionsTabs",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{P.displayName="FiltersActionsTabItem",P.__docgenInfo={description:"",displayName:"FiltersActionsTabItem",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}const h={minWidth:360,maxWidth:700,minHeight:430,defaultWidth:360,defaultHeight:430,maxHeightViewportRatio:.8,fallbackMaxHeight:600},Pu=()=>typeof window<"u"?window.innerHeight*h.maxHeightViewportRatio:h.fallbackMaxHeight,ju=()=>({minHeight:h.minHeight,minWidth:h.minWidth,maxWidth:h.maxWidth,maxHeight:Pu(),defaultSize:{width:h.defaultWidth,height:h.defaultHeight},directions:["bottom-right"],icons:{topRight:null,bottomRight:e.jsxDEV(xu,{color:su},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.utils.tsx",lineNumber:30,columnNumber:18},void 0),bottomLeft:null,topLeft:null},hiddenIcons:["bottom-left","top-left","top-right"]}),j=u=>{if(u===!1)return!1;const t=ju();return typeof u=="object"&&u!==null?{...t,...u}:t};try{j.displayName="getFiltersPopoverResizable",j.__docgenInfo={description:"Итоговый resizable для Popover фильтров: `false` выключает ресайз,\n`true` или отсутствие пропа дают настройки по умолчанию, объект\nнакладывается поверх настроек по умолчанию.",displayName:"getFiltersPopoverResizable",props:{}}}catch{}const N={backgroundPrimary:()=>ou,borderRadiusM:()=>au,shadowDownHardS:()=>lu,surfaceSolidCard:()=>ru},Su=d(Eu)`
  & .popover-root {
    box-shadow: none;
  }

  & .resizable-container {
    /* background-color: ${N.backgroundPrimary}; */
  }
`,Wu=d.div`
  background-color: ${N.surfaceSolidCard};
  border-radius: ${N.borderRadiusM};
  box-shadow: ${N.shadowDownHardS};
  ${({$resizable:u})=>u?"":`
    min-width: ${h.minWidth}px;
    max-width: ${h.maxWidth}px;
    max-height: ${h.maxHeightViewportRatio*100}dvh;
  `}
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
`,zu=d.div`
  display: flex;
  flex-direction: column;
  padding: 16px 16px 12px 16px;
  flex-shrink: 0;
`,qu=d.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-shrink: 0;
`,$u=d.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  /* Зазор до строки поиска нужен только когда поиск включён */
  margin-bottom: ${({$searchable:u})=>u?"8px":"0"};
`,Ou=d.div`
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 40px;
  margin: 12px 16px 16px 16px;
`,Hu=d.div`
  box-sizing: border-box;
  min-height: 60px;
  padding: 12px 16px 16px 16px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
`,C=({title:u,subtitle:t,content:a,state:s,onClose:o,footer:m,redSquare:n=!1,popoverProps:c={},buttonProps:i,renderTarget:r,searchable:E,searchValue:B,onSearchChange:F,searchingProps:D,emptySearchContent:f})=>{const{resizable:l,...g}=c,b=j(l),[v,x]=p.useState(!1),[k,y]=s??[v,x],I=p.useCallback(()=>{y(!1),o==null||o()},[o,y]),R=p.useCallback(A=>{y(A),A||o==null||o()},[o,y]),$=p.useCallback(()=>{y(!k)},[k,y]);return e.jsxDEV(Su,{opened:k,onToggle:R,target:r?r({onClick:$,isOpen:k,isRedDotVisible:n,RedDot:V}):e.jsxDEV(w,{redSquare:n,hideLabel:!1,iconSize:"s",...i,onClick:A=>{var O;(O=i==null?void 0:i.onClick)==null||O.call(i,A),$()}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:299,columnNumber:11},void 0),placement:"bottom-start",offset:[0,2],trigger:"click",hasArrow:!1,closeOnOverlayClick:!0,closeOnEsc:!0,isFocusTrapped:!0,usePortal:!0,animated:!0,resizable:b,...g,children:e.jsxDEV(Wu,{$resizable:b!==!1,children:[e.jsxDEV(zu,{children:[e.jsxDEV(qu,{children:[e.jsxDEV($u,{$searchable:E,children:[e.jsxDEV(Fu,{bold:!0,children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:329,columnNumber:15},void 0),t&&e.jsxDEV(yu,{color:nu,children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:330,columnNumber:28},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:328,columnNumber:13},void 0),e.jsxDEV(Z,{onClick:I,size:"xs",view:"secondary",pin:"circle-circle",title:"Закрыть",style:{marginBottom:E?"8px":void 0},children:e.jsxDEV(Q,{size:"xs"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:342,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:332,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:327,columnNumber:11},void 0),E&&e.jsxDEV(Y,{value:B,onChange:A=>F==null?void 0:F(A.target.value),placeholder:"Поиск",...D},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:346,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:326,columnNumber:9},void 0),e.jsxDEV(Ou,{children:f||a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:356,columnNumber:9},void 0),m&&e.jsxDEV(Hu,{children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:359,columnNumber:20},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:324,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",lineNumber:287,columnNumber:5},void 0)};try{C.displayName="FiltersActionsFiltersButtonWithPopover",C.__docgenInfo={description:`Компонент FiltersActionsPopup
- Использует Popover (вместо Popup)
- Кнопка фильтров является target для Popover
- Структура: header, content, опциональный footer
- Контент передается извне как ReactNode
- Ресайз включён по умолчанию, размеры задаются через \`popoverProps.resizable\``,displayName:"FiltersActionsFiltersButtonWithPopover",props:{}}}catch{}const S=d(gu).attrs(u=>({view:"default",size:"s",text:"Сбросить фильтры",contentLeft:e.jsxDEV(Q,{size:"xs",color:"inherit"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/ResetAllFiltersButton.tsx",lineNumber:18,columnNumber:18},void 0),style:{...u.style,visibility:u.isVisible?"visible":"hidden",pointerEvents:u.isVisible?"auto":"none"}}))`
  ${({$css:u})=>u}
`;try{S.displayName="ResetAllFiltersButton",S.__docgenInfo={description:"",displayName:"ResetAllFiltersButton",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}const W=d(bu).attrs(u=>({size:"s",view:"primary",...u}))`
  & {
    ${({$css:u})=>u}
  }
`;try{W.displayName="FiltersActionsSegmentItem",W.__docgenInfo={description:"",displayName:"FiltersActionsSegmentItem",props:{theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}const z=({...u})=>e.jsxDEV(wu,{size:"m",toggleSize:"s",hasBackground:!0,...u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/components/SwitcherFilter.tsx",lineNumber:6,columnNumber:3},void 0);try{z.displayName="SwitcherFilter",z.__docgenInfo={description:"",displayName:"SwitcherFilter",props:{}}}catch{}const Lu=(u,t)=>{if(!u&&!t)return;const a=u&&{$css:u.split(" ").map((s,o)=>({[`& > *:nth-child(${o+1})`]:{width:s}})).reduce((s,o)=>({...s,...o}),{})};return J`
    ${()=>a&&a.$css};
    ${()=>t&&t};
  `},Mu=d(q)`
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  & > div:first-child {
    width: 100%;
  }
`,uu=d.div`
  padding-block: 8px;
  border-radius: ${()=>du};
`,Uu=d(uu)`
  &:empty {
    display: ${({$withUsefulKnowledge:u})=>u&&"none"};
  }
  display: flex;
  column-gap: 8px;
  flex-shrink: 0;
  margin-left: auto;
  padding-left: 24px;
`,Ku=d(q)`
  display: flex;
  gap: 8px;
  align-items: center;
  max-height: 40px;
`,Xu=({mainBlock:u,listOfFilters:t,activeButtonsBlock:a,usefulKnowledge:s,mainBlockElementsWidth:o,containerProps:m,mainBlockProps:{$css:n,ref:c,...i}={},onResize:r})=>{const E=p.useRef(null),B=p.useRef(null),F=p.useRef(null),D=!!(a||s);return p.useLayoutEffect(()=>{if(!r)return;const f=E.current,l=B.current,g=F.current;if(!f||!l)return;const b={containerWidth:0,mainBlockWidth:0,buttonsBlockWidth:0,availableMainBlockWidth:0},v=()=>{const k=f.getBoundingClientRect().width,y=l.getBoundingClientRect().width,I=g?g.getBoundingClientRect().width:0,R=y;b.containerWidth=k,b.mainBlockWidth=y,b.buttonsBlockWidth=I,b.availableMainBlockWidth=R,r({...b})},x=Du(()=>{v()});return x.observe(f),x.observe(l),g&&x.observe(g),v(),()=>{x.disconnect()}},[D,r]),e.jsxDEV(Mu,{ref:E,...m,children:e.jsxDEV(uu,{children:[e.jsxDEV(Ku,{$css:Lu(o,n),...i,ref:vu(c,B),children:[u,(s||a)&&e.jsxDEV(Uu,{ref:F,$withUsefulKnowledge:!!s,children:[s&&e.jsxDEV(Au,{...s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx",lineNumber:170,columnNumber:17},void 0),a]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx",lineNumber:165,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx",lineNumber:158,columnNumber:9},void 0),t]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx",lineNumber:157,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx",lineNumber:156,columnNumber:5},void 0)},K=Object.assign(Xu,{FiltersButton:w,DotsIconButton:ku,ListOfFilters:Tu,TextFieldSearch:Y,Tabs:T,TabItem:P,SegmentItem:W,Tooltip:L,TooltipList:L,FilterPopover:C,FiltersButtonWithPopover:C,ResetAllFiltersButton:S,SwitcherFilter:z,RedDot:V});try{K.displayName="FiltersActions",K.__docgenInfo={description:"",displayName:"FiltersActions",props:{mainBlock:{defaultValue:null,description:"блок фильтров и табов",name:"mainBlock",required:!1,type:{name:"React.ReactNode"}},activeButtonsBlock:{defaultValue:null,description:"блок активных действий",name:"activeButtonsBlock",required:!1,type:{name:"React.ReactNode"}},usefulKnowledge:{defaultValue:null,description:`Настройки кнопки «Полезно знать». Кнопка появляется слева от действий
после подтверждения наличия контента. Требуется EventBusProvider.
Приложение управляет компактным видом через compact.`,name:"usefulKnowledge",required:!1,type:{name:"UsefulKnowledgeOptions"}},listOfFilters:{defaultValue:null,description:"блок списка примененных фильтров",name:"listOfFilters",required:!1,type:{name:"React.ReactNode"}},mainBlockElementsWidth:{defaultValue:null,description:'пропс для ширины для дочерних элементов - слева направо (Например, "auto 30% 30%")',name:"mainBlockElementsWidth",required:!1,type:{name:"string"}},containerProps:{defaultValue:null,description:"пропсы для контейнера всего компонента",name:"containerProps",required:!1,type:{name:"BoxProps"}},mainBlockProps:{defaultValue:{value:"{}"},description:"пропсы для контейнера блока фильтров и табов",name:"mainBlockProps",required:!1,type:{name:"BoxProps"}},onResize:{defaultValue:null,description:`Колбэк, вызываемый при изменении размеров блоков
Получает актуальные размеры контейнера, mainBlock и buttonsBlock`,name:"onResize",required:!1,type:{name:"(dimensions: FiltersActionsResizeDimensions) => void"}}}}}catch{}function X(u,t,a){const{visible:s=[],inOverlay:o=[],hidden:m=[],modifications:n={},customActions:c={}}=a,i=new Set(s),r=new Set(o),E=new Set(m),B=u.filter(l=>i.has(l.id)),F=u.filter(l=>r.has(l.id)),D=u.filter(l=>E.has(l.id)),f=[];return s.forEach(l=>{f.push({type:"show",targetId:l,payload:null})}),o.forEach(l=>{f.push({type:"moveToOverlay",targetId:l,payload:null})}),m.forEach(l=>{f.push({type:"hide",targetId:l,payload:null})}),Object.entries(n).forEach(([l,g])=>{f.push({type:"modify",targetId:l,payload:g})}),{visibleItems:B,overlayItems:F,hiddenItems:D,modifications:n,actions:f,activeBreakpoint:t,hasOverlayItems:F.length>0,hasModifications:Object.keys(n).length>0,customActions:c}}const G=({items:u,width:t,breakpoints:a})=>{const s=p.useMemo(()=>{const n=Object.entries(a).map(([i,r])=>({breakpoint:Number(i),config:r})).sort((i,r)=>r.breakpoint-i.breakpoint),c=n.find(({breakpoint:i})=>t>=i);if(!c){const i=n[n.length-1];return X(u,(i==null?void 0:i.breakpoint)||0,(i==null?void 0:i.config)||{visible:[],inOverlay:[],hidden:[]})}return X(u,c.breakpoint,c.config)},[u,t,a]),o=p.useCallback((n,c)=>{if(!n)return{};const i={...n.style};return n.width?i.width=n.width:n.widthPercent&&c?i.width=`${c*n.widthPercent/100}px`:n.widthPercent&&(i.width=`${n.widthPercent}%`),i},[]),m=p.useCallback((n,c)=>n.some(i=>{const r=c[i.id];return r===void 0?!1:Array.isArray(r)?r.length>0:typeof r=="boolean"?r===!0:typeof r=="string"?r!=="":typeof r=="number"?r!==0:!!r}),[]);return{...s,getItemStyle:o,hasActiveFilters:m}};try{G.displayName="useAdaptiveFilters",G.__docgenInfo={description:"Хук для адаптивного управления элементами фильтров на основе брейкпоинтов",displayName:"useAdaptiveFilters",props:{items:{defaultValue:null,description:"Массив всех элементов",name:"items",required:!0,type:{name:"FilterItem[]"}},width:{defaultValue:null,description:"Текущая ширина",name:"width",required:!0,type:{name:"number"}},breakpoints:{defaultValue:null,description:"Конфигурация брейкпоинтов",name:"breakpoints",required:!0,type:{name:"Record<number, AdaptiveFiltersBreakpointConfig>"}}}}}catch{}export{M as F,V as R,Tu as a,K as b,U as c,w as d,P as e,T as f,G as u};
function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = ["assets/ListOfFilters-CBbxElsa.js","assets/react-UEdzNlUe.js","assets/_commonjsHelpers-BosuxZz1.js","assets/Box-BoXglW4y.js","assets/styled-components-BPgNlLKU.js","assets/react-is-CJ4CjPIR.js","assets/vendor-CZrWEE8O.js","assets/tslib-DoU9Jm1N.js","assets/_commonjs-dynamic-modules-TDtrdbi3.js","assets/@tanstack/react-virtual-DBefStrK.js","assets/vendor-CwzC1fIw.css","assets/Collapse-CYhXscK1.js","assets/utils-B7bmSnyV.js","assets/constants-l3qHCBZY.js","assets/@sddsjs/sdds_finai-CaCVKY6f.js","assets/@sddsjs/sdds_finai-CvKT8RgX.css","assets/sharedUtilsDebug-BX_KjCjW.js","assets/@salutejs/sdds-finai-DcpuUoX7.js","assets/@salutejs/sdds-finai-DVhmKpIx.css","assets/@salutejs/plasma-icons-CnF5H68z.js"]
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}
